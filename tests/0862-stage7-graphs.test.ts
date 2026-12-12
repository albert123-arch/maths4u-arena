import assert from "node:assert/strict";
import test from "node:test";
import existingFigures from "../content/original/0862/practice-diagrams.json";
import editions from "../content/original/0862/stage7-graph-editions.json";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, packageTopic } from "../src/lib/content-package-content";
import { checkExact } from "../src/lib/exact-answer";
import { functionsModel } from "../src/lib/igcse-functions-model";
import { squarePublicQuestion } from "../src/lib/square-content";

const [edition] = editions;

test("the Stage 7 graph edition keeps all 180 task identities and grading data", async () => {
  const previous = contentPackage(edition.key, edition.previousVersion);
  const current = contentPackage(edition.key, edition.version);
  const assets = new Map(edition.assets.map(asset => [asset.question_uid, asset]));
  const older = new Map(Object.entries(existingFigures));
  const counts = new Map<string, number>();
  const files = await readPackageAssets(current);
  assert.equal(files.length, assets.size);
  assert.deepEqual(current.lessons, previous.lessons);
  assert.deepEqual(current.questions.map(question => question.id), previous.questions.map(question => question.id));
  assert.equal(current.questions.length, 180);
  let retained = 0;
  for (const [index, question] of previous.questions.entries()) {
    const revised = current.questions[index];
    const source = question.id === "lower-0862-s7-straight-line-graphs-P02-0"
      ? question.prompt_html.replace("parallel to the x-axis", "horizontal") : question.prompt_html;
    const asset = assets.get(question.id);
    assert.equal(revised.prompt_html.replace(/<figure>.*?<\/figure>/, ""), source, question.id);
    assert.deepEqual({ ...revised, prompt_html: question.prompt_html }, question, question.id);
    const lesson = current.lessons.find(lesson => lesson.key === question.lesson)!;
    const rendered = squarePublicQuestion(packageTopic(lesson.id, current.version)!, question.id)!;
    assert(!JSON.stringify(rendered).includes('"expected"'), question.id);
    if (!asset) {
      retained++;
      assert(rendered.prompt.includes(older.get(question.id)!.src), question.id);
      continue;
    }
    counts.set(question.lesson, (counts.get(question.lesson) ?? 0) + 1);
    assert.equal(asset.role, "STATEMENT");
    assert(rendered.prompt.includes(asset.file_id));
  }
  assert.equal(retained, 32);
  assert.deepEqual(Object.fromEntries(counts), { sequences: 48, functions: 44, "straight-line-graphs": 44, "rate-graphs": 12 });
  const drawingGrids = files.filter(({ asset }) => asset.caption.startsWith("Blank x and y axes"));
  assert.equal(drawingGrids.length, 8);
  for (const { asset, data } of drawingGrids) {
    assert.match(asset.question_uid, /straight-line-graphs-E\d+/);
    assert(!/<circle|<polyline|>\d+<\/text>/.test(data.toString()));
  }
  for (const lesson of current.lessons) {
    const latest = packageTopic(lesson.id)!;
    assert(latest.compatibleVersions?.includes(edition.previousVersion));
    assert.deepEqual(latest.revisedQuestions, packageTopic(lesson.id, edition.previousVersion)!.revisedQuestions);
  }
});

test("machine examples distinguish the three rules and the note checks stay in the new edition", () => {
  const models = [0, 1, 2].map(round => functionsModel("identify-machine", { round }));
  assert.deepEqual(models.map(model => model.examples), [
    [[0, 4], [2, 6], [5, 9]], [[0, 0], [2, 4], [5, 10]], [[0, 4], [2, 8], [5, 14]],
  ]);
  for (const model of models) {
    assert.equal(Object.keys(model.prediction.options!).filter(option => checkExact(model.prediction, option)).length, 1);
  }
  const links = [
    ["functions", "identify-machine-investigation", "sticker-sheet-output", "30"],
    ["straight-line-graphs", "plot-and-check-line", "fix-third-coordinate", "7"],
  ];
  for (const [lesson, section, check, answer] of links) {
    const id = "lower-0862-s7-" + lesson;
    assert(studyLayout(id, edition.version)?.study.sections.some(block => block.id === section));
    assert(!studyLayout(id, edition.previousVersion)?.study.sections.some(block => block.id === section));
    assert.equal(gradeStudyCheck(id, check, answer, edition.version)?.status, "correct");
    assert.equal(gradeStudyCheck(id, check, "6", edition.version)?.status, "retry");
  }
});
