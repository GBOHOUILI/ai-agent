// Every module must load: a syntax error in one of them breaks the whole CLI at startup (1.0.2 shipped broken).
import { test } from "node:test";
import assert from "node:assert/strict";

test("tools module loads and exposes its API", async () => {
  const tools = await import("../modules/tools/index.js");
  for (const name of ["isSafeCommand", "readFile", "writeFile", "fileExists", "listFiles", "buildDiff", "patchFile", "insertAfter", "run", "gitStatus", "gitDiff"]) {
    assert.equal(typeof tools[name], "function", `${name} should be exported`);
  }
});

test("every module loads", async () => {
  const modules = ["analytics", "cache", "llm", "organizer", "planner", "repl", "roadmap", "scanner", "tools"];
  for (const m of modules) await import(`../modules/${m}/index.js`);
  await import("../memory/index.js");
  await import("../commands/index.js");
  await import("../config/themes/index.js");
});
