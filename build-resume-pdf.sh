#!/bin/sh
# Prints the resume section of index.html to Adrian-Nicolai-Lumbad-Resume.pdf
# (the print styles are at the end of index.css). Needs Google Chrome and a network connection.
set -e
cd "$(dirname "$0")"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
"$CHROME" --headless=new --disable-gpu --no-pdf-header-footer \
  --virtual-time-budget=15000 \
  --print-to-pdf="$PWD/Adrian-Nicolai-Lumbad-Resume.pdf" \
  "file://$PWD/index.html"
