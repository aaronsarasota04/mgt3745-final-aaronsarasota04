import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

function makeElement() {
  return {
    value: '',
    textContent: '',
    hidden: false,
    children: [],
    replaceChildren() {
      this.children = [];
    },
    append(child) {
      this.children.push(child);
    },
    addEventListener(event, handler) {
      this[event] = handler;
    }
  };
}

async function loadApp(storage = {}, suggestionFetch = null) {
  const elements = {};
  const ids = [
    'skills-input',
    'job-input',
    'evaluate-button',
    'status-message',
    'result-card',
    'target-role',
    'match-score',
    'match-summary',
    'matched-list',
    'missing-list',
    'suggest-button',
    'suggest-status',
    'suggestions-list'
  ];

  for (const id of ids) {
    elements[id] = makeElement();
  }

  elements['result-card'].hidden = true;

  const document = {
    querySelector(selector) {
      if (selector.startsWith('#')) {
        return elements[selector.slice(1)];
      }
      return null;
    },
    createElement() {
      return makeElement();
    }
  };

  const context = {
    window: {
      localStorage: {
        getItem(key) {
          return Object.prototype.hasOwnProperty.call(storage, key) ? storage[key] : null;
        },
        setItem(key, value) {
          storage[key] = String(value);
        }
      }
    },
    fetch: async url => url.endsWith('/job-suggestions')
      ? suggestionFetch
        ? suggestionFetch(url)
        : {
          ok: false,
          status: 502,
          text: async () => 'Gemini API error (503): This model is currently experiencing high demand.'
        }
      : {
          ok: true,
          json: async () => []
        },
    document,
    console
  };

  vm.createContext(context);
  vm.runInContext(readFileSync('app.js', 'utf8'), context);
  await new Promise(resolve => setImmediate(resolve));

  return {
    elements,
    storage,
    async clickEvaluate() {
      await elements['evaluate-button'].click();
    },
    async clickSuggest() {
      await elements['suggest-button'].click();
    }
  };
}

test('EARS 1: compares normalized lists and computes a percentage match', async () => {
  const { elements, clickEvaluate } = await loadApp();

  elements['skills-input'].value = 'Python, SQL, AWS';
  elements['job-input'].value = 'Python, SQL, ETL, AWS';

  await clickEvaluate();

  assert.equal(elements['match-score'].textContent, '75%');
  assert.equal(elements['match-summary'].textContent, 'Strong fit. This role looks like a realistic match.');
});

test('EARS 2: empty user or job lists block the comparison', async () => {
  const { elements, clickEvaluate } = await loadApp();

  elements['skills-input'].value = '';
  elements['job-input'].value = 'Python';
  await clickEvaluate();
  assert.equal(elements['status-message'].textContent, 'Enter at least one skill you know before checking a role.');

  elements['skills-input'].value = 'Python';
  elements['job-input'].value = '';
  await clickEvaluate();
  assert.equal(elements['status-message'].textContent, 'Add the job requirements to compare against your skills.');
});

test('EARS 3: a 100% match shows a full score and no missing skills', async () => {
  const { elements, clickEvaluate } = await loadApp();

  elements['skills-input'].value = 'Python, SQL, AWS';
  elements['job-input'].value = 'Python, SQL, AWS';

  await clickEvaluate();

  assert.equal(elements['match-score'].textContent, '100%');
  assert.equal(elements['missing-list'].children.length, 0);
  assert.equal(elements['match-summary'].textContent, 'Strong fit. This role looks like a realistic match.');
});

test('EARS 4: a 50% to 99% match yields a potential-fit summary and missing list', async () => {
  const { elements, clickEvaluate } = await loadApp();

  elements['skills-input'].value = 'Python, SQL';
  elements['job-input'].value = 'Python, SQL, ETL, AWS';

  await clickEvaluate();

  assert.equal(elements['match-score'].textContent, '50%');
  assert.equal(elements['match-summary'].textContent, 'Partial fit. A few tools are missing, but the role may still be worth pursuing.');
  assert.ok(elements['missing-list'].children.some(item => item.textContent === 'ETL'));
  assert.ok(elements['missing-list'].children.some(item => item.textContent === 'AWS'));
});

test('EARS 5: a match below 50% shows a weak-fit summary and missing skills', async () => {
  const { elements, clickEvaluate } = await loadApp();

  elements['skills-input'].value = 'Python';
  elements['job-input'].value = 'Python, SQL, ETL, AWS';

  await clickEvaluate();

  assert.equal(elements['match-score'].textContent, '25%');
  assert.equal(elements['match-summary'].textContent, 'Weak fit. The missing requirements are significant for this role.');
  assert.ok(elements['missing-list'].children.some(item => item.textContent === 'SQL'));
  assert.ok(elements['missing-list'].children.some(item => item.textContent === 'ETL'));
  assert.ok(elements['missing-list'].children.some(item => item.textContent === 'AWS'));
});

test('EARS 6: matched and missing skills render in separate lists', async () => {
  const { elements, clickEvaluate } = await loadApp();

  elements['skills-input'].value = 'Python, SQL';
  elements['job-input'].value = 'Python, SQL, ETL';

  await clickEvaluate();

  assert.ok(elements['matched-list'].children.some(item => item.textContent === 'Python'));
  assert.ok(elements['matched-list'].children.some(item => item.textContent === 'SQL'));
  assert.ok(elements['missing-list'].children.some(item => item.textContent === 'ETL'));
  assert.notEqual(elements['matched-list'].children.length, 0);
  assert.notEqual(elements['missing-list'].children.length, 0);
});

test('EARS 7: blank items and duplicate values are ignored after normalization', async () => {
  const { elements, clickEvaluate } = await loadApp();

  elements['skills-input'].value = 'Python, , SQL, Python';
  elements['job-input'].value = 'Python, SQL, SQL';

  await clickEvaluate();

  assert.equal(elements['match-score'].textContent, '100%');
  assert.equal(elements['missing-list'].children.length, 0);
});

test('EARS 8: saved skill lists survive a page reload after comparison', async () => {
  const firstLoad = await loadApp();

  firstLoad.elements['skills-input'].value = 'Python, Java, Go, Rust';
  firstLoad.elements['job-input'].value = 'Python, Go, Databricks';
  await firstLoad.clickEvaluate();

  assert.equal(firstLoad.elements['match-score'].textContent, '67%');

  const reloadedPage = await loadApp(firstLoad.storage);

  assert.equal(reloadedPage.elements['skills-input'].value, 'Python, Java, Go, Rust');
  assert.equal(reloadedPage.elements['job-input'].value, 'Python, Go, Databricks');
});

test('EARS 10: suggestion errors show the sanitized Gemini reason', async () => {
  const { elements, clickSuggest } = await loadApp();

  elements['skills-input'].value = 'Python, SQL';
  await clickSuggest();

  assert.equal(
    elements['suggest-status'].textContent,
    'Suggestions failed: Gemini API error (503): This model is currently experiencing high demand. Your skills and job requirements are still here.'
  );
  assert.equal(elements['suggest-button'].disabled, false);
});

test('EARS 10: a 429 retry clears suggestions from the previous successful request', async () => {
  let requestCount = 0;
  const { elements, clickSuggest } = await loadApp({}, async () => {
    requestCount += 1;
    if (requestCount === 1) {
      return {
        ok: true,
        json: async () => ({ suggestions: [{ role: 'Data Analyst', explanation: 'A fit.' }] })
      };
    }
    return {
      ok: false,
      status: 429,
      text: async () => 'Gemini API error (429): You exceeded your current quota.'
    };
  });

  elements['skills-input'].value = 'SQL';
  await clickSuggest();
  assert.equal(elements['suggestions-list'].children.length, 1);
  assert.equal(elements['suggestions-list'].hidden, false);

  await clickSuggest();
  assert.equal(elements['suggestions-list'].children.length, 0);
  assert.equal(elements['suggestions-list'].hidden, true);
  assert.match(elements['suggest-status'].textContent, /429/);
});

test('EARS 10: a network failure clears suggestions from the previous successful request', async () => {
  let requestCount = 0;
  const { elements, clickSuggest } = await loadApp({}, async () => {
    requestCount += 1;
    if (requestCount === 1) {
      return {
        ok: true,
        json: async () => ({ suggestions: [{ role: 'Data Analyst', explanation: 'A fit.' }] })
      };
    }
    throw new Error('network down');
  });

  elements['skills-input'].value = 'SQL';
  await clickSuggest();
  assert.equal(elements['suggestions-list'].children.length, 1);

  await clickSuggest();
  assert.equal(elements['suggestions-list'].children.length, 0);
  assert.equal(elements['suggestions-list'].hidden, true);
  assert.match(elements['suggest-status'].textContent, /Could not reach the server/);
});

test('STYLE: app uses every shared token and has no external presentation assets', () => {
  const html = readFileSync('index.html', 'utf8');
  const css = readFileSync('styles.css', 'utf8');

  assert.match(css, /--color-primary:\s*#1F3A5F/);
  assert.match(css, /--color-accent:\s*#FFD700/);
  assert.match(css, /--color-background:\s*#FFFFFF/);
  assert.match(css, /--color-text:\s*#1A1A1A/);
  assert.match(css, /--font-body:\s*Arial,\s*sans-serif/);
  assert.match(css, /--font-heading:\s*"Times New Roman",\s*serif/);
  assert.match(css, /--font-size-min:\s*12px/);
  assert.match(css, /--space-unit:\s*8px/);
  assert.match(css, /--radius:\s*4px/);

  assert.doesNotMatch(html, /(?:src|href|content)=["']https?:\/\//i);
  assert.doesNotMatch(html, /@import/i);
  assert.doesNotMatch(css, /@import|font-face|https?:\/\//i);
});
