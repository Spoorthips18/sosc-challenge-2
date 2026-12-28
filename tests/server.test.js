import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createPlainPrServer, parseEnvText } from '../server.js';

const FAKE_KEY = 'test-fake-gemini-key-not-real';
const VALID_PAYLOAD = {
  feedback: 'Please add a unit test for the empty-input edge case.',
  explanation: 'The reviewer wants a test that covers empty input.',
};

function geminiBody(result) {
  return JSON.stringify({
    candidates: [
      {
        finishReason: 'STOP',
        content: { parts: [{ text: JSON.stringify(result) }] },
      },
    ],
  });
}

function mockResponse(text, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    body: null,
    text: async () => text,
  };
}

function successResponse(result = {
  explanation: 'This asks for a regression test for empty input.',
  example: 'Call the function with an empty string and assert the expected fallback.',
  nextSteps: ['Open the existing test file.', 'Add one focused empty-input test.'],
}) {
  return mockResponse(geminiBody(result));
}

function request(port, { method = 'GET', path = '/', headers = {}, body } = {}) {
  return new Promise((resolve, reject) => {
    const finalHeaders = { ...headers };
    let payload = null;
    if (body !== undefined) {
      payload = typeof body === 'string' ? body : JSON.stringify(body);
      const hasContentType = Object.keys(finalHeaders).some(
        (key) => key.toLowerCase() === 'content-type',
      );
      if (!hasContentType) finalHeaders['Content-Type'] = 'application/json';
      finalHeaders['Content-Length'] = Buffer.byteLength(payload);
    }

    const req = http.request(
      {
        hostname: '127.0.0.1',
        port,
        method,
        path,
        headers: finalHeaders,
      },
      (res) => {
        const chunks = [];
        res.on('data', (chunk) => chunks.push(chunk));
        res.on('end', () => {
          const text = Buffer.concat(chunks).toString('utf8');
          let json = null;
          try {
            json = JSON.parse(text);
          } catch {
            json = null;
          }
          resolve({ status: res.statusCode, headers: res.headers, text, json });
        });
      },
    );
    req.on('error', reject);
    if (payload !== null) req.write(payload);
    req.end();
  });
}

async function startServer(t, options = {}) {
  const server = createPlainPrServer({
    env: { GEMINI_API_KEY: FAKE_KEY },
    fetchImpl: async () => successResponse(),
    geminiTimeoutMs: 1000,
    ...options,
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  t.after(() => new Promise((resolve) => server.close(resolve)));
  return { server, port, base: `http://127.0.0.1:${port}` };
}

async function explain(port, overrides = {}) {
  return request(port, {
    method: 'POST',
    path: '/api/explain',
    body: VALID_PAYLOAD,
    ...overrides,
  });
}

test('static server serves only explicit public frontend files', async (t) => {
  const { port } = await startServer(t);
  const cases = [
    ['/', 'text/html'],
    ['/index.html', 'text/html'],
    ['/styles.css', 'text/css'],
    ['/src/app.js', 'text/javascript'],
    ['/src/analyzer.js', 'text/javascript'],
  ];

  for (const [path, contentType] of cases) {
    const res = await request(port, { path });
    assert.equal(res.status, 200, path);
    assert.match(res.headers['content-type'], new RegExp(contentType), path);
  }

  const head = await request(port, { method: 'HEAD', path: '/styles.css' });
  assert.equal(head.status, 200);
  assert.equal(head.text, '');

  const post = await request(port, { method: 'POST', path: '/' });
  assert.equal(post.status, 405);
});

test('static server rejects secret, private, server-side and test files', async (t) => {
  const { port } = await startServer(t);
  const blocked = [
    '/.env',
    '/.env.local',
    '/.env.production',
    '/.env.example',
    '/.git/config',
    '/.git/HEAD',
    '/src/gemini.js',
    '/server.js',
    '/package.json',
    '/tests/analyzer.test.js',
    '/tests/server.test.js',
    '/README.md',
    '/AI-LOG.md',
  ];

  for (const path of blocked) {
    const res = await request(port, { path });
    assert.equal(res.status, 404, path);
    assert.equal(res.text, 'Not found', path);
  }
});

test('static server blocks encoded, traversal and query variants of private paths', async (t) => {
  const { port } = await startServer(t);
  const blocked = [
    '/%2eenv',
    '/%2Eenv',
    '/%2eenv%2elocal',
    '/%2egit/config',
    '/%2Egit/HEAD',
    '/src%2fgemini.js',
    '/%73rc/gemini.js',
    '/%2e%2e/.env',
    '/..%2f.env',
    '/..%5c.env',
    '/src/../.env',
    '/%252e%252e%252f.env',
    '/.env?download=1',
    '/src/gemini.js?raw=1',
  ];

  for (const path of blocked) {
    const res = await request(port, { path });
    assert.equal(res.status, 404, path);
    assert.equal(res.text, 'Not found', path);
  }
});

test('POST /api/explain returns structured Gemini guidance without exposing the key', async (t) => {
  let captured = null;
  const { port } = await startServer(t, {
    fetchImpl: async (url, init) => {
      captured = { url, init };
      return successResponse();
    },
  });

  const res = await explain(port);
  assert.equal(res.status, 200);
  assert.deepEqual(res.json, {
    explanation: 'This asks for a regression test for empty input.',
    example: 'Call the function with an empty string and assert the expected fallback.',
    nextSteps: ['Open the existing test file.', 'Add one focused empty-input test.'],
  });
  assert.ok(!res.text.includes(FAKE_KEY));
  assert.equal(res.headers['access-control-allow-origin'], undefined);

  assert.equal(
    captured.url,
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent',
  );
  assert.ok(!captured.url.includes(FAKE_KEY));
  assert.equal(captured.init.method, 'POST');
  assert.equal(captured.init.headers['x-goog-api-key'], FAKE_KEY);

  const upstream = JSON.parse(captured.init.body);
  assert.match(upstream.systemInstruction.parts[0].text, /untrusted quoted data/i);
  assert.equal(upstream.contents[0].role, 'user');
  assert.match(upstream.contents[0].parts[0].text, /empty-input edge case/);
  assert.match(upstream.contents[0].parts[0].text, /test that covers empty input/);
  assert.equal(
    upstream.generationConfig.responseFormat.text.mimeType,
    'APPLICATION_JSON',
  );
  assert.deepEqual(
    upstream.generationConfig.responseFormat.text.schema.required,
    ['explanation', 'example', 'nextSteps'],
  );
});

test('GEMINI_MODEL overrides the default model after validation', async (t) => {
  let capturedUrl = '';
  const { port } = await startServer(t, {
    env: { GEMINI_API_KEY: FAKE_KEY, GEMINI_MODEL: 'gemini-3.8-flash' },
    fetchImpl: async (url) => {
      capturedUrl = url;
      return successResponse();
    },
  });

  const res = await explain(port);
  assert.equal(res.status, 200);
  assert.equal(
    capturedUrl,
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent',
  );
});

test('invalid payloads and unsupported request formats are rejected before Gemini', async (t) => {
  let calls = 0;
  const { port } = await startServer(t, {
    fetchImpl: async () => {
      calls += 1;
      return successResponse();
    },
  });

  const wrongMethod = await request(port, { method: 'GET', path: '/api/explain' });
  assert.equal(wrongMethod.status, 405);

  const wrongType = await explain(port, {
    headers: { 'Content-Type': 'text/plain' },
    body: JSON.stringify(VALID_PAYLOAD),
  });
  assert.equal(wrongType.status, 415);
  assert.equal(wrongType.json.error.code, 'UNSUPPORTED_MEDIA_TYPE');

  const malformed = await explain(port, { body: '{"feedback":' });
  assert.equal(malformed.status, 400);
  assert.equal(malformed.json.error.code, 'INVALID_REQUEST');

  const invalidBodies = [
    {},
    { feedback: 'Only feedback' },
    { explanation: 'Only explanation' },
    { feedback: '   ', explanation: 'Text' },
    { feedback: 123, explanation: 'Text' },
    { feedback: 'Text', explanation: 'Text', extra: 'not allowed' },
    [],
  ];
  for (const body of invalidBodies) {
    const res = await request(port, {
      method: 'POST',
      path: '/api/explain',
      body,
    });
    assert.equal(res.status, 400);
    assert.equal(res.json.error.code, 'INVALID_REQUEST');
  }

  const tooLarge = await explain(port, {
    body: { feedback: 'a'.repeat(4001), explanation: 'Valid explanation' },
  });
  assert.equal(tooLarge.status, 413);
  assert.equal(tooLarge.json.error.code, 'PAYLOAD_TOO_LARGE');

  const oversizedBody = await explain(port, { body: 'x'.repeat(17000) });
  assert.equal(oversizedBody.status, 413);
  assert.equal(oversizedBody.json.error.code, 'PAYLOAD_TOO_LARGE');

  assert.equal(calls, 0);
});

test('missing API key and invalid model configuration return a safe 503', async (t) => {
  let calls = 0;
  const fetchImpl = async () => {
    calls += 1;
    return successResponse();
  };

  const missingKey = await startServer(t, { env: {}, fetchImpl });
  const missingRes = await explain(missingKey.port);
  assert.equal(missingRes.status, 503);
  assert.equal(missingRes.json.error.code, 'AI_NOT_CONFIGURED');
  assert.match(missingRes.json.error.message, /GEMINI_API_KEY/);

  const invalidModel = await startServer(t, {
    env: { GEMINI_API_KEY: FAKE_KEY, GEMINI_MODEL: '../bad/model' },
    fetchImpl,
  });
  const invalidRes = await explain(invalidModel.port);
  assert.equal(invalidRes.status, 503);
  assert.equal(invalidRes.json.error.code, 'AI_NOT_CONFIGURED');
  assert.equal(calls, 0);
});

test('invalid API key responses are mapped safely without forwarding upstream bodies', async (t) => {
  for (const status of [401, 403]) {
    const { port } = await startServer(t, {
      fetchImpl: async () =>
        mockResponse(`upstream rejected secret ${FAKE_KEY}`, status),
    });
    const res = await explain(port);
    assert.equal(res.status, 502);
    assert.equal(res.json.error.code, 'AI_AUTH_FAILED');
    assert.ok(!res.text.includes(FAKE_KEY));
    assert.ok(!res.text.includes('upstream rejected'));
  }
});

test('rate limits and upstream failures return friendly errors', async (t) => {
  const rateLimited = await startServer(t, {
    fetchImpl: async () => mockResponse('quota exceeded', 429),
  });
  const rateRes = await explain(rateLimited.port);
  assert.equal(rateRes.status, 429);
  assert.equal(rateRes.json.error.code, 'AI_RATE_LIMITED');
  assert.match(rateRes.json.error.message, /rate limit/i);

  const serverError = await startServer(t, {
    fetchImpl: async () => mockResponse('internal secret details', 500),
  });
  const errorRes = await explain(serverError.port);
  assert.equal(errorRes.status, 502);
  assert.equal(errorRes.json.error.code, 'AI_UPSTREAM_ERROR');
  assert.ok(!errorRes.text.includes('internal secret details'));

  const missingModel = await startServer(t, {
    fetchImpl: async () => mockResponse('not found', 404),
  });
  const missingRes = await explain(missingModel.port);
  assert.equal(missingRes.status, 502);
  assert.equal(missingRes.json.error.code, 'AI_MODEL_UNAVAILABLE');
});

test('network failures and timeouts are handled gracefully', async (t) => {
  const network = await startServer(t, {
    fetchImpl: async () => {
      throw new TypeError('fetch failed');
    },
  });
  const networkRes = await explain(network.port);
  assert.equal(networkRes.status, 503);
  assert.equal(networkRes.json.error.code, 'AI_UNAVAILABLE');
  assert.match(networkRes.json.error.message, /internet connection/i);

  const timeout = await startServer(t, {
    geminiTimeoutMs: 25,
    fetchImpl: async (url, init) =>
      new Promise((resolve, reject) => {
        init.signal.addEventListener(
          'abort',
          () => {
            const error = new Error('aborted');
            error.name = 'AbortError';
            reject(error);
          },
          { once: true },
        );
      }),
  });
  const timeoutRes = await explain(timeout.port);
  assert.equal(timeoutRes.status, 504);
  assert.equal(timeoutRes.json.error.code, 'AI_TIMEOUT');
});

test('malformed, blocked and oversized Gemini responses are rejected', async (t) => {
  const responses = [
    {
      expected: 'AI_MALFORMED_RESPONSE',
      response: mockResponse('not json'),
    },
    {
      expected: 'AI_MALFORMED_RESPONSE',
      response: mockResponse(JSON.stringify({ candidates: [] })),
    },
    {
      expected: 'AI_BLOCKED',
      response: mockResponse(JSON.stringify({ promptFeedback: { blockReason: 'SAFETY' } })),
    },
    {
      expected: 'AI_MALFORMED_RESPONSE',
      response: mockResponse(
        JSON.stringify({
          candidates: [
            {
              finishReason: 'STOP',
              content: { parts: [{ text: JSON.stringify({ explanation: 'Missing fields' }) }] },
            },
          ],
        }),
      ),
    },
    {
      expected: 'AI_MALFORMED_RESPONSE',
      response: mockResponse('x'.repeat(300 * 1024)),
    },
  ];

  for (const item of responses) {
    const { port } = await startServer(t, {
      fetchImpl: async () => item.response,
    });
    const res = await explain(port);
    assert.equal(res.status, 502, item.expected);
    assert.equal(res.json.error.code, item.expected);
  }
});

test('concurrent Gemini requests beyond the limit are rejected as busy', async (t) => {
  let releaseFirst;
  let calls = 0;
  const firstPending = new Promise((resolve) => {
    releaseFirst = resolve;
  });

  const { port } = await startServer(t, {
    maxConcurrentAi: 1,
    fetchImpl: async () => {
      calls += 1;
      await firstPending;
      return successResponse();
    },
  });

  const firstRequest = explain(port);
  while (calls === 0) {
    await new Promise((resolve) => setTimeout(resolve, 5));
  }

  const busyRes = await explain(port);
  assert.equal(busyRes.status, 429);
  assert.equal(busyRes.json.error.code, 'AI_BUSY');

  releaseFirst();
  const firstRes = await firstRequest;
  assert.equal(firstRes.status, 200);
});

test('cross-origin browser requests and permissive CORS are rejected', async (t) => {
  let calls = 0;
  const { port, base } = await startServer(t, {
    fetchImpl: async () => {
      calls += 1;
      return successResponse();
    },
  });

  const evilOrigin = await explain(port, {
    headers: { Origin: 'http://evil.example' },
  });
  assert.equal(evilOrigin.status, 403);
  assert.equal(evilOrigin.json.error.code, 'FORBIDDEN');
  assert.equal(evilOrigin.headers['access-control-allow-origin'], undefined);

  const wrongPort = await explain(port, {
    headers: { Origin: `http://127.0.0.1:${port + 1}` },
  });
  assert.equal(wrongPort.status, 403);

  const crossSite = await explain(port, {
    headers: { 'Sec-Fetch-Site': 'cross-site' },
  });
  assert.equal(crossSite.status, 403);

  const preflight = await request(port, {
    method: 'OPTIONS',
    path: '/api/explain',
    headers: { Origin: 'http://evil.example' },
  });
  assert.equal(preflight.status, 405);
  assert.equal(preflight.headers['access-control-allow-origin'], undefined);

  const sameOrigin = await explain(port, {
    headers: { Origin: base, 'Sec-Fetch-Site': 'same-origin' },
  });
  assert.equal(sameOrigin.status, 200);
  assert.equal(calls, 1);
});

test('non-loopback Host headers are rejected', async (t) => {
  const { port } = await startServer(t);
  const res = await request(port, {
    path: '/',
    headers: { Host: 'evil.example' },
  });
  assert.equal(res.status, 403);
});

test('dotenv parser supports comments, quotes, exports and ignores invalid lines', () => {
  const parsed = parseEnvText(
    '\uFEFF# comment\nexport GEMINI_API_KEY="fake-key"\nGEMINI_MODEL=gemini-test # trailing\nBAD KEY=ignored\nEMPTY=\n',
  );
  assert.deepEqual(parsed, {
    GEMINI_API_KEY: 'fake-key',
    GEMINI_MODEL: 'gemini-test',
    EMPTY: '',
  });
});
