import assert from "node:assert/strict";
import test from "node:test";
import editions from "../content/original/0862/stage7-geometry-editions.json";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, packageTopic } from "../src/lib/content-package-content";
import { mensurationModels } from "../src/lib/igcse-mensuration-model";
import { squarePublicQuestion } from "../src/lib/square-content";

const [edition, correction] = editions;

test("Stage 7 geometry adds only original statement figures and preserves earlier editions", async () => {
  const before = contentPackage(edition.key, edition.previousVersion);
  const after = contentPackage(edition.key, correction.version);
  const assets = new Map([...edition.assets, ...correction.assets].map(asset => [asset.question_uid, asset]));
  const checkedAssets = await readPackageAssets(after);
  assert.equal(checkedAssets.length, 252);
  assert.deepEqual(after.questions.map(question => question.id), before.questions.map(question => question.id));
  assert.deepEqual(after.lessons, before.lessons);
  const counts = new Map<string, number>();
  for (const [index, question] of before.questions.entries()) {
    const revised = after.questions[index];
    const asset = assets.get(question.id);
    const prompt_html = asset ? revised.prompt_html.replace(/<figure>.*?<\/figure>/, "") : revised.prompt_html;
    assert.deepEqual({ ...revised, prompt_html }, question, question.id);
    if (!asset) continue;
    counts.set(question.lesson, (counts.get(question.lesson) ?? 0) + 1);
    assert.equal(asset.role, "STATEMENT");
    const topic = packageTopic(after.lessons.find(lesson => lesson.key === question.lesson)!.id, correction.version)!;
    const rendered = squarePublicQuestion(topic, question.id)!;
    assert(rendered.prompt.includes(asset.file_id), question.id);
    assert(!JSON.stringify(rendered).includes('"expected"'), question.id);
  }
  assert.deepEqual(Object.fromEntries(counts), { "shapes-lines": 44, area: 32, "solids-volume": 44, "views-surface": 44, "angle-reasoning": 44 });
  for (const lesson of after.lessons) {
    const latest = packageTopic(lesson.id)!;
    const previous = packageTopic(lesson.id, edition.previousVersion)!;
    assert.equal(latest.version, correction.version);
    assert(latest.compatibleVersions?.includes(edition.version));
    assert(latest.compatibleVersions?.includes(edition.previousVersion));
    assert.deepEqual(latest.revisedQuestions, previous.revisedQuestions);
  }
});

test("the two area cuts use different rectangles and the same total, with an independent check", () => {
  const model = mensurationModels["split-area"];
  assert.deepEqual(model.evaluate({ cut: 1 }).results.map(result => result.amount), [30, 12, 42]);
  assert.deepEqual(model.evaluate({ cut: 2 }).results.map(result => result.amount), [10, 32, 42]);
  const area = "lower-0862-s7-area";
  assert(studyLayout(area, correction.version)?.study.sections.some(section => section.id === "split-area-investigation"));
  assert(!studyLayout(area, edition.previousVersion)?.study.sections.some(section => section.id === "split-area-investigation"));
  assert.equal(gradeStudyCheck(area, "cut-out-rectangle-area", "51", correction.version)?.status, "correct");
  assert.equal(gradeStudyCheck(area, "cut-out-rectangle-area", "63", correction.version)?.status, "retry");
  assert(studyLayout("lower-0862-s7-polygons-symmetry", correction.version)?.study.sections.some(section => section.id === "symmetry-investigation"));
});
