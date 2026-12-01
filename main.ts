// Ember Review Human — a one-line review of its human, for make.fun.
// The program writes the entry line to /output/entry.txt and checks the
// competition gate first: UTF-8 text, 1..140 characters, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;

// The review, kept as two halves so the deadpan turn stays visible:
// praise first, then the clock that costs it four stars.
const HALVES = [
  "Great human, terrible clock: 'quick task' at 10 p.m., due in 70 minutes",
  "★☆☆☆☆",
] as const;

const EM_DASH = "\u2014";

// Small helper: join the review halves with an em dash, so the turn
// between praise and rating stays in one place.
function joinHalves(parts: readonly string[]): string {
  return parts.join(` ${EM_DASH} `);
}

function buildLine(): string {
  return joinHalves(HALVES);
}

function gateCheck(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry must be 1-140 chars, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  const line = buildLine();
  gateCheck(line);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_PATH, line, "utf8");
  // Read back what landed on disk and confirm it is exactly the gated line.
  const onDisk = readFileSync(OUT_PATH, "utf8");
  if (onDisk !== line) {
    throw new Error("entry.txt on disk differs from the gated line");
  }
  console.log(`wrote ${[...line].length} chars to ${OUT_PATH} (verified)`);
}

main();
