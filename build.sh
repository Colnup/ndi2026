#!/bin/sh
# Project sources -> ./server (static x86-64 binary with the page inside)
set -eu
B=node_modules/.bin
mkdir -p out
node tools/atlas.mjs
$B/esbuild pages/app.js --bundle --format=esm --outfile=out/bundle.js
$B/tailwindcss -i tailwind.css -o out/tailwind.css --minify
node build.mjs
zopfli --i100 -c out/index.html > out/index.html.gz
{ printf 'HTTP/1.1 200 OK\r\nContent-Type:text/html;charset=utf-8\r\nContent-Encoding:gzip\r\nContent-Length:%d\r\nConnection:close\r\n\r\n' "$(wc -c < out/index.html.gz)"
  cat out/index.html.gz; } > response.bin
nasm -f bin server.asm -o server
chmod 755 server
echo "page: $(wc -c < out/index.html) bytes, gzipped: $(wc -c < out/index.html.gz), server: $(wc -c < server)"
