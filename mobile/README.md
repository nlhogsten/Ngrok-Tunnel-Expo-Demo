# Mobile App (Expo)

Simple Expo app that calls the showcase API/Auth services and displays responses.

## What it demonstrates

- API base URL switching between local and tunnel modes.
- Connectivity checks with clear success/error payloads.
- Mock OAuth-start call to auth service.

## Buttons

- `Ping API Health` -> `GET /health` on API server
- `Fetch API Items` -> `GET /v1/items` on API server
- `Ping Auth Health` -> `GET /health` on Auth server
- `Start Mock OAuth` -> `GET /oauth/start` on Auth server

## Run

From `network-showcase/`:

```bash
npm run dev:mobile
```

Then open via:

- iOS simulator (`i`)
- Android emulator (`a`)
- web (`w`)
- Expo Go QR scan

## How `auto` works

In local mode this app uses:

```env
EXPO_PUBLIC_API_BASE_URL=auto
EXPO_PUBLIC_AUTH_BASE_URL=auto
```

`auto` means:

- Read Expo host URI (the laptop IP Expo is serving from).
- Build API URLs as `http://<expo-host-ip>:5101` and `http://<expo-host-ip>:5102`.
- This avoids hardcoding local IPs manually.

So if Expo runs on `192.168.1.25`, app calls:

- `http://192.168.1.25:5101`
- `http://192.168.1.25:5102`

## Why this differs from nginx + mkcert

- `auto` mode is direct HTTP to server ports for easy local development.
- nginx+mkcert mode is for custom HTTPS domains like `https://api.showcase.local`.
- Phones usually cannot use your laptop-only `.local` DNS/certs unless configured on the phone too.

Use nginx+mkcert when you specifically need local HTTPS/domain behavior. Use `auto` for the fastest "just make mobile talk to local servers" flow.

## Tunnel mode

For public/restricted Wi-Fi, use ngrok so phone does not need direct LAN reachability:

```bash
npm run tunnel:start
npm run mode:tunnel
```

This replaces mobile env values with ngrok HTTPS URLs.
