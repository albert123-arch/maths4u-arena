import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import manifest from "../content/original/0862/stage7-condition-editions.json";
import { studyLayout, studyRevision } from "../src/lib/authored-study";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, packageTopic } from "../src/lib/content-package-content";
import { validatePackageSvg } from "../src/lib/content-package-svg";
import { packageTask } from "../src/lib/content-packages";
import { squarePublicQuestion } from "../src/lib/square-content";

const [algebra, geometry, reasoning] = manifest.editions;
const topicId = (lesson: string) => "lower-0862-s7-" + lesson;
const visibleText = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

test("the corrected packages retain identities, earlier editions, marks and unrelated visuals", async () => {
  for (const edition of manifest.editions) {
    const previous = contentPackage(edition.key, edition.previousVersion);
    const current = contentPackage(edition.key, edition.version);
    const updated = new Set(edition.questions.map(q => q.id));
    assert.deepEqual(current.lessons, previous.lessons);
    assert.deepEqual(current.questions.map(q => q.id), previous.questions.map(q => q.id));
    const assets = await readPackageAssets(current);
    const priorIds = new Set(previous.assets?.map(asset => asset.file_id));
    assert.equal(assets.filter(({ asset }) => !priorIds.has(asset.file_id)).length, edition.assets.length);
    for (const [index, old] of previous.questions.entries()) {
      const revised = current.questions[index];
      if (!updated.has(old.id)) {
        assert.deepEqual(packageTask(current, revised), packageTask(previous, old));
        continue;
      }
      const partMarks = (q: typeof old) => q.parts.map(part => [part.label, part.marking_criteria.map(c => [c.code, c.marks])]);
      assert.deepEqual(partMarks(revised), partMarks(old));
      assert.equal(revised.family_uid, old.family_uid);
      assert.equal(revised.marks, old.marks);
      assert.deepEqual(revised.fields, [], "A written solution remains teacher-marked");
      assert.equal(packageTask(current, revised).parts[0].kind, "MANUAL");
      const lessonId = topicId(old.lesson);
      assert(packageTopic(lessonId, edition.version)?.revisedQuestions?.includes(old.id));
      const publicQuestion = squarePublicQuestion(packageTopic(lessonId, edition.version)!, old.id)!;
      assert.equal(publicQuestion.marks, old.marks);
      assert.equal(publicQuestion.manual, true);
    }
  }
  for (const edition of manifest.editions) {
    for (const id of edition.lessons) {
      const old = studyLayout(id, edition.previousVersion)!;
      const revised = studyLayout(id, edition.version)!;
      if (id === topicId("polygons-symmetry") && edition.version === "1.1.4") {
        const { sections, ...study } = revised.study;
        assert.deepEqual(sections.slice(-2).map(section => section.id), ["symmetry-trail", "symmetry-week"]);
        assert.deepEqual({ ...study, sections: sections.slice(0, -2) }, old.study);
      } else assert.deepEqual({ ...revised.study, sections: revised.study.sections.filter(s => s.id !== "apply") }, old.study);
      if (id !== topicId("angle-reasoning")) assert.deepEqual(revised.examples, old.examples);
    }
  }
});

test("each ribbon question has an integral solution and a distinct follow-up with independent marking", () => {
  const expected = [
    ["E01-0", 58, 10, 18, true], ["E01-1", 61, 8, 21, true],
    ["E01-2", 44, 12, 4, false], ["E01-3", 70, 9, 25, true],
    ["E04-0", 88, 15, 174, null], ["E04-1", 92, 12, 224, null],
    ["E04-2", 95, 10, 275, null], ["E04-3", 94, 16, 186, null],
  ] as const;
  for (const [suffix, total, length, result, fits] of expected) {
    const id = topicId("equations-inequalities") + "-" + suffix;
    const question = algebra.questions.find(q => q.id === id)!;
    const asset = algebra.assets.find(a => a.question_uid === id)!;
    const prompt = visibleText(question.prompt_html);
    const values = /Mina has (\d+) cm of ribbon\. She cuts (\d+) equal pieces and has (\d+) cm left\./.exec(prompt);
    assert(values, id);
    const [, original, pieces, extra] = values.map(Number);
    assert.equal(original, total);
    assert.equal((total - extra) / pieces, length);
    assert(question.answer_html.includes("x=" + length + "\\) cm"), id);
    assert.match(visibleText(question.parts[0].marking_criteria[1].description_html), new RegExp(`one piece is ${length} cm`, "i"));
    if (fits === null) {
      assert.equal(pieces * (length + extra), result);
      assert.match(visibleText(question.parts[1].marking_criteria[0].description_html), /inside every group/);
    } else {
      assert.equal(extra >= length, fits);
      assert.equal(Math.abs(extra - length), result);
      assert.match(question.answer_html, fits ? /Yes.*left/ : /No.*more ribbon/);
    }
    assert.match(question.parts[1].marking_criteria[1].description_html, new RegExp(`\\b${result} cm\\b`));
    assert.match(asset.caption, new RegExp(`${pieces} equal pieces of x cm and ${extra} cm left`));
    assert.equal((readFileSync(asset.path, "utf8").match(/>x cm<\/text>/g) ?? []).length, pieces);
  }
});

test("the short remainder in E01-2 is drawn shorter than one piece", () => {
  const final = contentPackage(algebra.key);
  const uid = topicId("equations-inequalities") + "-E01-2";
  const asset = final.assets?.find(item => item.question_uid === uid);
  assert(asset);
  const svg = readFileSync(asset.path, "utf8");
  const coordinates = [...svg.matchAll(/<polygon points="([^"]+)"/g)].map(match =>
    match[1].split(" ").map(point => Number(point.split(",")[0])));
  assert.equal(coordinates.length, 2);
  const [pieces, remainder] = coordinates.map(xs => Math.max(...xs) - Math.min(...xs));
  assert(remainder < pieces / 3);
  assert.match(asset.caption, /8 cm left/);
});

test("the right angle and its vertically opposite angle use named rays and visible labels", () => {
  const numbers = [[36, 54], [37, 53], [38, 52], [39, 51], [55, 35], [56, 34]] as const;
  for (const [i, [given, x]] of numbers.entries()) {
    const question = i < 4 ? geometry.questions[i].prompt_html : manifest.examples[i - 4].question;
    const steps = i < 4 ? geometry.questions[i].solution_html : manifest.examples[i - 4].solution.join("");
    assert.match(question, /AB and CD are perpendicular/);
    assert.match(question, /Angle EOC is .*Angle|Angle EOC is .*angle AOF is/);
    assert.match(steps, new RegExp(`x=90-${given}=${x}`));
    assert.match(steps, new RegExp(`vertically opposite.*y = ${given}`));
    const path = i < 4 ? geometry.assets[i].path : "public" + question.match(/src="([^"]+)"/)![1];
    const picture = readFileSync(path, "utf8");
    validatePackageSvg(Buffer.from(picture), 440, 280);
    assert.match(picture, new RegExp(`>${given}°</text>`));
    assert(picture.includes(">x°</text>"));
    assert(picture.includes(">y°</text>"));
    assert(picture.includes(">O</text>"));
    assert.match(picture, /x1="230" y1="149" x2="220" y2="149"/);
    assert(!picture.includes(`>${x}°</text>`), "The diagram does not show the missing angle");
  }
  const key = topicId("angle-reasoning");
  const old = studyLayout(key, geometry.previousVersion)!;
  const current = studyLayout(key, geometry.version)!;
  assert.deepEqual(current.examples.slice(0, 6), old.examples.slice(0, 6));
  assert.match(old.examples[6].question, /opposite angle of a°/);
  assert.match(current.examples[6].question, /conditions-right-angle-55/);
  assert.match(current.examples[7].question, /conditions-right-angle-56/);
  const newRevision = studyRevision(key, geometry.version)!;
  const oldRevision = studyRevision(key, geometry.previousVersion)!;
  assert.match(oldRevision.body, /parallel-angles.svg/);
  assert.match(newRevision.body, /conditions-right-angle-55.svg/);
  assert.match(newRevision.body, /Angle EOC is x°/);
  assert.equal(newRevision.checks, oldRevision.checks);
  assert.equal(newRevision.examTip, oldRevision.examTip);
});

test("all mug variants specify one extra mug and preserve the original totals and mark allocations", () => {
  const totals = [[35, 23], [37, 24], [39, 25], [41, 26]] as const;
  const old = contentPackage(reasoning.key, reasoning.previousVersion);
  for (const [i, [count, pairs]] of totals.entries()) {
    const revised = reasoning.questions[i];
    assert.match(revised.prompt_html, /one mug on its own/);
    assert.match(revised.prompt_html, new RegExp(`shelf has ${2 * pairs + 1} mugs`));
    assert(!/1 single|one mugs/.test([revised.prompt_html, revised.solution_html, revised.answer_html, revised.hint_html].join(" ")));
    assert.match(revised.answer_html, new RegExp(`${count} mugs.*${pairs} pairs`));
    assert.match(revised.parts[1].marking_criteria[1].description_html, /exactly one mug gives an odd total/);
    assert.match(old.questions.find(q => q.id === revised.id)!.prompt_html, /1 single mugs/);
  }
});
