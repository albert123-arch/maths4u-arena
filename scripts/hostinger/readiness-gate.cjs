const retrySeconds = 5;
const startingHtml = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow,noarchive"><meta http-equiv="refresh" content="5"><title>Maths4U is starting</title><style>body{margin:0;background:#f5f7fc;color:#15243e;font:18px/1.6 system-ui,sans-serif}main{max-width:36rem;margin:12vh auto;padding:2rem}h1{font-size:1.7rem}a{color:#2454d9}</style></head><body><main><h1>Maths4U is starting</h1><p>This usually takes a few seconds. This page will try again automatically.</p><p><a href="">Reload now</a></p></main></body></html>';

function unavailable(request, response) {
  if (response.destroyed || response.writableEnded) return;
  const html = (request.method === 'GET' || request.method === 'HEAD')
    && !/^\/api(?:\/|$)/.test((request.url || '/').split('?')[0])
    && /(?:^|[,;\s])text\/html(?:[,;\s]|$)/i.test(request.headers.accept || '');
  const body = html ? startingHtml : '{"status":"starting"}';
  const headers = {
    'Content-Type': html ? 'text/html; charset=utf-8' : 'application/json',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
    'Retry-After': String(retrySeconds),
    'X-Robots-Tag': 'noindex, nofollow, noarchive',
    Vary: 'Accept',
    Connection: 'close',
  };
  if (html) headers['Content-Security-Policy'] = "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
  response.writeHead(503, headers);
  response.end(request.method === 'HEAD' ? undefined : body);
}

/** Hold a bounded number of safe page requests while the real readiness checks run. */
function createReadinessGate({ waitMs = 20000, maxPending = 64 } = {}) {
  if (!Number.isSafeInteger(waitMs) || waitMs < 1 || waitMs > 30000
      || !Number.isSafeInteger(maxPending) || maxPending < 1 || maxPending > 128) throw new Error('INVALID_READINESS_LIMIT');
  let handler;
  let failed = false;
  const pending = new Set();
  function release(entry) {
    clearTimeout(entry.timer);
    entry.response.off('close', entry.onClose);
    pending.delete(entry);
  }
  function dispatch(request, response) {
    if (response.destroyed || response.writableEnded) return;
    // Catch synchronous throws as well as promise rejections from the request handler.
    Promise.resolve().then(() => handler(request, response)).catch(() => {
      if (response.destroyed || response.writableEnded) return;
      if (response.headersSent) { response.destroy(); return; }
      response.writeHead(500, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
      response.end('{"error":"INTERNAL_ERROR"}');
    });
  }
  return {
    handle(request, response) {
      if (failed) { unavailable(request, response); return; }
      if (handler) { dispatch(request, response); return; }
      const safePage = (request.method === 'GET' || request.method === 'HEAD')
        && !/^\/api(?:\/|$)/.test((request.url || '/').split('?')[0]);
      // Probes and writes must still fail closed immediately; never replay a POST.
      if (!safePage || pending.size >= maxPending) { unavailable(request, response); return; }
      const entry = { request, response, timer: undefined, onClose: undefined };
      entry.onClose = () => release(entry);
      response.once('close', entry.onClose);
      pending.add(entry);
      entry.timer = setTimeout(() => { release(entry); unavailable(request, response); }, waitMs);
      entry.timer.unref();
    },
    ready(nextHandler) {
      if (failed || handler || typeof nextHandler !== 'function') throw new Error('INVALID_READINESS_TRANSITION');
      handler = nextHandler;
      for (const entry of pending) { release(entry); dispatch(entry.request, entry.response); }
    },
    fail() {
      failed = true;
      for (const entry of pending) { release(entry); unavailable(entry.request, entry.response); }
    },
    get pendingCount() { return pending.size; },
  };
}
module.exports = { createReadinessGate };
