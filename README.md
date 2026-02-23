# Network Showcase (Ngrok + Expo, Nginx Optional)

This is a small teaching project that shows one concept clearly:

- Use **ngrok** as the default for cross-device testing.
- Use **local auto mode** for quick same-network iteration.
- Use **nginx** only as optional advanced local-domain HTTPS demo.

No real OAuth provider is used. Auth endpoints are mocked only to demonstrate routing ideas.

## Project Layout

- `server-api/` tiny API service (`/health`, `/v1/items`)
- `server-auth/` tiny auth-like service (`/health`, `/oauth/start`, `/oauth/callback`)
- `mobile/` Expo app with connectivity dashboard
- `infra/nginx/` local-domain nginx config
- `infra/tunnel/` ngrok scripts + docs

## One-Time Install

From `network-showcase/`:

```bash
npm run install:root
npm run install:api
npm run install:auth
npm run install:mobile
```

## Mode Setup

### Tunnel mode (recommended for phones/public Wi-Fi)

```bash
npm run tunnel:start
npm run mode:tunnel
```

`mode:tunnel` pulls current ngrok URLs and writes them into `.env.local` files.

### Local mode (best for quick same-network iteration)

```bash
npm run mode:local
```

For mobile in local mode, `.env.local` now uses `auto` so Expo infers your laptop IP and calls:

- `http://<laptop-ip>:5101`
- `http://<laptop-ip>:5102`

This works on phone when laptop and phone can reach each other on the same network.

## Run Everything Separately

Open **3 terminals** from `network-showcase/`.

### Terminal 1: API server

```bash
npm run dev:api
```

Expected log:

```text
[network-showcase][api] listening on http://localhost:5101
```

### Terminal 2: Auth server

```bash
npm run dev:auth
```

Expected log:

```text
[network-showcase][auth] listening on http://localhost:5102
```

### Terminal 3: Expo app

```bash
npm run dev:mobile
```

In Expo terminal:

- press `w` for web
- press `i` for iOS simulator
- press `a` for Android emulator
- or scan QR with Expo Go

## Verify Services Quickly

From a fourth terminal:

```bash
curl http://localhost:5101/health
curl http://localhost:5102/health
```

## Optional Nginx Local Domain Demo

If you want to test through local domains (`api.showcase.local`, `auth.showcase.local`), follow:

```bash
cat infra/nginx/README.md
```

## Stop Tunnel Mode / Return to Local

```bash
npm run tunnel:stop
npm run mode:local
```

## Commands Reference

- `npm run install:root`
- `npm run install:api`
- `npm run install:auth`
- `npm run install:mobile`
- `npm run dev:api`
- `npm run dev:auth`
- `npm run dev:mobile`
- `npm run mode:local`
- `npm run mode:tunnel`
- `npm run tunnel:start`
- `npm run tunnel:stop`
- `npm run tunnel:print-env`

## Troubleshooting

- Expo loads forever on phone:
  - Make sure both servers are running first (`dev:api`, `dev:auth`).
  - In the app, verify displayed API/AUTH URLs are reachable addresses (not stale values).
  - Try tunnel mode (`npm run tunnel:start` + `npm run mode:tunnel`).
  - In Expo terminal, run with tunnel option if needed: `npm --prefix mobile run start -- --tunnel -c`
- Local domains (`*.showcase.local`) work for nginx demo on laptop, but phones usually cannot resolve/trust them without extra device DNS/cert setup.
- No QR or key controls in Expo:
  - Run Expo in its own terminal using `npm run dev:mobile`.
- `mode:tunnel` fails:
  - Start ngrok first with `npm run tunnel:start`.
- TLS/cert issues in local domain mode:
  - Follow `infra/nginx/README.md` mkcert + DNS steps exactly.
- About `.env.local.bak.*` files:
  - Backups are off by default now.
  - Enable only if you want: `SHOWCASE_ENV_BACKUP=1 npm run mode:local`
