import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GET } from '../app/health/route.ts';
import { greet } from '../lib/greet.ts';

test('greet uses the given name, or a default', () => {
  assert.equal(greet('CI'), 'Hello, CI!');
  assert.equal(greet(), 'Hello, world!');
});

test('GET /health reports ok and the running commit', async () => {
  process.env.COMMIT_SHA = 'abc123';
  const res = GET();
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: 'ok', commit: 'abc123' });
});
