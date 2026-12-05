// What Your Rice Cooker Has Been Waiting to Say — make.fun program/v1 entry.
// Writes exactly one line (the rice cooker's own words) to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic: same bytes on every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 140;

function scriptDir(): string {
  return dirname(fileURLToPath(import.meta.url));
}

function loadLine(): string {
  // The line lives next to this script; resolve it from the script file,
  // never from the working directory.
  const raw = readFileSync(join(scriptDir(), "line.txt"), "utf8");
  const line = raw.replace(/\r?\n$/, "").trim();
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry line must be 1-${MAX_CHARS} chars, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry line must be a single line");
  }
  return line;
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || "/output";
}

function main(): void {
  const line = loadLine();
  const outDir = outputDir();
  // The output dir is a mount point: create it if missing, never delete it.
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}

main();
