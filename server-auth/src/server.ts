import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env.local') });

const app = express();
const port = Number(process.env.AUTH_PORT || 5102);
const mode = process.env.SHOWCASE_MODE || 'local';

app.use(cors());
app.use(express.json());
app.use((req, _res, next) => {
  const now = new Date().toISOString();
  console.log(`[network-showcase][auth][${now}] ${req.method} ${req.originalUrl}`);
  next();
});

app.get('/health', (_req, res) => {
  res.json({
    service: 'auth',
    status: 'ok',
    modeHint: mode,
    timestamp: new Date().toISOString(),
  });
});

app.get('/oauth/start', (req, res) => {
  const redirectTo = (req.query.redirectTo as string) || 'showcase://oauth-callback';
  const callbackUrl = `/oauth/callback?mock_token=showcase-token-123&redirectTo=${encodeURIComponent(redirectTo)}`;

  res.json({
    service: 'auth',
    status: 'ok',
    modeHint: mode,
    explanation: 'This is a mock OAuth start endpoint for networking demonstration only.',
    nextUrl: callbackUrl,
    timestamp: new Date().toISOString(),
  });
});

app.get('/oauth/callback', (req, res) => {
  res.json({
    service: 'auth',
    status: 'ok',
    modeHint: mode,
    mockToken: req.query.mock_token || null,
    redirectTo: req.query.redirectTo || 'showcase://oauth-callback',
    note: 'In a real flow, the app would receive this via deep-link callback.',
    timestamp: new Date().toISOString(),
  });
});

app.listen(port, () => {
  console.log(`[network-showcase][auth] listening on http://localhost:${port}`);
});
