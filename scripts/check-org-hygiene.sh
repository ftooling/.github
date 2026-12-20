#!/usr/bin/env bash
# SPDX-License-Identifier: AGPL-3.0-or-later
# Copyright (C) 2026 Furkan Köykıran
#
# Org repository hygiene gate: zero em-dashes in public Markdown and scripts,
# generic personal-path/private-URL/secret detection, zero AI-slop phrases,
# and required catalog markers.
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$root"

fail=0

allowed_placeholder() {
  case "${1:-}" in
    user|runner|public|shared|default|example|test) return 0 ;;
    *) return 1 ;;
  esac
}

extract_os_user() {
  local match="$1"
  case "$match" in
    /home/*) printf '%s\n' "${match#/home/}" ;;
    /Users/*) printf '%s\n' "${match#/Users/}" ;;
    *) printf '%s\n' "${match##*[\\/]}" ;;
  esac
}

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

echo "Checking for generic OS user paths..."
while IFS=: read -r file line match; do
  [ -n "${match:-}" ] || continue
  user_name="$(extract_os_user "$match")"
  if ! allowed_placeholder "$user_name"; then
    echo "ORG_HYGIENE_FAIL: OS user home path in ${file}:${line}: ${match}" >&2
    fail=1
  fi
done < <(grep -rnHoE --exclude-dir=.git --exclude=check-org-hygiene.sh --exclude=ci.yml '(/home/|/Users/|[A-Za-z]:[\\/]+Users[\\/]+)[A-Za-z0-9_][A-Za-z0-9._-]*' . 2>/dev/null || true)

echo "Checking for legacy private repository URLs..."
while IFS=: read -r file line match; do
  [ -n "${match:-}" ] || continue
  owner="$(printf '%s' "$match" | sed -E 's#.*github\.com/([^/]+)/.*#\1#' | tr '[:upper:]' '[:lower:]')"
  case "$owner" in
    ftooling|example) ;;
    *)
      echo "ORG_HYGIENE_FAIL: legacy private repository URL in ${file}:${line}: ${match}" >&2
      fail=1
      ;;
  esac
done < <(grep -rnHoE --exclude-dir=.git --exclude=check-org-hygiene.sh --exclude=ci.yml 'github\.com/[A-Za-z0-9_.-]+/(fcode|tap|fcode-scoop)' . 2>/dev/null || true)

echo "Checking for potential secret/token literals..."
if grep -rnE --exclude-dir=.git --exclude=check-org-hygiene.sh --include="*.md" --include="*.yml" --include="*.yaml" --include="*.mjs" --include="*.sh" \
  '(ghp_[A-Za-z0-9]{20,}|gho_[A-Za-z0-9]{20,}|phc_[A-Za-z0-9]{20,}|sk-ant-[A-Za-z0-9-]{20,}|-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----)' . 2>/dev/null; then
  echo "ORG_HYGIENE_FAIL: potential secret literal found" >&2
  fail=1
fi

if command -v gitleaks >/dev/null 2>&1; then
  echo "Checking for secrets with gitleaks..."
  if ! gitleaks detect --no-git --source . --config .gitleaks.toml --redact --exit-code 1; then
    echo "ORG_HYGIENE_FAIL: gitleaks detected potential secret material" >&2
    fail=1
  fi
fi

for marker in 'AUTO:ECOSYSTEM:START' 'AUTO:ECOSYSTEM:END'; do
  if ! grep -q "<!-- ${marker} -->" profile/README.md; then
    echo "ORG_HYGIENE_FAIL: missing marker <!-- ${marker} -->" >&2
    fail=1
  fi
done

if [ "$fail" -ne 0 ]; then
  exit 1
fi
echo "ORG_HYGIENE_OK"
