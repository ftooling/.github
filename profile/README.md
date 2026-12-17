<p align="center">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/ftooling/brand/main/marks/f-mark-on-light.svg" />
    <img src="https://raw.githubusercontent.com/ftooling/brand/main/marks/f-mark-on-dark.svg" width="68" alt="ftooling" />
  </picture>
</p>

<h1 align="center">ftooling</h1>

<p align="center">Native developer tools built in Rust — fast, auditable, local-first.</p>

<p align="center">
  <a href="https://ftooling.dev">ftooling.dev</a> ·
  <a href="https://ftooling.dev/fcode/">fcode Docs</a> ·
  <a href="https://github.com/ftooling/brand">Brand & Design System</a> ·
  <a href="mailto:hello@ftooling.dev">hello@ftooling.dev</a>
</p>

---

## Repositories

| Project | What it is | Status |
|---|---|---|
| [**`ftooling/fcode`**](https://github.com/ftooling/fcode) | Native Rust coding-agent harness — one event-sourced daemon behind a CLI, Ratatui TUI, Tauri v2 Desktop app, MCP (`2026-07-28`), ACP v1/v2, and built-in `/swarm`. | [`v1.0.0`](https://github.com/ftooling/fcode/releases/tag/v1.0.0) |
| [**`ftooling/brand`**](https://github.com/ftooling/brand) | Shared parent brand marks, 32-bit RGBA icons, and Obsidian/Paper design tokens used across our apps and web properties. | Active |
| [**`ftooling/ftooling.github.io`**](https://github.com/ftooling/ftooling.github.io) | Portal and root web presence at [`https://ftooling.dev`](https://ftooling.dev). | Live |

## Principles

- **Single runtime, multiple front ends:** no Python, Node.js, or Electron wrappers on core agent loops.
- **Explicit security boundaries:** hash-anchored file edits, SSRF-guarded remote MCP/web calls, and zero hidden provider fallbacks.
- **Reproducible evidence:** shipped claims tie back to open tests and committed benchmark JSON files.
