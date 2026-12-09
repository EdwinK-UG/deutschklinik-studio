#!/usr/bin/env bash
# Cloudflare Pages build for private preview links: every branch of this repository becomes a page like
# https://<branch>.deutschklinik-studio.pages.dev/grammatik/konnektoren/index.html?local
#
# Build command: bash private/pages-build.sh      Output directory: _site
#
# The films' private files (scripts' lines and recordings) are published ONLY when the Pages project has the variable
# ACCESS_PROTECTED=yes. It is set for the Preview environment only (10 Dec 2026), whose addresses
# *.deutschklinik-studio.pages.dev are behind Cloudflare Access (owner's email only). Production (main, at
# deutschklinik-studio.pages.dev) is not behind Access, so it must never get the variable: it shows the placeholder.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf _site && mkdir _site

if [ "${ACCESS_PROTECTED:-}" != "yes" ]; then
  cat > _site/index.html <<'HTML'
<!doctype html><meta charset="utf-8"><title>Not protected yet</title>
<p style="font:16px system-ui;margin:3em">This preview is switched off until Cloudflare Access protects it
(set ACCESS_PROTECTED=yes in the Pages project after turning Access on).</p>
HTML
  echo "ACCESS_PROTECTED is not yes: published only the placeholder page"; exit 0
fi

# 1. The website as it is in this branch (what the browser needs; no server code, tests or private sources).
git ls-files -z | grep -zv -E '^(private/|worker/|supabase|tests/|docs/|\.github/|AGENTS\.md$|\.gitignore$)' \
  | xargs -0 -I{} sh -c 'mkdir -p "_site/$(dirname "$1")" && cp "$1" "_site/$1"' _ {}

# 2. All 30 2D characters (the website itself has only the ones the live films use).
mkdir -p _site/tools/liv3d/models/cast/2d
cp private/characters/2d/*.riv _site/tools/liv3d/models/cast/2d/
# a character file changed in this branch wins
git ls-files -z 'tools/liv3d/models/cast/2d/*.riv' | xargs -0 -I{} cp {} _site/{}

# 3. Each film's built lines and recordings, nothing else of the film folders (no scripts, staging or captures).
#    The player reads them from /.local/scenes/<film>/; they are published under /_local/ and _redirects maps the path.
for d in private/scenes/*/; do
  f=$(basename "$d"); [ -f "$d/lines.json" ] || continue
  mkdir -p "_site/_local/scenes/$f"; cp "$d/lines.json" "_site/_local/scenes/$f/"
  [ -d "$d/audio" ] && cp -R "$d/audio" "_site/_local/scenes/$f/"
done
cat >> _site/_redirects <<'R'
/.local/*  /_local/:splat  200
R
cat > _site/_headers <<'H'
/*
  X-Robots-Tag: noindex, nofollow
  Cache-Control: no-store
H
# robots: never index the previews
printf 'User-agent: *\nDisallow: /\n' > _site/robots.txt

echo "published: $(find _site -type f | wc -l) files, $(du -sh _site | cut -f1)"
