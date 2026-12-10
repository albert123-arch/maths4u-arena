# Stage 12A · 9709 Pure 1 Quadratics

10 December 2026 · local QA release `9709-p1-quadratics@1.1.0`

The lesson IDs and the original 240 question, task and task-version identities were preserved. The edition adds 41 questions from the pinned [Stage 11 source manifest](arena-content-import-manifest.json), with the original authoring IDs. It keeps the existing explanations, checkpoints, maps and revision sheets. The 1.0.0 release remains in the immutable history.

| Scope | Lessons | New multiple choice | New short answer | New written | Retained |
|---|---:|---:|---:|---:|---:|
| Quadratics | 5 | 29 | 7 | 5 | 240 |

The selected questions cover conceptual decisions, exact or appropriately rounded answers and one new written problem in each lesson. Written marks follow the supplied subpart rubrics. The other 119 candidate items stay in the source archive. The review held one MCQ because the same repeated-root inequality model is already practised. The remaining unselected material includes teaching prompts, test banks, extensions and answer types or near variants needing separate assessment review.

Quadratics gains the shared CourseReader and QuestionViewer through a chapter-scoped rule. Its existing practice, written-work and legacy query links remain available. The Completing the square lesson gains the source package’s Parabola explorer, using the shared explorer layout and the original coefficient choices, vertex bounds and half-unit sliders. Its live graph shows the vertex, symmetry, intercepts and shape. Classroom Mode can reuse the same explorer.

## Local application and preservation

The baseline dry run returned `ALREADY_APPLIED` for 1.0.0. The 1.1.0 dry run proposed 41 creates, zero updates, 240 skips, zero retirements, zero deleted progress records and zero lesson changes. The edition was applied with that exact plan token through the existing content-package transaction. The repeat plan returned `ALREADY_APPLIED` with 281 skips.

Thirty-one before/after checks covered 6,489 rows, including old task payloads, assets, lesson and import mappings, work, answers, reviews, bookmarks, archive links and progress. All protected fingerprints matched. A synthetic student's correct answer recorded on 1.0.0 remained visible on 1.1.0.

### Reproduce the check locally

1. Run `python -X utf8 scripts/content/prepare-p1-quadratics-stage12a.py` from the repository root. It verifies the complete archive SHA-256 and canonical bank SHA-256 against the Stage 11 manifest before reproducing the selected package JSON.
2. Use the verified local curriculum fixture in `.local/arena-curriculum-release-20261204/qa.env` and its separate MariaDB schema on loopback port 33317. Confirm the active scope and package fingerprint. With an authenticated synthetic administrator, use the [existing package dry run](http://127.0.0.1:3196/admin/content-packages/9709-p1-quadratics#validate-content). On an unmodified 1.0.0 fixture, the expected plan is the 41/0/240 result above.
3. Apply only the matching plan to that isolated fixture. On this checkout, the guarded verification run and redacted receipts are under `.local/stage12a-*`. Restart with the [local preview commands](arena-stage-status.md#restart-on-this-checkout) and use the links below.

## Verified local routes

- [Quadratics chapter](http://127.0.0.1:3196/courses/maths4u-9709-p1/chapters/quadratics)
- [New exact-answer practice](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_quadratics_factorisation?item=9709-p1-qdr-s-007#practice)
- [New written problem](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_quadratics_factorisation?exam=9709-p1-qdr-e-005#challenge)
- [Parabola explorer](http://127.0.0.1:3196/courses/maths4u-9709-p1/topics/orig_quadratics_completing_square#sketch-parabola)

The supplied archive check passed on all 160 source records, including 126 symbolic assertions. The Webpack standalone build and 28 relevant native tests passed. The older original-bank import integration test requires its separate C1 database and was outside this release check.

Chromium verified all five lessons at 1280 and 375 px and checked the model in positive, negative and repeated-root cases. It also covered the contents drawer, focus, native fullscreen, question modes, valid and incomplete answers, the legacy written link, worked solutions, saved bookmarks, prior progress, teacher tools, Classroom Mode and View as student. Every new prompt, option, hint and solution rendered without KaTeX errors. The loopback preview returned HTTP 200 from `/api/health`.
