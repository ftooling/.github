#!/usr/bin/env node
// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright (C) 2026 Furkan Köykıran

// Refresh the ftooling organization profile README from the public GitHub API
// and the neutral fcode benchmark JSON. Deterministic marker sections keep the
// diff quiet when nothing changed.

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const README_PATH = resolve(ROOT, "profile/README.md");
const ORG = "ftooling";
const FCODE_REPO = "fcode";
const BENCH_URL = `https://raw.githubusercontent.com/${ORG}/${FCODE_REPO}/main/benchmarks/results.json`;
const ECOSYSTEM_START = "<!-- AUTO:ECOSYSTEM:START -->";
const ECOSYSTEM_END = "<!-- AUTO:ECOSYSTEM:END -->";
const BENCH_START = "<!-- AUTO:BENCHMARKS:START -->";
const BENCH_END = "<!-- AUTO:BENCHMARKS:END -->";

const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || "";
const dryRun = process.argv.includes("--dry-run") || process.env.DRY_RUN === "1";

function clean(text) {
  return String(text ?? "")
    .replace(/\s*\u2014\s*/g, ": ")
    .replace(/\s*\u2013\s*/g, "- ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeCell(text) {
  return clean(text).replace(/\|/g, "\\|");
}

function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().slice(0, 10);
}

async function fetchJson(url) {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "ftooling-org-readme-updater",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(url, { headers });
  if (!response.ok) {
    if (response.status === 404) return null;
    throw new Error(`${url} -> HTTP ${response.status}`);
  }
  return response.json();
}

async function fetchText(url) {
  const headers = { "User-Agent": "ftooling-org-readme-updater" };
  if (token && url.startsWith("https://api.github.com/")) {
    headers.Authorization = `Bearer ${token}`;
  }
  const response = await fetch(url, { headers });
  if (!response.ok) throw new Error(`${url} -> HTTP ${response.status}`);
  return response.text();
}

async function loadRepos() {
  const repos = [];
  for (let page = 1; page <= 5; page += 1) {
    const batch = await fetchJson(
      `https://api.github.com/orgs/${ORG}/repos?type=public&per_page=100&page=${page}`,
    );
    if (!Array.isArray(batch) || batch.length === 0) break;
    repos.push(...batch);
    if (batch.length < 100) break;
  }
  const priority = [FCODE_REPO, "brand", "ftooling.github.io", ".github"];
  return repos
    .filter((repo) => !repo.private && !repo.archived)
    .sort((left, right) => {
      const leftIndex = priority.indexOf(left.name);
      const rightIndex = priority.indexOf(right.name);
      if (leftIndex !== -1 || rightIndex !== -1) {
        return (leftIndex === -1 ? 999 : leftIndex) - (rightIndex === -1 ? 999 : rightIndex);
      }
      return left.name.localeCompare(right.name);
    });
}

async function loadLatestRelease(name) {
  try {
    const release = await fetchJson(
      `https://api.github.com/repos/${ORG}/${name}/releases/latest`,
    );
    if (!release || release.draft) return null;
    return {
      tag: clean(release.tag_name ?? ""),
      url: String(release.html_url ?? ""),
      published: formatDate(release.published_at ?? release.created_at),
    };
  } catch {
    return null;
  }
}

function renderEcosystem(repos, releases) {
  const rows = repos.map((repo) => {
    const release = releases.get(repo.name);
    const description = escapeCell(repo.description || "Source repository.");
    const homepage = repo.homepage ? String(repo.homepage).trim() : "";
    const homepageCell = homepage
      ? `[site](${homepage})`
      : "";
    const releaseCell = release && release.tag
      ? `[\`${release.tag}\`](${release.url})${release.published ? ` · ${release.published}` : ""}`
      : "Active";
    return `| [**\`${ORG}/${repo.name}\`**](${repo.html_url}) | ${description} | ${homepageCell} | ${Number(repo.stargazers_count ?? 0)} | ${releaseCell} |`;
  });
  return [
    ECOSYSTEM_START,
    "| Project | What it is | Homepage | Stars | Latest release |",
    "|---|---|---|---:|---|",
    ...rows,
    "",
    "_Refreshed automatically from the public GitHub API. Star counts and release tags are read at generation time._",
    ECOSYSTEM_END,
  ].join("\n");
}

function benchmarkMedian(results, tool, commandSuffix) {
  const rows = Array.isArray(results?.warm_startup) ? results.warm_startup : [];
  const match = rows.find((row) => {
    const command = String(row?.command ?? "");
    return command === `${tool} ${commandSuffix}` || command.startsWith(`${tool} `);
  });
  if (!match) return null;
  const median = Number(match.median_ms);
  if (!Number.isFinite(median)) return null;
  const rss = Number(match.peak_rss_bytes);
  return {
    median,
    rss: Number.isFinite(rss) && rss > 0 ? rss : null,
    exitOk: match.exit_ok !== false,
  };
}

function formatNumber(value, digits = 1) {
  return Number(value).toFixed(digits);
}

function renderBenchmarks(linux, windows) {
  const tools = ["fcode", "opencode", "claude", "codex", "gemini", "aider"];
  const rows = tools.map((tool) => {
    const l = benchmarkMedian(linux, tool, "--version");
    const w = benchmarkMedian(windows, tool, "--version");
    const lCell = l && l.exitOk ? `${formatNumber(l.median)} ms` : "n/a";
    const wCell = w && w.exitOk ? `${formatNumber(w.median)} ms` : "n/a";
    return `| ${tool} | ${lCell} | ${wCell} |`;
  });
  const release = clean(linux?.release ?? windows?.release ?? "");
  const generated = formatDate(linux?.generated_at ?? windows?.generated_at ?? "");
  const provenance = [
    release ? `fcode ${release}` : "",
    generated ? `generated ${generated}` : "",
  ]
    .filter(Boolean)
    .join(" · ");
  return [
    BENCH_START,
    `Warm startup median for \`--version\` on GitHub-hosted Linux and Windows runners${provenance ? ` (${provenance})` : ""}.`,
    "",
    "| Tool | Linux | Windows |",
    "|---|---:|---:|",
    ...rows,
    "",
    "Full tables, cold-start numbers, peak RSS, and footprint measurements live in [`benchmarks/results.json`](https://raw.githubusercontent.com/ftooling/fcode/main/benchmarks/results.json) and the [benchmark report](https://ftooling.dev/fcode/benchmarks).",
    BENCH_END,
  ].join("\n");
}

function replaceMarkedSection(markdown, startMarker, endMarker, replacement, fallbackTitle) {
  const start = markdown.indexOf(startMarker);
  const end = markdown.indexOf(endMarker);
  if (start !== -1 && end !== -1 && end > start) {
    return (
      markdown.slice(0, start) +
      replacement +
      markdown.slice(end + endMarker.length)
    );
  }
  const trimmed = markdown.trimEnd();
  return `${trimmed}\n\n## ${fallbackTitle}\n\n${replacement}\n`;
}

async function main() {
  const [repos, linuxResults, windowsResults] = await Promise.all([
    loadRepos(),
    fetchText(BENCH_URL)
      .then((text) => JSON.parse(text))
      .catch(() => null),
    fetchText("https://raw.githubusercontent.com/ftooling/fcode/main/benchmarks/results-windows.json")
      .then((text) => JSON.parse(text))
      .catch(() => null),
  ]);
  if (repos.length === 0) throw new Error("no public repositories returned by GitHub");
  const releases = new Map();
  await Promise.all(
    repos.map(async (repo) => {
      releases.set(repo.name, await loadLatestRelease(repo.name));
    }),
  );
  const windows =
    windowsResults ??
    (linuxResults && typeof linuxResults.windows === "object" ? linuxResults.windows : null);
  const original = readFileSync(README_PATH, "utf8");
  let updated = replaceMarkedSection(
    original,
    ECOSYSTEM_START,
    ECOSYSTEM_END,
    renderEcosystem(repos, releases),
    "Ecosystem",
  );
  updated = replaceMarkedSection(
    updated,
    BENCH_START,
    BENCH_END,
    renderBenchmarks(linuxResults, windows),
    "Benchmarks",
  );
  const changed = updated !== original;
  if (dryRun) {
    console.log(updated);
    console.error(changed ? "DRY_RUN: profile/README.md would change" : "DRY_RUN: no changes");
    return;
  }
  if (changed) {
    writeFileSync(README_PATH, updated, "utf8");
    console.log("Updated profile/README.md");
  } else {
    console.log("profile/README.md is already up to date");
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
