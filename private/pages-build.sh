#!/usr/bin/env bash
# Private preview of woerterbuch PR 99 for testing on a phone: only the website, cached as on the live site.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf _site && mkdir _site
if [ "${ACCESS_PROTECTED:-}" != "yes" ]; then echo 'Preview switched off' > _site/index.html; exit 0; fi
git ls-files -z | grep -zv -E '^(private/|worker/|supabase|tests/|docs/|\.github/|AGENTS\.md$|\.gitignore$)' > /tmp/files
# Cloudflare Pages takes 20,000 files at most: without the C1 vocabulary recordings
grep -zv "^grammatik/wortlabor/c1/audio/" /tmp/files > /tmp/files2 && mv /tmp/files2 /tmp/files
tar --null -T /tmp/files -cf - | tar -xf - -C _site
printf '/*\n  X-Robots-Tag: noindex, nofollow\n  Cache-Control: max-age=600\n' > _site/_headers
printf 'User-agent: *\nDisallow: /\n' > _site/robots.txt
echo "published: $(find _site -type f | wc -l) files"
