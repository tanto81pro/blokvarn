#!/bin/bash
# Blokvarn derleme: kaynak/game.js -> index.html
# Gerekli: Node.js (npx esbuild indirir)
set -e
cd "$(dirname "$0")"
npx --yes esbuild@0.28.2 game.js --minify --target=es2020 --log-level=warning --legal-comments=none > /tmp/as3d.min.js
python3 - <<'P'
h=open('head.html',encoding='utf-8').read();t=open('tail.html',encoding='utf-8').read()
j=open('/tmp/as3d.min.js',encoding='utf-8').read().rstrip()
open('../index.html','w',encoding='utf-8').write(h+j+t)
P
echo "index.html hazır"
