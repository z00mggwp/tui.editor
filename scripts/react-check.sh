#!/bin/bash
# Installs the packed packages next to each React and mounts the editor in strict mode.
set -e
packed=$1
here=$(cd "$(dirname "$0")" && pwd)
for react in 17 18 19; do
  dir=$(mktemp -d)
  cd "$dir"
  npm init -y > /dev/null
  npm install --no-audit --no-fund "react@$react" "react-dom@$react" jsdom@22 \
    "$packed"/toast-ui-editor-*.tgz "$packed"/toast-ui-react-editor-*.tgz
  cp "$here/react-check.js" .
  node react-check.js
done
