import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const DIST_DIR = path.resolve(__dirname, 'dist');

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=()'
  );
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
  next();
});

app.use(
  express.static(DIST_DIR, {
    extensions: ['html'],
    maxAge: '1d',
  })
);

app.use((_req, res) => {
  const notFoundFile = path.join(DIST_DIR, '404.html');
  res.status(404).sendFile(notFoundFile, (err) => {
    if (err) {
      res.status(404).type('text/plain').send('Not Found');
    }
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`PharmaNotes Astro server listening on http://0.0.0.0:${PORT}`);
});
