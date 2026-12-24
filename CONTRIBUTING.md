# Contributing to ftooling

All repositories under `ftooling` accept work via feature branches and pull requests reviewed against green CI checks.

- Match maintainer copyright and license headers (`SPDX-License-Identifier: AGPL-3.0-or-later`, `Copyright (C) 2026 Furkan Köykıran`).
- Never commit secrets, local user paths, or unverified binaries.
- Keep documentation concise and aligned with shipped behavior.
- Use structured issue forms. Issues labeled `good first issue` or `help wanted` are open for community contribution; comment `/assign` on eligible issues in product repositories to claim one.
- Keep commits free of AI/bot attribution trailers and local scratch files.
- Open product-specific changes in the owning repository; use this repository for organization-wide governance, templates, and profile content.

## Language policy

Source comments, identifiers, log messages, error messages, workflow comments, and commit messages MUST be written in English across every repository in the organization. Only localization tables and explicit localized documentation may contain non-Latin scripts. Unicode box-drawing characters, symbols, and UI icons remain allowed.

Run the product repository's source-language guard (for `fcode`, `scripts/check-source-language.sh`) before opening a pull request.

## Code signing

Release artifacts are built by GitHub Actions from tagged commits with pinned actions, least-privilege permissions, and published SHA-256 checksums. SignPath Foundation has approved `fcode` for free code signing provided by [SignPath.io](https://signpath.io/), certificate by [SignPath Foundation](https://signpath.org/). GitHub Actions test-signing is verified with the self-signed test certificate. Production Authenticode signing activates once the SignPath HSM release certificate is issued; until then `fcode` releases are verified with published SHA-256 checksums (`SHA256SUMS.txt`).
