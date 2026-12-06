# FP1 Proof by induction — owner v2, 6 December 2026

## Scope and authority

Replace Chapter 07 teaching using the owner's revised v2 manuscript and review PDF. Keep the existing site design, original authored examination bank, closed Cambridge archive, lesson identities and learner records. The latest instruction permits local implementation and a local commit only. No push, deployment, production import or maths4u.sbs change is authorised.

The revised manuscript supersedes the earlier request to wait for corrected Induction material. The separate publication hold remains in effect for all local work, including Vectors.

## Sources and coverage

- Owner Markdown: Maths4U_9231_FP1_Chapter07_Proof_by_Induction_v2.md; original SHA-256 2568cb3ad0390e352ea58ec959162ec0b0b1a658c0f9c2d14f85f1763ed50a1f.
- Canonical induction-source-v2.md changes only trailing whitespace/final-newline normalisation; SHA-256 359c5bd5e5e228f3db08ab6c54b884e878c42152e668b6a73b0568df3cd89efd.
- Owner review PDF: 34 pages; SHA-256 dc0ccdc5ab24a0fac8bc54225c3a7e46b96c4d225d45796583cfa84cd4637c1e. Original Downloads documents remain unchanged.
- Official Cambridge 9231 2026–2027, section 1.7, printed p.19: https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf . Scope includes proving a given result and conjecturing from initial cases: sums, divisibility, recurrences, matrices and higher derivatives.
- Save My Exams induction explanation, used only as a pedagogical benchmark for the four-stage proof structure: https://cdn.savemyexams.com/pdfs/DZrwCYnh9JpdgFcw.pdf . This is not the Cambridge scope authority; no third-party text or questions were copied.

All eight source lessons, 24 worked examples, 16 Your Turn, 50 independent tasks and eight Stop and Think questions are retained, with every part of the mixed tasks. This gives 74 source checkpoints. Independent counts are 6, 6, 6, 6, 4, 6, 6 and 10. Add 24 primary practice tasks and 24 related fresh variants, with complete solutions and repeat-practice families.

The eight lessons cover the principle, sums, divisibility, recurrences, sequence bounds/monotonicity, matrices, higher derivatives and mixed problems. Removed strong-induction, factorial-inequality and advanced-inequality extension tasks are not reintroduced. The elementary bound and exponential inequality that remain in owner v2 are retained.

## Corrections and checking behaviour

Confirmed source errata, medium student impact:
1. 7.6-P6: B to the power k+1 must be formed as B^k B, not B^k A.
2. 7.8-P9: use the given matrix B throughout, replacing stray A references.
3. Worked example 7.3.2: the quotient m in 7m+1 is an integer; remove an unrelated parity sentence copied from the previous example.

Only the new presentation corrects these slips; the owner source documents and existing authored examination objects remain immutable.

Autochecking deliberately checks named mathematical results and intermediate expressions. It does not certify a complete written proof. Prompts and existing manual-practice notices explain that distinction. Base cases, hypotheses, forward steps, starting indices and conclusions remain available in complete worked solutions. Every new practice proof offers the existing paper-completion control, allowing the learner to compare their written proof without inventing a numeric answer. Paper completion alone does not produce a correct-answer grade.

Bounded exact polynomial and rational-expression descriptors accept equivalent expressions. Matrix inputs check the complete requested matrix, including all nine entries in the 3 by 3 case. Where a symbolic power is normalised out, the prompt explicitly states that normalisation. The prime-counterexample checkpoint explicitly presents its candidate choices rather than rejecting other valid handwritten counterexamples.

## Presentation and preservation

No theme, CSS or layout component is replaced. Formulae use KaTeX, proof/bridge tables use HTML, and the sequence graph is a native SVG reconstructed from exact recurrence values in the owner's blue/orange palette. The two source formula illustrations are semantic HTML and KaTeX, not raster or SVG formula screenshots. Eight topic-specific A4 sheets use the existing print template.

Package 9231-fp1-induction moves to 1.1.0 with an exact lineage through immutable 1.0.4 and 1.0.3. All five existing lesson IDs remain; three new source lessons are added. All 30 original authored examination question objects retain their prior contents and source versions. The closed archive is unchanged.

Only 40 explicitly named old teaching identities are reversibly retired. Their records, versions and evidence remain; previous evidence is not relabelled as mastery of new tasks. The guarded loopback rehearsal creates 48 teaching identities, updates zero old questions, skips 30 authored exams, retires 40 training identities and resets zero checks. Stale plans are rejected. Repeat application is ALREADY_APPLIED and performs zero writes.

All 21 protected table snapshots and all 70 pre-existing question/version/mapping records are verified unchanged apart from the approved archivedAt retirement field. The final package fingerprint is verified after browser checks. No production database connection is used by this stage.

## Verification

- Independent SymPy checks cover all 24 worked-example pathways and source/fresh formula families: starting cases, summation bridges, divisibility quotients, recurrence substitution, matrix products, higher derivatives and signed bound/monotonicity gaps. Exact source coverage and corrected errata are in induction-learning-v2-verification.json.
- 76 focused owner-edition, exact-answer, historical-version, progress and chapter-navigation tests pass. New tests cover all 74 source checks, correct/wrong/missing fields, all 48 fresh practice tasks, paired families, separate solutions, three-version lineage, unchanged authored exams, removed scope and safe SVG hashes.
- Focused ESLint and the Node 22 production Webpack/TypeScript build pass. The local artifact audit checks 33,486 files with no detected credentials, local environment files or application fixtures. Nothing is uploaded.
- All eight lessons pass in a real browser at 1280 and 375 px: 74 source checkpoints at each width, worked-solution open/close, example steps, practice, a different fresh variant and Review. No runtime or KaTeX errors, duplicate IDs, missing ARIA targets or page overflow.
- All 48 fresh tasks pass correct/wrong/missing and separate-help HTTP requests. Solution requests without permitted access are denied; explicit paper access succeeds.
- Additional desktop/mobile flows verify keyboard activation, complete paper-proof solution access without a false correct grade, mobile dark mode, server-rendered notes without JavaScript and guest denial for an existing private archive question.
- All eight pages retain canonical URLs, unique descriptions within 160 characters and sitemap inclusion; A4 query pages remain noindex. This is local readiness, not a production indexing or analytics result.
- All eight A4 sheets print on one page and were inspected together. Native sequence graph and representative desktop/mobile pages were inspected visually.
- Regeneration is byte-identical for all generated content and the SVG. Final preservation recheck confirms all protected hashes.

Local evidence: .local/fp1-induction-learning-v2/ . No claim of live availability.

Commit subject: Rebuild FP1 Induction from owner v2 with complete proof checkpoints.


## Subsequent authorised publication

The owner subsequently authorised publication on 6 December 2026. The local-only hold above is historical. The edition is now deployed and applied on Arena; see [live verification and preservation evidence](fp1-vectors-induction-publication-20261206.md).
