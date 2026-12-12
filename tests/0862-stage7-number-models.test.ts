import assert from "node:assert/strict";
import test from "node:test";
import editions from "../content/original/0862/stage7-number-model-editions.json";
import { gradeStudyCheck, studyLayout } from "../src/lib/authored-study";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { contentPackage, packageTopic } from "../src/lib/content-package-content";
import { squarePublicQuestion } from "../src/lib/square-content";

const expectedCounts = {
  "signed-integers": 44, "fraction-links": 48, "calculating-decimals": 44,
  "calculating-fractions": 34, "ratio-proportion": 56, "probability-language": 44, "probability-experiments": 48,
};

test("number and chance figures retain all established assessment data", async () => {
  const counts = new Map<string, number>();
  let symbolic = 0;
  for (const edition of editions) {
    const previous = contentPackage(edition.key, edition.previousVersion);
    const current = contentPackage(edition.key, edition.version);
    const assets = new Map(edition.assets.map(asset => [asset.question_uid, asset]));
    assert.equal((await readPackageAssets(current)).length, assets.size);
    assert.deepEqual(current.lessons, previous.lessons);
    assert.deepEqual(current.questions.map(question => question.id), previous.questions.map(question => question.id));
    for (const [index, question] of previous.questions.entries()) {
      const revised = current.questions[index];
      assert.deepEqual({ ...revised, prompt_html: question.prompt_html }, question, question.id);
      const asset = assets.get(question.id);
      if (!asset) {
        assert.equal(revised.prompt_html, question.prompt_html);
        if (question.lesson === "calculating-fractions") {
          symbolic++;
          assert.match(question.prompt_html, /^<p>The expression is /);
        }
        continue;
      }
      const expected = question.prompt_html.replace("It changes by 0.43 units.", "It rises by 0.43 units.")
        .replace("It changes by -0.8 units.", "It falls by 0.8 units.")
        .replaceAll("choosing a orange token", "choosing an orange token");
      assert.equal(revised.prompt_html.replace(/<figure>.*?<\/figure>/, ""), expected);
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
      assert.deepEqual(packageTopic(lesson.id, edition.version)!.revisedQuestions, packageTopic(lesson.id, edition.previousVersion)!.revisedQuestions);
      for (const uid of packageTopic(lesson.id, edition.version)!.revisedQuestions ?? []) {
        assert(latest.revisedQuestions?.includes(uid), uid);
      }
    }
  }
  assert.deepEqual(Object.fromEntries(counts), expectedCounts);
  assert.equal(symbolic, 10);
});

test("versioned practice diagrams keep the ratio game, its links and formative checks", () => {
  const lesson = "lower-0862-s7-ratio-proportion";
  const original = studyLayout(lesson, "1.3.0")!;
  const latest = studyLayout(lesson, "1.3.1")!;
  assert.deepEqual(latest, original);
  const labs = latest.study.sections.flatMap(section => section.blocks).filter(block => block.kind === "twoPartRatioLab");
  assert.equal(labs.length, 1);
  assert(labs[0].orderGame?.transferHref);
  assert.equal(gradeStudyCheck(lesson, "ratio-whole", "3/8", "1.3.1")?.status, "correct");
  assert.equal(gradeStudyCheck(lesson, "ratio-whole", "3/5", "1.3.1")?.status, "retry");
});
