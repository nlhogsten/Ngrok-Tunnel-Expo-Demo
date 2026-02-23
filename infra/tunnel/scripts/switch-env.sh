#!/usr/bin/env bash
set -euo pipefail

if [[ $# -ne 2 ]]; then
  echo "Usage: $0 <root|mobile> <local|tunnel>"
  exit 1
fi

TARGET="$1"
MODE="$2"
ROOT_DIR="$(cd "$(dirname "$0")/../../.." && pwd)"

if [[ "$TARGET" == "root" ]]; then
  DIR="$ROOT_DIR"
elif [[ "$TARGET" == "mobile" ]]; then
  DIR="$ROOT_DIR/mobile"
else
  echo "Target must be root or mobile"
  exit 1
fi

if [[ "$MODE" != "local" && "$MODE" != "tunnel" ]]; then
  echo "Mode must be local or tunnel"
  exit 1
fi

SRC="$DIR/.env.$MODE.example"
DST="$DIR/.env.local"

if [[ ! -f "$SRC" ]]; then
  echo "Missing template: $SRC"
  exit 1
fi

if [[ "${SHOWCASE_ENV_BACKUP:-0}" == "1" && -f "$DST" ]]; then
  cp "$DST" "$DST.bak.$(date +%Y%m%d%H%M%S)"
fi

cp "$SRC" "$DST"
echo "Applied $TARGET $MODE env -> $DST"
