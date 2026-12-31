import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GET } from '../app/health/route.ts';
import { glossary } from '../lib/glossary.ts';
import { findTopic, topics } from '../lib/topics.ts';

test('GET /health reports ok and the running commit', async () => {
  process.env.COMMIT_SHA = 'abc123';
  const res = GET();
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: 'ok', commit: 'abc123' });
});

test('topic slugs are unique and safe to use in a URL', () => {
  assert.equal(new Set(topics.map((t) => t.slug)).size, topics.length);
  for (const { slug } of topics) assert.match(slug, /^[a-z]+(-[a-z]+)*$/);
});

test('every topic has content and https sources', () => {
  for (const t of topics) {
    assert.ok(t.sections.length > 0 && t.sources.length > 0 && t.example.lines.length > 0, t.slug);
    for (const s of t.sources) assert.equal(new URL(s.url).protocol, 'https:');
  }
});

test('glossary is alphabetical and links to real topics', () => {
  const terms = glossary.map((g) => g.term);
  assert.deepEqual(terms, [...terms].sort((a, b) => a.localeCompare(b, 'en')));
  for (const g of glossary) assert.ok(findTopic(g.topic), g.term);
});
