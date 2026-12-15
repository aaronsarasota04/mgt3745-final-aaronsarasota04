# AGENTS.md

## Project overview

This repository is a browser-based job-fit tool for early-career computer science students. It compares applicant skills with job requirements, shows exact, adjacent, and missing skills, persists drafts through Cloudflare D1, and can request Gemini-generated similar roles through a Cloudflare Worker.

Read [context/PROJECT.md](context/PROJECT.md) for the problem and success measures, [context/FEATURES.md](context/FEATURES.md) for the Kano and EARS requirements, [context/ARCHITECTURE.md](context/ARCHITECTURE.md) for architecture decisions, [context/EVALS.md](context/EVALS.md) for verification evidence, and [docs/FEEDBACK.md](docs/FEEDBACK.md) for real-user feedback.

Before making a change:

- Read [context/CLAUDE.md](context/CLAUDE.md) for canonical implementation instructions.
- Read [context/STANDARDS.md](context/STANDARDS.md) for code and style standards.
- Read [context/FEATURES.md](context/FEATURES.md) when the request touches a feature.
- Read [context/STYLE.md](context/STYLE.md) before creating or revising the interface.
- Do not edit files in `context/` unless the request asks for that context to change.

## Repository layout

- `index.html`, `styles.css`, and `app.js`: browser interface and behavior.
- `worker/src/index.js`: Cloudflare Worker routes and Gemini/D1 integration.
- `worker/wrangler.toml`: deployed Worker and D1 binding configuration.
- `schema.sql`: D1 table schema.
- `evals/f01.test.js`: browser and style tests.
- `worker/test/key.test.js`: deployed proxy API-key check.
- `context/`: project requirements, architecture, standards, and verification records.
- `docs/`: deployment, feedback, decisions, and delegation records.

## Build and run commands

Published app: [Job Match Checker](https://aaronsarasota04.github.io/mgt3745-final-aaronsarasota04/)

Deployed Worker: [Cloudflare Worker](https://mgt3745-hw4.arahim.workers.dev/entries)

From a fresh Codespace:

1. Run `npm install`.
2. Run the Worker code eval against the deployed Worker:

   ```sh
   API=https://mgt3745-hw4.arahim.workers.dev npm test
   ```

3. Run the full browser and Worker suite with `npm run test:unit`. The Worker tests write records to the shared D1 database and exercise the configured Gemini failure path; run them when the deployed services are available.

4. Run the static app locally with `python3 -m http.server 8000`, then open `http://localhost:8000`.

Deploy changes only when requested. Deployment steps are in [docs/DEPLOY.md](docs/DEPLOY.md).

## Code style and implementation guidelines

Follow [context/STANDARDS.md](context/STANDARDS.md) and [context/CLAUDE.md](context/CLAUDE.md)

- Feature-specific behavior also follows [context/FEATURES.md](context/FEATURES.md).
- Verification details come from [context/EVALS.md](context/EVALS.md).

## Testing instructions

- Add or update focused tests in `evals/f01.test.js` for browser behavior.
- Keep test names tied to the EARS row they verify.
- Use `node:test` and `node:assert/strict`.
- Test the boundary values specified in [context/FEATURES.md](context/FEATURES.md).
- Do not mock running-service behavior unless a test is explicitly unit-level.
- Report pass, fail, and skip counts exactly; never describe a skipped test as passing.
- Run `npm test` after browser or matching changes and `npm run test:proxy` after Worker or credential-response changes.

## Security considerations

- Never put API keys or secrets in browser code, HTML, logs, URLs, commits, or responses.
- The Gemini key belongs in the Cloudflare Worker secret `GEMINI_API`.
- Keep D1 statements parameterized with `bind()`; never interpolate user input into SQL.
- Validate JSON shape, required fields, and the 2,000-character limits at the Worker boundary.
- CORS controls browser-origin behavior; it is not authentication or authorization.
- When authentication is implemented, verify identity server-side, use the verified user ID for D1 ownership, and return only that user's rows.
- Return sanitized 400, 401, 403, 502, or 503 responses appropriate to the failure without exposing credentials or prompts.
- Preserve user-entered values after write or network failures.

## Deployment notes

- The front end is deployed through GitHub Pages.
- The Worker is `mgt3745-hw4`; it uses the D1 database `mgt3745-entries`.
- Authenticate Wrangler with `npx wrangler login --device`.
- Deploy the Worker from `worker/` with `npx wrangler deploy`.
- Set the Gemini secret with `npx wrangler secret put GEMINI_API`.
- Follow [docs/DEPLOY.md](docs/DEPLOY.md) for clean-checkout and D1 setup.
