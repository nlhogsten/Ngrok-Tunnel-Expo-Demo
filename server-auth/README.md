# Server Auth

Tiny Express auth-like service used to demonstrate OAuth routing concepts without a real provider.

## What it demonstrates

- A separate auth service from the API service.
- Mock OAuth start/callback endpoints.
- Request logging in terminal to confirm calls from mobile.

## Endpoints

- `GET /health`
- `GET /oauth/start?redirectTo=showcase://oauth-callback`
- `GET /oauth/callback?mock_token=...&redirectTo=...`

## Run

From `network-showcase/`:

```bash
npm run dev:auth
```

Expected startup log:

```text
[network-showcase][auth] listening on http://localhost:5102
```

Expected request log example:

```text
[network-showcase][auth][2026-02-23T05:00:00.000Z] GET /oauth/start?redirectTo=...
```

## Env file used

This server reads root env from:

- `../.env.local`

Main values:

- `AUTH_PORT` (default `5102`)
- `SHOWCASE_MODE` (`local` or `tunnel`)

## Quick test

```bash
curl http://localhost:5102/health
curl "http://localhost:5102/oauth/start?redirectTo=showcase://oauth-callback"
```
