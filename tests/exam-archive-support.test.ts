import test from "node:test";
import assert from "node:assert/strict";
import { archiveSupportPackSchema, archiveSupportSourceHash, assembleArchiveAnswers,
  reviewedArchiveSupport } from "../src/lib/exam-archive-support";

const source = { questionId: "exam_question_abc", statementHtml: "<p>Two-part question.</p>",
  solutionHtml: "<p>Answer: The roots are</p><p>\\(x=2,3\\)</p>", images: [], solutionImages: [],
  markSchemes: [{ format: "verified-html", html: "<table><tr><td>M1</td></tr></table>" }] };
const entry = { questionId: source.questionId, sourceHash: archiveSupportSourceHash(source),
  parts: [{ label: "(a)", answerHtml: "<p>\\(x=2,3\\).</p>" },
    { label: "(b)(ii)", answerHtml: "<p>\\(2&lt;x&lt;3\\).</p>" }],
  hintHtml: null, solutionHtml: "<p>Factor the polynomial.</p>",
  markSchemeHtml: source.markSchemes[0].html,
  review: { method: "editorial-algebra-check", checks: ["Both printed parts and their formulae checked."],
    sources: ["stored-solution", "independent-algebra"] } };
const pack = { format: "arena-exam-support-v1", key: "test-roots", scope: {
  syllabus: "9231", courseKey: "maths4u-9231-fp1", chapterKey: "roots" }, questions: [entry] };

test("all printed answers form one whole-question block, preserving labels and formulae", () => {
  const valid = archiveSupportPackSchema.parse(pack);
  assert.equal(assembleArchiveAnswers(valid.questions[0].parts),
    "<h4>(a)</h4><p>\\(x=2,3\\).</p>\n<h4>(b)(ii)</h4><p>\\(2&lt;x&lt;3\\).</p>");
  assert(!/details|summary|button/.test(assembleArchiveAnswers(valid.questions[0].parts)));
});

test("a reviewed whole-question answer never uses a fragment from mixed source markup", () => {
  const revision = { ...entry, answerHtml: assembleArchiveAnswers(entry.parts) };
  assert.equal(reviewedArchiveSupport(source, revision)?.answerHtml, revision.answerHtml);
  assert(!reviewedArchiveSupport(source, revision)!.answerHtml!.includes("The roots are"));
  assert.equal(reviewedArchiveSupport(source, revision)?.markSchemeHtml, source.markSchemes[0].html);
});

test("editing any source component invalidates the saved support, including source diagrams and MS", () => {
  const revision = { ...entry, answerHtml: assembleArchiveAnswers(entry.parts) };
  for (const update of [
    { statementHtml: "Changed task" }, { solutionHtml: "Changed source" },
    { images: [{ id: "changed" }] }, { solutionImages: ["changed"] },
    { markSchemes: [] }, { markSchemeExcerpt: { version: 2 } },
  ]) assert.equal(reviewedArchiveSupport({ ...source, ...update }, revision), null);
  assert.equal(reviewedArchiveSupport(null, revision), null);
});

test("missing hints remain absent and MS remains a single unchanged table", () => {
  const revision = { ...entry, answerHtml: assembleArchiveAnswers(entry.parts) };
  assert.equal(reviewedArchiveSupport(source, revision)?.hintHtml, null);
  assert.equal(reviewedArchiveSupport(source, revision)?.markSchemeHtml, entry.markSchemeHtml);
});

test("source hash is stable across JSON object order and optional absent values", () => {
  assert.equal(archiveSupportSourceHash(source), archiveSupportSourceHash({ ...source,
    markSchemeExcerpt: null, statementExcerpt: null }));
  assert.equal(archiveSupportSourceHash({ ...source, images: [{ id: "a", svg: "b" }] }),
    archiveSupportSourceHash({ ...source, images: [{ svg: "b", id: "a" }] }));
});

test("editorial packs reject truncated answers, unsafe content, duplicates and empty part answers", () => {
  for (const answerHtml of ["<p>The roots are</p>", "<p>we have</p>", "<p> </p>",
    '<img src="https://example.com/private.png">', '<p onclick="alert(1)">2</p>', '<script>2</script>']) {
    assert.equal(archiveSupportPackSchema.safeParse({ ...pack, questions: [{ ...entry,
      parts: [{ label: "", answerHtml }] }] }).success, false);
  }
  for (const answerHtml of [String.raw`<p>\(\frac{1}\)</p>`, String.raw`<p>\(x=3</p>`]) {
    assert.equal(archiveSupportPackSchema.safeParse({ ...pack, questions: [{ ...entry,
      parts: [{ label: "", answerHtml }] }] }).success, false);
  }
  assert.equal(archiveSupportPackSchema.safeParse({ ...pack, questions: [entry, entry] }).success, false);
  assert.equal(archiveSupportPackSchema.safeParse({ ...pack, questions: [{ ...entry,
    parts: [entry.parts[0], entry.parts[0]] }] }).success, false);
});
