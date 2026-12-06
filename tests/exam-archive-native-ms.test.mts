import test from "node:test";
import assert from "node:assert/strict";
import { archiveMarkSchemeHtmlHash, archiveMarkSchemePackSchema, nativeMarkSchemeForReview } from "../src/lib/exam-archive-mark-schemes";
import { renderArchiveMarkScheme } from "../src/lib/content";

const original = '<table><thead><tr><th>Question</th><th>Answer</th><th>Partial Marks</th><th>Guidance</th></tr></thead><tbody>'
  + '<tr><th>1(a)</th><td>\\(x=2\\)</td><td>M1 A1</td><td>Exact value.</td></tr>'
  + '<tr><th></th><td></td><td>2</td><td></td></tr></tbody></table>';
const html = original.replace('<table>', '<table class="archive-ms archive-ms-modern4">');
const pdf = { sha256: "a".repeat(64), document: "9231_s21_ms_21.pdf", pages: [6, 7] };
const schemes = [{ format: "verified-html", html: original, original: { "mark-scheme": pdf } }];
const evidence = { method: "visual-source-comparison" as const, checkedOn: "2026-12-06", layout: "modern4" as const,
  rowCount: 2, maximumMarks: 2, partTotals: { "1(a)": 2 }, sourceAssets: [],
  nativeSourceHtmlHash: archiveMarkSchemeHtmlHash(original),
  sourcePdf: { localPath: "D:/originals/" + pdf.document, sha256: pdf.sha256, bytes: 1234, checkedPages: pdf.pages }, sourceNotes: [] };
const pack = { format: "arena-exam-mark-schemes-v1", key: "test-native-ms",
  scope: { syllabus: "9231", courseKey: "maths4u-9231-fp2", chapterKey: "synthetic" },
  questions: [{ questionId: "exam_question_native_test", sourceHash: "b".repeat(64), expectedSupportHash: "c".repeat(64), markSchemeHtml: html, evidence }] };

test("native MS reviews without raster assets require an exact source HTML pin", () => {
  assert(archiveMarkSchemePackSchema.safeParse(pack).success);
  const missing = structuredClone(pack); delete (missing.questions[0].evidence as Partial<typeof evidence>).nativeSourceHtmlHash;
  assert(!archiveMarkSchemePackSchema.safeParse(missing).success);
  const invalid = structuredClone(pack); invalid.questions[0].evidence.nativeSourceHtmlHash = "invalid";
  assert(!archiveMarkSchemePackSchema.safeParse(invalid).success);
});

test("native correction proof identifies the stored text, original PDF and every reviewed page", () => {
  assert.equal(nativeMarkSchemeForReview(schemes, evidence, pdf.document), original);
  const snapshot = structuredClone(schemes);
  for (const altered of [
    { ...evidence, nativeSourceHtmlHash: "d".repeat(64) },
    { ...evidence, sourcePdf: { ...evidence.sourcePdf, sha256: "d".repeat(64) } },
    { ...evidence, sourcePdf: { ...evidence.sourcePdf, checkedPages: [6] } },
    { ...evidence, sourcePdf: { ...evidence.sourcePdf, checkedPages: [7, 6] } },
    { ...evidence, sourcePdf: { ...evidence.sourcePdf, checkedPages: [] } },
  ]) assert.equal(nativeMarkSchemeForReview(schemes, altered, pdf.document), null);
  assert.equal(nativeMarkSchemeForReview(schemes, evidence, "9231_s21_ms_23.pdf"), null);
  assert.equal(nativeMarkSchemeForReview([{ ...schemes[0], html: original + "<p>Changed.</p>" }], evidence, pdf.document), null);
  assert.deepEqual(schemes, snapshot);
});

test("native proof never accepts untyped, incomplete or unrelated source metadata", () => {
  for (const source of [null, [], [{ format: "verified-html", html: original }],
    [{ ...schemes[0], format: "ocr-unverified" }],
    [{ ...schemes[0], original: { "mark-scheme": { ...pdf, pages: [] } } }]]) {
    assert.equal(nativeMarkSchemeForReview(source, evidence, pdf.document), null);
  }
  assert.equal(nativeMarkSchemeForReview(schemes, { ...evidence, nativeSourceHtmlHash: undefined }, pdf.document), null);
});

test("Partial Marks headers preserve criteria, totals and responsive marking-table roles", () => {
  const rendered = renderArchiveMarkScheme(original);
  assert.match(rendered, /archive-ms-modern4/);
  assert.match(rendered, /archive-ms-marks/);
  assert.match(rendered, /archive-ms-part-total/);
  assert.match(rendered, /data-ms-label="Marks"/);
  assert.match(rendered, /M1 A1/);
  assert.match(rendered, /class="katex"/);
  assert(!/katex-error/.test(rendered));
});
