#!/usr/bin/env node
// Preview/publish helper: syncs env vars, then deploys to Vercel.
// Usage: node scripts/release.mjs [--prod]
import { spawnSync } from "node:child_process"
import { readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { basename, dirname, join, resolve } from "node:path"

const here = dirname(fileURLToPath(import.meta.url))
const cwd = resolve(here, "..")
const production = process.argv.includes("--prod")
const token = process.env.VERCEL_TOKEN ?? ""

const FILES = [".env", ".env.local", ".env.production", ".env.production.local"]

function stripQuotes(value) {
  const trimmed = value.trim()
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    const inner = trimmed.slice(1, -1)
    return trimmed.startsWith('"')
      ? inner.replace(/\\n/g, "\n").replace(/\\"/g, '"').replace(/\\\\/g, "\\")
      : inner
  }
  return trimmed
}

function readEnv() {
  const merged = {}
  for (const file of FILES) {
    let raw
    try {
      raw = readFileSync(join(cwd, file), "utf8")
    } catch {
      continue
    }
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim()
      if (!trimmed || trimmed.startsWith("#")) continue
      const match = trimmed.match(/^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/)
      if (!match) continue
      const key = match[1]
      if (key.startsWith("VERCEL_")) continue
      const value = stripQuotes(match[2])
      if (!value) continue
      merged[key] = value
    }
  }
  return merged
}

function vercel(args, { fatal = true } = {}) {
  const full = ["--yes", "vercel@latest", ...args]
  if (token) full.push("--token", token)
  const result = spawnSync("npx", full, {
    cwd,
    stdio: "inherit",
    env: { ...process.env, CI: "1", VERCEL_TELEMETRY_DISABLED: "1" },
  })
  if (result.status !== 0 && fatal) {
    console.error(`\n✗ vercel ${args[0]} failed (exit ${result.status})`)
    process.exit(result.status ?? 1)
  }
  return result.status
}

console.log(`\n▸ project: ${basename(cwd)}`)
console.log("▸ linking project…")
vercel(["link", "--yes", "--project", basename(cwd)], { fatal: false })

const vars = readEnv()
const keys = Object.keys(vars)
if (keys.length === 0) {
  console.log("▸ no .env files found, skipping env sync")
} else {
  console.log(`▸ syncing ${keys.length} env var(s)…`)
  for (const key of keys) {
    const status = vercel(
      ["env", "add", key, "-e", "production,preview", "--value", vars[key], "--force", "--yes"],
      { fatal: false },
    )
    console.log(status === 0 ? `  ✓ ${key}` : `  ! ${key} failed (exit ${status})`)
  }
}

console.log(production ? "▸ publishing to production…" : "▸ deploying preview…")
vercel(["deploy", "--yes", ...(production ? ["--prod"] : [])])
