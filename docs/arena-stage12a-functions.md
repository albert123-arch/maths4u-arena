# Stage 12A · 9709 Pure 1 Functions

10 December 2026 · local QA release `9709-p1-functions@1.1.0`

| Scope | Lessons | New multiple choice | New short answer | New written | Retained |
|---|---:|---:|---:|---:|---:|
| Functions | 5 | 27 | 9 | 5 | 240 |

The reviewed questions from the pinned [Stage 11 manifest](arena-content-import-manifest.json) retain their source IDs. The edition keeps the five existing lesson IDs, notes, diagrams, checkpoints, revision sheets and written workflows. Version 1.0.1 remains in the immutable history. The 119 unselected source items include overlapping variants, separate assessments, items that need a graph-marking rubric and extensions. They remain in the owner archive.

The chapter uses the shared CourseReader and QuestionViewer with the existing routes and legacy question links. Inverse graphs gains the inverse reflection explorer from the source package. Its five curves illustrate reflection in `y = x`, the exchange of domain and range, an optional excluded endpoint and a reciprocal branch with asymptotes. Classroom Mode uses the same model.

## Local application and preservation

The baseline dry run on the loopback QA database returned `ALREADY_APPLIED` for 1.0.1 with 240 skips. The 1.1.0 plan proposed 41 creates, zero updates, 240 skips, zero retirements, zero deleted progress records and zero lesson changes. Arena applied the matching plan token through its existing package transaction. The repeat plan returned `ALREADY_APPLIED` with 281 skips.

Thirty-one checks covered 6,585 existing rows before and after the import, including tasks, immutable versions, mappings, assets, assignments, answers, reviews, bookmarks, archive records and progress. All protected fingerprints matched. A synthetic student’s correct answer recorded on 1.0.1 remained visible after the release.

1. Run `python -X utf8 scripts/content/prepare-p1-functions-stage12a.py` in the repository root. It checks the full archive and bank SHA-256 values against the Stage 11 manifest and reproduces the selected package JSON.
2. Verify the isolated fixture from `.local/arena-curriculum-release-20261204/qa.env` and loopback MariaDB port 33317. A synthetic administrator can run the [package dry run](http://127.0.0.1:3196/admin/content-packages/9709-p1-functions#validate-content). On a 1.0.1 fixture, expect the 41/0/240 result above.
3. The guarded local scripts and redacted receipts are under `.local/stage12a-functions-*`. The [local preview instructions](arena-stage-status.md#restart-on-this-checkout) reuse the isolated fixture.

## Local preview

- [Functions chapter](http://127.0.0.1:3196/courses/maths4u-9709-p1/chapters/functions)
- [Inverse reflection explorer](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_functions_inverse_graphs#reflect-in-the-diagonal)
- [Composite functions practice](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_functions_composite?item=9709-p1-fn-short-010#practice)
- [Written inverse graphs question](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_functions_inverse_graphs?exam=9709-p1-fn-exam-017#challenge)

## Verification

The archive QA passed 100 assertions, including 91 independently calculated parts. The standalone Webpack build, TypeScript, focused ESLint, all 32 focused native tests and three focused Playwright tests passed.

Chromium verified all five lessons at 1280 and 375 px, the explorer’s reflection and excluded endpoint, the mobile contents drawer, focus, native fullscreen, both question views, MCQ and exact domain grading, bookmarks, old question links, worked solutions and View as student. It also verified that the new model is included in the Classroom Mode deck. Legacy exam diagram dimensions initially expanded the 375 px document to 753 px. Constraining the QuestionViewer column restored the document width to 375 px. The loopback preview returned HTTP 200 from `/api/health`.

The QA file store was missing 76 existing Functions SVGs. The original bytes were restored locally after matching their published size and SHA-256 to the database records. The recovery preserved the file IDs and required no database changes.
