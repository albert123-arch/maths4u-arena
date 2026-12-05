# FP1 Summation of series — owner edition v2 (6 December 2026)

Scope: local implementation only. No push, deployment, production import or changes to maths4u.sbs.

## Evidence and corrections

- Owner manuscript: `content/original/9231-fp1/summation-source-v2.md`, normalised UTF-8/LF SHA-256 `efcca8431298355940713560462ee199c7b6134e8b01bce9d2250767eb72e8db` (one trailing space removed; original owner-file SHA-256 `fe826bcf3e26308a7bc87bdec7adb259ef3407b04bb05e8d7dc66c58b8710db3`).
- Owner review PDF: `C:/Users/tash3/Downloads/Maths4U_9231_Chapter03_Summation_of_Series_Review_v2.pdf` (33 pages). Representative pages rendered and checked against the manuscript.
- Cambridge 9231 2026–2027 syllabus, section 1.3, printed p.16: standard power sums, finite differences/partial fractions, convergence established through partial sums. Official source: https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf .
- Pedagogical comparison only: https://www.savemyexams.com/a-level/further-maths/edexcel/17/core-pure/revision-notes/further-algebra-and-functions/series/method-of-differences/ . Owner content and newly authored practice used; no third-party examples copied.
- Confirmed mismatch: the old four-lesson edition did not represent the seven supplied lessons and their complete independent practice. Rebuilt all seven lessons while retaining the four old lesson IDs/keys and URLs; added Patterns, Advanced differences and Mixed examination problems.
- Confirmed checker gap: schema allowed `expression`, but the exact checker did not implement it. Added a bounded, exact, one-variable rational-expression parser. Equivalent separate fractions and combined fractions work; zero divisors, unsupported functions and excessive powers/depth are rejected. Existing `ratio` domain checking is unchanged.

## Learning and mathematical review

All 21 supplied worked examples, 14 Your Turn questions, 7 Stop and Think checks and 50 independent questions are present, with full source solutions on demand. The source diagrams are cancellation tables and formula sequences: these are HTML tables and KaTeX, never formula screenshots. All worked-example prompts are visible before opening the steps.

Proofs and explanations require written working. Automated fields check stated results or intermediate boundaries; the interface explicitly does not certify a complete proof from its final result. For the radical telescoping question, students enter the two boundary radicands and compare their derivation with the complete solution.

The reproducible Python build independently verifies source identities, each finite sum by its consecutive difference and first value, small-index overlap, limits and strict least-integer error thresholds. Fresh short practice contains 21 original families with 21 changed-data variants for spaced review. Conditions and signed versus absolute remainders are retained.

## Preservation

Package `9231-fp1-summation` moves from 1.0.0 to 1.1.0. All 68 authored examination question objects and their provenance remain identical. Only the 32 explicitly named old training identities are retired; immutable old task versions, original question IDs and assessment records remain available. The old teaching edition remains version-gated until its fingerprint-approved replacement is installed.

Guarded rehearsal uses only the existing loopback QA database at port 33317. Before/after snapshots hash 21 account, progress, assignment and closed-archive tables. Stale dry-run tokens are rejected; a second import performs zero writes. Intermediate unused QA fixtures were reversed narrowly before the final source-complete rehearsal, and the original pre-import record hash and all protected-table hashes were rechecked.

## Verification

- Focused exact-answer, full source coverage, preservation and Roots/Rational regression tests pass.
- Production-mode Webpack build and TypeScript pass locally.
- Browser: all 71 source checks exercised at both 1280 and 375 px, correct/wrong input, individual help panels, example steps, fresh Practice variants and Review. No page errors, duplicate IDs, dangling aria-controls or horizontal page overflow.
- HTTP API: all 42 fresh tasks accept correct results, reject wrong/missing results, and serve hints/solutions/guidance without formula errors.
- Additional checks: every lesson at 390 px, light and dark; keyboard help, assisted evidence, readable SSR without JavaScript, metadata/canonical/sitemap, noindex A4 and denied guest archive access.
- All seven A4 sheets print to one page; representative sheets visually inspected. Final notation-only revision/glossary refinements are covered by KaTeX tests and will be included in the combined release browser check.
- Reproducible local evidence: `.local/fp1-summation-learning-v2/{preservation,browser-report,additional-browser-report}.json`.

## Commit

This report belongs to the local commit `Rebuild FP1 summation from owner v2 materials`. The owner subsequently requested Polar coordinates as the next chapter, followed by publication of the combined verified FP1 release. This stage itself has no remote writes.
