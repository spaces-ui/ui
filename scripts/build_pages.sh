#!/usr/bin/env bash
# Builds the GitHub Pages site (documentation at /ui/, Storybook at /ui/playground/).
# Usage: scripts/build_pages.sh <output directory>
set -euo pipefail

OUT="${1:?usage: scripts/build_pages.sh <output directory>}"
cd "$(dirname "$0")/.."

export NEXT_PUBLIC_SPACES_UI_DOCS_BASE_PATH=/ui

yarn build
yarn docs:storybook:build --output-dir storybook-static

rm -rf "$OUT"
mkdir -p "$OUT"
cp -r website/out/. "$OUT/"
mv packages/ui/storybook-static "$OUT/playground"
# Storybook writes absolute paths of the machine it was built on
grep -rlIF "$PWD" "$OUT" | xargs -r sed -i "s#$PWD/\?##g"
# keep directories that start with an underscore
touch "$OUT/.nojekyll"
