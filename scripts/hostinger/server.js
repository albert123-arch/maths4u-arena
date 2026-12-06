/* eslint-disable @typescript-eslint/no-require-imports -- Hostinger loads this CommonJS entrypoint directly. */
const http = require('node:http');
const path = require('node:path');
const { createReadinessGate } = require('./readiness-gate.cjs');
const readiness = createReadinessGate();
let server;

function fail(error) {
  const message = error instanceof Error && error.message.startsWith('[Maths4U] Startup stopped at ')
    ? error.message : '[Maths4U] Startup failed; verify the complete build and private configuration.';
  console.error(message);
  process.exitCode = 1;
  readiness.fail();
  server?.close();
  setTimeout(() => { server?.closeAllConnections(); process.exit(1); }, 1000).unref();
}

async function start() {
  process.chdir(__dirname);
  const portText = process.env.PORT || '3000';
  if (process.env.MATHS4U_ENV !== 'production' || !/^\d+$/.test(portText) || Number(portText) < 1 || Number(portText) > 65535) throw new Error();
  process.env.NODE_ENV = 'production';
  const port = Number(portText);
  server = http.createServer(readiness.handle);
  server.on('error', fail);
  // Listen before loading Prisma/Next or awaiting MySQL. No route, including
  // health/auth, is delegated until both database and Next preparation pass.
  // Safe page requests wait briefly, avoiding a cold-start error for the first visitor.
  server.listen(port, '0.0.0.0');
  console.log('[Maths4U] HTTP readiness gate listening; page requests wait for startup, APIs stay gated.');
  const { prepareRuntime } = await import('./runtime/setup.cjs');
  await prepareRuntime(path.resolve(__dirname));
  const prepareNext = require('./next-server.cjs');
  readiness.ready(await prepareNext(server, port));
  console.log('[Maths4U] Application ready; database and administrator preparation completed.');
}
void start().catch(fail);
