import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp, greet } from '../src/app.js';

let server;
let base;

before(async () => {
  server = createApp();
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => server.close());

test('greet uses the given name, or a default', () => {
  assert.equal(greet('CI'), 'Hello, CI!');
  assert.equal(greet(), 'Hello, world!');
});

test('GET /health reports ok and the running commit', async () => {
  process.env.COMMIT_SHA = 'abc123';
  const res = await fetch(`${base}/health`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: 'ok', commit: 'abc123' });
});

test('GET /?name= greets by name', async () => {
  const res = await fetch(`${base}/?name=CI`);
  assert.deepEqual(await res.json(), { message: 'Hello, CI!' });
});

test('unknown paths return 404', async () => {
  const res = await fetch(`${base}/nope`);
  assert.equal(res.status, 404);
  await res.body.cancel();
});
