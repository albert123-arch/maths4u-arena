import assert from "node:assert/strict";
import test from "node:test";
import editions from "../content/original/0862/stage8-geometry-editions.json";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, packageTopic } from "../src/lib/content-package-content";
import { mensurationModels } from "../src/lib/igcse-mensuration-model";
import { squarePublicQuestion } from "../src/lib/square-content";

test("Stage 8 geometry preserves current marking and all 244 question identities", async () => {
  const counts = new Map<string, number>();
  for (const edition of editions) {
    const previous = contentPackage(edition.key, edition.previousVersion);
    const current = contentPackage(edition.key, edition.version);
    const assets = new Map(edition.assets.map(asset => [asset.question_uid, asset]));
    assert.equal((await readPackageAssets(current)).length, assets.size);
    assert.deepEqual(current.lessons, previous.lessons);
    assert.deepEqual(current.questions.map(question => question.id), previous.questions.map(question => question.id));
    for (const [index, question] of previous.questions.entries()) {
      const revised = current.questions[index];
      const asset = assets.get(question.id);
      const prompt_html = asset ? revised.prompt_html.replace(/<figure>.*?<\/figure>/, "") : revised.prompt_html;
      assert.deepEqual({ ...revised, prompt_html }, question, question.id);
      if (!asset) {
        assert.match(question.prompt_html, /^<p>An outdoor route/);
        continue;
      }
      counts.set(question.lesson, (counts.get(question.lesson) ?? 0) + 1);
      assert.equal(asset.role, "STATEMENT");
      const lesson = current.lessons.find(lesson => lesson.key === question.lesson)!;
      const topic = packageTopic(lesson.id, current.version)!;
      const rendered = squarePublicQuestion(topic, question.id)!;
      assert(rendered.prompt.includes(asset.file_id), question.id);
      assert(!JSON.stringify(rendered).includes('"expected"'), question.id);
    }
    for (const lesson of current.lessons) {
      const latest = packageTopic(lesson.id)!;
      const before = packageTopic(lesson.id, edition.previousVersion)!;
      assert(latest.compatibleVersions?.includes(edition.previousVersion));
      assert.deepEqual(latest.revisedQuestions, before.revisedQuestions);
    }
  }
  assert.deepEqual(Object.fromEntries(counts), {
    "polygons-circles": 48, "area-distance": 36, solids: 48, "angles-bearings": 48, "constructions-midpoints": 52,
  });
});

test("moving a triangle preserves area across the full range of parallelograms", () => {
  const model = mensurationModels["slide-parallelogram"];
  for (let base = 7; base <= 12; base++) {
    for (let height = 3; height <= 7; height++) {
      for (let offset = 1; offset <= 5; offset++) {
        const original = model.evaluate({ base, height, offset, piece: 0 });
        const rectangle = model.evaluate({ base, height, offset, piece: 1 });
        assert.deepEqual(original.results, [{ label: "Area", amount: base * height, unit: "cm²" }]);
        assert.deepEqual(original.results, rectangle.results);
        assert.notDeepEqual(original.shapes, rectangle.shapes);
      }
    }
  }
  const lesson = "lower-0862-s8-area-distance";
  assert(studyLayout(lesson, "1.1.1")?.study.sections.some(section => section.id === "slide-parallelogram-investigation"));
  assert(!studyLayout(lesson, "1.1.0")?.study.sections.some(section => section.id === "slide-parallelogram-investigation"));
  assert.equal(gradeStudyCheck(lesson, "compare-two-panel-areas", "26", "1.1.1")?.status, "correct");
  assert.equal(gradeStudyCheck(lesson, "compare-two-panel-areas", "13", "1.1.1")?.status, "retry");
});
