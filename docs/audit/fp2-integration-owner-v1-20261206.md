# FP2 Integration — owner review edition

Date: 6 December 2026. Scope: local implementation, isolated QA and local commit only. No push, deployment or production writes.

## Source review

The owner supplied the matching MD, 50-page review PDF and Codex ZIP from
D:/new_books/my books/further 9231. The MD inside the ZIP is byte-identical to the
separate manuscript. All 50 PDF pages were rendered and inspected; all 43 worked
examples and teacher solutions were read. Owner documents are unchanged.

- Manuscript SHA-256: cda389ac66f62ffca171daee238a293f59ee9eb125ff7b7d259729071fcce697.
- Review PDF SHA-256: 7ccf5e3f61fa336fa0dccb017685441724f5a4ddbb64d621fa200d0b47c9d1d3.
- ZIP SHA-256: 90b23b7673d980d5079eb3b9d67db01b93cb63d442a3407c4b1afe713e642256.
- Source SVG and cropped-panel hashes: integration-owner-verification-v1.json.

The chapter contains 12 complete lessons, 43 worked examples, 24 Your turn,
78 independent questions (including all 12 multi-part mixed questions), and
12 Stop and Think checkpoints. All original problem parts and complete solutions
are retained. The complete owner chapter formula reference is available in the
mixed lesson as real HTML/KaTeX; the 12 lesson revision sheets give compact methods.

Cambridge 9231 syllabus 2026–2027, section 2.4, printed pp.21–22 and MF19 p.36,
is the scope authority. Hyperbolic integration, substitutions, reduction formulae,
rectangle bounds, limits of sums, Cartesian/parametric/polar arc lengths and
Cartesian/parametric surfaces are covered. Polar surfaces, Beta/Gamma theory and
ratio/root tests are excluded. Positive-series comparisons are applications of
rectangle bounds, with their sufficient conditions stated explicitly.

## Local implementation and assessment

Design, typography, buttons and page flows use the existing Arena components.
The new learning package is version 1.1.0 over baseline integration-v1.json 1.0.1.
All six existing lesson IDs and their original question mappings remain. Six new
lesson IDs separate hyperbolic integration, inverse-function techniques, further
recurrences, parametric/polar length, rectangles and mixed problems.

Formulae, calculation steps, definitions and tables use selectable KaTeX/HTML.
A reviewed, reproducible formatting pass replaces slash quotients only inside new
mathematical markup, including fractional powers and angle limits. Exact source
bytes and stored answer descriptors are retained. No raster formula pages are added.
The reduction-chain illustration becomes an HTML table; 35 geometric source SVGs
become 45 native panels. Graph colours come from the owner's exports. Split panels
retain their source vector paths and are large enough to read within responsive width.
The unequal 3D panels use measured SVG bounds instead of equal-width crops, preserving
the x-axis label. Two reader method tables retain every cell in two columns by stacking
the method or simplified root in the second column. Independent logarithmic formulae
are separated into displays. These display refinements do not change question keys
or the approved package fingerprint.

All 114 source checkpoints assess explicit named results or decisions. Antiderivatives
that require transcendental syntax use stated coefficient/argument templates;
non-elementary exact inverse-angle results use formula choices. Proofs, arbitrary
constructions and sketches still require the full argument on paper, with the complete
source solution available separately. The UI does not claim that a final value alone
is an automatically graded proof. A requested unevaluated integral remains unevaluated.
Fresh recurrence/parts questions explicitly retain the written-working flow.

Add 36 new-data Practice tasks and 36 paired Review variants with complete solutions,
hints and independently derived exact results. Choice positions vary; distinct practice
families cover different skills in each lesson. The source's two arc-length checks
both happen to have answer pi; they retain different methods and intermediate checks.

## Preservation and isolated rehearsal

Preserve all 109 authored examination records verbatim: 268 parts, 1,051 marks,
all IDs, provenance, mappings and all 23 statement/solution asset placements.
The separate Cambridge archive is unchanged. Only the 48 old short/variant teaching
identities retire reversibly; their old records, versions and progress remain stored.
The active package contains 181 tasks. Historical 1.0.x notes and assigned keys remain
pinned, and the new teaching edition is not activated ahead of its approved DB package.

Rehearsed only in the existing guarded loopback QA schema at 127.0.0.1:33317,
MATHS4U_ENV=test. Plan: 72 creates, 109 skips, 48 teaching retirements, zero task
updates and 12 lesson changes. All old task rows and assigned versions were compared.
The hashes/counts of 21 protected tables remain identical, including users, progress,
attempts, assignments, submitted answers, reviews, archive records and access grants.
A second application returns ALREADY_APPLIED and writes nothing.

## Verification evidence

- 112 independent symbolic checks, including all 43 worked-example results and
  additional recurrence, sign, exact endpoint, fresh-data and rectangle calculations.
- All 114 source checks and 72 fresh task keys accept complete inputs; omitted and
  mathematically wrong fields are rejected. Help belongs to the matching question.
- 30 focused tests passed, including historical Integration and sibling FP2 regressions,
  exact logarithmic/exponential/pi checks, safe SVG rendering and retained question data.
- Focused ESLint passes. The production build compiles and passes TypeScript.
- The full production-build browser rehearsal passes 24 desktop/mobile lesson runs,
  all source checks at both widths, wrong-answer/help flows, example steps, Practice,
  fresh variants and Review. All 72 task API flows accept correct answers, reject wrong
  and missing fields and serve the appropriate hint, solution and marking guidance.
- All 12 A4 outputs have exactly one page and were visually inspected. New tables,
  formulae and geometrical panels receive a separate final desktop/mobile visual pass
  after the two display corrections. This is local browser verification, not a live-site test.
- All 45 native SVG URLs load without embedded rasters or active content. Private
  archive/MS/asset endpoints remain denied to a guest; the existing sign-in shell
  remains noindex and reveals no question data.
- Production artifact audit: 33,599 files; no detected credentials or local fixtures.

Local evidence directory: .local/fp2-integration-owner-v1-20261206.
Final commit: the local implementation commit containing this report.

## Explanation benchmarks and curriculum sources

Cambridge determines content and formula-booklet availability:
https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf

Save My Exams consulted for introduction, method choice and common-error sequencing;
its questions and diagrams are not copied:
- Hyperbolic/inverse integration and parts: https://www.savemyexams.com/a-level/further-maths/edexcel/17/core-pure/revision-notes/hyperbolic-functions/hyperbolic-functions/differentiating-and-integrating-hyperbolic-functions/
- Integration as a limit: https://www.savemyexams.com/a-level/maths/edexcel/18/pure/revision-notes/integration/further-integration/integration-as-the-limit-of-a-sum/
- Parametric arc lengths: https://www.savemyexams.com/us/ap/maths/college-board/calculus-bc/20/revision-notes/unit-9-parametric-equations-vector-valued-functions-and-polar-coordinates/parametric-equations/arc-lengths-of-parametric-equations/

These are explanation comparators from other specifications, not substitutes for
Cambridge requirements. Searches did not confirm a directly suitable SME lesson
covering the full 9231 reduction-formula and surface-area scope; those sections are
checked against the owner manuscript/coursebook basis, independent calculations and
Cambridge 2.4. This distinction is retained instead of claiming an unperformed comparison.
