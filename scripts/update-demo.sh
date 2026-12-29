#!/usr/bin/env bash
# Builds public/demo again from a release of GoViz, for example:
#   scripts/update-demo.sh v0.3.0
# Needs Go, Node.js and git. After it, look at the demo and commit what changed.
set -euo pipefail

tag=${1:?usage: scripts/update-demo.sh vX.Y.Z}
root=$(cd "$(dirname "$0")/.." && pwd)
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

git -c advice.detachedHead=false clone -q --depth 1 --branch "$tag" https://github.com/kenshin579/goviz.git "$tmp/goviz"

cd "$tmp/goviz/frontend"
npm ci --no-audit --no-fund
npx vite build --base ./ --outDir "$tmp/demo"

mkdir "$tmp/goviz/cmd/sitedemo" "$tmp/demo/ex"
cp "$root/scripts/demo/export.go" "$tmp/goviz/cmd/sitedemo/main.go"
cd "$tmp/goviz"
go run ./cmd/sitedemo "$tmp/demo/ex"

cp "$root/scripts/demo/connect.js" "$root/scripts/demo/connect.css" "$tmp/demo/"
echo "$tag" > "$tmp/demo/version.txt"
node - "$tmp/demo/index.html" <<'JS'
const fs = require('node:fs')
const file = process.argv[2]
const html = fs.readFileSync(file, 'utf8')
const extra = [
  '<meta name="robots" content="noindex">',
  '<link rel="icon" href="data:,">',
  '<link rel="stylesheet" href="connect.css">',
  '<script src="connect.js"></script>',
]
const done = html.replace('</title>', '</title>\n    ' + extra.join('\n    '))
if (done === html) throw new Error('index.html has no </title>')
fs.writeFileSync(file, done)
JS

rm -rf "$root/public/demo"
cp -R "$tmp/demo" "$root/public/demo"
echo "public/demo is now GoViz $tag"
