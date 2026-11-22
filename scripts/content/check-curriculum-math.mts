import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { contentPackages } from "../../src/lib/content-package-content";
import { mathPattern } from "../../src/lib/math-markup.mjs";

// KaTeX accepts some broken escapes as ordinary letters. Check the decoded
// source inside formula delimiters. Old immutable bank versions remain readable.
const corruptedEscape = /\times\b|\\ley\b|[A-Za-z0-9}]\ne(?=[+-]?\d)|\uFFFD/;
const issues: Record<string, string[]> = {};
let formulas = 0;

function inspect(value: unknown, location: string) {
  if (typeof value === "string") {
    for (const match of value.matchAll(mathPattern)) {
      const tex = match.slice(1).find(fragment => fragment !== undefined) ?? "";
      formulas++;
      if (corruptedEscape.test(tex)) (issues[location] ??= []).push(tex.slice(0, 150));
    }
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => inspect(item, location + "/" + index));
  } else if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) inspect(item, location + "/" + key);
  }
}

const base = "content/original";
for (const directory of readdirSync(base, { withFileTypes: true })) {
  if (!directory.isDirectory()) continue;
  const folder = join(base, directory.name);
  for (const filename of readdirSync(folder).filter(file => file.endsWith("-study.json"))) {
    inspect(JSON.parse(readFileSync(join(folder, filename), "utf8")), directory.name + "/" + filename);
  }
}
for (const pack of contentPackages) inspect(pack, pack.key + "-" + pack.version);
console.log(JSON.stringify({ formulas, issues }, null, 2));
if (Object.keys(issues).length) process.exitCode = 1;
