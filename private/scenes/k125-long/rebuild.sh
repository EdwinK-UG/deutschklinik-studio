#!/usr/bin/env bash
set -euo pipefail
export PATH=/usr/local/bin:$PATH
cd "$(dirname "$0")/../../.."
node --no-warnings private/scenes/k125-long/script.mjs
node --no-warnings private/scenes/k125-en-long/script.mjs
node --no-warnings private/scenes/k125-long/audit.mjs
