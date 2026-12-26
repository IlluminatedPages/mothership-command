#!/usr/bin/env bash
# Joins the 3D source parts, bundles them with three.js and writes ../src/00-e3d.js
set -euo pipefail
cd "$(dirname "$0")"
trap 'rm -f entry.tmp.js' EXIT
cat 0-imports.js 1-kit.js 2-races.js 2b-units.js 3a-boot.js 3-fx.js 4-engine.js > entry.tmp.js
npx esbuild entry.tmp.js --bundle --minify --format=iife --global-name=E3D --target=es2020 --legal-comments=none \
  --banner:js="/*! Includes three.js 0.170.0, MIT License, Copyright 2010-2024 three.js authors. Full text: src3d/THREE-LICENSE.txt */" \
  --outfile=../src/00-e3d.js
if grep -q "</script" ../src/00-e3d.js; then echo "bundle contains a closing script tag" >&2; exit 1; fi
