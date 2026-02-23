import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env.local') });

const app = express();
const port = Number(process.env.API_PORT || 5101);
const mode = process.env.SHOWCASE_MODE || 'local';

app.use(cors());
app.use(express.json());
app.use((req, _res, next) => {
  const now = new Date().toISOString();
  console.log(`[network-showcase][api][${now}] ${req.method} ${req.originalUrl}`);
  next();
});

app.get('/health', (_req, res) => {
  res.json({
    service: 'api',
    status: 'ok',
    modeHint: mode,
    timestamp: new Date().toISOString(),
  });
});

app.get('/v1/items', (req, res) => {
  res.json({
    service: 'api',
    status: 'ok',
    modeHint: mode,
    items: [
      { id: '1', name: 'Nginx routes local domain to API' },
      { id: '2', name: 'Ngrok exposes API for restricted networks' },
      { id: '3', name: 'Expo app reads environment-specific base URLs' },
    ],
    request: {
      host: req.headers.host,
      userAgent: req.headers['user-agent'] || 'unknown',
      url: req.originalUrl,
    },
    timestamp: new Date().toISOString(),
  });
});

app.listen(port, () => {
  console.log(`[network-showcase][api] listening on http://localhost:${port}`);
});
