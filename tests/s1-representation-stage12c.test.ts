import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { gradeStudyCheck, studyLayout, studyRevision } from "../src/lib/authored-study";
import { bankRevision, packageAncestors } from "../src/lib/content-package-content";
import { renderContent } from "../src/lib/content";
import { gradeSquare, questionsForTopic } from "../src/lib/square-content";
import { permitsThreeSignificantFigures } from "../src/lib/s1-answer-precision";
import { cumulativePoints, graphValuesMatch, histogramHeights, leafRow, readGraphValues,
  validGraphLabel } from "../src/lib/s1-representation-model";

const edition = bankRevision("9709-s1-representation", "1.1.0")!;

for (const [lessonIndex, lesson] of edition.current.lessons.entries()) {
  test(`preserve ${lesson.key} and append the source example, check, diagram and construction`, () => {
    const before = studyLayout(lesson.id, "1.0.1")!;
    const after = studyLayout(lesson.id, "1.1.0")!;
    assert.deepEqual(after.examples.slice(0, before.examples.length), before.examples);
    assert.deepEqual(after.study.sections.slice(0, before.study.sections.length), before.study.sections);
    assert.equal(after.study.sections.at(-1)?.id, "statistics-transfer");
    const section = after.study.sections.at(-2)!;
    assert(section.id.startsWith("s1rd-"));
    const example = section.blocks.find(block => block.kind === "example");
    assert.equal(example?.index, before.examples.length);
    assert(after.examples[before.examples.length].steps.length > 0);
    const figure = section.blocks.find(block => block.kind === "figure")!;
    assert(readFileSync("public" + figure.figure.src, "utf8").startsWith("<svg"));
    assert.equal(section.blocks.filter(block => block.kind === "representationLab").length, 1);
    assert.notEqual(studyRevision(lesson.id, "1.1.0")?.examTip, studyRevision(lesson.id, "1.0.1")?.examTip);
    const check = section.blocks.find(block => block.kind === "check")!;
    const expected = ["11", "5", "120", "93/4", "19"][lessonIndex];
    assert.equal(gradeStudyCheck(lesson.id, check.id, expected, "1.1.0")?.status, "correct");
    assert.notEqual(gradeStudyCheck(lesson.id, check.id, "0", "1.1.0")?.status, "correct");
    assert.equal(gradeStudyCheck(lesson.id, check.id, expected, "1.0.1"), undefined);
    const rounding = ["11.01", "5.001", "120.1", "23.3", "19.01"][lessonIndex];
    assert.equal(gradeStudyCheck(lesson.id, check.id, rounding, "1.1.0")?.status === "correct", lessonIndex === 3);
  });
}

test("import only reviewed source IDs and preserve every previous task, lesson and figure", () => {
  assert.deepEqual(packageAncestors(edition.current).map(pack => pack.version), ["1.0.1"]);
  assert.deepEqual(edition.current.lessons, edition.previous.lessons);
  assert.equal(edition.previous.questions.length, 240);
  assert.deepEqual(edition.current.questions.slice(0, 240), edition.previous.questions);
  assert.deepEqual(edition.current.assets?.slice(0, edition.previous.assets?.length), edition.previous.assets);
  assert.equal(edition.retired?.size, 0);
  const added = edition.current.questions.filter(q => edition.changed.has(q.id));
  assert.equal(added.length, 32);
  assert.equal(added.filter(q => q.fields[0]?.type === "choice").length, 10);
  assert.equal(added.filter(q => q.fields[0]?.type === "number").length, 9);
  assert.equal(added.filter(q => q.collection === "exam").length, 13);
  const practice = new Map(edition.current.lessons.flatMap(lesson =>
    questionsForTopic(lesson.id, "1.1.0").map(q => [q.id, q] as const)));
  for (const q of added) {
    assert.match(q.id, /^S1RD-C01-/);
    for (const html of [q.prompt_html, q.answer_html, q.hint_html, q.solution_html]) {
      assert(!renderContent(html).includes("katex-error"), q.id);
    }
    for (const field of q.fields) {
      const answer = String(field.expected);
      const wrong = field.type === "choice" ? Object.keys(field.options!).find(key => key !== answer)! : "98765";
      assert(gradeSquare(practice.get(q.id)!, { [field.key]: answer }).correct, q.id);
      assert(!gradeSquare(practice.get(q.id)!, { [field.key]: wrong }).correct, q.id);
    }
    if (q.fields[0]?.type === "number") assert.equal(permitsThreeSignificantFigures(q.id, q.fields[0], q.prompt_html), q.id.endsWith("SHORT-011"));
    for (const image of edition.current.assets?.filter(asset => asset.question_uid === q.id) ?? []) {
      assert.equal(createHash("sha256").update(readFileSync(image.path)).digest("hex"), image.sha256);
      assert((image.role === "STATEMENT" ? q.prompt_html : q.solution_html).includes(image.file_id));
      if (image.role === "SOLUTION") assert(!q.prompt_html.includes(image.file_id));
    }
  }
});

test("accept equivalent graph entries and reject incorrect, unordered or missing values", () => {
  assert.deepEqual(histogramHeights, [2, 5, 2.4]);
  assert.deepEqual(cumulativePoints, [0, 8, 38, 62]);
  assert(graphValuesMatch(readGraphValues(["2", "5.0", "12 / 5"]), histogramHeights));
  for (const invalid of [["2", "5", "12/0"], ["2", "5", ""], ["2", "5", "4.2"], ["5", "2", "2.4"]]) {
    assert(!graphValuesMatch(readGraphValues(invalid), histogramHeights));
  }
  assert.equal(leafRow("1, 3 3"), "133");
  assert.equal(leafRow("3 1 3"), "313");
  assert(validGraphLabel(" TIME (min) ", ["Time in min", "Time (min)"]));
  assert(!validGraphLabel("Time", ["Time (min)"]));
});
