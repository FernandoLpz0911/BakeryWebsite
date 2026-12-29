import { afterEach, beforeEach, mock, test } from 'node:test';
import assert from 'node:assert/strict';

import handler from '../api/newsletter.js';

function call(method, body) {
  const result = {};
  const res = {
    status(code) {
      result.status = code;
      return res;
    },
    json(data) {
      result.data = data;
      return res;
    },
  };
  return handler({ method, body }, res).then(() => result);
}

beforeEach(() => {
  process.env.BREVO_API_KEY = 'test-key';
  process.env.VERCEL_PROJECT_PRODUCTION_URL = 'bakery.example';
  mock.method(console, 'error', () => {});
});

afterEach(() => mock.restoreAll());

test('signs up a valid email', async () => {
  const send = mock.method(globalThis, 'fetch', async () => new Response(null, { status: 201 }));
  const result = await call('POST', { email: ' ana@example.com ' });

  assert.equal(result.status, 200);
  const [, options] = send.mock.calls[0].arguments;
  assert.equal(options.headers['api-key'], 'test-key');
  const sent = JSON.parse(options.body);
  assert.equal(sent.email, 'ana@example.com');
  assert.equal(sent.redirectionUrl, 'https://bakery.example');
});

test('rejects a bad email without calling Brevo', async () => {
  const send = mock.method(globalThis, 'fetch', async () => new Response(null, { status: 201 }));
  for (const body of [undefined, {}, { email: 'ana' }, { email: 'a b@example.com' }]) {
    assert.equal((await call('POST', body)).status, 400);
  }
  assert.equal(send.mock.callCount(), 0);
});

test('does not sign up a bot that fills in the hidden field', async () => {
  const send = mock.method(globalThis, 'fetch', async () => new Response(null, { status: 201 }));
  const result = await call('POST', { email: 'ana@example.com', website: 'spam.example' });
  assert.equal(result.status, 200);
  assert.equal(send.mock.callCount(), 0);
});

test('only accepts POST', async () => {
  assert.equal((await call('GET')).status, 405);
});

test('hides Brevo errors from visitors', async () => {
  mock.method(globalThis, 'fetch', async () => Response.json({ message: 'account 42 is blocked' }, { status: 400 }));
  const result = await call('POST', { email: 'ana@example.com' });
  assert.equal(result.status, 502);
  assert.doesNotMatch(result.data.message, /account 42/);
});

test('says signups are down when Brevo cannot be reached', async () => {
  mock.method(globalThis, 'fetch', async () => { throw new Error('offline'); });
  assert.equal((await call('POST', { email: 'ana@example.com' })).status, 502);
});

test('says signups are down when the key is missing', async () => {
  delete process.env.BREVO_API_KEY;
  assert.equal((await call('POST', { email: 'ana@example.com' })).status, 500);
});
