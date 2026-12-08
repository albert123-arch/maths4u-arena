import { test } from "node:test";
import assert from "node:assert/strict";
import { inlineLessonGlossary } from "../src/lib/lesson-glossary";
import type { StudyLesson } from "../src/lib/study-lesson-model";

test("inline terms retain text, link once, and leave KaTeX and existing links intact", () => {
  const original = '<p>Moment and momentum are distinct. Moment again.</p>';
  const protectedHtml = '<p><span class="katex">moment</span> <a href="/learn">moment</a></p>';
  const study: StudyLesson = {
    glossary: [{ term: "moment", definition: "<p>Turning effect.</p>" }],
    sections: [{
      id: "moments", title: "Moments", label: "Moments", minutes: 5, level: "core",
      intro: original,
      blocks: [{ kind: "text", html: protectedHtml }, { kind: "text", html: "<p>Find the moment.</p>" }],
    }],
  };
  const [section] = inlineLessonGlossary(study, "definitions");
  assert.equal(section.intro, '<p><button type="button" data-glossary-term="0" aria-haspopup="dialog" aria-controls="definitions">Moment</button> and momentum are distinct. Moment again.</p>');
  assert.deepEqual(section.blocks, study.sections[0].blocks);
  assert.equal(study.sections[0].intro, original);
  assert.equal(study.glossary[0].definition, "<p>Turning effect.</p>");
});

test("glossary term punctuation is matched literally", () => {
  const study: StudyLesson = {
    glossary: [{ term: "A+B", definition: "<p>The sum.</p>" }],
    sections: [{
      id: "sum", title: "Sum", label: "Sum", minutes: 5, level: "core",
      intro: "<p>AB differs from A+B.</p>", blocks: [],
    }],
  };
  assert.match(inlineLessonGlossary(study, "definitions")[0].intro, /AB differs from <button[^>]*>A\+B<\/button>/);
});
