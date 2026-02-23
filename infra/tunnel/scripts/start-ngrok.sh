#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/../../.." && pwd)"
CONFIG_PATH="$ROOT_DIR/infra/tunnel/ngrok.yml"
TEMPLATE_PATH="$ROOT_DIR/infra/tunnel/ngrok.template.yml"
PID_FILE="/tmp/network-showcase-ngrok.pid"
LOG_FILE="/tmp/network-showcase-ngrok.log"
DEFAULT_CONFIG_PATH=""

if ! command -v ngrok >/dev/null 2>&1; then
  echo "ngrok CLI not found. Install from https://ngrok.com/download"
  exit 1
fi

CHECK_OUTPUT="$(ngrok config check 2>/dev/null || true)"
if [[ "$CHECK_OUTPUT" == Valid\ configuration\ file\ at* ]]; then
  DEFAULT_CONFIG_PATH="${CHECK_OUTPUT#Valid configuration file at }"
fi

if [[ ! -f "$CONFIG_PATH" ]]; then
  echo "No infra/tunnel/ngrok.yml found. Using template config."
  CONFIG_PATH="$TEMPLATE_PATH"
fi

if [[ -f "$PID_FILE" ]] && kill -0 "$(cat "$PID_FILE")" 2>/dev/null; then
  echo "ngrok already running (pid $(cat "$PID_FILE"))."
  exit 0
fi

MERGED_CONFIG_ARG="$CONFIG_PATH"
if [[ -n "$DEFAULT_CONFIG_PATH" && "$DEFAULT_CONFIG_PATH" != "$CONFIG_PATH" ]]; then
  MERGED_CONFIG_ARG="$DEFAULT_CONFIG_PATH,$CONFIG_PATH"
fi

nohup ngrok start --all --config "$MERGED_CONFIG_ARG" > "$LOG_FILE" 2>&1 &
PID=$!
echo "$PID" > "$PID_FILE"

sleep 2
if ! kill -0 "$PID" 2>/dev/null; then
  echo "ngrok failed to start. Check $LOG_FILE"
  exit 1
fi

echo "ngrok started (pid $PID)"
echo "run: npm run tunnel:print-env"
