// Run from the project root with node --import tsx.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { contentPackage } from "../../src/lib/content-package-content.ts";
import { validatePackageSvg } from "../../src/lib/content-package-svg.ts";
import { width } from "./0862-geometry-svg.mjs";
import { insertStatementFigure, stemFrom } from "./0862-data-svg.mjs";
import { placeValue, integers, factors, fractions, decimals, ratio } from "./0862-stage8-number-svg.mjs";
import { probability } from "./0862-stage8-probability-svg.mjs";

const root = "content/original/0862", drawings = root + "/data-svg";
const study = JSON.parse(readFileSync(root + "/stage-8-study.json", "utf8"));
const publicPath = "/assets/study/0862/stage-8";
const specs = [
  ["0862-s8-number-calculation", "1.1.0", "1.1.1", 140],
  ["0862-s8-fractions-ratio", "1.2.0", "1.2.1", 156],
  ["0862-s8-probability", "1.1.0", "1.1.1", 52],
];
const builders = {
  "place-value-rounding": placeValue, "integer-calculations": integers, "factors-multiples": factors,
  "fraction-calculations": fractions, "decimals-percentages": decimals, "ratio-proportion": ratio,
  "probability-models": probability,
};

const worked = {}, counts = {};
let workedCount = 0;
const editions = specs.map(([key, previousVersion, version, count]) => {
  const pack = contentPackage(key, previousVersion);
  assert.equal(pack.version, previousVersion);
  assert.equal(pack.questions.length, count);
  const prompts = {}, assets = [];
  for (const question of pack.questions) {
    const html = question.prompt_html;
    assert(!/<(?:img|svg)\b/.test(html), question.id);
    const { svg, caption, height } = builders[question.lesson](stemFrom(html), html);
    assert.doesNotMatch(svg, /\b(?:NaN|undefined|Infinity)\b/, question.id);
    const data = Buffer.from(svg);
    validatePackageSvg(data, width, height);
    const sha256 = createHash("sha256").update(data).digest("hex");
    const file_id = "pkg_model8_" + sha256, path = drawings + "/" + sha256 + ".svg";
    writeFileSync(path, data);
    assets.push({ question_uid: question.id, role: "STATEMENT", file_id, path, sha256, size: data.length,
      width, height, mime: "image/svg+xml", caption });
    prompts[question.id] = insertStatementFigure(html, "/api/files/" + file_id, caption, height);
    counts[question.lesson] = (counts[question.lesson] ?? 0) + 1;
  }
  for (const lesson of pack.lessons) {
    const examples = study[lesson.id].examples.map(({ question }, index) => {
      if (question.includes("<img")) return null;
      const { svg, caption, height } = builders[lesson.key](stemFrom(question), question);
      assert.doesNotMatch(svg, /\b(?:NaN|undefined|Infinity)\b/, lesson.id);
      validatePackageSvg(Buffer.from(svg), width, height);
      const file = `worked-models-${lesson.key}-${index + 1}.svg`;
      writeFileSync("public" + publicPath + "/" + file, svg);
      workedCount++;
      return insertStatementFigure(question, publicPath + "/" + file, caption, height);
    });
    worked[lesson.id] = { previousVersion, version, examples };
  }
  return { key, previousVersion, version, prompts, assets };
});
writeFileSync(root + "/stage8-model-editions.json", JSON.stringify(editions, null, 2) + "\n");
writeFileSync(root + "/stage8-worked-models.json", JSON.stringify(worked, null, 2) + "\n");
console.log(JSON.stringify({ practice: counts, worked: workedCount }));
