import assert from "node:assert/strict";
import { test } from "node:test";
import { createVoteHandler } from "../api/riyadh-tech-freelancers-vote.js";

const host = "bowdylabs.com";
const origin = `https://${host}`;
const candidate = "afnan-alalawi";
const another = "eslam-ashry";

function pollHarness() {
  const votes = new Map();
  const sql = async ([query], voterHash, choice) => {
    if (query.startsWith("INSERT")) {
      assert.match(voterHash, /^[a-f0-9]{64}$/);
      if (!votes.has(voterHash)) votes.set(voterHash, choice);
      return [];
    }
    if (query.startsWith("SELECT candidate_id FROM")) {
      return votes.has(voterHash) ? [{ candidate_id: votes.get(voterHash) }] : [];
    }
    assert.match(query, /count\(\*\)/);
    return [...new Set(votes.values())].map(id => ({
      candidate_id: id,
      votes: [...votes.values()].filter(value => value === id).length,
    }));
  };
  const handler = createVoteHandler({ sql, secret: "a-test-signing-key" });

  return async ({ method = "GET", headers = {}, candidateId, cookie } = {}) => {
    const response = { headers: {} };
    await handler({
      method,
      headers: { host, origin, cookie, "content-type": "application/json", ...headers },
      body: { candidateId },
    }, {
      setHeader(name, value) { response.headers[name] = value; },
      status(code) { response.status = code; return this; },
      json(body) { response.body = body; },
    });
    return response;
  };
}

test("the saved ballot survives repeats and shares totals across browsers", async () => {
  const request = pollHarness();
  const initial = await request();
  const cookie = initial.headers["Set-Cookie"].split(";")[0];
  assert.equal(initial.status, 200);
  assert.equal(initial.headers["Cache-Control"], "private, no-store");
  assert.match(initial.headers["Set-Cookie"], /Path=\/; Secure; HttpOnly; SameSite=Strict/);
  assert.deepEqual(initial.body, { selected: null, results: null });

  const submit = candidateId => request({ method: "POST", candidateId, cookie });
  const [first, repeated] = await Promise.all([submit(candidate), submit(another)]);
  assert.equal(first.body.selected, candidate);
  assert.equal(repeated.body.selected, candidate);
  assert.equal(repeated.body.results[candidate], 1);
  assert.equal(repeated.body.results[another], 0);
  assert.equal(Object.keys(repeated.body.results).length, 10);

  const next = await request();
  assert.equal(next.body.results, null);
  const otherCookie = next.headers["Set-Cookie"].split(";")[0];
  const other = await request({ method: "POST", candidateId: another, cookie: otherCookie });
  assert.equal(other.body.selected, another);
  assert.equal(other.body.results[another], 1);
  const refreshed = await request({ cookie });
  assert.equal(refreshed.body.selected, candidate);
  assert.equal(refreshed.body.results[another], 1);
});

test("only a valid choice and a signed browser session can submit a ballot", async () => {
  const request = pollHarness();
  const initial = await request();
  const cookie = initial.headers["Set-Cookie"].split(";")[0];
  const submit = options => request({ method: "POST", candidateId: candidate, cookie, ...options });
  assert.equal((await submit({ candidateId: "unknown" })).status, 400);
  assert.equal((await submit({ cookie: undefined })).status, 409);
  assert.equal((await submit({ cookie: cookie + "x" })).status, 409);
  assert.equal((await submit({ headers: { origin: undefined } })).status, 403);
  assert.equal((await submit({ headers: { origin: "https://example.com", "sec-fetch-site": "same-origin" } })).status, 403);
  assert.equal((await submit({ headers: { "content-type": "text/plain" } })).status, 400);
  assert.equal((await request({ method: "DELETE", cookie })).status, 405);
  assert.deepEqual((await request({ cookie })).body, { selected: null, results: null });
  const sameOrigin = await submit({ headers: { origin: undefined, "sec-fetch-site": "same-origin" } });
  assert.equal(sameOrigin.body.selected, candidate);
});
