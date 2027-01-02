<p align="center">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/ftooling/brand/main/marks/f-mark-on-light.svg" />
    <img src="https://raw.githubusercontent.com/ftooling/brand/main/marks/f-mark-on-dark.svg" width="68" alt="ftooling" />
  </picture>
</p>

<h1 align="center">ftooling</h1>

<p align="center">Open-source native developer tools, built in Rust. Fast, auditable, local-first.</p>

<p align="center">
  <a href="https://ftooling.dev">ftooling.dev</a> ·
  <a href="https://github.com/ftooling">GitHub</a> ·
  <a href="https://github.com/ftooling/brand">Brand & Design System</a> ·
  <a href="mailto:hello@ftooling.dev">hello@ftooling.dev</a>
</p>

---

## About ftooling

`ftooling` is an umbrella engineering organization for independent, local-first developer tools. Products under this organization share brand, release discipline, security standards, and reproducible verification while shipping as focused repositories.

The formal name is `ftooling`, which is what shows up in package IDs, DNS records, and enterprise allowlists. Around the kitchen table it also answers to `f*cktooling` when a release build misbehaves at 2 AM. That playful spelling is optional; binaries, repositories, installers, and docs keep the plain `ftooling` names so downloads, proxies, and search results stay clean.

## Tools & products

<!-- AUTO:ECOSYSTEM:START -->
| Project | What it is | Homepage | Stars | Latest release |
|---|---|---|---:|---|
| [**`ftooling/brand`**](https://github.com/ftooling/brand) | Shared brand marks, design tokens, and visual guidelines for ftooling | [site](https://ftooling.dev/) | 1 | Source only |
| [**`ftooling/.github`**](https://github.com/ftooling/.github) | Organization profile, governance policies, and templates for ftooling | [site](https://ftooling.dev/) | 1 | Source only |
| [**`ftooling/ftooling.github.io`**](https://github.com/ftooling/ftooling.github.io) | Official website and bilingual (EN/TR) documentation portal for ftooling and fcode. | [site](https://ftooling.dev/) | 1 | Source only |
| [**`ftooling/awesome-fcode`**](https://github.com/ftooling/awesome-fcode) | Curated list of vertical packs, MCP servers, guides, and workflows for fcode | [site](https://ftooling.dev/fcode/) | 0 | Source only |
| [**`ftooling/coderabbit`**](https://github.com/ftooling/coderabbit) | Organization-wide CodeRabbit Schema V2 baseline configuration for ftooling repositories. | [repo](https://github.com/ftooling/coderabbit) | 0 | Source only |
| [**`ftooling/fcode`**](https://github.com/ftooling/fcode) | Native Rust coding-agent harness: CLI, Ratatui TUI, Tauri v2 Desktop, OS sandboxes, MCP/ACP, and /swarm. | [site](https://ftooling.dev/fcode/) | 374 | [`v1.2.0`](https://github.com/ftooling/fcode/releases/tag/v1.2.0) · 2027-01-02 |
| [**`ftooling/fmath`**](https://github.com/ftooling/fmath) | Formal and computational math vertical pack for fcode with deterministic verification and MCP tools. | [site](https://ftooling.dev/fmath/) | 10 | [`v0.1.0`](https://github.com/ftooling/fmath/releases/tag/v0.1.0) · 2026-12-23 |
| [**`ftooling/freverse`**](https://github.com/ftooling/freverse) | Binary analysis and reverse engineering vertical pack for fcode with read-only sandboxed MCP tooling. | [site](https://ftooling.dev/freverse/) | 10 | [`v0.1.0`](https://github.com/ftooling/freverse/releases/tag/v0.1.0) · 2026-12-23 |
| [**`ftooling/fsecurity`**](https://github.com/ftooling/fsecurity) | Authorized security auditing and defensive analysis vertical pack for fcode with sandboxed MCP tools. | [site](https://ftooling.dev/fsecurity/) | 8 | [`v0.1.0`](https://github.com/ftooling/fsecurity/releases/tag/v0.1.0) · 2026-12-23 |
| [**`ftooling/homebrew-tap`**](https://github.com/ftooling/homebrew-tap) | Homebrew tap for fcode, the open source coding agent | [site](https://ftooling.dev/fcode/) | 0 | Source only |
| [**`ftooling/scoop-bucket`**](https://github.com/ftooling/scoop-bucket) | Scoop bucket for fcode, the open source coding agent | [site](https://ftooling.dev/fcode/) | 0 | Source only |
| [**`ftooling/vertical-template`**](https://github.com/ftooling/vertical-template) | Starter template for building declarative v2 vertical packs and MCP bridges for fcode. | [site](https://ftooling.dev/vertical-template/) | 11 | [`v0.1.0`](https://github.com/ftooling/vertical-template/releases/tag/v0.1.0) · 2026-12-23 |

_Refreshed automatically from the public GitHub API. Every public repository is included; new tools join the catalog without editing this page._
<!-- AUTO:ECOSYSTEM:END -->

Product-specific benchmarks, release evidence, and issue trackers live in each product repository. For example, `fcode` publishes reproducible benchmark results in its [benchmark report](https://ftooling.dev/fcode/benchmarks).

Architecture notes and engineering deep dives live on the bilingual [engineering blog](https://ftooling.dev/blog/) (Turkish: [tr/blog](https://ftooling.dev/tr/blog/)); machine-readable indexes are at [llms.txt](https://ftooling.dev/llms.txt) and [llms-full.txt](https://ftooling.dev/llms-full.txt).

## Engineering standards

- **Native Rust core:** tools stay fast, auditable, and free of Python, Node.js, or Electron runtime wrappers where practical.
- **Explicit security boundaries:** least-privilege capabilities, SSRF guards, and no hidden provider fallbacks.
- **Reproducible evidence:** shipped claims tie back to open tests, CI gates, and committed benchmark data.
- **Local-first by default:** project data and credentials stay on the machine; telemetry is opt-in only and respects `DO_NOT_TRACK=1`.
- **English-only source policy:** source comments, identifiers, logs, error messages, and commits are English across the organization; localization tables and localized docs are exempt.
- **Code signing:** SignPath Foundation has approved `fcode` for free code signing provided by [SignPath.io](https://signpath.io/), certificate by [SignPath Foundation](https://signpath.org/). GitHub Actions test-signing is verified with the self-signed test certificate. Production Authenticode signing activates once the SignPath HSM release certificate is issued; until then `fcode` releases are verified with published SHA-256 checksums (`SHA256SUMS.txt`).

## Community

- Read [CONTRIBUTING.md](https://github.com/ftooling/.github/blob/main/CONTRIBUTING.md) before opening a pull request.
- Report security issues privately through [GitHub Security Advisories](https://github.com/ftooling/.github/security/advisories/new) or `security@ftooling.dev`.
- Read the [Support guide](https://github.com/ftooling/.github/blob/main/SUPPORT.md) for issue, discussion, licensing, and security channels.
- Follow the [Code of Conduct](https://github.com/ftooling/.github/blob/main/CODE_OF_CONDUCT.md).
- Browse repositories and releases at [github.com/ftooling](https://github.com/ftooling).

