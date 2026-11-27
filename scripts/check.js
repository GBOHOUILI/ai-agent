#!/usr/bin/env node
// Pre-publish guard: every JS file must parse, and the CLI must start (`--help`).
// 1.0.2 was published with a duplicated module that crashed at startup; this makes that impossible.
// Usage: node scripts/check.js [packageDir]   (default: this package)
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(process.argv[2] || join(fileURLToPath(import.meta.url), "../.."));
const SKIP = new Set(["node_modules", ".git", "test"]);

function jsFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    if (SKIP.has(name)) return [];
    const p = join(dir, name);
    return statSync(p).isDirectory() ? jsFiles(p) : name.endsWith(".js") ? [p] : [];
  });
}

let failed = 0;
for (const f of jsFiles(root)) {
  try {
    execFileSync(process.execPath, ["--check", f], { stdio: "pipe" });
  } catch (e) {
    failed++;
    console.error(`✖ ${relative(root, f)}\n${String(e.stderr).split("\n").slice(0, 5).join("\n")}`);
  }
}

// Start the CLI in a throwaway HOME so the user's ~/.ai-agent is never read or written.
const home = mkdtempSync(join(tmpdir(), "ai-check-"));
try {
  execFileSync(process.execPath, [join(root, "agent.js"), "--help"], { stdio: "pipe", timeout: 20000, env: { ...process.env, HOME: home } });
} catch (e) {
  failed++;
  console.error(`✖ ai --help ne démarre pas\n${String(e.stderr).split("\n").slice(0, 8).join("\n")}`);
} finally {
  rmSync(home, { recursive: true, force: true });
}

if (failed) {
  console.error(`\n${failed} problème(s) : publication bloquée.`);
  process.exit(1);
}
console.log("✔ syntaxe et démarrage OK");
