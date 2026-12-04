#!/usr/bin/env bash
# ALA! — update the site on this server (run after pushing to GitHub).
set -euo pipefail

WEBROOT="${WEBROOT:-/var/www/lowtechanon}"

if [ ! -d "$WEBROOT/.git" ]; then
  echo "error: $WEBROOT is not a git checkout. Clone the repo there first:" >&2
  echo "  git clone <repo-url> $WEBROOT" >&2
  exit 1
fi

cd "$WEBROOT"
git fetch --all --prune
git reset --hard origin/main
echo "updated: $(git log -1 --oneline)"

# reload Caddy only if it's managing this site (harmless no-op otherwise)
if command -v systemctl >/dev/null 2>&1 && systemctl is-active caddy >/dev/null 2>&1; then
  sudo systemctl reload caddy || true
fi
echo "done."
