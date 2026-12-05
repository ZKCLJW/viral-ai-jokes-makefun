// Viral AI One-Line Jokes — entry program.
//
// This program writes exactly one joke to /output/entry.txt (or to
// the directory MAKEFUN_OUTPUT_DIR names). Node standard library
// only, no network, the same bytes on every run.
//
// The joke: the agent now writes the apologies, so the breakup text
// had better grammar than its owner.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join as joinPath } from "node:path";

const GAG =
  "My AI agent now writes my apologies, so I got dumped by text and the text had better grammar than I do.";

function faultsIn(text: string): string[] {
  const faults: string[] = [];
  const total = [...text].length;
  if (total < 1 || total > 280) {
    faults.push(`a joke must run 1-280 characters; this one runs ${total}`);
  }
  if (text.trim() === "") {
    faults.push("a joke must not be blank");
  }
  if (/[\r\n]/.test(text)) {
    faults.push("a joke must be a single line");
  }
  const stops = (text.match(/[.!?]/g) ?? []).length;
  if (stops !== 1 || !/[.!?]$/.test(text)) {
    faults.push("a joke must be exactly one sentence");
  }
  if (!/agent/i.test(text)) {
    faults.push("the joke has to be about the agent");
  }
  return faults;
}

function emit(): void {
  const faults = faultsIn(GAG);
  if (faults.length > 0) {
    throw new Error(`joke rejected: ${faults.join("; ")}`);
  }
  const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(folder, { recursive: true });
  const file = joinPath(folder, "entry.txt");
  writeFileSync(file, GAG, "utf8");
  // Read the file back to confirm the write: the bytes on disk must
  // be the joke that passed the checks. A truncated write has to
  // fail here instead of travelling to the judge.
  const stored = readFileSync(file, "utf8");
  if (stored !== GAG) {
    throw new Error("entry.txt does not hold the checked joke");
  }
  console.log(`wrote entry.txt (${[...GAG].length} characters)`);
}

emit();
