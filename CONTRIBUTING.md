# Contributing to ftooling

This file is the one way of working for every repository under `ftooling`.
Each repository links to it and keeps only its own technical rules in its own
`CONTRIBUTING.md`. Read that file too: the checks it lists are the checks your
pull request must pass.

## Issues

- One issue per problem, and say what "done" means.
- A new issue gets the label `needs-triage`. A maintainer adds labels and a
  milestone, then removes `needs-triage`.
- `needs-info` means the maintainers are waiting for the reporter.

## Who works on what

- An assignee means "is working on it now". No assignee means "free".
- Everybody, maintainers too, is assigned before the first commit. One person
  per issue.
- Comment `/assign` on an issue labeled `good first issue` or `help wanted` to
  claim it. One person per issue, and at most two open claimed issues per
  person in one repository. For issues without those labels, ask a maintainer
  first.
- Comment `/unassign` to give an issue back. It only frees your own
  assignment.
- After 14 days without news a maintainer asks how the work is going; after 3
  more quiet days the issue is freed for someone else.
- A shared workflow reads the `/assign` and `/unassign` comments in every
  repository. It ignores bots, claims only open issues with the right labels,
  checks the result before it announces a claim, and says so when GitHub
  cannot assign you.

## Pull requests

- One topic per pull request.
- Link the issue whenever behaviour changes.
- Use a Conventional Commit title.
- Fill in the pull request template and answer it truthfully.
- Large work may be split into stacked pull requests that each pass on their
  own.

## Review and merge

A pull request merges when all checks are green and no review thread is open.
Repositories squash-merge and delete the branch after the merge.

## Versions and releases

- Releases follow [Semantic Versioning](https://semver.org) with tags
  `vMAJOR.MINOR.PATCH`.
- PATCH: only fixes. MINOR: new features that break nothing. MAJOR: something
  that worked before stops working or needs a change by the user. While a
  project is `0.x`, a breaking change raises MINOR.
- Pull request titles decide the release: `feat` means at least MINOR, and `!` or
  `BREAKING CHANGE` means MAJOR, or MINOR while the project is `0.x`.
- Features are collected into one MINOR release. An urgent fix gets its own
  PATCH release.
- Every release has a tag, notes and a changelog entry. A published tag never
  changes.

## Security

Report vulnerabilities through private reporting, never in a public issue. See
[`SECURITY.md`](SECURITY.md).

## Talk

Questions and ideas for all projects go to the
[ftooling Discussions](https://github.com/orgs/ftooling/discussions).

## Ground rules for every repository

- Match maintainer copyright and license headers (`SPDX-License-Identifier: AGPL-3.0-or-later`, `Copyright (C) 2026 Furkan Köykıran`).
- Never commit secrets, local user paths, or unverified binaries.
- Keep documentation concise and aligned with shipped behavior.
- Use the structured issue forms of the repository you work in.
- Commits have a human author and no AI or bot trailers; keep local scratch files out of commits.
- Open product-specific changes in the owning repository; use this repository for organization-wide governance, templates, and profile content.

## Language policy

Source comments, identifiers, log messages, error messages, workflow comments, and commit messages MUST be written in English across every repository in the organization. Only localization tables and explicit localized documentation may contain non-Latin scripts. Unicode box-drawing characters, symbols, and UI icons remain allowed.

Run the product repository's source-language guard (for `fcode`, `scripts/check-source-language.sh`) before opening a pull request.

## Code signing

Release artifacts are built by GitHub Actions from tagged commits with pinned actions, least-privilege permissions, and published SHA-256 checksums. SignPath Foundation has approved `fcode` for free code signing provided by [SignPath.io](https://signpath.io/), certificate by [SignPath Foundation](https://signpath.org/). GitHub Actions test-signing is verified with the self-signed test certificate. Production Authenticode signing activates once the SignPath HSM release certificate is issued; until then `fcode` releases are verified with published SHA-256 checksums (`SHA256SUMS.txt`).
