#!/bin/sh
# Regenerates tailwind.css from the classes used in index.html and script.js.
# Run it after adding or changing Tailwind classes; a class that is not in tailwind.css has no effect.
set -e
cd "$(dirname "$0")"
printf '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n' > .tailwind-input.css
npx --yes tailwindcss@3.4.17 -c tailwind.config.js -i .tailwind-input.css -o tailwind.css --minify
rm -f .tailwind-input.css
