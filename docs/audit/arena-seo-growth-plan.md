# Arena search and traffic growth

## Public baseline, 22 November 2026

The audit parsed the entire live [sitemap](https://arena.maths4u.sbs/sitemap.xml) and made 51 representative guest GET requests across the directory, every course, selected chapters and lessons, Russian equivalents, query states and invalid paths. All 872 sitemap locations were unique, on the Arena origin and free of queries or fragments. They comprise 4 standalone pages, 6 English level pages, 14 English course roots, 140 chapters, 705 English lessons and 3 Russian pages. This measures the sitemap inventory. Search Console determines how many URLs Google has indexed.

- `/robots.txt` and `/api/health` returned HTTP 200. Robots listed the public sitemap and excluded named account, admin and API paths. The search results and printed lesson revision sample served `noindex, follow`. The completing-the-square page retained its query-free canonical with `mode=MC`, `mode=SHORT`, `mode=WRITTEN`, `practice=previous`, `view=revision`, `view=legacy` and `utm_source` separately.
- Sampled study packages exposed breadcrumb and learning-resource JSON-LD. Directory structured data described the website and programme collections. Keep the existing markup aligned with visible content and verify it by type. Treat rich-result eligibility as a separate Google check.
- The successful sampled responses each had one H1. The arbitrary `/for-teachers/audit-missing` suffix returned HTTP 200 and H1 `404`. The same suffix on `/library` or a legacy topic returned duplicate content with a self-canonical. The legacy lesson “Advanced GCD Problems” also self-canonicalised under both `/courses/maths4u-9709-p1/topics/…` and an invented course slug. The local implementation rejects unsupported route shapes with 404 and redirects public legacy aliases to their owning course with their query state. The public visibility check runs before the redirect. [Google Search Central on canonical signals](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- Public metadata had `og:title` and no `og:image` throughout the sample. The local implementation provides a 1200 × 630 Arena share card, route-specific directory descriptions and existing course descriptions where available. The `0606` course title now uses its displayed syllabus code. Search now puts named papers and syllabus-code matches above lessons that merely share that course context.
- One network sample from this workstation gave a median response first byte of 1.63 s across 51 routes and individual first bytes of 3.10 s for `/courses` and 3.39 s for `/library`. The local implementation removes the full discovery index lookup for static directory metadata and skips translation lookup for route shapes that cannot have a Russian counterpart. The public PageSpeed API returned HTTP 429, so this audit has no verified field Core Web Vitals. Capture the mobile p75 for LCP, INP and CLS where Search Console or CrUX has data. The good thresholds are 2.5 s, 200 ms and 0.1 respectively. Keep repeatable cold-cache mobile lab runs separate from field data and this mixed-route network sample. [Google Search Central on Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)

On the isolated preview, the original legacy topic returned 200, the wrong-course alias redirected with 308 while retaining the mode and repeated query keys, and four unsupported or missing routes returned 404. The local sitemap matched all 872 current live URLs exactly. All three local Russian URLs retained their self-canonical and English alternate. Seven focused unit tests and three Playwright tests passed, including search ranking at 390 and 1280 px, no horizontal overflow, and the revision canonical, robots directives and share-image metadata. The repeatable checks are in `tests/discovery-levels.test.ts`, `tests/further-seo.test.ts` and `tests/ux-browser/public-discovery-seo.spec.ts`.

Two paired discovery reads on the isolated rehearsal database returned identical ordered records covering 14 courses and 705 visible lessons. Removing the duplicate course-level visibility predicate reduced query time from 57,030 to 343 ms and 42,104 to 299 ms in those samples. Course eligibility is derived from the same selected lessons and receives no additional caching. The translation task query reduced 28,732 rows to 20 by selecting rows with Russian statement or prompt candidates, then grouping once by lesson. The task retrieval and grouping sample went from 537 to 352 ms. All existing Russian lesson, course and direction eligibility matched exactly. These measurements describe local query work.

## Content acquisition

Use the existing lesson and chapter URLs to answer specific searches. Start with six mathematically verified lessons drawn from 0580 function graphs and bounds, 9709 completing the square and normal distribution, and 9231 polynomial roots and matrices. Confirm the corresponding public canonical per lesson before building each cohort. Use a comparable unchanged lesson per treatment lesson. Use Search Console query data to choose the exact titles and order after the baseline instead of assuming demand.

Each selected page should make its syllabus skill immediately clear, teach it, give an original worked example, offer a short checked question and hand back to the related chapter or next skill. Include previous knowledge where it changes the explanation. Provide an A4 revision sheet or original teacher set only if it adds a real classroom activity, exact answers and an accessible HTML entry point. Keep notation in KaTeX and keep figures for visual reasoning. Pilot two short original videos on already verified pages. Link from the video description to the corresponding lesson and defer loading the player until the learner clicks. Use links from chapters and course directories to their matching lessons. Keep practice states and print variations on their existing canonical lesson. [Google Search Central on sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)

Use the same published pages for Google Search's AI features. Put the definition, formula, relevant conditions and original derivation in crawlable HTML with descriptive nearby text. The structured data should represent the visible page. Include these pages in the ordinary Search Console cohort. [Google Search Central on AI features](https://developers.google.com/search/docs/appearance/ai-features)

Reference approaches examined were Save My Exams for worked-example sequencing, Physics & Maths Tutor for discoverable resources by topic, Dr Frost for independent practice and rounds of mastery, and Khan Academy for revisiting more than one skill. Arena examples, figures, questions and wording remain independently authored or licensed. [Save My Exams](https://www.savemyexams.com/a-level/maths/cie/20/pure-1/revision-notes/algebra-and-functions/quadratics/completing-the-square/) · [Physics & Maths Tutor](https://www.physicsandmathstutor.com/maths-revision/) · [Dr Frost Learning](https://www.drfrost.org/students) · [Khan Academy](https://support.khanacademy.org/hc/en-us/articles/360037494231-What-are-Mastery-Challenges)

## Measurement and 90-day experiments

Use the Arena URL-prefix property in Search Console or filter the domain property by `https://arena.maths4u.sbs/`. Preserve the separately scoped numbers for the main site and any other subdomain. For each cohort record canonical URL, launch date, programme, query family, device, organic impressions, clicks and CTR. Export the preceding 28 complete days as the baseline, exclude recent partial reporting days and compare equal periods with the same device and query filters. Segment branded queries because changes in their share can move CTR. Compare position per query to help interpret snippet tests. Search Console data was unavailable in this guest audit. [Search Console Performance report](https://support.google.com/webmasters/answer/7576553)

| Days | Experiment | Measure and decision |
| --- | --- | --- |
| 1–14 | Confirm valid sitemap pages, inspect Google-selected canonical on the six candidates and a representative language pair, verify mobile render and key learning tasks. | Record sitemap status and valid URLs, indexed or excluded state and reason, organic impressions/clicks/CTR by cohort, mobile field CWV availability, and observed time and errors to reach feedback. Preserve the baseline before changing public content. |
| 15–42 | Give six useful lessons intent-specific titles and descriptions, add real prerequisite and next-skill links, and compare them with the six unchanged controls. | Review matched 28-day periods. Score snippet CTR only with at least 300 impressions in each cohort/window. Record impressions, clicks, CTR and position, plus whether selected canonicals remained stable. Extend the period when the sample is too small. |
| 43–70 | Add one original printable revision or teacher pack per syllabus case study and two short optional videos. Test links, A4 output and mobile layout before using each asset. | Compare Search Console clicks and engagement signals where available. In a consented walkthrough track whether participants reach the first checked answer, use the feedback, start independent practice and complete review. Report counts and denominators, plus print or video opens only if an approved measurement collects them. |
| 71–90 | Re-run the original sample and the six lesson pathways. Review which resources get found and which move learners to practice. | Publish the cohort comparison, measured completions over starts and availability of lab/field data. Keep variants that improve access without reducing accuracy or completion, and mark unresolved or low-volume tests inconclusive. |

Arena currently offers opted-in page views on its public homepage, course directory and library only. Those events cannot report lesson starts, response quality, completion or referrer queries. For the first round, use Search Console for search and structured, consented walkthroughs for learning. Define a start as opening the first checked task and completion as reaching its review conclusion after attempting the checks. If later an approved aggregate measurement becomes available, use separate counted events and report completion divided by starts, with cohort and device counts. Preserve the platform analytics boundaries for answers, student data, user identifiers, query strings and account routes.


## Private archive boundary · 5 December 2026

The FP1 Roots support pilot adds no indexable URLs, public previews or growth landing pages. Its data and owner review HTML stay in the Git-ignored local package. Existing grant checks and noindex/no-store API headers were regression-tested. Public search, the question bank and sitemap are unchanged. See the [stage evidence](arena-fp1-roots-support-20261205.md).


### Restricted archive MS follow-up · 5 December 2026

The FP1 Roots transcription is private archive maintenance, not public SEO content. The 44 new text MS are stored only in the isolated database and Git-ignored editorial package; no examination text, SVG, source-image URL or PDF path is added to public pages, sitemaps or growth assets. Existing per-request archive grants, `noindex` and `no-store` remain in force. Browser/API tests verify that private source-proof paths are not returned. No indexing or traffic change is claimed.


### Restricted topic alternatives · 5 December 2026

The Q11 topic views remain within the existing authenticated archive route and grant-checked API. They create no public content pages, previews or sitemap entries. Programme scope, expiry/revocation, noindex and no-store were checked for the selected context as well as the full question. Private examination text stays outside Git and public assets; the committed manifest contains only metadata and fingerprints. No indexing or traffic claim. [Local stage evidence](arena-fp1-topic-alternatives-20261205.md).


## Private archive boundary · 5 December 2026

The Rational functions editorial stage adds no indexable pages or public assets. Typed MS and SVGs remain behind existing archive authentication, no-store responses and noindex headers. No public sitemap/search/AI route was introduced. Local metadata-only audit documentation must not be used to publish private examination content. [Implementation evidence](arena-fp1-rational-functions-20261205.md).


## Summation of series private maintenance · 5 December 2026

This work adds no public or indexable content. The 71 reviewed archive cards and their MS remain behind per-request archive grants, with no-store/noindex responses. Private source paths, complete question text, PDF files and the offline owner preview are excluded from Git/public build assets. The metadata-only audit does not create a public exam-content landing page. No traffic, ranking or indexing change is claimed. [Local evidence](arena-fp1-summation-series-20261205.md).


## Matrices private archive maintenance · 5 December 2026

The Matrices review creates no public/indexable pages, sitemap entries, external preview or public exam assets. All 25 archive cards remain behind per-request grants and no-store/noindex responses. Private question/MS text and the owner preview stay outside Git and public build output; the committed manifest contains metadata/fingerprints only. No indexing, traffic or ranking change is claimed. [Evidence](arena-fp1-matrices-20261205.md).


## Polar coordinates private archive maintenance · 5 December 2026

No public/indexable pages, sitemap entries, external previews or public exam assets are created. All 66 cards and SVG assets remain behind per-request grants with no-store/noindex responses. Private payloads remain outside Git and public build assets; only verification metadata is committed. No traffic/indexing change is claimed. [Evidence](arena-fp1-polar-coordinates-20261205.md).


## Vectors private archive maintenance В· 5 December 2026

No public pages, sitemap entries, remote previews or public exam assets introduced. All cards remain behind per-request grants and no-store/noindex responses. Private payloads remain outside Git/public builds. No traffic/indexing improvement claimed. [Evidence](arena-fp1-vectors-20261205.md).


## Proof by induction private archive maintenance - 5 December 2026

No public pages, sitemap entries, remote previews or public exam assets introduced. Archive grants and no-store/noindex remain enforced. Content and original-source evidence stay outside Git/public builds. No traffic or indexing improvement claimed. [Evidence](arena-fp1-proof-induction-20261205.md).

## FP1 Roots teaching edition v3 - 5 December 2026

Keep the chapter canonical and the four established lesson URLs; add four substantive lesson URLs through the existing published-package sitemap and chapter hierarchy. Each new lesson has its own description within 160 characters and a separate noindex A4 view. Until the new fingerprint-approved data is applied, the old package and old metadata remain authoritative. No thin parameter/variant pages, public source-document downloads, archive previews or additional public exam content are introduced. Site styling and existing private-archive indexing restrictions are unchanged. No traffic uplift is claimed. [Evidence](arena-fp1-roots-learning-v3-20261205.md).


## FP1 Rational functions v2 - local content update, 6 December 2026

Ten substantive teaching pages reuse all five former topic URLs and add five necessary topics. Lesson descriptions are authored and at most 160 characters; source example numbers aid internal navigation. No thin query-state landing pages or fabricated analytics claims are added. QA checks cover canonical URLs, published sitemap inclusion, SSR teaching without JavaScript and noindex revision views. Private archive pages remain denied to guests and noindex. No production or Search Console changes are part of this task. [Content and release evidence](arena-fp1-rational-learning-v2-20261206.md).

## 2026-12-06 — FP1 Summation owner v2

Summation owner revision retains all existing topic URLs and the chapter canonical. Three added lessons supply complete notes, worked examples and practice; A4 remains noindex. No new traffic or indexing claims; deployment remains held.

## 2026-12-06 — FP1 Matrices owner edition

Matrices retains its chapter canonical and all five existing lesson URLs; adds five substantial lessons. Descriptions <=160 characters; A4 remains noindex. No traffic or indexing gains asserted.


## 2026-12-06 — FP1 Polar and combined release

Polar preserves all five original lesson URLs and adds five source-complete topics with concise metadata, canonical links and an ordered chapter path. Revision pages remain noindex; no thin alternate query pages or archive indexing is introduced. [Detailed evidence](fp1-polar-owner-v1-20261206.md).

## 2026-12-06 — Partial chapter release with active archive navigation

Confirmed defect, high publication impact: `/admin/content-packages` rolled back a reviewed teaching edition because archive navigation recognised only notation revisions of its still-installed siblings. Reproduced the exact Polar-first state: Polar current, Rational/Summation/Matrices at their verified predecessors, archive navigation enabled. No half-imported batch was retained.

Correction: accept only the declared bank-revision predecessor with an exact current-catalogue hash, exact predecessor version/fingerprint and matching APPLIED receipt, and only in the existing course-scoped published-release path. Keep the archive navigation in place until all siblings are current; unknown versions, DRAFT states, modified catalogues and invalid receipts still fail closed. This does not grant notation-only mastery compatibility to replacement questions.

Verification: six tree tests pass, including partial-release orders, invalid fingerprints and receipts; actual loopback DB scenario with active archive and a Polar-first release passes and is completely rolled back. TypeScript/ESLint pass. Add the regression to Linux CI. Production deployment and application are checked separately. Commit subject: Allow reviewed chapter releases with active archive navigation.

## 2026-12-06 — Rational practice domain erratum

Confirmed while checking the live owner-edition release: eight new practice questions in lessons 3 and 10 accepted all real x despite a genuine pole at 1 or 2. Corrected the domain, answer and corresponding solution paragraph in a separate 1.1.1 revision. The original owner manuscript, immutable 1.1.0 release, 53 authored exam questions, lesson URLs, illustrations and marks are unchanged.

The release registry now retains the exact three-version Rational lineage. Unchanged task descriptors keep their original source version, and only eight task versions change. Apply guards accept only the prior receipt plus explicitly retired historical teaching records. Existing grades and guest evidence retain their original version and time; archived teaching evidence is excluded from new exercises.

Local verification: 35 focused regression tests pass. Semantic validation checks all 46 domains and 44 excluded poles/holes across 62 fresh tasks. Isolated apply creates zero identities, updates eight versions and skips 107 questions. All 155 task IDs, all old version contents, the 1.1.0 receipt and 21 protected table hashes are preserved; historical guest import and current rejection of the all-real domain pass. Test-only user/check rows were removed and the original protected hashes restored. Fresh production backup verified. Final browser sweep and publication follow; see [erratum evidence](fp1-rational-domain-erratum-20261206.md).


## 2026-12-06 — FP1 live public rendering verification

All 37 published lesson flows retain their canonical URLs. Formula rendering, images, IDs, ARIA targets and layouts were checked at 1280/375 px. Revision endpoints remain noindex in local HTTP tests. No analytics improvement is claimed; maths4u.sbs is unchanged. See [publication evidence](fp1-polar-owner-v1-20261206.md).


### 2026-12-06 — Legacy guest-import preservation

The approved notation-only predecessor now resolves for guest imports while retaining the original version, task ID, date and result. Unknown versions or missing receipt aliases remain denied; public URLs and content are unchanged. Fifty-four focused regressions and two real loopback import fixtures pass, with all 21 protected hashes restored. Full predecessor CI 47584088581 is successful. See [verification](fp1-polar-owner-v1-20261206.md).


## 2026-12-06 — Vectors teaching edition, held locally

Preserve `/courses/maths4u-9231-fp1/chapters/vectors` and all five old lesson URLs. Add five descriptive lesson identities within the same chapter, with unique descriptions below 160 characters, related lesson links and the existing canonical/query-state and noindex A4 policy. Preserve private archive boundaries. This is content readiness, not a traffic result; no production deployment, indexing action or analytics claim. Chapter 07 waits for revised owner material. See [Vectors stage](fp1-vectors-owner-v1-20261206.md).

## 2026-12-06 — Induction v2 local readiness

Preserve the Proof by induction chapter URL and all five existing lesson identities; add three source-specific lessons within the same chapter. All eight topic pages have canonical URLs, unique descriptions within 160 characters, ordered related links and sitemap inclusion. Formulae and explanations are readable in server-rendered notes; A4 query pages remain noindex and the private archive remains denied to guests. Verified on the loopback preview only. No push, indexing submission or traffic claim. [Stage evidence and commit subject](fp1-induction-owner-v2-20261206.md).


## 2026-12-06 — FP1 Vectors and Induction published

Production spot/sweep evidence for these 18 FP1 lessons: canonical URLs and unique descriptions within 160 characters are present, and all 18 A4 query pages remain noindex. Private archive guest access remains denied. No indexing, traffic or engagement improvement is claimed. [Publication evidence](fp1-vectors-induction-publication-20261206.md). Source commit: 55e2db48 (Vectors: 9d6bf917).


## 2026-12-06 — FP2 Hyperbolic archive, local only

Hyperbolic archive work stays local and restricted. Guest/no-grant/wrong-syllabus/expired/revoked requests remain denied with no-store/noindex headers. No examination content or source PDF enters public indexed material. [Evidence](arena-fp2-hyperbolic-functions-20261206.md). Commit subject: Review FP2 Hyperbolic functions and verify native mark schemes.


## 2026-12-06 — Hostinger cold-start availability

Reliability first: avoid serving cold-start 503 JSON to public lesson visitors/crawlers. Hold safe page requests briefly; timed-out startup fallback remains 503/no-store/noindex with Retry-After. Do not index the temporary page or private archive. Actual ChatGPT fetch failure is not explained by robots and is not claimed fixed from a spoofed UA. [Evidence](arena-availability-20261206.md).


## 2026-12-06 — Availability and Hyperbolic publication verified

Availability release live: all 140 public chapter pages and 14 representative lessons return valid 200 HTML; robots/sitemap are reachable. Actual ChatGPT fetch still reports an inaccessible URL, so bot reachability from OpenAI IPs is not claimed. No indexing, protection or archive-access rules are changed. [Evidence](arena-availability-20261206.md).


## 2026-12-06 — FP2 Hyperbolic owner v2

FP2 Hyperbolic owner v2: original course/chapter URLs and six topic URLs retained; two new substantive topics, descriptions <=160 characters. Application/notes stay version pinned until package publication. No analytics or live indexing claims.


## 2026-12-06 — FP2 Matrices 2 owner v2

FP2 Matrices 2: existing course/chapter and seven topic URLs retained; three substantive topics added. Descriptions stay within 160 characters. No thin duplicated landing pages or query-state indexing added. No production analytics/indexing claims.


## 2026-12-06 — FP2 Integration owner review

Integration retains the chapter URL and six original lesson URLs; six additional meaningful lessons have individual descriptions of 116–144 characters. No duplicate variant landing pages, no archive/AI exposure and no production publication. Existing canonical/noindex rules reused. [Evidence](fp2-integration-owner-v1-20261206.md).


## 2026-12-06 — FP2 Complex Numbers owner review

Preserve the five historical canonical topic URLs; add five substantively different topics within the existing complex-numbers chapter. All ten descriptions are 118–136 characters. Canonicals and descriptions verified at desktop/mobile widths, and all ten A4 routes remain noindex. The source formula reference is selectable HTML/KaTeX, not a separate thin page. Existing archive restrictions are unchanged. No publication, indexing submission or traffic claim. [Evidence](fp2-complex-owner-v1-20261206.md).

## 2026-12-06 — FP2 Differential Equations owner review

Differential Equations keeps the existing chapter and five canonical topic URLs, adding seven substantive lessons. All twelve descriptions stay within 160 characters. The complete formula reference remains selectable HTML/KaTeX inside the mixed lesson, with stacked mobile tables; it is not a separate thin page. Canonicals and metadata pass at desktop/mobile widths. All twelve A4 routes and private archive surfaces remain noindex; notes also render without JavaScript. No production publication, indexing submission or traffic claim. [Evidence](fp2-ode-owner-v1-20261206.md).

## 2026-12-06 — FP2 Differentiation owner review

Differentiation retains the chapter URL and six original canonical lesson URLs, adding three substantive lessons for inverse derivatives and the two advanced series methods. Nine individual descriptions remain within 160 characters. Desktop/mobile canonicals pass; A4 routes remain noindex and notes work without JavaScript. No archive/AI exposure, production publication, indexing submission or invented traffic result. [Evidence](fp2-differentiation-owner-v1-20261206.md).

## 2026-12-06 — FS continuous-variable learning edition

Five existing lesson routes remain and five coherent substantive lessons are added within the existing chapter URL. All ten local canonical/description checks pass; descriptions are at most 160 characters. A4 query views remain noindex. Existing archive exclusion is unchanged. No indexing submission or traffic claim is made. [Evidence](fs-crv-owner-v1-20261206.md). Commit: containing local implementation commit.


## 2026-12-06 — FS inference learning edition

Retain the existing chapter URL and six canonical lesson URLs; add six substantive sampling/hypothesis/pooling/inverse-interval/model-selection/mixed topics. Individual descriptions stay within 160 characters. The complete formula reference stays inside the mixed lesson as selectable KaTeX/HTML. Existing canonical and A4 noindex rules are reused; no archive, AI or query-state exposure is introduced. No production publication, indexing submission or analytics claim. [Verification status](fs-inference-owner-v1-20261206.md).


## 2026-12-07 — FS Chi-squared teaching edition

Keep the chapter route and all four existing canonical topic routes, adding six substantive lessons rather than duplicate query pages. All ten descriptions are at most 160 characters. Keep the full formula reference inside the mixed lesson. Existing canonical, server-rendered mathematics and A4 noindex rules are reused; the private archive is unchanged. No production publication, indexing submission or traffic claim. [Local verification](fs-chi2-owner-v1-20261207.md).

## 2026-12-07 — Non-parametric tests owner edition

Keep /courses/maths4u-9231-statistics/chapters/non-parametric-tests and its four existing topic identities; add six substantive lessons, not duplicate thin query-state pages. The ten canonical topic pages contain complete original learning material, accessible HTML tables and native SVG descriptions. Descriptions are at most 160 characters. All ten revision routes remain noindex; private archive pages/API/assets stay denied to guests and outside acquisition content. Check canonical/metadata/SSR readability in the local browser; do not claim live indexing or traffic gains. No analytics, sitemap expansion outside these lessons or production publication is performed. [FS Non-parametric owner report](fs-nonparam-owner-v1-20261207.md). Commit: containing local implementation commit.

## 2026-12-07 — PGF learning pages

Retain the five existing topic URLs and chapter URL; add substantive standard-distribution, coefficient-extraction and modelling lessons. Each new/updated lesson has its own descriptive summary capped at 160 characters and coherent chapter/next-lesson links. Useful notes are server-rendered; interactions are optional enhancement. Revision/query-state pages retain noindex and canonical handling. The restricted exam archive remains outside public discovery. No traffic/indexing result is claimed for this local edition. [Implementation and verification](fs-pgf-owner-v1-20261207.md). Commit: containing local implementation commit.

## 2026-12-08 — Circular Motion learning pages

Retain the existing chapter and five canonical topic URLs; add five substantive lessons for angular fundamentals, banked roads, multiple constraints, first events and inverse modelling. Ten descriptive summaries remain within 160 characters; existing canonical/query-state and A4 noindex policy is reused. Theory, formulae and tables remain selectable server-rendered content; native explorations enhance the explanations. Private archive access and discovery restrictions are unchanged. Local metadata/routes and mobile/desktop checks are recorded in the [chapter report](circular-owner-20261208.md). No live indexing, production publication or analytics/traffic result is claimed. Commit: containing local acceptance commit.
