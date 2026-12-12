import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import earlierFigures from "../content/original/0862/practice-diagrams.json";
import edition from "../content/original/0862/stage8-data-edition.json";
import worked from "../content/original/0862/stage8-worked-data.json";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, packageTopic } from "../src/lib/content-package-content";
import { validatePackageSvg } from "../src/lib/content-package-svg";
import { squarePublicQuestion } from "../src/lib/square-content";

test("Stage 8 statistics figures preserve the questions, prior charts and marking", async () => {
  const before = contentPackage(edition.key, edition.previousVersion);
  const after = contentPackage(edition.key, edition.version);
  const assets = new Map(edition.assets.map(asset => [asset.question_uid, asset]));
  const older = new Map(Object.entries(earlierFigures));
  const counts = new Map<string, number>();
  const files = await readPackageAssets(after);
  assert.equal(files.length, 156);
  assert.deepEqual(after.lessons, before.lessons);
  assert.deepEqual(after.questions.map(question => question.id), before.questions.map(question => question.id));
  assert.equal(after.questions.length, 196);
  let retained = 0, textOrTable = 0;
  for (const [index, question] of before.questions.entries()) {
    const revised = after.questions[index];
    assert.deepEqual({ ...revised, prompt_html: revised.prompt_html.replace(/<figure>.*?<\/figure>/, "") }, question, question.id);
    const lesson = after.lessons.find(lesson => lesson.key === question.lesson)!;
    const rendered = squarePublicQuestion(packageTopic(lesson.id, after.version)!, question.id)!;
    assert(!JSON.stringify(rendered).includes('"expected"'), question.id);
    const asset = assets.get(question.id);
    const old = older.get(question.id);
    if (asset) {
      counts.set(question.lesson, (counts.get(question.lesson) ?? 0) + 1);
      assert.equal(asset.role, "STATEMENT");
      assert(rendered.prompt.includes(asset.file_id), question.id);
      assert(!old, question.id);
    } else if (old) {
      retained++;
      assert(rendered.prompt.includes(old.src));
    } else {
      textOrTable++;
      assert.match(question.prompt_html, /^(<p>A survey team invites|<p>The table counts a first activity choice)/);
    }
  }
  assert.deepEqual(Object.fromEntries(counts), { sampling: 32, "tables-charts": 38, "data-graphs": 38, "compare-data": 48 });
  assert.equal(retained, 10);
  assert.equal(textOrTable, 30);
  for (const lesson of after.lessons) {
    const latest = packageTopic(lesson.id)!;
    assert(latest.compatibleVersions?.includes(edition.previousVersion));
    assert.deepEqual(latest.revisedQuestions, packageTopic(lesson.id, edition.previousVersion)!.revisedQuestions);
  }
  const blank = files.filter(({ asset }) => asset.caption.startsWith("Blank grid for planning"));
  assert.equal(blank.length, 8);
  blank.forEach(({ data }) => assert.doesNotMatch(data.toString(), /<circle|<polyline|>\d+<\/text>/));
});

test("all forty worked examples display their diagrams with the same solution steps", () => {
  let added = 0, retained = 0;
  for (const [lesson, entries] of Object.entries(worked)) {
    const before = studyLayout(lesson, edition.previousVersion)!;
    const after = studyLayout(lesson, edition.version)!;
    assert.equal(after.examples.length, before.examples.length);
    for (const [index, example] of after.examples.entries()) {
      assert.match(example.question, /<img\b/);
      assert.equal(example.title, before.examples[index].title);
      assert.deepEqual(example.steps, before.examples[index].steps);
      if (!entries[index]) {
        retained++;
        assert.equal(example.question, before.examples[index].question);
        continue;
      }
      added++;
      assert(!before.examples[index].question.includes("/worked-data-"));
      const marker = entries[index]!.match(/src="(\/assets\/study\/0862\/stage-8\/worked-data-[^"]+)" alt="[^"]+" width="(\d+)" height="(\d+)"/)!;
      validatePackageSvg(readFileSync("public" + marker[1]), Number(marker[2]), Number(marker[3]));
    }
  }
  assert.equal(added, 35);
  assert.equal(retained, 5);
});

test("the new spread investigation keeps the previous lesson intact", () => {
  const id = "lower-0862-s8-compare-data";
  assert(studyLayout(id, edition.version)?.study.sections.some(section => section.id === "same-median-different-range"));
  assert(!studyLayout(id, edition.previousVersion)?.study.sections.some(section => section.id === "same-median-different-range"));
  assert.equal(gradeStudyCheck(id, "difference-between-walk-times", "6", edition.version)?.status, "correct");
  assert.equal(gradeStudyCheck(id, "difference-between-walk-times", "10", edition.version)?.status, "retry");
});
