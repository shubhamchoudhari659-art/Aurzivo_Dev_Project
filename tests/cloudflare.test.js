import assert from 'node:assert/strict';
import {afterEach, test} from 'node:test';
import {readFile} from 'node:fs/promises';
import {onRequest as contactFunction} from '../functions/api/contact.js';
import {onRequest as chatFunction} from '../functions/api/chat.js';
import worker from '../worker.js';

const originalFetch = globalThis.fetch;
const workerConfig = JSON.parse(await readFile(new URL('../wrangler.jsonc', import.meta.url), 'utf8'));

afterEach(() => {
  globalThis.fetch = originalFetch;
});

test('Cloudflare contact function uses runtime secrets and sends the enquiry', async () => {
  let sendCount = 0;
  globalThis.fetch = async () => {
    sendCount += 1;
    return {ok: true};
  };

  const response = await contactFunction({
    request: new Request('https://aurzivo.test/api/contact', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        name: 'Customer',
        email: 'customer@example.com',
        service: 'Website',
        message: 'Please contact me.',
      }),
    }),
    env: {
      RESEND_API_KEY: 'test-key',
      CONTACT_FROM_EMAIL: 'AURZIVO <website@example.com>',
      CONTACT_TO_EMAIL: 'info@example.com',
    },
  });

  assert.equal(response.status, 200);
  assert.equal((await response.json()).confirmationSent, true);
  assert.equal(sendCount, 2);
});

test('Cloudflare chat function uses its runtime Gemini configuration', async () => {
  globalThis.fetch = async (url, options) => {
    assert.match(url, /models\/gemini-3\.5-flash-lite:generateContent$/);
    assert.equal(options.headers['x-goog-api-key'], 'test-gemini-key');
    return {
      ok: true,
      json: async () => ({candidates: [{content: {parts: [{text: 'Hello from AURZIVO.'}]}}]}),
    };
  };

  const response = await chatFunction({
    request: new Request('https://aurzivo.test/api/chat', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({messages: [{role: 'user', content: 'What do you do?'}]}),
    }),
    env: {GEMINI_API_KEY: 'test-gemini-key'},
  });

  assert.equal(response.status, 200);
  assert.equal((await response.json()).reply, 'Hello from AURZIVO.');
});

test('Cloudflare API functions enforce the request body size limit', async () => {
  const response = await chatFunction({
    request: new Request('https://aurzivo.test/api/chat', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({messages: [{role: 'user', content: 'x'.repeat(19000)}]}),
    }),
    env: {},
  });

  assert.equal(response.status, 413);
});

test('Cloudflare Worker routes API requests before the SPA asset fallback', async () => {
  let assetRequested = false;
  const response = await worker.fetch(
    new Request('https://aurzivo.test/api/chat'),
    {ASSETS: {fetch: async () => {
      assetRequested = true;
      return new Response('site asset');
    }}},
  );

  assert.equal(response.status, 405);
  assert.match(response.headers.get('Content-Type'), /application\/json/);
  assert.equal((await response.json()).error, 'Only POST requests are accepted.');
  assert.equal(assetRequested, false);
  assert.deepEqual(workerConfig.assets.run_worker_first, ['/api/*']);
});

test('Cloudflare Worker serves non-API requests through static assets', async () => {
  const response = await worker.fetch(
    new Request('https://aurzivo.test/'),
    {ASSETS: {fetch: async () => new Response('site asset')}},
  );

  assert.equal(response.status, 200);
  assert.equal(await response.text(), 'site asset');
});
