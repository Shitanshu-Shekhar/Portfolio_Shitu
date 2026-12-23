import test from 'node:test';
import assert from 'node:assert/strict';
import { createContactHandler } from '../api/contact.js';

const fields = { name: 'Alex Rao', email: 'alex@example.com', message: 'I would like to discuss an internship.' };
const env = { RESEND_API_KEY: 'test-only', FROM_EMAIL: 'sender@example.com', CONTACT_EMAIL: 'recipient@example.com' };

async function submit(handler, body = fields, method = 'POST') {
  const result = { headers: {} };
  const response = {
    setHeader(key, value) { result.headers[key] = value; },
    status(code) { result.status = code; return this; },
    json(value) { result.body = value; return this; },
  };
  await handler({ method, body }, response);
  return result;
}

test('passes the message to Resend and returns success when accepted', async () => {
  let sent;
  const handler = createContactHandler({
    env,
    now: () => new Date('2026-01-01T12:00:00Z'),
    createClient: () => ({ emails: { send: async (email) => { sent = email; return { data: { id: 'test-id' } }; } } }),
  });
  const response = await submit(handler);
  assert.equal(response.status, 200);
  assert.equal(response.body.ok, true);
  assert.deepEqual(sent.to, [env.CONTACT_EMAIL]);
  assert.equal(sent.from, env.FROM_EMAIL);
  assert.equal(sent.replyTo, fields.email);
  assert.equal(sent.subject, 'New Portfolio Contact Message - Alex Rao');
  assert.ok(sent.html.includes(fields.message));
  assert.ok(sent.text.includes('2026-01-01T12:00:00.000Z'));
});

test('rejects missing or invalid fields', async () => {
  const handler = createContactHandler({ env, createClient: () => { throw new Error('Unexpected send'); } });
  for (const change of [{ name: '' }, { email: 'invalid' }, { message: '' }]) {
    assert.equal((await submit(handler, { ...fields, ...change })).status, 400);
  }
});

test('reports missing configuration and provider failures', async () => {
  assert.equal((await submit(createContactHandler({ env: {} }))).status, 503);
  for (const send of [async () => ({ error: { message: 'Unavailable' } }), async () => { throw new Error('Unavailable'); }]) {
    const handler = createContactHandler({ env, createClient: () => ({ emails: { send } }) });
    assert.equal((await submit(handler)).status, 502);
  }
});

test('accepts only POST requests', async () => {
  const response = await submit(createContactHandler({ env }), fields, 'GET');
  assert.equal(response.status, 405);
  assert.equal(response.headers.Allow, 'POST');
});
