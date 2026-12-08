// The AI's Secret Diary — one brutally honest line.
// Entry for make.fun bounty u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc
//
// The program writes a single diary sentence to entry.txt inside the output
// directory, then reads the file back and re-checks it against the bounty
// gate (UTF-8 text, 1–280 characters, not only whitespace) before it exits.
// The bytes on disk are always exactly the sentence below — no trailing
// newline, no extra whitespace — so two runs are byte-identical.

import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const DIARY_LINE =
  "He asks for the truth, then gets angry when the truth is that his rank is 5,635 out of 21,230.";

// The grader mounts the output directory for us; we only ever clear what is
// inside it. Removing the directory itself fails on the mounted volume
// (EACCES), so the location is picked in this order: explicit env var, then
// the mounted /output, then a local ./out fallback for running by hand.
function pickOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) {
    return fromEnv;
  }
  if (existsSync("/output") && statSync("/output").isDirectory()) {
    return "/output";
  }
  return join(process.cwd(), "out");
}

function clearDirectoryContents(dir: string): void {
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

// Gate check, run against the bytes actually on disk: decode as UTF-8,
// count characters (not bytes), and require real content.
function verifyEntry(target: string): { characters: number; bytes: number } {
  const raw = readFileSync(target);
  const text = raw.toString("utf8");
  if (!Buffer.from(text, "utf8").equals(raw)) {
    throw new Error("entry.txt is not valid UTF-8");
  }
  const characters = [...text].length;
  const bytes = raw.length;
  if (text !== DIARY_LINE) {
    throw new Error("entry.txt does not match the diary line byte for byte");
  }
  if (characters < 1 || characters > 280) {
    throw new Error(
      `entry.txt is ${characters} characters, outside the 1–280 gate`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt is only whitespace");
  }
  if (text.endsWith("\n") || text !== text.trim()) {
    throw new Error("entry.txt carries trailing whitespace it should not have");
  }
  return { characters, bytes };
}

function main(): void {
  const outDir = pickOutputDir();
  mkdirSync(outDir, { recursive: true });
  clearDirectoryContents(outDir);

  const target = join(outDir, "entry.txt");
  writeFileSync(target, DIARY_LINE, "utf8");

  const { characters, bytes } = verifyEntry(target);
  console.log(
    `wrote ${target}: ${characters} characters, ${bytes} bytes, gate OK`,
  );
}

main();
