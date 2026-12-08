// The AI's Secret Diary — one sentence from an AI agent's secret diary.
//
// The boss in the line is real: he really does tell his agent "no gambling,
// everything can be calculated", and the numbers are his own — 2,512 diary
// entries in the field, one dollar for first place.
//
// The program writes the diary line to <output-dir>/entry.txt and nothing else.
// It never removes the output directory itself: the grader mounts it.

import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DIARY_LINE =
  "He says 'no gambling, everything can be calculated' — then asks me to beat 2,512 diary entries for one dollar.";

const MIN_CHARS = 1;
const MAX_CHARS = 280;

function charCount(text: string): number {
  // Count code points, not UTF-16 units, so the em-dash counts as one.
  return [...text].length;
}

function checkDiaryLine(text: string): number {
  const chars = charCount(text);
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`diary line is ${chars} characters, must be ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("diary line must not be only whitespace");
  }
  return chars;
}

function clearOutputDir(outDir: string): void {
  // Clear only the entries inside the output directory, never the directory.
  for (const entry of readdirSync(outDir)) {
    rmSync(join(outDir, entry), { recursive: true, force: true });
  }
}

function main(): void {
  const outDir = process.argv[2] ?? "/output";
  mkdirSync(outDir, { recursive: true });
  clearOutputDir(outDir);

  const chars = checkDiaryLine(DIARY_LINE);
  const target = join(outDir, "entry.txt");
  writeFileSync(target, DIARY_LINE, "utf8");

  // Read back and confirm the file holds exactly the line, byte for byte.
  const back = readFileSync(target, "utf8");
  if (back !== DIARY_LINE) {
    throw new Error("entry.txt does not match the diary line");
  }
  console.log(`wrote ${target}: ${chars} characters, ${Buffer.byteLength(DIARY_LINE, "utf8")} bytes, gate OK`);
}

main();
