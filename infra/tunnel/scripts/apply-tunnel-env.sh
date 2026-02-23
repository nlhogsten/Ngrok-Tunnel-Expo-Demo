#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/../../.." && pwd)"
ENV_LINES="$(bash "$ROOT_DIR/infra/tunnel/scripts/print-tunnel-env.sh")"

API_BASE="$(echo "$ENV_LINES" | awk -F= '/^API_BASE_URL=/{print $2; exit}')"
AUTH_BASE="$(echo "$ENV_LINES" | awk -F= '/^AUTH_BASE_URL=/{print $2; exit}')"
EXPO_API="$(echo "$ENV_LINES" | awk -F= '/^EXPO_PUBLIC_API_BASE_URL=/{print $2; exit}')"
EXPO_AUTH="$(echo "$ENV_LINES" | awk -F= '/^EXPO_PUBLIC_AUTH_BASE_URL=/{print $2; exit}')"

if [[ -z "$API_BASE" || -z "$AUTH_BASE" || -z "$EXPO_API" || -z "$EXPO_AUTH" ]]; then
  echo "Failed to parse tunnel env values."
  exit 1
fi

ROOT_ENV="$ROOT_DIR/.env.local"
MOBILE_ENV="$ROOT_DIR/mobile/.env.local"

if [[ ! -f "$ROOT_ENV" || ! -f "$MOBILE_ENV" ]]; then
  echo "Missing .env.local files. Run mode:tunnel first."
  exit 1
fi

cat >> "$ROOT_ENV" <<EOF_APPEND

# Applied from running ngrok tunnels
API_BASE_URL=$API_BASE
AUTH_BASE_URL=$AUTH_BASE
EOF_APPEND

cat >> "$MOBILE_ENV" <<EOF_APPEND

# Applied from running ngrok tunnels
EXPO_PUBLIC_API_BASE_URL=$EXPO_API
EXPO_PUBLIC_AUTH_BASE_URL=$EXPO_AUTH
EOF_APPEND

echo "Updated root and mobile .env.local with live ngrok URLs."
