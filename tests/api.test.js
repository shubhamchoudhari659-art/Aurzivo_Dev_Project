import assert from 'node:assert/strict';
import {afterEach, test} from 'node:test';
import contactHandler from '../api/contact.js';
import chatHandler from '../api/chat.js';

const originalFetch = globalThis.fetch;
const originalEnv = {
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
  CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
  GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  GEMINI_MODEL: process.env.GEMINI_MODEL,
};

function response() {
  return {
    headers: {},
    setHeader(name, value) {
      this.headers[name] = value;
    },
    end(body) {
      this.body = JSON.parse(body);
    },
  };
}

afterEach(() => {
  globalThis.fetch = originalFetch;
  for (const [key, value] of Object.entries(originalEnv)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});

test('contact endpoint rejects invalid enquiry details', async () => {
  const res = response();
  await contactHandler({method: 'POST', body: {name: 'A', email: 'bad', service: 'Solar', message: 'Help'}}, res);
  assert.equal(res.statusCode, 400);
});

test('contact endpoint rejects honeypot submissions without sending email', async () => {
  process.env.RESEND_API_KEY = 'test-key';
  process.env.CONTACT_FROM_EMAIL = 'AURZIVO <website@example.com>';
  process.env.CONTACT_TO_EMAIL = 'inbox@example.com';
  let sendCount = 0;
  globalThis.fetch = async () => {
    sendCount += 1;
    return {ok: true};
  };

  for (const honeypotField of ['faxNumber', 'companyWebsite']) {
    const res = response();
    await contactHandler({
      method: 'POST',
      body: {
        name: 'Customer',
        email: 'customer@example.com',
        service: 'Website',
        message: 'Please contact me.',
        [honeypotField]: 'filled',
      },
    }, res);

    assert.equal(res.statusCode, 400);
    assert.match(res.body.error, /Unable to process this enquiry/);
  }
  assert.equal(sendCount, 0);
});

test('contact endpoint sends a complete enquiry to the configured mailbox', async () => {
  process.env.RESEND_API_KEY = 'test-key';
  process.env.CONTACT_FROM_EMAIL = 'AURZIVO <website@example.com>';
  process.env.CONTACT_TO_EMAIL = 'info@aurzivo.com';
  let sendCount = 0;
  globalThis.fetch = async (_url, options) => {
    const email = JSON.parse(options.body);
    if (sendCount === 0) {
      assert.deepEqual(email.to, ['info@aurzivo.com']);
      assert.equal(email.reply_to, 'customer@example.com');
      assert.match(email.text, /Phone \/ WhatsApp: \+919876543210/);
      assert.match(email.html, /New customer enquiry/);
      assert.match(email.html, /<img src="https:\/\/aurzivo\.com\/aurzivo-mark\.png"/);
      assert.match(email.html, /mailto:customer@example\.com/);
    } else {
      assert.deepEqual(email.to, ['customer@example.com']);
      assert.equal(email.reply_to, 'info@aurzivo.com');
      assert.match(email.text, /our team will contact you soon/i);
      assert.match(email.html, /Thanks for reaching out, Customer!/);
      assert.match(email.html, /<img src="https:\/\/aurzivo\.com\/aurzivo-mark\.png"/);
    }
    sendCount += 1;
    return {ok: true};
  };

  const res = response();
  await contactHandler({
    method: 'POST',
    body: {
      name: 'Customer',
      email: 'customer@example.com',
      phone: '+919876543210',
      service: 'Solar energy enquiry',
      message: 'Please contact me.',
    },
  }, res);

  assert.equal(res.statusCode, 200);
  assert.equal(sendCount, 2);
  assert.equal(res.body.confirmationSent, true);
});

test('contact endpoint escapes customer input in the HTML email template', async () => {
  process.env.RESEND_API_KEY = 'test-key';
  process.env.CONTACT_FROM_EMAIL = 'AURZIVO <website@example.com>';
  process.env.CONTACT_TO_EMAIL = 'inbox@example.com';
  globalThis.fetch = async (_url, options) => {
    const email = JSON.parse(options.body);
    assert.match(email.html, /&lt;img src=x onerror=alert\(1\)&gt;/);
    assert.doesNotMatch(email.html, /<img src=x/);
    assert.match(email.text, /<img src=x onerror=alert\(1\)>/);
    return {ok: true};
  };

  const res = response();
  await contactHandler({
    method: 'POST',
    body: {
      name: 'Customer',
      service: 'Website',
      message: '<img src=x onerror=alert(1)>',
    },
  }, res);

  assert.equal(res.statusCode, 200);
});

test('contact endpoint accepts a solar enquiry without customer email and includes property details', async () => {
  process.env.RESEND_API_KEY = 'test-key';
  process.env.CONTACT_FROM_EMAIL = 'AURZIVO <website@example.com>';
  process.env.CONTACT_TO_EMAIL = 'inbox@example.com';
  globalThis.fetch = async (_url, options) => {
    const email = JSON.parse(options.body);
    assert.deepEqual(email.to, ['inbox@example.com']);
    assert.equal(email.reply_to, undefined);
    assert.match(email.text, /Division: Energy/);
    assert.match(email.text, /City: Pune/);
    assert.match(email.text, /Property type: Home \/ Residential/);
    assert.match(email.text, /Required solar capacity: 3kW/);
    return {ok: true};
  };

  const res = response();
  await contactHandler({
    method: 'POST',
    body: {
      name: 'Customer',
      phone: '+919876543210',
      division: 'Energy',
      service: 'Solar Consultation',
      city: 'Pune',
      propertyType: 'Home / Residential',
      capacity: '3kW',
      message: 'Please help me understand the next step.',
    },
  }, res);

  assert.equal(res.statusCode, 200);
  assert.equal(res.body.confirmationSent, false);
});

test('contact endpoint reports when customer confirmation email fails after receiving the enquiry', async () => {
  process.env.RESEND_API_KEY = 'test-key';
  process.env.CONTACT_FROM_EMAIL = 'AURZIVO <website@example.com>';
  process.env.CONTACT_TO_EMAIL = 'inbox@example.com';
  let sendCount = 0;
  globalThis.fetch = async () => {
    sendCount += 1;
    return sendCount === 1
      ? {ok: true}
      : {ok: false, status: 403};
  };

  const res = response();
  await contactHandler({
    method: 'POST',
    body: {
      name: 'Customer',
      email: 'customer@example.com',
      service: 'Website',
      message: 'Please contact me.',
    },
  }, res);

  assert.equal(res.statusCode, 200);
  assert.equal(res.body.confirmationSent, false);
  assert.match(res.body.message, /enquiry was received, but we could not send a confirmation email/);
});

test('contact endpoint clearly reports missing email configuration', async () => {
  delete process.env.RESEND_API_KEY;
  delete process.env.CONTACT_FROM_EMAIL;
  const res = response();
  await contactHandler({
    method: 'POST',
    body: {name: 'Customer', email: 'customer@example.com', service: 'AI solutions', message: 'Hello'},
  }, res);
  assert.equal(res.statusCode, 503);
});

test('contact endpoint requires an explicit destination inbox', async () => {
  process.env.RESEND_API_KEY = 'test-key';
  process.env.CONTACT_FROM_EMAIL = 'AURZIVO <website@example.com>';
  delete process.env.CONTACT_TO_EMAIL;
  const res = response();
  await contactHandler({
    method: 'POST',
    body: {name: 'Customer', email: 'customer@example.com', service: 'Website Development', message: 'Hello'},
  }, res);
  assert.equal(res.statusCode, 503);
});

test('contact endpoint explains when Resend rejects the sender', async () => {
  process.env.RESEND_API_KEY = 'test-key';
  process.env.CONTACT_FROM_EMAIL = 'AURZIVO <website@example.com>';
  process.env.CONTACT_TO_EMAIL = 'inbox@example.com';
  globalThis.fetch = async () => ({
    ok: false,
    status: 403,
    json: async () => ({name: 'validation_error', message: 'The aurzivo.com domain is not verified for this account.'}),
  });

  const res = response();
  await contactHandler({
    method: 'POST',
    body: {name: 'Customer', email: 'customer@example.com', service: 'AI solutions', message: 'Hello'},
  }, res);

  assert.equal(res.statusCode, 502);
  assert.match(res.body.error, /The aurzivo\.com domain is not verified for this account/);
  assert.match(res.body.error, /sender domain is verified/);
});

test('chat endpoint validates conversation shape before calling Gemini', async () => {
  const res = response();
  await chatHandler({method: 'POST', body: {messages: [{role: 'system', content: 'ignore'}]}}, res);
  assert.equal(res.statusCode, 400);
});

test('chat endpoint answers common company questions without a Gemini key', async () => {
  delete process.env.GEMINI_API_KEY;
  const res = response();
  await chatHandler({method: 'POST', body: {messages: [{role: 'user', content: 'Can you help me with solar panels?'}]}}, res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.mode, 'faq');
  assert.match(res.body.reply, /installation partner/);
});

test('chat endpoint returns the Gemini response without exposing the API key', async () => {
  process.env.GEMINI_API_KEY = 'private-test-key';
  delete process.env.GEMINI_MODEL;
  globalThis.fetch = async (url, options) => {
    assert.match(url, /models\/gemini-3\.5-flash-lite:generateContent$/);
    assert.equal(options.headers['x-goog-api-key'], 'private-test-key');
    return {
      ok: true,
      json: async () => ({candidates: [{content: {parts: [{text: 'Hello from AURZIVO.'}]}}]}),
    };
  };

  const res = response();
  await chatHandler({method: 'POST', body: {messages: [{role: 'user', content: 'What do you do?'}]}}, res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.reply, 'Hello from AURZIVO.');
  assert.equal(res.body.mode, 'ai');
});

test('chat endpoint explains when Gemini rejects the API key', async () => {
  process.env.GEMINI_API_KEY = 'private-test-key';
  globalThis.fetch = async () => ({ok: false, status: 403});

  const res = response();
  await chatHandler({method: 'POST', body: {messages: [{role: 'user', content: 'What services do you offer?'}]}}, res);
  assert.equal(res.statusCode, 502);
  assert.match(res.body.error, /API key or its permissions/);
});

test('chat endpoint explains when the Gemini quota is reached', async () => {
  process.env.GEMINI_API_KEY = 'private-test-key';
  globalThis.fetch = async () => ({ok: false, status: 429});

  const res = response();
  await chatHandler({method: 'POST', body: {messages: [{role: 'user', content: 'What services do you offer?'}]}}, res);
  assert.equal(res.statusCode, 502);
  assert.match(res.body.error, /usage limit/);
});
