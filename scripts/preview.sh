#!/usr/bin/env bash
# Thin alias: preview deploy with env sync.
set -euo pipefail
cd "$(dirname "$0")/.."
exec node scripts/release.mjs "$@"
