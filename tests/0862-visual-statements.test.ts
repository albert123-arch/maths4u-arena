import assert from "node:assert/strict";
import test from "node:test";
import editions from "../content/original/0862/coordinate-visual-editions.json";
import { contentPackage, packageTopic } from "../src/lib/content-package-content";
import { readPackageAssets } from "../src/lib/content-package-assets";
import { symmetryReflection } from "../src/lib/igcse-transformations-model";
import { squarePublicQuestion } from "../src/lib/square-content";

test("288 existing 0862 questions add only statement figures and preserve their keys and marks", async () => {
  let count = 0;
  for (const edition of editions) {
    const before = contentPackage(edition.key, edition.previousVersion);
    const after = contentPackage(edition.key, edition.version);
    const changes = new Map(Object.entries(edition.prompts));
    const assets = await readPackageAssets(after);
    assert.equal(after.questions.length, before.questions.length);
    assert.deepEqual(after.lessons, before.lessons);
    for (const question of before.questions) {
      const revised = after.questions.find(candidate => candidate.id === question.id)!;
      assert.deepEqual({ ...revised, prompt_html: question.prompt_html }, question);
      if (!changes.has(question.id)) {
        assert.equal(revised.prompt_html, question.prompt_html);
        continue;
      }
      count++;
      const media = edition.assets.find(item => item.question_uid === question.id)!;
      assert.equal(media.role, "STATEMENT");
      assert(revised.prompt_html.includes(media.file_id));
      assert(assets.some(({ asset }) => asset.file_id === media.file_id && asset.question_uid === question.id));
      assert.equal(revised.prompt_html.replace(/<figure>.*?<\/figure>/, ""), question.prompt_html);
      const lesson = after.lessons.find(lesson => lesson.key === revised.lesson)!;
      const topic = packageTopic(lesson.id, edition.version)!;
      assert(topic.compatibleVersions?.includes(edition.previousVersion));
      // A predecessor may have changed teaching content for this same question.
      const predecessor = packageTopic(lesson.id, edition.previousVersion);
      assert.equal(!!topic.revisedQuestions?.includes(question.id), !!predecessor?.revisedQuestions?.includes(question.id));
      const rendered = squarePublicQuestion(topic, question.id)!;
      assert(rendered.prompt.includes(media.file_id));
      assert(!JSON.stringify(rendered).includes('"expected"'));
    }
    assert.equal(edition.assets.length, changes.size);
  }
  assert.equal(count, 288);
});

test("The overlap model recognises the rectangle's two axes and the square's four axes", () => {
  assert.deepEqual([0, 1, 2, 3].map(axis => symmetryReflection(false, axis).matches), [true, true, false, false]);
  assert.deepEqual([0, 1, 2, 3].map(axis => symmetryReflection(true, axis).matches), [true, true, true, true]);
});
