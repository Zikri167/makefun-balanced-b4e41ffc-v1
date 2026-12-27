import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDir = "/input";
const outputDir = "/output";

const names = readdirSync(inputDir).filter((name) => name.endsWith(".in"));
const inputName = names[0];
const id = inputName.slice(0, -3);
const data: Buffer = readFileSync(join(inputDir, inputName));

const stack = new Uint8Array(1000000);
let depth = 0;
let failed = false;
const answers: string[] = [];
const total = data.length;

for (let i = 0; i < total; i++) {
  const byte = data[i];

  if (byte === 10) {
    answers.push(!failed && depth === 0 ? "true\n" : "false\n");
    depth = 0;
    failed = false;
    continue;
  }

  if (failed) {
    continue;
  }

  if (byte === 40) {
    stack[depth] = 41;
    depth++;
  } else if (byte === 91) {
    stack[depth] = 93;
    depth++;
  } else if (byte === 123) {
    stack[depth] = 125;
    depth++;
  } else if (byte === 41 || byte === 93 || byte === 125) {
    if (depth === 0 || stack[depth - 1] !== byte) {
      failed = true;
    } else {
      depth--;
    }
  }
}

if (data.length > 0 && data[data.length - 1] !== 10) {
  answers.push(!failed && depth === 0 ? "true\n" : "false\n");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, id + ".out"), answers.join(""));
