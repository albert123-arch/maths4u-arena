// Run from the project root with node --import tsx.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { contentPackage } from "../../src/lib/content-package-content.ts";
import { validatePackageSvg } from "../../src/lib/content-package-svg.ts";
import { width, escape } from "./0862-geometry-svg.mjs";
import { insertStatementFigure, stemFrom } from "./0862-data-svg.mjs";
import { completedWorkedLine, stage8GraphBuilders } from "./0862-stage8-graph-svg.mjs";

const root = "content/original/0862", drawings = root + "/data-svg";
const publicPath = "/assets/study/0862/stage-8";
const study = JSON.parse(readFileSync(root + "/stage-8-study.json", "utf8"));
const key = "0862-s8-sequences-graphs", previousVersion = "1.2.0", version = "1.2.1";
const pack = contentPackage(key, previousVersion);
assert.equal(pack.version, previousVersion);

mkdirSync(drawings, { recursive: true });
const counts = {}, prompts = {}, assets = [];
for (const question of pack.questions) {
  const html = question.prompt_html;
  assert(!/<(?:img|svg)\b/.test(html), question.id);
  const { svg, caption, height } = stage8GraphBuilders[question.lesson](stemFrom(html), html);
  const bytes = Buffer.from(svg);
  validatePackageSvg(bytes, width, height);
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  const file_id = "pkg_graph8_" + sha256, path = drawings + "/" + sha256 + ".svg";
  writeFileSync(path, bytes);
  assets.push({ question_uid:question.id, role:"STATEMENT", file_id, path, sha256, size:bytes.length,
    width, height, mime:"image/svg+xml", caption });
  prompts[question.id] = insertStatementFigure(html, "/api/files/" + file_id, caption, height);
  counts[question.lesson] = (counts[question.lesson] ?? 0) + 1;
}
assert.deepEqual(counts, { sequences:48, "linear-functions":48, "straight-lines":56 });
writeFileSync(root + "/stage8-graph-edition.json", JSON.stringify({ key, previousVersion, version, prompts, assets }, null, 2) + "\n");

const examples = {}, completed = {};
let added = 0;
for (const lesson of pack.lessons) {
  examples[lesson.id] = study[lesson.id].examples.map(({ question }, index) => {
    assert(!/<(?:img|svg)\b/.test(question), lesson.id);
    const { svg, caption, height } = stage8GraphBuilders[lesson.key](stemFrom(question), question);
    validatePackageSvg(Buffer.from(svg), width, height);
    const file = "worked-graphs-" + lesson.key + "-" + (index+1) + ".svg";
    writeFileSync("public" + publicPath + "/" + file, svg);
    const solution = lesson.key === "linear-functions" ? completedWorkedLine(stemFrom(question)) : undefined;
    if (solution) {
      const path = publicPath + "/worked-graphs-" + lesson.key + "-" + (index + 1) + "-solution.svg";
      validatePackageSvg(Buffer.from(solution.svg), width, solution.height);
      writeFileSync("public" + path, solution.svg);
      completed[index] = `<p><img src="${path}" alt="${escape(solution.caption)}" width="${width}" height="${solution.height}"></p>`;
    }
    added++;
    return insertStatementFigure(question, publicPath + "/" + file, caption, height);
  });
}
assert.equal(added, 18);
assert.deepEqual(Object.keys(completed), ["4","5"]);
writeFileSync(root + "/stage8-worked-graphs.json", JSON.stringify({ examples, completed }, null, 2) + "\n");
console.log(JSON.stringify({ practice: counts, worked: added }));
