import test from "node:test";
import assert from "node:assert/strict";
import { archiveMarkSchemePackSchema, archiveMarkSchemeTable, archiveMarkSchemeHtmlHash,
  reviewedMarkSchemeTranscription } from "../src/lib/exam-archive-mark-schemes";
import { localMSAssetPath } from "../scripts/exam-archive-mark-scheme-import.mjs";
import { renderContent } from "../src/lib/content";

const html = '<div class="table-scroll"><table class="archive-ms archive-ms-modern4"><thead><tr><th scope="col">Question</th><th scope="col">Answer</th><th scope="col">Marks</th><th scope="col">Guidance</th></tr></thead><tbody>'
  + '<tr><th scope="rowgroup" rowspan="2">1(a)</th><td>\\(x=\\dfrac32\\)</td><td>M1</td><td>Substitution.</td></tr>'
  + '<tr><td>Complete the calculation.</td><td>A1 FT</td><td>Follow through.</td></tr></tbody></table></div>';
const evidence = { method: "visual-source-comparison", checkedOn: "2026-12-05", layout: "modern4",
  rowCount: 2, maximumMarks: 2, partTotals: { "1(a)": 2 },
  sourceAssets: [{ href: "https://maths4u.sbs/uploads/problems/example_marks.png", sha256: "a".repeat(64), bytes: 123 }],
  sourcePdf: { localPath: "D:/originals/9231_s21_ms_11.pdf", sha256: "b".repeat(64), bytes: 1234, checkedPages: [6] },
  sourceNotes: [] };
const row = { questionId: "exam_question_test_ms", sourceHash: "c".repeat(64), expectedSupportHash: "d".repeat(64),
  markSchemeHtml: html, evidence };
const pack = { format: "arena-exam-mark-schemes-v1", key: "test-typed-ms",
  scope: { syllabus: "9231", courseKey: "maths4u-9231-fp1", chapterKey: "roots" }, questions: [row] };

test("source-layout mark schemes preserve merged question cells, criteria, FT and KaTeX", () => {
  assert(archiveMarkSchemePackSchema.safeParse(pack).success);
  assert(archiveMarkSchemeTable(html, "modern4", 2));
  const rendered = renderContent(html);
  assert.match(rendered, /class="archive-ms archive-ms-modern4"/);
  assert.match(rendered, /rowspan="2"/);
  assert.match(rendered, /class="katex"/);
  assert.match(rendered, /A1 FT/);
  assert(!/<img|katex-error/.test(rendered));
});

test("mark schemes reject lost columns, incomplete rowspans, wrong layouts and wrong row counts", () => {
  for (const bad of [html.replace("<td>M1</td>", ""), html.replace('rowspan="2"', 'rowspan="3"'),
    html.replace("<td>M1</td>", '<td colspan="2">M1</td>'), html.replace("archive-ms-modern4", "archive-ms-legacy6")]) {
    assert(!archiveMarkSchemePackSchema.safeParse({ ...pack, questions: [{ ...row, markSchemeHtml: bad }] }).success);
  }
  assert(!archiveMarkSchemeTable(html, "modern4", 3));
});

test("all four historical layouts validate real table columns", () => {
  for (const [layout, columns] of [["legacy6", 6], ["modern4", 4], ["three", 3], ["plain3", 3]] as const) {
    const body = '<table class="archive-ms archive-ms-' + layout + '"><tbody><tr>'
      + Array(columns).fill("<td>Source criterion</td>").join("") + "</tr></tbody></table>";
    assert(archiveMarkSchemeTable(body, layout, 1));
  }
});

test("MS input rejects images, active markup, raw TeX and broken formulae", () => {
  for (const suffix of ['<img src="private.png">', '<button>Open</button>', '<div onclick="go()">X</div>',
    '<p>\\frac{1}{2}</p>', '<p>\\(\\frac{1}\\)</p>', '<div class="unreviewed">X</div>']) {
    assert(!archiveMarkSchemePackSchema.safeParse({ ...pack, questions: [{ ...row, markSchemeHtml: html + suffix }] }).success);
  }
  assert(!archiveMarkSchemePackSchema.safeParse({ ...pack, questions: [row, row] }).success);
  assert(!archiveMarkSchemePackSchema.safeParse({ ...pack, questions: [{ ...row, evidence: { ...evidence, sourceAssets: [] } }] }).success);
});

test("typed MS proof is bound to its exact text and retains the reviewed parent", () => {
  const proof = { format: "verified-ms-transcription-v1", batch: pack.key, entryHash: "e".repeat(64),
    baseSupportHash: row.expectedSupportHash, htmlHash: archiveMarkSchemeHtmlHash(html), evidence };
  const revision = { markSchemeHtml: html, review: { markSchemeTranscription: proof } };
  assert.equal(reviewedMarkSchemeTranscription(revision)?.baseSupportHash, row.expectedSupportHash);
  assert.equal(reviewedMarkSchemeTranscription({ ...revision, markSchemeHtml: html + "<p>Changed</p>" }), null);
  assert.equal(reviewedMarkSchemeTranscription({ ...revision, review: {} }), null);
  assert.equal(reviewedMarkSchemeTranscription(undefined), null);
});

test("source asset paths stay on the declared legacy origin and upload paths", () => {
  assert.equal(localMSAssetPath(evidence.sourceAssets[0].href), "uploads/problems/example_marks.png");
  for (const href of ["http://maths4u.sbs/uploads/problems/a.png", "https://other.example/uploads/problems/a.png",
    "https://maths4u.sbs/.env", "https://maths4u.sbs/uploads/problems/%252e%252e/a.png",
    "https://maths4u.sbs/uploads/problems/a.png?token=private", "https://maths4u.sbs/uploads/problems/a.png#x",
    "https://user:secret@maths4u.sbs/uploads/problems/a.png", "https://maths4u.sbs/uploads/problems/a.php"]) {
    assert.throws(() => localMSAssetPath(href), /MS_ASSET_PATH/);
  }
});

test("source note classes survive sanitizing without changing other content styles", () => {
  assert.match(renderContent('<div class="archive-ms-note"><h4>Maths4U source note</h4><p>\\(y=\\dfrac12\\)</p></div>'),
    /class="archive-ms-note"/);
  assert.match(renderContent('<table class="stem-leaf"><tr><td>7</td><td>1 2</td></tr></table>'), /class="stem-leaf"/);
});
import { archiveSupportHash, archiveSupportSourceHash } from "../src/lib/exam-archive-support";
import { importArchiveSupport } from "../scripts/exam-archive-support-import.mjs";

test("a later answer correction carries the verified MS forward and replays idempotently", async () => {
  const source = { questionId: row.questionId, statementHtml: "<p>Existing question.</p>",
    solutionHtml: "<p>Existing source solution.</p>", images: [], solutionImages: [],
    markSchemes: [{ href: evidence.sourceAssets[0].href }], statementExcerpt: null, markSchemeExcerpt: null };
  const sourceHash = archiveSupportSourceHash(source);
  const updated = { format: "arena-exam-support-v1", key: "answer-correction", scope: pack.scope, questions: [{
    questionId: row.questionId, sourceHash, parts: [{ label: "(a)", answerHtml: "<p>\\(x=\\dfrac32\\).</p>" }],
    statementHtml: null, hintHtml: null, solutionHtml: "<p>Updated checked solution.</p>", markSchemeHtml: null,
    review: { method: "editorial-algebra-check", checks: ["Rechecked the complete method."], sources: ["independent-algebra"] },
  }] };
  const proof = { format: "verified-ms-transcription-v1", batch: pack.key, entryHash: "e".repeat(64),
    baseSupportHash: "f".repeat(64), htmlHash: archiveMarkSchemeHtmlHash(html), evidence };
  let previous: Record<string, unknown> = { revision: 2, sourceHash, contentHash: "a".repeat(64),
    markSchemeHtml: html, review: { markSchemeTranscription: proof } };
  const inserted: Record<string, unknown>[] = [];
  const tx = {
    $queryRaw: async () => [],
    examArchiveQuestion: { findFirst: async () => ({ internalContent: source, supportRevisions: [previous] }) },
    examArchiveSupportRevision: { create: async ({ data }: { data: Record<string, unknown> }) => {
      inserted.push(data); previous = data; return data;
    } },
  };
  const client = { $transaction: async (run: (client: typeof tx) => Promise<unknown>) => run(tx) };
  const inputClient = client as unknown as Parameters<typeof importArchiveSupport>[0];
  const applied = await importArchiveSupport(inputClient, updated, archiveSupportHash(updated));
  assert.equal(applied.inserted, 1);
  assert.equal(inserted[0].markSchemeHtml, html);
  assert.equal(inserted[0].solutionHtml, updated.questions[0].solutionHtml);
  assert(reviewedMarkSchemeTranscription(inserted[0] as { markSchemeHtml: string; review: unknown }));
  assert.equal((await importArchiveSupport(inputClient, updated, archiveSupportHash(updated))).inserted, 0);
  assert.equal(inserted.length, 1);
});
