import assert from "node:assert/strict";
import test from "node:test";
import editions from "../content/original/0862/stage9-geometry-editions.json";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, packageTopic } from "../src/lib/content-package-content";
import { mensurationModels } from "../src/lib/igcse-mensuration-model";
import { squarePublicQuestion } from "../src/lib/square-content";

test("Stage 9 geometry adds reviewed statement figures to the existing bank", async () => {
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
        assert.match(question.prompt_html, /^<p>A log records/);
        continue;
      }
      counts.set(question.lesson, (counts.get(question.lesson) ?? 0) + 1);
      const lesson = current.lessons.find(lesson => lesson.key === question.lesson)!;
      const rendered = squarePublicQuestion(packageTopic(lesson.id, current.version)!, question.id)!;
      assert.equal(asset.role, "STATEMENT");
      assert(rendered.prompt.includes(asset.file_id), question.id);
      assert(!JSON.stringify(rendered).includes('"expected"'), question.id);
    }
    for (const lesson of current.lessons) {
      const latest = packageTopic(lesson.id)!;
      assert(latest.compatibleVersions?.includes(edition.previousVersion));
      assert.deepEqual(latest.revisedQuestions, packageTopic(lesson.id, edition.previousVersion)!.revisedQuestions);
    }
  }
  assert.deepEqual(Object.fromEntries(counts), {
    "circles-compound": 48, "units-volume": 28, "surface-symmetry": 44, pythagoras: 44,
    "polygons-angles": 44, "bearings-construction": 52,
  });
});

test("the drawn squares remain squares in both orientations and have the correct area ratio", () => {
  const model = mensurationModels["pythagoras-squares"];
  for (let base = 3; base <= 8; base++) {
    for (let height = 3; height <= 8; height++) {
      for (const turn of [0, 1]) {
        const areas = [base ** 2, height ** 2, base ** 2 + height ** 2];
        const { shapes, results } = model.evaluate({ base, height, turn });
        assert.deepEqual(results.map(result => result.amount), areas);
        const squares = shapes.filter(shape => shape.kind === "polygon");
        assert.equal(squares.length, 3);
        const drawnAreas = squares.map(square => {
          const points = square.points.split(" ").map(point => point.split(",").map(Number));
          const side = points.map(([x, y], index) => {
            const [u, v] = points[(index + 1) % 4];
            return [u - x, v - y];
          });
          for (const [index, [x, y]] of side.entries()) {
            const [u, v] = side[(index + 1) % 4];
            assert(Math.abs(x * u + y * v) < 1e-7);
            assert(Math.abs(Math.hypot(x, y) - Math.hypot(u, v)) < 1e-7);
          }
          return side[0][0] ** 2 + side[0][1] ** 2;
        });
        drawnAreas.forEach((area, index) => assert(Math.abs(area / drawnAreas[0] - areas[index] / areas[0]) < 1e-7));
      }
    }
  }
  const lesson = "lower-0862-s9-pythagoras";
  assert(studyLayout(lesson, "1.1.1")?.study.sections.some(section => section.id === "pythagoras-squares-investigation"));
  assert(!studyLayout(lesson, "1.1.0")?.study.sections.some(section => section.id === "pythagoras-squares-investigation"));
  assert.equal(gradeStudyCheck(lesson, "find-diagonal-brace", "15", "1.1.1")?.status, "correct");
  assert.equal(gradeStudyCheck(lesson, "find-diagonal-brace", "21", "1.1.1")?.status, "retry");
});
