#!/usr/bin/env bash
# Takes the pictures of the views again from public/demo, in both languages. Run it after
# scripts/update-demo.sh. Needs Chrome, python3 and cwebp (brew install webp).
set -euo pipefail

chrome=${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}
root=$(cd "$(dirname "$0")/.." && pwd)
tmp=$(mktemp -d)
python3 -m http.server 5999 --bind 127.0.0.1 --directory "$root/public" >/dev/null 2>&1 &
server=$!
trap 'kill "$server"; rm -rf "$tmp"' EXIT
sleep 1

# name, example, view, where in the run (0 to 1)
while read -r name example view at; do
  for lang in en ko; do
    "$chrome" --headless=new --user-data-dir="$tmp/profile" --hide-scrollbars \
      --window-size=720,450 --force-device-scale-factor=2 --virtual-time-budget=5000 \
      --screenshot="$tmp/$name-$lang.png" \
      "http://127.0.0.1:5999/demo/index.html#$example,$view,$lang,bare,at=$at" 2>/dev/null
    cwebp -quiet -q 82 "$tmp/$name-$lang.png" -o "$root/public/images/$name-$lang.webp"
  done
done <<'LIST'
leak leak sequence 1
sequence pool sequence 0.35
metro mutex metro 0.45
critical pipeline critical 0.6
ring sieve ring 0.5
LIST
ls -l "$root/public/images"
