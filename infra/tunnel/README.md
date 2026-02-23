# Ngrok Tunnel Mode (Simple Explanation)

Ngrok creates public URLs that forward to your local servers.

Use this when public/guest Wi-Fi blocks phone -> laptop traffic.

## Why this helps

If your phone cannot reach `*.showcase.local`, tunnel mode gives internet URLs your phone can always reach.

## One-time setup

1. Create ngrok account: `https://dashboard.ngrok.com/signup`
2. Install ngrok CLI: `https://ngrok.com/download`
3. Copy your token from: `https://dashboard.ngrok.com/get-started/your-authtoken`
4. Add your ngrok account token:

```bash
ngrok config add-authtoken <YOUR_NGROK_AUTHTOKEN>
```

This is an ngrok token only, not a GitHub personal access token.

## Run tunnel mode

From `network-showcase/`:

```bash
npm run tunnel:start
npm run mode:tunnel
```

`mode:tunnel` reads live ngrok URLs and writes them into `.env.local` files.
No manual script creation is required; scripts are already in `infra/tunnel/scripts/`.

## Stop tunnel mode

```bash
npm run tunnel:stop
npm run mode:local
```

Optional: if you want env backup files during mode switches:

```bash
SHOWCASE_ENV_BACKUP=1 npm run mode:local
```
