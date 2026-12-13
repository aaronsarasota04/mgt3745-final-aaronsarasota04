// Run with: PROXY_URL=https://<your-worker>.workers.dev npm run test:proxy
import { test } from "node:test";
import assert from "node:assert/strict";

const url = process.env.PROXY_URL || "https://mgt3745-hw4.arahim.workers.dev";

test("responses never contain the API key", async () => {
  for (const body of ['{"text":"hello"}', "not json", '{"text":""}']) {
    const res = await fetch(`${url}/job-suggestions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body
    });
    assert.equal(res.status, 400, "malformed or missing skill input should be rejected");
    const text = await res.text();
    assert.doesNotMatch(text, /AIza[0-9A-Za-z_\-]{20,}/, "response looks like it contains a Google API key");
  }
});
