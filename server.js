import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(__dirname, 'dist');
const port = Number(process.env.PORT) || 3000;
const host = '0.0.0.0';

const app = express();

app.use(
  express.static(dist, {
    index: ['index.html'],
    extensions: ['html'],
  })
);

/** Directory-style wiki URLs: /wiki/topic/ → dist/wiki/topic/index.html */
app.get('*', (req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return next();
  const normalized = req.path.endsWith('/') ? req.path : `${req.path}/`;
  const indexFile = path.join(dist, normalized, 'index.html');
  res.sendFile(indexFile, (err) => {
    if (err) next();
  });
});

app.listen(port, host, () => {
  console.log(`The Founder Domain Playbook listening on http://${host}:${port}`);
});
