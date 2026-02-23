#!/usr/bin/env bash
set -euo pipefail

PID_FILE="/tmp/network-showcase-ngrok.pid"

if [[ -f "$PID_FILE" ]]; then
  PID="$(cat "$PID_FILE")"
  if kill -0 "$PID" 2>/dev/null; then
    kill "$PID"
    rm -f "$PID_FILE"
    echo "Stopped ngrok (pid $PID)."
    exit 0
  fi
  rm -f "$PID_FILE"
fi

if pgrep -f "ngrok start --all" >/dev/null 2>&1; then
  pkill -f "ngrok start --all"
  echo "Stopped running ngrok start --all process(es)."
  exit 0
fi

echo "No running ngrok tunnel process found."
