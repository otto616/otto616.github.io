#!/usr/bin/env bash
# Compiles the three CVs and leaves the PDFs in public/. Needs XeLaTeX.
set -euo pipefail
cd "$(dirname "$0")"
build=$(mktemp -d)
trap 'rm -rf "$build"' EXIT

for lang in en ca es; do
  name="cv_otto_$lang"
  xelatex -interaction=nonstopmode -halt-on-error -output-directory="$build" "$name.tex" >"$build/$name.stdout" ||
    { tail -30 "$build/$name.stdout"; exit 1; }
  grep -E 'Overfull|Missing character' "$build/$name.log" || true
  grep -q '(1 page' "$build/$name.log" || { echo "$name does not fit on one page"; exit 1; }
  cp "$build/$name.pdf" ../public/
  echo "$name.pdf"
done
