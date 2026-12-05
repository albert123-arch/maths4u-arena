# FP1 Roots: completion of the 44 retained mark schemes

Local stage, 5 December 2026. Commit title: `Digitise remaining FP1 Roots mark schemes`. Follows `fb766a4d`; no push or deployment.

## Scope and source comparison

Existing restricted archive chapter `maths4u-9231-fp1` → Roots of polynomial equations, Cubics and Quartics. The 65 existing question identities are unchanged. This stage transcribes the 44 remaining source-asset MS and retains the preceding 21 typed MS byte for byte: 65 text MS in total. No papers or questions are added.

The 44 legacy MS assets (42 distinct image hashes, about 4.8 MB) and all corresponding original PDFs were available locally. They were read in place, not downloaded, moved or replaced. The transcription retains the original column order, question/part groups, M/A/B criteria, FT notes, totals and alternative methods. Four historical layouts are supported: six-column commentary, four-column answer/guidance, three-column solution, and borderless prose. Formulae are KaTeX text and tables are real HTML, including merged question cells; no MS page image or PDF is substituted for text.

The new material contains 421 body rows and 504 formula occurrences. Visual comparison was supplemented with official-PDF mark-code coverage for every card. Full PDFs recovered cropped content, including an alternative-method tail, the final singular-matrix conclusion, and the three initial marks missing from a 2009 source crop. The original source assets and all previous revisions remain retained.

Twelve cards carry separate **Maths4U source notes**, rather than silently presenting an editorial observation as Cambridge guidance. These identify genuine printed sign/factor typographical errors, a duplicated/corrupted source line, a baseline exponent, a lost equality sign in a raster asset, and either/or totals. The copied marking criteria remain distinct from the previously independently checked Maths4U worked solutions. Typography restorations are explicit in those notes. Source errors retained for fidelity have their correct interpretation stated separately.

Some imported question totals were wrong: one source scheme is five marks while the old record says seven, and four either/or cards are fourteen marks rather than a combined twenty-eight. The card now displays the source-checked MS maximum when a valid source-bound transcription exists. Original database marks, task parts and historical work references are not overwritten.

## Additive storage and safe import

No new database migration is required. `ExamArchiveSupportRevision` already stores separate whole-question Answer, Hint, Solution and MS fields. The new importer copies the current reviewed support into a new immutable revision, changing only MS and its provenance. The local rehearsal added exactly 44 revisions (67 → 111). The 21 native typed MS and all earlier support revisions remain intact.

`scripts/exam-archive-mark-scheme-import.mts`:

- refuses non-test, non-loopback databases via the existing local client guard;
- checks passive HTML, complete KaTeX, exact table grids and question identities;
- reads each retained image and full PDF from explicit allowed local roots and checks its size and SHA-256;
- verifies that each image is already a source MS asset and that the PDF reference matches the actual examination paper;
- pins the entire original content hash and the expected reviewed parent, serialises imports per source row and applies the whole package atomically;
- requires a fresh dry-run hash to apply, supports idempotent repeats and never updates/deletes original source or earlier revisions;
- allows a later source-checked transcription correction as another revision, while refusing to replace a native typed MS through this workflow.

The answer/solution importer carries a valid typed MS forward. Replaying the older 65-question support pack adds zero revisions and cannot restore a legacy image MS.

## Private deliverables

Canonical private folder: `.local/archive-support-20261205/` (Git-ignored).

- `fp1-roots-ms.json`: 44 source-bound transcriptions and verification evidence.
- `prepare-fp1-ms.py`, `fp1-ms-editorial.json`: exact editorial builder and typed table data.
- `fp1-ms-originals.json`, `fp1-ms-original-comparison.json`: source hashes, PDF references/pages and code-coverage comparison.
- `fp1-roots-review.html`: complete offline owner review; all 65 cards have whole-question Answer, Solution and text MS.
- `before-ms-support.json`: exact pre-stage support revisions for all 65 cards.
- `browser-report.json`, `ms-offline-report.json`, `ms-preservation.json`: verification evidence.

Only the [metadata-only manifest](arena-fp1-roots-ms-20261205.json) is tracked. It contains hashes, question identities, layouts, row counts, maxima and page numbers, without examination statements, MS text, source URLs, local PDF paths or credentials.

Package fingerprint: `2ba2f6f44494587b4e4cd1273395470d1508e78938fc00581928dcb860f53385`.

## Local commands

From the canonical Arena root, using the supported Node 22 executable:

```powershell
& '.\.local\node22\node.exe' node_modules/tsx/dist/cli.mjs scripts/exam-archive-mark-scheme-import.mts `
  --source .local/archive-support-20261205/fp1-roots-ms.json `
  --env-file .local/arena-curriculum-release-20261204/qa.env `
  --asset-root 'D:\www\AS&A level maths\AS-Alevel' `
  --pdf-root 'D:\2025-2026\Furhter' `
  --pdf-root 'D:\www\arena\.local\cambridge-ms-20261204\public-source'
# Inspect the dry run. Apply only by appending --apply <fresh returned hash>.
```

Do not run the original finalisation helper after import without updating its reviewed-parent logic: it deliberately refuses to overwrite an already typed MS. The saved package can be verified and replayed idempotently with the importer.

Focused tests use `ARENA_ARCHIVE_SUPPORT_TEST_ENV`, `ARENA_ARCHIVE_SUPPORT_TEST_PACK`, `ARENA_ARCHIVE_MS_TEST_PACK`, `ARENA_ARCHIVE_MS_ASSET_ROOT` and `ARENA_ARCHIVE_MS_PDF_ROOTS` (explicit allowed roots separated by `|`). They run against the isolated `maths4u_test_*` database only. No real user credentials are stored in reports.

## Verification

- 33 focused tests passed, including both real isolated-database integrations. Source/parent/plan/scope/asset/PDF tampering is refused, and a later failure rolls back an actual preceding INSERT.
- Production-mode Webpack compilation and TypeScript checks passed; exact changed-code ESLint checks passed.
- All 65 statement, Answer, Solution and MS API responses match the reviewed packages. Transcribed cards expose their verified maximum and never return private source-proof paths.
- Eleven varied application cards at **375 and 1280 px** cover all four MS layouts, alternative questions, long expressions, matrices, explicit source notes and recovered criteria. Buttons remain separate and load only the selected resource. No raster MS, KaTeX errors, duplicate IDs, missing targets, page overflow or JS page errors in these cases.
- All 65 owner-review cards open text MS offline at both widths. The wide historical tables scroll within their own region, retaining readable column content.
- Guest, ungranted, wrong-syllabus, expired and revoked access are denied; an active scoped grant works. Temporary local grant fixtures are restored.
- All 110 independent algebra assertions from the reviewed solution stage were rerun without rewriting saved answers/solutions.
- Twenty protected table counts and three original-content CRC checks match the earlier baseline. All 65 raw internal sources, their mappings, previous support revisions, immutable task versions, assignments and progress are preserved.

## Remaining scope

AQ-13 is complete for this chapter. Other archive chapters still require their own editorial review; no completion claim is made for them. This stage does not push, deploy, upload private content or modify the primary maths4u.sbs installation.
