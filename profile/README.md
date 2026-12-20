<p align="center">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/ftooling/brand/main/marks/f-mark-on-light.svg" />
    <img src="https://raw.githubusercontent.com/ftooling/brand/main/marks/f-mark-on-dark.svg" width="68" alt="ftooling" />
  </picture>
</p>

<h1 align="center">ftooling</h1>

<p align="center">Native developer tools built in Rust. Fast, auditable, local-first.</p>

<p align="center">
  <a href="https://ftooling.dev">ftooling.dev</a> ·
  <a href="https://ftooling.dev/fcode/">fcode Docs</a> ·
  <a href="https://github.com/ftooling/brand">Brand & Design System</a> ·
  <a href="mailto:hello@ftooling.dev">hello@ftooling.dev</a>
</p>

---

## About the name

The formal name is `ftooling`, which is what shows up in package IDs, DNS records, and enterprise allowlists. Around the kitchen table it also answers to `f*cktooling` when a release build misbehaves at 2 AM. The flagship harness `fcode` carries the same split personality: crisp `fcode` on the surface, a quiet `f*ckcode` reveal on hover.

The playful spelling stays optional. Binaries, repositories, installers, and docs keep the plain `ftooling` and `fcode` names so downloads, proxies, and search results never get in the way.

## Ecosystem

<!-- AUTO:ECOSYSTEM:START -->
| Project | What it is | Homepage | Stars | Latest release |
|---|---|---|---:|---|
| [**`ftooling/fcode`**](https://github.com/ftooling/fcode) | Native Rust coding-agent harness: CLI, Ratatui TUI, Tauri v2 Desktop, MCP, ACP, and built-in /swarm | [site](https://ftooling.dev/fcode/) | 185 | [`v1.0.2`](https://github.com/ftooling/fcode/releases/tag/v1.0.2) · 2026-12-20 |
| [**`ftooling/brand`**](https://github.com/ftooling/brand) | Shared brand marks, design tokens, and visual guidelines for ftooling | [site](https://ftooling.dev) | 0 | Active |
| [**`ftooling/ftooling.github.io`**](https://github.com/ftooling/ftooling.github.io) | Portal site for ftooling at https://ftooling.dev | [site](https://ftooling.dev) | 0 | Active |
| [**`ftooling/.github`**](https://github.com/ftooling/.github) | Organization profile, governance policies, and templates for ftooling | [site](https://ftooling.dev) | 0 | Active |

_Refreshed automatically from the public GitHub API. Star counts and release tags are read at generation time._
<!-- AUTO:ECOSYSTEM:END -->

## Benchmarks

<!-- AUTO:BENCHMARKS:START -->
Warm startup median for `--version` on GitHub-hosted Linux and Windows runners (fcode 1.0.2 · generated 2026-12-19).

| Tool | Linux | Windows |
|---|---:|---:|
| fcode | 1.1 ms | 31.3 ms |
| opencode | 81.5 ms | 196.2 ms |
| claude | 10.4 ms | 62.3 ms |
| codex | 36.8 ms | 115.6 ms |
| gemini | 1291.1 ms | 2642.9 ms |
| aider | 613.9 ms | 1308.4 ms |

Full tables, cold-start numbers, peak RSS, and footprint measurements live in [`benchmarks/results.json`](https://raw.githubusercontent.com/ftooling/fcode/main/benchmarks/results.json) and the [benchmark report](https://ftooling.dev/fcode/benchmarks).
<!-- AUTO:BENCHMARKS:END -->

## Principles

- **One runtime, several front ends:** the core agent loop stays in Rust. No Python, Node.js, or Electron wrappers.
- **Explicit security boundaries:** hash-anchored file edits, SSRF-guarded remote MCP and web calls, and zero hidden provider fallbacks.
- **Reproducible evidence:** shipped claims tie back to open tests and committed benchmark JSON files.
