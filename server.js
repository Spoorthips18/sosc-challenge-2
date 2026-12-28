import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  GeminiError,
  explainWithGemini,
  resolveGeminiConfig,
  validateExplainPayload,
} from './src/gemini.js';

export const DEFAULT_HOST = '127.0.0.1';
export const MAX_REQUEST_BODY_BYTES = 16 * 1024;
export const MAX_CONCURRENT_AI_REQUESTS = 2;

const projectRoot = resolve(fileURLToPath(new URL('.', import.meta.url)));
const LOOPBACK_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]', '::1']);

const PUBLIC_FILES = new Map([
  ['/', 'index.html'],
  ['/index.html', 'index.html'],
  ['/styles.css', 'styles.css'],
  ['/src/app.js', 'src/app.js'],
  ['/src/analyzer.js', 'src/analyzer.js'],
]);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
};

class HttpError extends Error {
  constructor(status, code, message) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
    this.code = code;
  }
}

export function parseEnvText(text) {
  const env = {};
  if (typeof text !== 'string') return env;

  for (const rawLine of text.replace(/^\uFEFF/, '').split(/\r?\n/)) {
    let line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    if (line.startsWith('export ')) line = line.slice(7).trim();

    const equalsIndex = line.indexOf('=');
    if (equalsIndex <= 0) continue;

    const key = line.slice(0, equalsIndex).trim();
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(key)) continue;

    let value = line.slice(equalsIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    } else {
      const commentIndex = value.indexOf(' #');
      if (commentIndex >= 0) value = value.slice(0, commentIndex).trim();
    }
    env[key] = value;
  }
  return env;
}

function loadRuntimeEnv() {
  let fileEnv = {};
  try {
    fileEnv = parseEnvText(readFileSync(resolve(projectRoot, '.env'), 'utf8'));
  } catch {
    /* .env is optional; the offline app works without it */
  }
  return { ...fileEnv, ...process.env };
}

function sendText(res, status, text, extraHeaders = {}) {
  const body = Buffer.from(text, 'utf8');
  res.writeHead(status, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Length': body.length,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...extraHeaders,
  });
  res.end(body);
}

function sendJson(res, status, payload, extraHeaders = {}) {
  const body = Buffer.from(JSON.stringify(payload), 'utf8');
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': body.length,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    ...extraHeaders,
  });
  res.end(body);
}

function getPathname(requestUrl) {
  try {
    return new URL(requestUrl || '/', 'http://localhost').pathname;
  } catch {
    return null;
  }
}

function assertLocalHost(req) {
  const hostHeader = req.headers.host;
  if (!hostHeader || /[\s/\\]/.test(hostHeader)) {
    throw new HttpError(403, 'FORBIDDEN', 'Forbidden');
  }

  let hostUrl;
  try {
    hostUrl = new URL(`http://${hostHeader}`);
  } catch {
    throw new HttpError(403, 'FORBIDDEN', 'Forbidden');
  }

  const localPort = req.socket.localPort;
  const hostPort = hostUrl.port || '80';
  if (
    !LOOPBACK_HOSTS.has(hostUrl.hostname) ||
    hostUrl.username ||
    hostUrl.password ||
    String(localPort) !== hostPort
  ) {
    throw new HttpError(403, 'FORBIDDEN', 'Forbidden');
  }
  return hostUrl;
}

function assertAllowedApiOrigin(req, hostUrl) {
  const secFetchSite = req.headers['sec-fetch-site'];
  if (
    typeof secFetchSite === 'string' &&
    secFetchSite.toLowerCase() !== 'same-origin'
  ) {
    throw new HttpError(403, 'FORBIDDEN', 'Cross-origin requests are not allowed.');
  }

  const origin = req.headers.origin;
  if (origin === undefined) return;
  if (typeof origin !== 'string' || origin === 'null') {
    throw new HttpError(403, 'FORBIDDEN', 'Cross-origin requests are not allowed.');
  }

  let originUrl;
  try {
    originUrl = new URL(origin);
  } catch {
    throw new HttpError(403, 'FORBIDDEN', 'Cross-origin requests are not allowed.');
  }

  if (
    originUrl.protocol !== 'http:' ||
    originUrl.username ||
    originUrl.password ||
    originUrl.host !== hostUrl.host
  ) {
    throw new HttpError(403, 'FORBIDDEN', 'Cross-origin requests are not allowed.');
  }
}

function readJsonBody(req, maxBytes) {
  return new Promise((resolveBody, rejectBody) => {
    let done = false;
    let total = 0;
    const chunks = [];

    const fail = (error) => {
      if (done) return;
      done = true;
      rejectBody(error);
    };

    const declaredLength = Number(req.headers['content-length']);
    if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
      req.resume();
      fail(new HttpError(413, 'PAYLOAD_TOO_LARGE', 'Request body is too large.'));
      return;
    }

    req.on('data', (chunk) => {
      if (done) return;
      total += chunk.length;
      if (total > maxBytes) {
        fail(new HttpError(413, 'PAYLOAD_TOO_LARGE', 'Request body is too large.'));
        req.resume();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (done) return;
      done = true;
      const raw = Buffer.concat(chunks).toString('utf8');
      if (!raw.trim()) {
        rejectBody(new HttpError(400, 'INVALID_REQUEST', 'Request body must be valid JSON.'));
        return;
      }
      try {
        resolveBody(JSON.parse(raw));
      } catch {
        rejectBody(new HttpError(400, 'INVALID_REQUEST', 'Request body must be valid JSON.'));
      }
    });

    req.on('error', () => {
      fail(new HttpError(400, 'INVALID_REQUEST', 'Could not read the request body.'));
    });
    req.on('aborted', () => {
      fail(new HttpError(400, 'INVALID_REQUEST', 'Request was cancelled.'));
    });
  });
}

async function serveStatic(req, res, pathname, rootDir) {
  const relativePath = PUBLIC_FILES.get(pathname);
  if (!relativePath) {
    sendText(res, 404, 'Not found');
    return;
  }

  const filePath = resolve(rootDir, relativePath);
  let data;
  try {
    data = await readFile(filePath);
  } catch {
    sendText(res, 404, 'Not found');
    return;
  }

  res.writeHead(200, {
    'Content-Type': MIME_TYPES[extname(filePath).toLowerCase()] || 'application/octet-stream',
    'Content-Length': data.length,
    'Cache-Control': 'no-cache',
    'X-Content-Type-Options': 'nosniff',
  });
  if (req.method === 'HEAD') res.end();
  else res.end(data);
}

export function createPlainPrServer({
  rootDir = projectRoot,
  env = {},
  fetchImpl = globalThis.fetch,
  geminiTimeoutMs = 15000,
  maxConcurrentAi = MAX_CONCURRENT_AI_REQUESTS,
  maxBodyBytes = MAX_REQUEST_BODY_BYTES,
} = {}) {
  let activeAiRequests = 0;

  const handleExplain = async (req, res, hostUrl) => {
    if (req.method !== 'POST') {
      sendJson(res, 405, {
        error: { code: 'METHOD_NOT_ALLOWED', message: 'Use POST for this endpoint.' },
      }, { Allow: 'POST' });
      return;
    }

    assertAllowedApiOrigin(req, hostUrl);

    const config = resolveGeminiConfig(env);
    if (!config.configured) {
      throw new GeminiError('AI_NOT_CONFIGURED', 503);
    }

    const contentType = String(req.headers['content-type'] || '')
      .split(';')[0]
      .trim()
      .toLowerCase();
    if (contentType !== 'application/json') {
      throw new HttpError(
        415,
        'UNSUPPORTED_MEDIA_TYPE',
        'Requests to this endpoint must use application/json.',
      );
    }

    const body = await readJsonBody(req, maxBodyBytes);
    const payload = validateExplainPayload(body);

    if (activeAiRequests >= maxConcurrentAi) {
      throw new GeminiError('AI_BUSY', 429);
    }

    activeAiRequests += 1;
    try {
      const result = await explainWithGemini({
        feedback: payload.feedback,
        explanation: payload.explanation,
        env,
        fetchImpl,
        timeoutMs: geminiTimeoutMs,
      });
      sendJson(res, 200, result);
    } finally {
      activeAiRequests -= 1;
    }
  };

  return createServer(async (req, res) => {
    try {
      const hostUrl = assertLocalHost(req);
      const pathname = getPathname(req.url);
      if (pathname === null) {
        sendText(res, 400, 'Bad request');
        return;
      }

      if (pathname === '/api/explain') {
        await handleExplain(req, res, hostUrl);
        return;
      }

      if (req.method !== 'GET' && req.method !== 'HEAD') {
        sendText(res, 405, 'Method not allowed', { Allow: 'GET, HEAD' });
        return;
      }

      await serveStatic(req, res, pathname, rootDir);
    } catch (error) {
      if (res.headersSent) {
        res.end();
        return;
      }
      if (error instanceof GeminiError) {
        sendJson(res, error.status, {
          error: { code: error.code, message: error.message },
        });
        return;
      }
      if (error instanceof HttpError) {
        sendJson(res, error.status, {
          error: { code: error.code, message: error.message },
        });
        return;
      }
      sendJson(res, 500, {
        error: { code: 'INTERNAL_ERROR', message: 'Something went wrong on the local server.' },
      });
    }
  });
}

const isMainModule =
  Boolean(process.argv[1]) && resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMainModule) {
  const env = loadRuntimeEnv();
  const server = createPlainPrServer({ env });
  const configuredPort = Number(process.env.PORT);
  const port = Number.isInteger(configuredPort) && configuredPort > 0 ? configuredPort : 5173;

  server.listen(port, DEFAULT_HOST, () => {
    console.log(`PlainPR is running at http://localhost:${port}`);
  });
}
