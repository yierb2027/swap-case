import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir: string = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Sort so "the first .in file" is deterministic across filesystems.
const inputName: string | undefined = readdirSync(inputDir)
  .sort()
  .find((name) => name.endsWith(".in"));
if (inputName === undefined) {
  throw new Error(`No .in file found in ${inputDir}`);
}

const text: string = readFileSync(join(inputDir, inputName), "utf8");
const result: string = text.replace(/[A-Za-z]/g, (ch) =>
  ch === ch.toUpperCase() ? ch.toLowerCase() : ch.toUpperCase(),
);

mkdirSync(outputDir, { recursive: true });
// Replace only the trailing ".in" suffix, not an earlier ".in" in the name.
const outputName: string = `${inputName.slice(0, -".in".length)}.out`;
writeFileSync(join(outputDir, outputName), result, "utf8");
