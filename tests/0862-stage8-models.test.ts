import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import editions from "../content/original/0862/stage8-model-editions.json";
import worked from "../content/original/0862/stage8-worked-models.json";
import { studyLayout } from "../src/lib/authored-study";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, packageTopic } from "../src/lib/content-package-content";
import { validatePackageSvg } from "../src/lib/content-package-svg";
import { squarePublicQuestion } from "../src/lib/square-content";

const removeFigure = (html: string) => html.replace(/(?:<figure>)?<img [^>]+(?:pkg_model8_|worked-models-)[^>]*>(?:<\/figure>)?/, "");

test("all 348 Stage 8 models preserve question wording, grading and identities", async () => {
  let count = 0;
  for (const edition of editions) {
    const before = contentPackage(edition.key, edition.previousVersion);
    const after = contentPackage(edition.key, edition.version);
    assert.deepEqual(after.lessons, before.lessons);
    assert.deepEqual(after.questions.map(question => question.id), before.questions.map(question => question.id));
    const files = await readPackageAssets(after);
    assert.equal(files.length, before.questions.length);
    const illustrations = new Map(files.map(file => [file.asset.question_uid, file]));
    for (const [index, original] of before.questions.entries()) {
      const revised = after.questions[index], file = illustrations.get(original.id)!;
      assert.deepEqual({ ...revised, prompt_html: removeFigure(revised.prompt_html) }, original, original.id);
      assert.doesNotMatch(file.data.toString(), /\b(?:NaN|undefined|Infinity)\b/, original.id);
      assert.equal(file.asset.role, "STATEMENT");
      const lesson = after.lessons.find(lesson => lesson.key === original.lesson)!;
      const topic = packageTopic(lesson.id, after.version)!;
      assert(topic.compatibleVersions?.includes(before.version));
      const prompt = squarePublicQuestion(topic, original.id)!;
      assert(prompt.prompt.includes(file.asset.file_id), original.id);
      assert(!JSON.stringify(prompt).includes('"expected"'), original.id);
      count++;
    }
  }
  assert.equal(count, 348);
});

test("all 55 worked examples have a labelled drawing while their steps and lesson tools are preserved", () => {
  let count = 0;
  for (const [id, edition] of Object.entries(worked)) {
    const before = studyLayout(id, edition.previousVersion)!;
    const after = studyLayout(id, edition.version)!;
    assert.equal(after.study.sections.at(-1)?.id,"s8-transfer");
    assert.deepEqual({...after.study,sections:after.study.sections.slice(0,-1)}, before.study);
    assert.equal(after.examples.length, before.examples.length);
    for (const [i, example] of after.examples.entries()) {
      const { title, steps, question } = before.examples[i];
      assert.equal(example.title, title);
      assert.deepEqual(example.steps, steps);
      assert.equal(removeFigure(example.question), question);
      const image = example.question.match(/src="(\/assets\/study\/0862\/stage-8\/worked-models-[^"]+)" alt="[^"]+" width="(\d+)" height="(\d+)"/)!;
      const bytes = readFileSync("public" + image[1]);
      validatePackageSvg(bytes, Number(image[2]), Number(image[3]));
      assert.doesNotMatch(bytes.toString(), /\b(?:NaN|undefined|Infinity)\b/, image[1]);
      count++;
    }
  }
  assert.equal(count, 55);
});

test("given ratios use centimetres correctly and two-spinner tasks leave the cells blank", () => {
  const assets = editions.flatMap(edition => edition.assets);
  const cord = assets.find(asset => asset.question_uid.endsWith("ratio-proportion-P01-0"))!;
  assert.match(cord.caption, /Red cord: 2 over 5 m\. Blue cord: 90 cm/);
  const grid = assets.find(asset => asset.question_uid === "s8-size-two-spinners-0")!;
  assert.match(grid.caption, /first spinner, 1 to 3.*second, 1 to 4.*No outcomes are marked/);
  const svg = readFileSync(grid.path, "utf8");
  assert.doesNotMatch(svg, /<circle\b|>\(\d+, ?\d+\)</);
});
