import assert from "node:assert/strict";
import test from "node:test";
import existingFigures from "../content/original/0862/practice-diagrams.json";
import editions from "../content/original/0862/stage7-data-editions.json";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, packageTopic } from "../src/lib/content-package-content";
import { squarePublicQuestion } from "../src/lib/square-content";

const [edition] = editions;

test("Stage 7 statistics diagrams preserve the bank and existing charts", async () => {
  const previous = contentPackage(edition.key, edition.previousVersion);
  const current = contentPackage(edition.key, edition.version);
  const assets = new Map(edition.assets.map(asset => [asset.question_uid, asset]));
  const earlierFigures = new Map(Object.entries(existingFigures));
  const counts = new Map<string, number>();
  let existing = 0;
  let tables = 0;
  assert.equal((await readPackageAssets(current)).length, assets.size);
  assert.deepEqual(current.lessons, previous.lessons);
  assert.deepEqual(current.questions.map(question => question.id), previous.questions.map(question => question.id));
  for (const [index, question] of previous.questions.entries()) {
    const revised = current.questions[index];
    const asset = assets.get(question.id);
    const oldChart = earlierFigures.get(question.id);
    const prompt_html = asset ? revised.prompt_html.replace(/<figure>.*?<\/figure>/, "") : revised.prompt_html;
    assert.deepEqual({ ...revised, prompt_html }, question, question.id);
    if (question.lesson === "collecting-data") {
      assert(!asset);
      continue;
    }
    const lesson = current.lessons.find(lesson => lesson.key === question.lesson)!;
    const rendered = squarePublicQuestion(packageTopic(lesson.id, current.version)!, question.id)!;
    assert(!JSON.stringify(rendered).includes('"expected"'), question.id);
    if (oldChart) {
      existing++;
      assert(!asset && rendered.prompt.includes(oldChart.src));
    } else if (asset) {
      counts.set(question.lesson, (counts.get(question.lesson) ?? 0) + 1);
      assert.equal(asset.role, "STATEMENT");
      assert(rendered.prompt.includes(asset.file_id), question.id);
    } else {
      tables++;
      assert.match(question.prompt_html, /<table>/);
    }
  }
  assert.deepEqual(Object.fromEntries(counts), { "sorting-tables": 12, "bars-pies": 12, "interpreting-graphs": 13, "averages-range": 48 });
  assert.equal(existing, 63);
  assert.equal(tables, 32);
  for (const lesson of current.lessons) {
    const latest = packageTopic(lesson.id)!;
    assert(latest.compatibleVersions?.includes(edition.previousVersion));
    assert.deepEqual(latest.revisedQuestions, packageTopic(lesson.id, edition.previousVersion)!.revisedQuestions);
  }
});

test("the Venn investigation offers a fresh problem without changing the previous lesson", () => {
  const id = "lower-0862-s7-sorting-tables";
  assert(studyLayout(id, edition.version)?.study.sections.some(section => section.id === "venn-overlap-investigation"));
  assert(!studyLayout(id, edition.previousVersion)?.study.sections.some(section => section.id === "venn-overlap-investigation"));
  assert.equal(gradeStudyCheck(id, "stamp-and-postcard-count", "9", edition.version)?.status, "correct");
  assert.equal(gradeStudyCheck(id, "stamp-and-postcard-count", "2", edition.version)?.status, "retry");
});
