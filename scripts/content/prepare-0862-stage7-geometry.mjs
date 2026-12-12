// Run from the project root with node --import tsx.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { contentPackage } from "../../src/lib/content-package-content.ts";
import { builders, box, cuboidDimensions, width, height, escape } from "./0862-stage7-geometry-svg.mjs";

const root = "content/original/0862";
const assetRoot = root + "/geometry-svg";
const key = "0862-s7-shape-measure";
const previousVersion = "1.1.1";
const version = "1.1.2";
const pack = contentPackage(key, previousVersion);
assert.equal(pack.version, previousVersion);
mkdirSync(assetRoot, { recursive: true });
const prompts = {};
const assets = [];
const corrected = { key, previousVersion: version, version: "1.1.3", prompts: {}, assets: [] };
const counts = {};
function addFigure(question, figure, prompts, assets) {
  const { svg, caption } = figure;
  const sha256 = createHash("sha256").update(svg).digest("hex");
  const path = assetRoot + "/" + sha256 + ".svg";
  const file_id = "pkg_geom_" + sha256;
  writeFileSync(path, svg);
  assets.push({ question_uid: question.id, role: "STATEMENT", file_id, path, sha256,
    size: Buffer.byteLength(svg), width, height, mime: "image/svg+xml", caption });
  const diagram = `<figure><img src="/api/files/${file_id}" alt="${escape(caption)}" width="${width}" height="${height}"><figcaption>${escape(caption)}</figcaption></figure>`;
  const index = question.prompt_html.indexOf("<ol");
  prompts[question.id] = index < 0 ? question.prompt_html + diagram
    : question.prompt_html.slice(0, index) + diagram + question.prompt_html.slice(index);
}
for (const question of pack.questions) {
  const build = builders[question.lesson];
  if (!build) continue;
  assert(!/<(?:img|svg)\b/.test(question.prompt_html), question.id);
  const stem = /^<p>(.*?)<\/p>/.exec(question.prompt_html)?.[1];
  assert(stem, question.id);
  const figure = build(stem);
  if (!figure) continue;
  addFigure(question, figure, prompts, assets);
  if (question.lesson === "solids-volume" && stem.includes("A second block")) {
    const [first, second] = stem.matchAll(cuboidDimensions);
    assert(first && second, question.id);
    addFigure(question, box(first, second, true), corrected.prompts, corrected.assets);
  }
  counts[question.lesson] = (counts[question.lesson] ?? 0) + 1;
}
assert.deepEqual(counts, { "shapes-lines": 44, area: 32, "solids-volume": 44, "views-surface": 44, "angle-reasoning": 44 });
assert.equal(corrected.assets.length, 10);
writeFileSync(root + "/stage7-geometry-editions.json", JSON.stringify([{ key, previousVersion, version, prompts, assets }, corrected], null, 2) + "\n");
console.log(JSON.stringify(counts));
