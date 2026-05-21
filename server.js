import express from 'express';
import path from 'path';
import { existsSync, readdirSync } from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(__dirname, 'dist');
const indexHtml = path.join(dist, 'index.html');
const port = Number(process.env.PORT) || 3000;
const host = '0.0.0.0';

if (!existsSync(indexHtml)) {
  console.error('[startup] FATAL: dist/index.html is missing.');
  console.error('[startup] cwd:', process.cwd());
  try {
    console.error('[startup] dist contents:', readdirSync(dist));
  } catch {
    console.error('[startup] dist folder missing entirely');
  }
  process.exit(1);
}

const app = express();

/** Railway / proxy health probes */
app.all('/health', (_req, res) => {
  res.status(200).type('text/plain').send('ok');
});

app.use(express.static(dist, { index: false, fallthrough: true }));

app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    if (req.path === '/' || req.path === '/health') {
      res.status(200).end();
      return;
    }
    res.status(405).end();
    return;
  }
  res.sendFile(indexHtml, (err) => {
    if (err) next(err);
  });
});

app.use((err, _req, res, _next) => {
  console.error('[request]', err);
  res.status(500).type('text/plain').send('Server error');
});

app.listen(port, host, () => {
  console.log(`[startup] The Founder Domain Playbook on http://${host}:${port}`);
  console.log(`[startup] Serving ${indexHtml}`);
});
