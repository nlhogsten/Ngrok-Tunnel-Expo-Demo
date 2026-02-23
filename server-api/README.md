# Server API

Tiny Express API used by the showcase mobile app.

## What it demonstrates

- Basic service endpoint for connectivity checks.
- Request logging in terminal so you can see traffic from mobile.
- Environment-driven mode hint (`local` vs `tunnel`).

## Endpoints

- `GET /health`
- `GET /v1/items`

## Run

From `network-showcase/`:

```bash
npm run dev:api
```

Expected startup log:

```text
[network-showcase][api] listening on http://localhost:5101
```

Expected request log example when mobile taps a button:

```text
[network-showcase][api][2026-02-23T05:00:00.000Z] GET /health
```

## Env file used

This server reads root env from:

- `../.env.local`

Main values:

- `API_PORT` (default `5101`)
- `SHOWCASE_MODE` (`local` or `tunnel`)

## Quick test

```bash
curl http://localhost:5101/health
curl http://localhost:5101/v1/items
```
