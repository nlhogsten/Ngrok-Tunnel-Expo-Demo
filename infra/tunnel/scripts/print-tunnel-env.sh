#!/usr/bin/env bash
set -euo pipefail

NGROK_API="http://127.0.0.1:4040/api/tunnels"

if ! curl -fsS "$NGROK_API" >/dev/null 2>&1; then
  echo "Cannot reach ngrok API at $NGROK_API"
  echo "Start ngrok first: npm run tunnel:start"
  exit 1
fi

JSON="$(curl -fsS "$NGROK_API")"

node -e '
const payload = JSON.parse(process.argv[1]);
const tunnels = Array.isArray(payload.tunnels) ? payload.tunnels : [];

function pick(name) {
  const list = tunnels.filter((t) => t.name === name && typeof t.public_url === "string");
  if (!list.length) return null;
  return list.find((t) => t.public_url.startsWith("https://")) || list[0];
}

const api = pick("api");
const auth = pick("auth");

if (!api || !auth) {
  console.error("Missing required ngrok tunnels named api and auth.");
  console.error("Active:", tunnels.map((t) => `${t.name}:${t.public_url}`).join(", "));
  process.exit(1);
}

const apiBase = api.public_url.replace(/\/$/, "");
const authBase = auth.public_url.replace(/\/$/, "");
console.log(`# generated ${new Date().toISOString()}`);
console.log(`API_BASE_URL=${apiBase}`);
console.log(`AUTH_BASE_URL=${authBase}`);
console.log(`EXPO_PUBLIC_API_BASE_URL=${apiBase}`);
console.log(`EXPO_PUBLIC_AUTH_BASE_URL=${authBase}`);
' "$JSON"
