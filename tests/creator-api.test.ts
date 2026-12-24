import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import { callTool, formatResult, type DemoErrorKind } from '../src/scripts/creator-api.ts';

const API = 'https://api.test';
const TEXT = 'A text that is long enough.';
const realFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = realFetch;
});

function respondWith(status: number, body: unknown) {
  globalThis.fetch = async () => Response.json(body, { status });
}

const failsWith = (kind: DemoErrorKind) => (error: unknown) => (error as { kind?: string }).kind === kind;

test('formats each kind of answer', () => {
  assert.equal(formatResult('titles', ['One', 'Two']), '1. One\n2. Two');
  assert.equal(formatResult('hashtags', ['#a', '#b']), '#a #b');
  assert.equal(formatResult('summarize', ' Short. '), 'Short.');
  assert.equal(formatResult('summarize', undefined), '');
});

test('returns the text of a good answer', async () => {
  respondWith(200, { translated: 'Hello', success: true });
  assert.equal(await callTool(API, 'translate', TEXT), 'Hello');
});

test('does not call the API with a short text', async () => {
  globalThis.fetch = () => assert.fail('the API was called');
  await assert.rejects(callTool(API, 'translate', '  short  '), failsWith('tooShort'));
});

test('explains each failure', async () => {
  respondWith(429, {});
  await assert.rejects(callTool(API, 'translate', TEXT), failsWith('rateLimited'));
  respondWith(502, {});
  await assert.rejects(callTool(API, 'translate', TEXT), failsWith('failed'));
  respondWith(200, { translated: '' });
  await assert.rejects(callTool(API, 'translate', TEXT), failsWith('failed'));
});

test('gives up when the server does not answer', async () => {
  globalThis.fetch = (_url, init) =>
    new Promise((_resolve, reject) => init!.signal!.addEventListener('abort', () => reject(init!.signal!.reason)));
  // Keeps Node running: the timer of AbortSignal.timeout does not.
  const keepAlive = setTimeout(() => {}, 1000);
  await assert.rejects(callTool(API, 'translate', TEXT, 20), failsWith('timeout'));
  clearTimeout(keepAlive);
});
