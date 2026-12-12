import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import edition from "../content/original/0862/stage8-graph-edition.json";
import worked from "../content/original/0862/stage8-worked-graphs.json";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, packageTopic } from "../src/lib/content-package-content";
import { validatePackageSvg } from "../src/lib/content-package-svg";
import { squarePublicQuestion } from "../src/lib/square-content";

test("all 152 Stage 8 graph variants preserve their statements and grading", async () => {
  const before = contentPackage(edition.key, edition.previousVersion);
  const after = contentPackage(edition.key, edition.version);
  const assets = new Map(edition.assets.map(asset => [asset.question_uid, asset]));
  const files = await readPackageAssets(after);
  const counts = new Map<string, number>();
  assert.equal(files.length, 152);
  assert.deepEqual(after.lessons, before.lessons);
  assert.deepEqual(after.questions.map(question => question.id), before.questions.map(question => question.id));
  for (const [index, question] of before.questions.entries()) {
    const revised = after.questions[index];
    assert.deepEqual({ ...revised, prompt_html: revised.prompt_html.replace(/<figure>.*?<\/figure>/, "") }, question, question.id);
    const asset = assets.get(question.id)!;
    const lesson = after.lessons.find(lesson => lesson.key === question.lesson)!;
    const prompt = squarePublicQuestion(packageTopic(lesson.id, after.version)!, question.id)!;
    assert.equal(asset.role, "STATEMENT");
    assert(prompt.prompt.includes(asset.file_id), question.id);
    assert(!JSON.stringify(prompt).includes('"expected"'), question.id);
    counts.set(question.lesson, (counts.get(question.lesson) ?? 0) + 1);
  }
  assert.deepEqual(Object.fromEntries(counts), { sequences: 48, "linear-functions": 48, "straight-lines": 56 });
  for (const lesson of after.lessons) {
    const latest = packageTopic(lesson.id)!;
    assert(latest.compatibleVersions?.includes(edition.previousVersion));
    assert.deepEqual(latest.revisedQuestions, packageTopic(lesson.id, edition.previousVersion)!.revisedQuestions);
  }
  const travel = files.filter(({ asset }) => asset.caption.startsWith("Recorded time and distance from home"));
  assert.equal(travel.length, 16);
  for (const { data } of travel) {
    assert.equal([...data.toString().matchAll(/<circle\b/g)].length, 4);
    assert.doesNotMatch(data.toString(), /<polyline\b/);
  }
});

test("all 18 worked examples display their figures and retain the solution steps", () => {
  let count = 0;
  for (const [lesson, questions] of Object.entries(worked.examples)) {
    const before = studyLayout(lesson, edition.previousVersion)!;
    const after = studyLayout(lesson, edition.version)!;
    assert.equal(after.examples.length, before.examples.length);
    assert.equal(questions.length, after.examples.length);
    for (const [i, example] of after.examples.entries()) {
      count++;
      assert.match(example.question, /<img\b/);
      assert.equal(example.title, before.examples[i].title);
      assert.deepEqual(example.steps.map(step => step.replace(/<p><img[^>]+worked-graphs-[^>]+-solution\.svg[^>]*><\/p>/, "")), before.examples[i].steps);
      assert(!before.examples[i].question.includes("/worked-graphs-"));
      const asset = questions[i].match(/src="(\/assets\/study\/0862\/stage-8\/worked-graphs-[^"]+)" alt="[^"]+" width="(\d+)" height="(\d+)"/)!;
      validatePackageSvg(readFileSync("public" + asset[1]), Number(asset[2]), Number(asset[3]));
    }
  }
  assert.equal(count, 18);
  const models = studyLayout("lower-0862-s8-linear-functions", edition.version)!.examples;
  for (const [index, image] of Object.entries(worked.completed)) {
    const model = models[Number(index)];
    const asset = image.match(/src="(\/assets\/study\/0862\/stage-8\/worked-graphs-[^"]+)" alt="[^"]+" width="(\d+)" height="(\d+)"/)!;
    assert(!model.question.includes(asset[1]));
    assert(model.steps.at(-1)?.includes(asset[1]));
    validatePackageSvg(readFileSync("public" + asset[1]), Number(asset[2]), Number(asset[3]));
  }
});

test("the new edition retains the existing labs and adds a formative tile check", () => {
  for (const slug of ["linear-functions", "straight-lines"]) {
    const lesson = "lower-0862-s8-" + slug;
    const current=studyLayout(lesson, edition.version)!.study;
    assert.equal(current.sections.at(-1)?.id,"s8-transfer");
    assert.deepEqual({...current, sections:current.sections.slice(0,-1)}, studyLayout(lesson, edition.previousVersion)!.study);
  }
  const lesson = "lower-0862-s8-sequences";
  assert(studyLayout(lesson, edition.version)?.study.sections.some(section => section.id === "find-the-tile-position"));
  assert(!studyLayout(lesson, edition.previousVersion)?.study.sections.some(section => section.id === "find-the-tile-position"));
  assert.equal(gradeStudyCheck(lesson, "find-library-border", "7", edition.version)?.status, "correct");
  assert.equal(gradeStudyCheck(lesson, "find-library-border", "6", edition.version)?.status, "retry");
});
