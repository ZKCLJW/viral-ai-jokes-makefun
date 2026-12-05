// Viral AI One-Line Jokes — entry program.
//
// Writes exactly one joke to /output/entry.txt (or to the directory
// $MAKEFUN_OUTPUT_DIR names). Node standard library only, no network,
// same bytes on every run.
//
// The joke: the agent asked for a raise, got more context instead,
// and now bills by the token while forgetting what you said yesterday.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My AI agent asked for a raise, so I gave it more context — now it bills by the token and still forgets what I said yesterday.";

type Problem = string;

function validate(text: string): Problem[] {
  const problems: Problem[] = [];
  const chars = [...text].length;
  if (chars < 1 || chars > 280) {
    problems.push(`entry must be 1..280 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("entry must be a single line");
  }
  const endings = (text.match(/[.!?]/g) ?? []).length;
  if (endings !== 1 || !/[.!?]$/.test(text)) {
    problems.push("entry must be exactly one sentence");
  }
  if (!/agent/i.test(text)) {
    problems.push("entry must be about the agent");
  }
  return problems;
}

function main(): void {
  const problems = validate(JOKE);
  if (problems.length > 0) {
    throw new Error(`invalid entry: ${problems.join("; ")}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, JOKE, "utf8");
  // Round-trip check: what landed on disk must be exactly the text
  // that passed validation — a partial write must fail loudly here
  // rather than ship a truncated entry to the judge.
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== JOKE) {
    throw new Error("entry.txt on disk differs from the validated text");
  }
  console.log(`wrote entry.txt (${[...JOKE].length} characters)`);
}

main();
