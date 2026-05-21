import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(__dirname, 'dist');
const port = Number(process.env.PORT) || 3000;
const host = '0.0.0.0';

const app = express();

app.use(express.static(dist, { index: 'index.html' }));

/** React app client-side routes (/wiki/..., etc.) */
app.get('*', (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.status(405).end();
    return;
  }
  res.sendFile(path.join(dist, 'index.html'));
});

app.listen(port, host, () => {
  console.log(`The Founder Domain Playbook listening on http://${host}:${port}`);
});
