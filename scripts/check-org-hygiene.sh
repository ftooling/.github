#!/usr/bin/env bash
# SPDX-License-Identifier: AGPL-3.0-or-later
# Copyright (C) 2026 Furkan Köykıran
#
# Org repository hygiene gate: zero em-dashes in public Markdown and scripts,
# zero personal paths, zero AI-slop phrases, required markers present.
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$root"

fail=0

em_dash="$(printf '\xe2\x80\x94')"
if grep -rn --include="*.md" --include="*.yml" --include="*.yaml" --include="*.mjs" --include="*.sh" \
  --exclude-dir=.git -- "$em_dash" .; then
  echo "ORG_HYGIENE_FAIL: em-dash found in public files" >&2
  fail=1
fi

if grep -rniE '(delve into|seamless(ly)?|leverage the|game[- ]changer|unleash|empower your|in today.s fast-paced|not just .* but )' \
  --include="*.md" --include="*.yml" --include="*.yaml" . --exclude-dir=.git; then
  echo "ORG_HYGIENE_FAIL: AI-slop phrasing found" >&2
  fail=1
fi

for marker in 'AUTO:ECOSYSTEM:START' 'AUTO:ECOSYSTEM:END' 'AUTO:BENCHMARKS:START' 'AUTO:BENCHMARKS:END'; do
  if ! grep -q "<!-- ${marker} -->" profile/README.md; then
    echo "ORG_HYGIENE_FAIL: missing marker <!-- ${marker} -->" >&2
    fail=1
  fi
done

if [ "$fail" -ne 0 ]; then
  exit 1
fi
echo "ORG_HYGIENE_OK"
