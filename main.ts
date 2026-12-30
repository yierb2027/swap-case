import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = readdirSync(inputDir).find((name) => name.endsWith(".in"));
const text = readFileSync(inputDir + "/" + inputName, "utf8");
const answer = text.replace(/[a-zA-Z]/g, (letter) =>
  String.fromCharCode(letter.charCodeAt(0) ^ 32));
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/" + inputName.replace(/\.in$/, ".out"), answer);
