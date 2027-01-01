# Arena UX progress

| Stage | Status | Evidence |
|---|---|---|
| 0 · UX and performance audit | Completed locally, 8 December 2026 | [Implementation map, browser and SQL baselines, reproduction and proposed Stages 1–10](arena-ux-audit.md). Moments, Circular Motion and canonical FP1 Polar Coordinates profiled at 1280 and 375 px. |
| 1 · Confirmed performance bottlenecks | Completed locally, 8 December 2026 | [Changes, comparisons and verification](#stage-1--8-december-2026). |
| 2 · Unified home and navigation | Completed locally, 8 December 2026 | [Shared home, catalogue and role controls](#stage-2--8-december-2026). |
| 3 · Further Mechanics course reader | Completed locally, 8 December 2026 | [Book-style navigation pilot](#stage-3--8-december-2026). |
| 4 · Distraction-free reading | Completed locally, 8 December 2026 | [Focus, fullscreen and lesson glossary](#stage-4--8-december-2026). |
| 5A · QuestionViewer pilot | Completed locally, 10 December 2026 | [Numbered exam-style practice](#stage-5a--10-december-2026). |

## Stage 1 · 8 December 2026

Public structured lessons now ship the question index and initial question. A direct item link also includes its selected question. Other prompts and fields load when selected, using the published version and public visibility checks. The lesson reuses previously loaded question details while it stays open. Closed question lists and hints defer mounting. Static maths and lesson blocks skip unchanged renders. Circular Motion reuses its fixed KaTeX formulas on slider updates. Lesson navigation avoids prefetched requests from the closed topic picker, batches geometry reads before writes, and measures only affected math containers after content changes. Role-only screens load through separate chunks. Topic assignment reuses one classes lookup.

### Measured comparison

Same Stage 0 routes, headless Chrome 158.0.8127.108, Windows, loopback Webpack standalone build, isolated QA database, fresh guest browser contexts and off-origin requests blocked. The comparison uses the Stage 0 build recorded in the audit and the Stage 1 build zGm1xHDkSmm7pwbsbuOBD. Each value comes from one local observation. The first Moments visit in each series includes server cold start.

| Lesson | Initial HTML, decoded bytes | Inline Next.js Flight script characters | Longest startup task, 375 px / 4× CPU | Hint interaction, 375 px / 4× CPU |
|---|---:|---:|---:|---:|
| Moments | 617230 → 369703 | 427951 → 192819 | 525 → 182 ms | 128 → 40 ms |
| Circular Motion | 405287 → 288393 | 259128 → 148738 | 1339 → 267 ms | 112 → 64 ms |
| Polar Coordinates (FP1) | 502831 → 325852 | 350435 → 187663 | 377 → 232 ms | 104 → 56 ms |

A separate timeline run measured peak tasks of 692 → 361 ms, 673 → 391 ms and 417 → 347 ms respectively. Layout dominated the longest Stage 1 task on each page. The standard-speed Hint and answer interactions went from two full-root math scans each to zero. Circular Motion still processed eight slider changes with zero API calls. V8 coverage recorded no executions of the tested fixed-formula wrappers during those changes, down from eight per wrapper. Warm document reads still issue 12 distinct SELECTs. Their measured wall times were 589 → 474 ms, 594 → 452 ms and 613 → 458 ms. Selecting a deferred question adds one read on its first selection during the lesson visit. Existing answer grading and progress requests retain their current endpoints.

| Lesson, width | TTFB / DOMContentLoaded / load (ms) | DOM elements | Encoded resource bytes outside document | RSC entries | Answer POST (ms) |
|---|---:|---:|---:|---:|---:|
| Moments, 1280 | 3565/3841/4014 → 2927/3147/3292 | 3805 → 3493 | 857,983 → 809,174 | 0 → 5 | 141 → 106 |
| Circular Motion, 1280 | 723/931/1068 → 615/761/850 | 3037 → 2848 | 843,601 → 790,450 | 7 → 8 | 120 → 83 |
| Polar Coordinates, 1280 | 957/1137/1262 → 560/724/799 | 3332 → 2994 | 862,914 → 731,691 | 8 → 8 | 85 → 97 |
| Moments, 375 | 686/853/1027 → 540/686/824 | 3803 → 3493 | 861,360 → 807,110 | 3 → 3 | 110 → 71 |
| Circular Motion, 375 | 739/953/1070 → 497/657/747 | 3036 → 2848 | 839,330 → 785,095 | 3 → 3 | 126 → 77 |
| Polar Coordinates, 375 | 773/1003/1153 → 529/685/777 | 3336 → 2994 | 857,546 → 726,313 | 3 → 3 | 108 → 76 |

RSC requests varied in the desktop sampling window. Each narrow run recorded three completed entries before and after. The topic picker's links opt out of automatic prefetch. Navigation still uses the existing links and anchors. The scoped overflow observer performs a full pass at initialization, when lesson width changes, and after fonts are ready. At the sampled initial checkpoint it recorded three full passes, compared with two in Stage 0. Scoped updates avoid those full passes during hints and answer submissions.

Evidence is in the local `.local/stage1-ready-results.jsonl`, `.local/stage1-throttled.jsonl`, `.local/stage1-trace-detail.txt`, and `.local/stage1-server-results.jsonl` files. Failed browser attempts before the localhost listener was ready were excluded from the comparison.

### Verification

- Webpack standalone production build and TypeScript checks passed. The focused math, content and grading suite passed 38 tests.
- All six browser profile submissions returned HTTP 200 across the three lesson paths at 1280 and 375 px. The browser replay verified exact-answer grading and restored guest drafts on all three routes, first selection of a deferred Moments question, and 404 responses for unknown question IDs and mismatched versions.
- A synthetic student recorded a correct Circular Motion attempt and retrieved it from account progress after reload. A synthetic teacher's topic assignment page requested classes once. View as student opened the worked solution on the Circular Motion checkpoint.
- The remaining throttled startup work was dominated by layout in the separate timeline run. Warm document SQL count was unchanged. First selection of an inactive question now has the cost of its detail request.

## Stage 2 · 8 December 2026

The main Arena homepage is the default after sign-in for students, teachers and administrators. Guests and signed-in users share the public discovery page. Safe return links retain their path, query and fragment. Existing dashboards stay at /student, /teacher and /admin.

The common navigation has Home, Courses, Practice, Exam Archive and Search. Role-specific links live in the account menu. Settings expands the existing account language and theme controls. Teachers also have Teacher Dashboard and My Classes. Administrators have Administration and both role preview controls. Previews launched from the account menu open the shared home.

Courses uses the same published catalogue hierarchy for every role, with personalized follows, progress and entitlement checks on the existing server path. Exam Archive uses the shared navigation around its existing access gate. Its server still checks each request for a grant or administrator access and excludes role previews.

### Verification

- Webpack standalone build, TypeScript, targeted ESLint and all 27 focused tests passed.
- Local Chromium passed all four role journeys at 1280 and 375 px, including matching published catalogue hierarchies, desktop dashboard access, both administrator previews and archive access enforcement.
- A protected sign-in resumed the same URL with its query and fragment. An external return target resolved to the public home.

## Stage 3 · 8 December 2026

Further Mechanics uses the shared CourseReader and CourseContents components on the course index, chapter overviews, structured lessons and legacy practice routes. The desktop contents sidebar uses the document scroll and opens the active chapter. On narrow screens, Contents opens a modal drawer. The reader includes compact breadcrumbs and links to adjacent lessons across the course sequence. Existing lesson tabs appear wherever the lesson supports them.

The reader queries published navigation metadata using the existing task visibility rules. Chapter expansion renders titles and links without fetching another lesson. The lesson route continues to load its own material and defer inactive practice question details. Existing course, chapter, lesson and practice URLs remain valid, including chapter query links and item and section deep links. Chapter URLs keep their overview and lesson URLs show the selected lesson.

### Verification

- Webpack standalone build, TypeScript, targeted ESLint and all 31 focused tests passed.
- Local Chromium at 1280 and 375 px verified course and chapter URLs, the chapter query link, lesson and practice deep links, active contents, adjacent lessons, Back and Forward, drawer dismissal and focus return, and viewport resize while the drawer was open.
- Expanding contents from the course overview issued no lesson request. Polar Coordinates continued to use its original layout. View as student still displayed the Circular Motion worked solution and exited successfully.

## Stage 4 · 8 December 2026

Further Mechanics lessons have a Hide menu control on desktop and Show contents for reopening the sidebar or opening the narrow-screen drawer. Focus mode keeps the lesson tabs and practice controls in view while hiding the course navigation, site navigation and supplementary panels. The reader stores the sidebar and focus preferences in this browser.

Fullscreen uses the browser Fullscreen API. If the browser cannot enter fullscreen, the reader uses the focus layout and shows its status. Exit focus, Exit fullscreen and Escape restore the applicable layout. Display changes keep the current lesson mounted and anchor the reading position through reflow.

The pilot replaces the permanent Key words block with one optional Lesson glossary popover. Eligible first occurrences in plain paragraphs can open an individual definition in the same popover. The definitions are the existing lesson definitions, and mathematical markup and existing links remain intact.

### Verification

- Webpack standalone build, TypeScript, targeted ESLint and all 34 focused tests passed.
- Chromium at 1280, 820 and 375 px verified keyboard opening and dismissal, focus return, saved preferences, reading position and unsent answers.
- Browser checks confirmed native fullscreen and Escape, the fullscreen fallback, restoration of the prior focus layout, the teacher presentation card and a worked solution in View as student. The Polar Coordinates lesson retained its existing glossary layout.

## Stage 5A · 10 December 2026

Further Mechanics exam-style bank questions use QuestionViewer. The numbered selector and adjacent controls display one selected statement with its original mathematical notation, figures, total and available subpart marks. The selected exam statement is present on the initial response. Other statements load individually, and returning to a previously opened question reuses its details. Viewer selection stays local and uses an exam query parameter and the existing section anchor. Back and Forward restore that selection.

The viewer reuses the existing answer inputs, paper completion, worked solution and marking guidance. Bookmarks resolve an editorial question ID through the existing published version mapping and save against its canonical task. The teacher preview initially sends the question and subpart marks. Opening a support tab requests the selected question’s support material. Focus and fullscreen use the course reader controls and preferences.

Legacy item links continue to open Practice directly. Existing searchable titles, exam prerequisites and the separate authored Projectiles lesson exercises retain their meanings. Further Pure 2 continues to use its existing navigation and shares the extracted answer form.

### Verification

- Webpack standalone build, TypeScript, targeted ESLint and 43 focused tests passed.
- Chromium at 1280 and 375 px verified numbered selection, single-question requests, Back and Forward, diagrams, marks, hidden solutions, focus and native fullscreen. Switching questions kept the notes element in place and issued no lesson navigation request.
- Signed-in checks covered bookmarks across reload, written self-assessment, exact-answer grading and recorded progress. Legacy item links, teacher resource reveal and View as student continued to work.
- Further Pure 2 Hyperbolic Functions passed both exact-answer grading and written solution reveal in its existing lesson interface. A final smoke check also verified the administrator package preview kept its existing navigation.

## Stage 5B · 10 December 2026

Further Mechanics Practice and Exam-style sets offer One at a time and All questions. Textbook mode shows numbered statements, diagrams, total marks and available subpart marks. It shows the first five questions and adds up to five with Load more questions. Work on question opens the existing answer or written-work controls inline. Worked solutions and marking guidance open on request.

The numbered selector distinguishes unattempted, attempted, correct, incorrect, partial and bookmarked questions using existing independent checks, device drafts, self-assessments and bookmarks. Written work remains unassessed until marks are explicitly entered. Self-assessed marks are labelled separately from automatic checks and formal grades. The signed-in viewer reads bookmark and self-assessment metadata once per lesson and keeps the existing canonical bookmark and progress writes.

Practice reuses its existing resume position and draft. Exam-style offers Resume question on this device when returning without a question link. Legacy item and exam links keep their existing IDs and take precedence over the saved position. The change requires no database migration.

### Verification

- Webpack standalone build, TypeScript, targeted ESLint and all 45 focused tests passed.
- Chromium at 1280 and 375 px verified the textbook layout, diagrams, marks, keyboard focus on selection, Back and Forward, written attempt and self-assessment indicators, collapsed solutions and exam-set resume. In Moments, opening textbook mode requested four missing statements in one batch alongside the preloaded question. Load more requested the next five in one batch. Selecting a loaded question reused its statement.
- A synthetic student verified incorrect and correct numeric checks, answer draft restoration, bookmark changes and a saved written self-assessment read in a fresh browser context. The checks also covered legacy exam-item links, Further Pure 2 numeric grading and written solutions, batch limits and access to private account metadata.
- Chromium also verified Practice resume without an item link, the teacher's worked solution, View as student and the existing administrator package preview.

## Stage 6 · 10 December 2026

Moments and Vertical circular motion use the shared InteractiveExplorer layout. In wide lesson columns, the parameter controls sit beside the capped diagram, with numerical results and formulas grouped beneath the diagram. Narrow columns stack controls, diagram and results. Each range has separately labelled numeric and slider inputs. Each explorer keeps its Reset control and an optional Stop and think prompt.

The inputs remain local to each explorer. Moments reuses its fixed KaTeX markup and skips drawing updates when only the force magnitude changes. Vertical circular motion draws the same swept arc with SVG arc commands, splitting long arcs so a complete revolution renders when the endpoints coincide. The calculation functions, parameter limits and physical assumptions retain their existing definitions.

### Measured interaction performance

Chromium 158.0.8127.109 on Windows, local Webpack standalone builds, guest sessions, off-origin requests blocked, and 4× CPU slowdown. Each row reports medians from three trials of 24 keyboard slider updates per explorer. Time is cumulative browser work across each trial, in milliseconds.

| Explorer and viewport | JavaScript | Layout | Main-thread task time |
|---|---:|---:|---:|
| Moments, 1280 px | 99.40 → 90.53 | 43.19 → 49.55 | 649.03 → 651.24 |
| Vertical circular motion, 1280 px | 68.65 → 68.58 | 36.79 → 44.24 | 612.26 → 666.85 |
| Moments, 375 px | 77.63 → 62.07 | 32.77 → 41.75 | 479.02 → 504.32 |
| Vertical circular motion, 375 px | 87.20 → 63.46 | 41.58 → 55.56 | 669.53 → 622.35 |

The desktop diagrams measured 420 → 272 px for Moments and 405 → 272 px for Vertical circular motion. The tested vertical arc's SVG path fell from 3,812 to 106 characters. All slider runs retained the lesson notes and made zero API requests. Chrome recorded one 60 ms long task in the updated desktop Moments trials. The measurements show lower mobile scripting time and higher layout time at both tested widths. Local logs are `.local/stage6-before.log` and `.local/stage6-after-final.log`.

### Verification

- Webpack standalone build, TypeScript, focused ESLint and all 45 native tests passed.
- Chromium at 1280, 820 and 375 px verified the responsive layout, labelled number fields and sliders, keyboard Reset and prompts, accessible diagram descriptions and formulas without horizontal overflow.
- Browser checks covered signed and zero moments, invalid values, vertical turning and slackening, the string and rod equality cases, outward wire force, partial and complete arc geometry, and the requested-angle bounds. The existing Vertical circular motion worked solution opened in View as student.

## Stage 7 · 10 December 2026

Course, lesson and question menus add staff actions to the shared learning pages. Published lesson question lists use the same public question scope for every role. Staff retain their separate library and dashboard workflows. Guests, students and users in a role or user preview have no contextual staff menu.

Course and lesson selectors open the filtered question library. Question selection uses the existing basket. Assign homework and Create assessment open the existing topic assignment editor with Homework or Test preselected. Teach lesson opens SmartBoard when the lesson has a presentation. Create presentation opens the existing attachment form with a link to create a slide deck in Google Slides. Lessons with an existing A4 revision sheet offer its print view. The menus omit custom worksheet creation because Arena has no worksheet composer.

Administrators can open the existing editor for database-managed lessons and eligible catalogue questions, run a package dry run, and read immutable lesson or question version history. Repository-managed lessons use their existing package controls. Presentation and version-history requests check the effective server role and preview state.

### Verification

- Webpack standalone build, TypeScript, focused ESLint and 29 focused native tests passed. The legacy catalogue integration test requires its separate pilot database fixture. Catalogue access was exercised on the current isolated curriculum database in Chromium.
- At 1280 and 375 px, guest, student, teacher and administrator sessions showed the same published lesson question IDs. The browser checked menu availability, Escape and focus return, and direct API denials for guests and students.
- A synthetic teacher selected a question, verified both assignment defaults and the A4 sheet, attached a temporary presentation, opened SmartBoard and tested its blanking control. The test removed the temporary link and restored the question set.
- A synthetic administrator opened both version histories, ran the package dry run and opened the existing question and lesson editors. View as student checked an answer and opened a worked solution with the same saved progress before and after. View as teacher kept the contextual staff menus hidden and the protected staff requests rejected.

## Stage 8 · 10 December 2026

Classroom Mode launches from a structured lesson with a published content package, a question's contextual menu or the existing question basket. It uses the SmartBoard viewport and fullscreen controls. Its slide layout enlarges KaTeX and fits the existing diagrams to the board. Previous, Next and Exit classroom stay visible, and the arrow keys change slides without taking over the explorer's controls.

The Moments plan allocates 40 minutes across learning objectives, short explanation and the interactive model, a worked example, Stop and think, independent practice, and homework. It uses the published lesson edition and links the homework to its exact question. Prompts and solutions sit on separate slides. Classroom Mode requests worked solutions only on reveal and matches question resources to their immutable versions.

The ordered question basket and existing teacher-preview permissions are reused. Classroom routes require a teacher or administrator outside preview mode. The board reads materials without recording study activity or assigning work. Existing attached presentations still open in SmartBoard.

### Verification

- Webpack standalone build, TypeScript, focused ESLint and 51 native tests passed.
- Chromium verified the complete Moments sequence for a teacher at 1280 px and an administrator at 375 px. Checks covered fullscreen and exit, keyboard navigation, isolated slider controls, KaTeX, the homework diagram, and deferred solution requests. The board emitted only reads and made no basket or progress requests.
- Browser checks also covered ordered basket and single-question launch, immutable version rejection, return to a filtered library and the original question anchor, and fullscreen and blanking on the existing SmartBoard. Guest, student and role-preview requests were denied. The existing worked-solution flow in View as student passed.

## Stage 9 · 10 December 2026

The shared reader and numbered question viewer now cover the published English learning pages for Further Pure 2, Cambridge Lower Secondary Stage 7 and Further Mechanics. The same rollout includes the Polar Coordinates chapter at its canonical Further Pure 1 URLs. The pre-change browser check confirmed that the equivalent lesson URL under Further Pure 2 returns 404. Hyperbolic Functions provides the Further Pure 2 regression case.

Course and chapter overviews keep their existing lesson objectives and practice shortcuts. The reader uses published navigation metadata. The question viewer keeps the existing IDs and loads textbook exercises in batches of at most five. Historical written-question links using `?item=` retain their Practice workflow and display one written-work form. Course, lesson and question tools continue to use the existing staff permissions and services.

The existing Moments and Vertical circular motion explorers use InteractiveExplorer. The sampled Polar Coordinates and Stage 7 lessons keep their authored static figures. Further Pure 1 outside Polar Coordinates and other course families are outside this rollout.

### Verification

- Webpack standalone build, TypeScript, focused ESLint and 63 focused native tests passed.
- Local Chromium at 1280 and 375 px verified the four representative lessons, course contents, focus and Escape, exact-answer checks, progressive question loading and worked solutions. Desktop checks covered chapter overviews, previous and next links, browser history, native fullscreen, legacy practice and written links, and both Mechanics explorers.
- A synthetic student’s Stage 7 result reappeared in a fresh session, and the bookmark round trip restored its original state. Teacher and administrator sessions retained the existing homework and assessment links. The administrator could see package validation, and View as student hid staff tools while keeping worked solutions accessible. Local health returned HTTP 200.
- One approved Polar solution diagram was missing from isolated QA file storage. Restoring the existing SVG by its recorded SHA-256 let the browser verify the original rendered diagram.

## Stage 9R · 10 December 2026

Verified the Stage 9 pilot at `4d17f716` and left its existing standalone build running on loopback. A read-only SQL query confirmed the local QA schema and MariaDB bind address. Chrome opened all four pilot courses and representative lessons, the Moments exam question, the mobile contents drawer and both staff dashboards with synthetic accounts. Local health returned HTTP 200.

The preview is awaiting owner review. The [stage status](arena-stage-status.md) records the verified links, restart commands and remaining rollout scope.

## Stage 11 · 10 December 2026

Inventoried the prepared Pure 1, Mechanics and Statistics 1 sources and checked them against the isolated Arena catalogue. The [inventory and revised queue](arena-content-inventory.md) distinguish the existing published editions from the 20 selected authoring inputs. The first future pilot is Pure 1 Quadratics, followed by separately approved Mechanics and Statistics 1 work. Pure 3 awaits the finished owner sources. Stage 11 performed source, catalogue and route checks without changing the application or database.

## Stage 12A · Quadratics · 10 December 2026

Applied the versioned [Quadratics pilot](arena-stage12a-quadratics.md) on the isolated QA database after a matching dry run. The chapter now uses the shared reader and question viewer and includes the Parabola explorer. Version 1.1.0 adds 41 reviewed questions while retaining the five lesson IDs, all 240 earlier tasks and existing progress. The other Pure 1 chapters await separate approval.

## Stage 12A · Functions · 10 December 2026

Applied the [Functions edition](arena-stage12a-functions.md) on the isolated QA database after a matching dry run. Version 1.1.0 adds 41 questions and enables CourseReader and QuestionViewer for the five existing lessons. Inverse graphs gains the source package’s inverse reflection explorer. All 240 earlier tasks, lesson IDs and progress passed before/after checks, and the repeat dry run confirmed all 281 questions were already applied.

## Stage 12A · Coordinate Geometry · 10 December 2026

Applied the [Coordinate Geometry edition](arena-stage12a-coordinate-geometry.md) on the isolated QA database after a matching dry run. Version 1.1.0 adds 46 questions and enables CourseReader and QuestionViewer for the five existing lessons. The line–circle explorer covers secants, tangency and no intersection. All 240 earlier tasks, lesson IDs, assignments and progress passed before/after checks. The repeat dry run confirmed that all 286 questions were already applied.

## Stage 12A · Circular Measure · 10 December 2026

Applied the [Circular Measure edition](arena-stage12a-circular-measure.md) on the isolated QA database after a matching dry run. Version 1.1.0 adds 41 questions and enables CourseReader and QuestionViewer for the five existing lessons. The arc–chord explorer compares the major and minor arcs and segments around a shared chord. All 240 earlier tasks, lesson IDs, assignments and progress passed before/after checks. The repeat dry run confirmed that all 281 questions were already applied.

## Stage 12A · Trigonometry · 10 December 2026

Applied the [Trigonometry edition](arena-stage12a-trigonometry.md) on the isolated QA database after a matching dry run. Version 1.1.0 adds 53 questions and enables CourseReader and QuestionViewer for the five existing lessons. The unit-circle explorer links signed projections to sine and cosine waves and shows exact values in radians or degrees. All 240 earlier tasks, lesson IDs, assignments and progress passed before/after checks. The repeat dry run confirmed that all 293 questions were already applied.

## Stage 12A · Series · 10 December 2026

Applied the [Series edition](arena-stage12a-series.md) on the isolated QA database after a matching dry run. Version 1.1.0 adds 35 questions and enables CourseReader and QuestionViewer for the five existing lessons. The convergence explorer compares successively filled areas with signed partial sums. All 240 earlier tasks and the existing lesson IDs, assignments and progress passed before/after checks. The repeat dry run confirmed that all 275 questions were already applied.

## Stage 12A · Binomial Expansion · 10 December 2026

Applied the [Binomial Expansion edition](arena-stage12a-binomial-expansion.md) on the isolated QA database after a matching dry run. Version 1.1.0 adds 36 questions and enables CourseReader and QuestionViewer for the five existing lessons. The Pascal’s triangle explorer links a selected coefficient to its term. All 240 earlier tasks and the existing lesson IDs, assignments and progress passed before/after checks. The repeat dry run confirmed that all 276 questions were already applied.

## Stage 12A · Differentiation · 10 December 2026

Applied the [Differentiation edition](arena-stage12a-differentiation.md) on the isolated QA database after a matching dry run. Version 1.1.0 adds 64 questions and enables CourseReader and QuestionViewer for the five existing lessons. The secant-to-tangent explorer compares the gradients of chords approaching from either side. All 240 earlier tasks and the existing lesson IDs, assignments and progress passed before/after checks. The repeat dry run confirmed that all 304 questions were already applied.

## Stage 12A · Integration · 10 December 2026

Applied the [Integration edition](arena-stage12a-integration.md) on the isolated QA database after a matching dry run. Version 1.1.0 adds 49 questions and enables CourseReader and QuestionViewer for the five existing lessons. The signed area explorer compares net integral and total geometric area. All 240 existing tasks, lesson IDs, assignments and progress passed before-and-after checks. The repeat dry run confirmed that all 289 questions were already applied.

## Stage 12B · Velocity and Acceleration · 10 December 2026

Applied the [Velocity and Acceleration edition](arena-stage12b-velocity-acceleration.md) on the isolated QA database after a matching dry run. Kinematics 1.1.0 adds 66 questions across four existing lessons and enables CourseReader and QuestionViewer. The uniform acceleration explorer compares the signed displacement and total distance at a turnaround. All 55 existing tasks, five lesson IDs, assignments and progress passed before-and-after checks. The repeat dry run confirmed that all 121 tasks were already applied.

## Stage 12B · Forces · 10 December 2026

Applied the [combined Forces Chapters 2–3 edition](arena-stage12b-forces.md) in the isolated QA database. Forces and Equilibrium and Newton’s Laws 1.1.0 add 98 tasks, 18 modules and 11 explorer types across six existing lessons. Both chapters use CourseReader, QuestionViewer and Classroom Mode. The matching dry runs and 31 before-and-after digests confirmed preservation of all 110 earlier tasks, lesson identities, assignments, archive data and progress. The timed papers remain a separate assessment batch.

## Stage 12B · Friction · 10 December 2026

Applied the [Chapter 4 Friction edition](arena-stage12b-friction.md) in the isolated QA database. Forces and Equilibrium and Newton’s Laws 1.2.0 add 100 tasks, ten modules and eight explorers across three existing lessons. The rough-wire practice supports disjoint equilibrium intervals. The matching dry runs and before-and-after digests confirmed preservation of 208 existing tasks, assignments, archive records and progress. The two timed papers remain in the source archive.

## Stage 12B · Connected Particles · 10 December 2026

Applied the [Chapter 5 Connected Particles edition](arena-stage12b-connected-particles.md) in the isolated QA database. Forces and Equilibrium and Newton’s Laws 1.3.0 add 98 tasks, twelve modules, nine explorers and eighteen prerequisite checks across four existing lessons. The audit preserved all 308 earlier tasks, assignments, archive records and progress. The two timed papers and the mixed Chapters 1–5 playlist remain in the source archive.

## Stage 12B · General Motion · 10 December 2026

Applied the [Chapter 6 General Motion edition](arena-stage12b-general-motion.md) in the isolated QA database. Kinematics 1.2.0 adds 101 tasks, twelve modules, nine explorers and eighteen prerequisite activities across two existing lessons. All 121 previous tasks, assignments, archive records and progress passed the preservation audit. The two timed papers and the cumulative playlist remain in the source archive.

## Stage 12B · Momentum · 10 December 2026

Applied the [Chapter 7 Momentum edition](arena-stage12b-momentum.md) in the isolated QA database. Momentum 1.1.0 adds 94 tasks, nine modules, six explorers and twelve prerequisite checks across the five existing lessons. All 55 previous tasks, assignments, archive records and progress passed the preservation audit. The two timed papers remain in the source archive.

## Stage 12B · Work and Energy · 10 December 2026

Applied the [Chapter 8 Work and Energy edition](arena-stage12b-work-energy.md) in the isolated QA database. Energy, work and power 1.1.0 adds 84 tasks, seven modules and twelve prerequisite checks across three existing lessons. The audit preserved all 55 earlier tasks, assigned versions, archive records and progress. Energy in Stages and Power retain their existing content and presentation. Both timed papers remain in the source archive.

## Stage 12B · Power · 10 December 2026

The [Chapter 9 Power supplement](arena-stage12b-power.md) extends the existing Power lesson in edition 1.2.0. It adds 26 original tasks, three modules, three explorers and three prerequisite checks. The isolated QA import preserves 139 prior tasks and their progress, including the Chapter 8 Work and Energy edition and Energy in Stages.

## Stage 12C · Representation of data · 10 December 2026

The [Chapter 1 Statistics 1 edition](arena-stage12c-representation.md) extends five existing lessons and adds 32 original tasks. Each lesson adds a worked example, an independent check, a construction lab and revised A4 guidance. The isolated QA import keeps the 240 existing task identities and their history.

## Stage 12C · Measures of central tendency · 10 December 2026

The [Chapter 2 Statistics 1 edition](arena-stage12c-central-tendency.md) adds 30 tasks, five examples, five explorers and five checks across existing lessons. The isolated import kept 240 existing task identities and their history. All five lessons passed both viewport checks and A4 printing, and View as student passed the written solution check.

## Stage 12C · Measures of variation · 10 December 2026

The [Chapter 3 Statistics 1 edition](arena-stage12c-variation.md) adds 34 tasks, five source examples and five statistics explorers. The isolated import preserved 240 previous tasks and their history. The five lessons passed both viewport checks and A4 printing, with classroom support and the worked-solution check in View as student.

## Stage 12C · Probability · 10 December 2026

The [Chapter 4 Statistics 1 edition](arena-stage12c-probability.md) adds 35 tasks, five worked examples and five probability explorers. The isolated import preserved 240 previous tasks and their history. Chromium verified the lessons at both target widths, the worked tree and all five A4 sheets.

## Stage 12C · Counting · 10 December 2026

The [Chapter 5 Statistics 1 edition](arena-stage12c-counting.md) adds 35 tasks, five worked examples and five counting explorers. The isolated import preserved 240 previous tasks. The revised lessons passed both viewport checks, A4 printing, classroom use and written-solution access in View as student.

## Stage 12C · Probability distributions · 10 December 2026

The [Chapter 6 Statistics 1 edition](arena-stage12c-distributions.md) adds 35 tasks and five examples and explorers. The isolated import preserved 240 previous tasks and their history. Browser verification covered both viewport widths, the distribution table, the classroom and student previews and all five A4 print layouts.

## Stage 12C · Binomial and geometric distributions · 10 December 2026

The [Chapter 7 Statistics 1 edition](arena-stage12c-binomial-geometric.md) adds 35 tasks and five examples and explorers. The isolated import preserved 240 previous tasks. The seven browser checks covered the five lessons at both widths, classroom use of the geometric explorer, a capped waiting solution in View as student and individual A4 pages.

## Stage 12C · Normal distribution · 11 December 2026

The [Chapter 8 Statistics 1 edition](arena-stage12c-normal.md) adds 35 tasks, five editable normal curves and protected solution diagrams. The isolated import preserved 240 earlier tasks and their history. The five lessons passed both viewport and A4 checks, as well as the classroom and student solution checks. The course audit found eight published editions at 1.1.0 with 2,191 mappings. Statistics 1 is complete locally.

## Stage 12D · Pure 3 Algebra · 11 December 2026

The [Chapter 1 Algebra edition](arena-stage12d-algebra.md) adds 35 tasks, five examples and five interactive explorations. The isolated import preserved 55 previous tasks. The standalone build passed the seven browser cases, including both viewport widths and access to worked solutions in View as student.

## Stage 12D · Pure 3 Logarithmic and exponential functions · 11 December 2026

The [Chapter 2 edition](arena-stage12d-logarithms.md) adds 35 tasks, five examples and five interactive graphs. The isolated import preserved 55 previous tasks. All seven Chromium cases passed across the main run and the targeted rerun for Classroom Mode and View as student.

## Stage 12D · Pure 3 Trigonometry · 11 December 2026

The [Chapter 3 edition](arena-stage12d-trigonometry.md) adds 35 tasks, five teaching sections and a protected solution sketch. The isolated import retained 55 prior tasks. The final build passed seven Chromium cases including both viewport widths, A4 print and worked-solution access.

## Stage 12D · Pure 3 Differentiation · 11 December 2026

The [Chapter 4 edition](arena-stage12d-differentiation.md) adds 35 tasks and five teaching sections. The isolated import retained 55 prior tasks. Seven Chromium cases verified both viewport widths, A4 sheets, Classroom Mode and View as student.

## Stage 12D · Pure 3 Integration · 11 December 2026

The [Chapter 5 edition](arena-stage12d-integration.md) adds 35 tasks and five teaching sections from the mapped Integration bank. The dry run and apply preserved 55 prior tasks. Eight Chromium cases covered both widths, A4 printing, the corrected field instruction and worked-solution access.

## Stage 12D · Pure 3 Numerical solution of equations · 11 December 2026

The [Chapter 6 edition](arena-stage12d-numerical-methods.md) adds 35 tasks from the shared master bank and five sections covering brackets, rounding and iteration. The isolated import kept 55 prior tasks. The standalone build passed seven Chromium cases.

## Stage 12D · Pure 3 Further algebra · 11 December 2026

The [Chapter 7 edition](arena-stage12d-further-algebra.md) maps seven source sections and 35 tasks to two existing lessons. The isolated import kept 22 prior tasks. Four Chromium cases covered all seven sections at both widths, plus A4 printing, Classroom Mode and View as student.

## Stage 12D · Pure 3 Further calculus · 11 December 2026

The [Chapter 8 edition](arena-stage12d-further-calculus.md) adds 35 tasks and six study sections across two synchronized 1.2.0 editions. It kept 180 tasks and their historical versions. Eight Chromium cases passed across the main and focused reruns. Classroom Mode presents the supplement on a separate explorer slide.

## Stage 12D · Pure 3 Vectors · 11 December 2026

The [Chapter 9 edition](arena-stage12d-vectors.md) adds 35 tasks and seven study sections using the five existing lesson IDs. It kept 55 prior tasks. The standalone build passed seven Chromium cases at both viewport widths, including A4 output and student solution access.

## Stage 12D · Pure 3 Differential equations · 11 December 2026

The [Chapter 10 edition](arena-stage12d-differential-equations.md) adds 35 tasks and seven sections. The isolated import kept 55 prior tasks and the 1.0.2 corrections. The standalone build passed seven Chromium cases including A4 sheets and the student solution reveal.

## Stage 12D · Pure 3 Complex numbers · 11 December 2026

The [Chapter 11 edition](arena-stage12d-complex-numbers.md) adds 35 tasks, nine sections and two statement diagrams. All eleven source chapters are now integrated across ten Arena packages. The isolated read-back confirmed 902 mapped tasks. The focused Pure 3 suite passed 85 tests and all seven Chapter 11 Chromium cases passed across the main and targeted reruns.

## Stage 12G · IGCSE 0580 Types of number · 11 December 2026

[Chapter 1](arena-stage12g-types-of-number.md) is complete locally. Five lessons now include eight diagrams, eight models, a diagnostic and two separate paper tests. The revision adds 94 tasks and retains 154. The source, native and Chromium checks passed on the isolated fixture.

## Stage 12G · IGCSE 0580 Sets and Venn diagrams · 11 December 2026

[Chapter 2](arena-stage12g-sets-and-venn.md) is complete locally. Four lessons include six models and separate Core and Extended paper tests. The revision adds 89 tasks with 52 protected SVG placements and retains all 120 existing tasks. Source, native and Chromium checks passed.

## Stage 12G · IGCSE 0580 Powers and roots · 11 December 2026

[Chapter 3](arena-stage12g-powers-and-roots.md) is complete locally. The edition adds 84 tasks, seven interactive models and separate paper tests to four existing lessons. It retains 120 tasks. Source, native and Chromium validation passed.

## Stage 12G · IGCSE 0580 Fractions, decimals and percentages · 11 December 2026

[Chapter 4](arena-stage12g-equivalent-forms.md) is complete locally. Four lessons now include eight models and exact checks for fraction, percent and recurring forms. The edition adds 85 tasks and retains 120. Paper-test answer delivery and Chromium regressions passed on the isolated preview.

## Stage 12G · IGCSE 0580 Ordering · 11 December 2026

[Chapter 5](arena-stage12g-ordering.md) is complete locally. Three lessons now include six models and exact answers for symbols and ordered values with ties. The edition adds 72 tasks, retains 90 and keeps recurring comparison in an Extended supplement. Source, native and Chromium validation passed.

## Stage 12G · IGCSE 0580 The four operations · 11 December 2026

[Chapter 6](arena-stage12g-four-operations.md) is complete locally. Six lessons include eight models and exact signed and fractional forms. The edition adds 103 tasks and retains 180. Source, native and Chromium checks passed for both paper calculator settings.

## Stage 12G · IGCSE 0580 Indices I · 11 December 2026

[Chapter 7](arena-stage12g-indices-i.md) is complete locally. Four lessons include eight models, exact numerical powers and separate Extended fractional-index practice. The edition adds 85 tasks and retains 120. Source, native and Chromium checks passed.

## Stage 12G · IGCSE 0580 Standard Form · 11 December 2026

[Chapter 8](arena-stage12g-standard-form.md) is complete locally. Four lessons include eight models, exact standard-form checks and paper-specific practice and tests. The edition adds 90 tasks and retains 120. Source, native and Chromium checks passed.

## Stage 12G · IGCSE 0580 Estimation · 11 December 2026

[Chapter 9](arena-stage12g-estimation.md) is complete locally. Four lessons include nine models, exact precision checks and separate calculator and non-calculator tests. The edition adds 90 tasks and retains 120. The combined native suite passed 56/56. The local read-back verified 1,936 mapped tasks across all nine 0580 packages and completes the authorized queue.

## Stage 12G · IGCSE 0580 Limits of Accuracy · 11 December 2026

[Chapter 10](arena-stage12g-limits-of-accuracy.md) is complete locally. Four lessons include eight models, exact bounds and interval checks, Core and Extended paper filtering and two gated chapter tests. The isolated edition adds 89 tasks and retains 120. Source QA passed, as did 60 native tests and 12 Chromium checks including regressions for chapters 8 and 9.

## Stage 12G · IGCSE 0580 Ratio and Proportion · 11 December 2026

[Chapter 11](arena-stage12g-ratio-and-proportion.md) is complete locally. Four lessons add ten models, simplest-ratio and ordered-share checks, and two paper-filtered chapter tests. The isolated edition adds 84 tasks and retains 120. Source QA passed, as did 64 native tests and 12 Chromium checks including regressions for Chapters 9 and 10.

## Stage 12G · IGCSE 0580 Rates · 11 December 2026

[Chapter 12](arena-stage12g-rates.md) is complete locally. Five lessons add eleven models, exact unit conversions, average-speed calculations with stops and two paper-filtered chapter tests. The isolated edition adds 86 tasks and retains 150. Source QA, 68 native tests, nine chapter Chromium cases and three browser regressions passed.

## Stage 12G · IGCSE 0580 Percentages · 11 December 2026

[Chapter 13](arena-stage12g-percentages.md) is complete locally. Five lessons add six models, simple and compound interest, exact percentage and decimal-place checks, and separate Core and Extended calculator tests. The isolated edition adds 87 tasks and retains 150. Source QA, 72 native tests, nine chapter Chromium cases and three browser regressions passed.

## Stage 12G · IGCSE 0580 Using a Calculator · 11 December 2026

[Chapter 14](arena-stage12g-using-a-calculator.md) is complete locally. Four lessons add six models, precision checks for ordinary notation and rounding, and two tests for calculator Papers 3 and 4. The isolated edition adds 88 tasks and retains 120. Source QA, 76 native tests, eight chapter Chromium cases and three browser regressions passed.

## Stage 12G · IGCSE 0580 Time · 11 December 2026

[Chapter 15](arena-stage12g-time.md) is complete locally. Four lessons add six models, clock notation checks, analogue question diagrams, timetable tables and both paper modes. The isolated edition adds 90 tasks and retains 120. Source QA, 80 native tests, eight chapter Chromium cases and three browser regressions passed.

## Stage 12G · IGCSE 0580 Money · 11 December 2026

[Chapter 16](arena-stage12g-money.md) is complete locally. Two existing lessons add four sections on money calculations and currency conversion, six models and two paper-mode assessments. Both interest lessons retain their existing study material and routes. The isolated edition adds 89 tasks and retains 120. Source QA, 84 native tests, seven chapter Chromium cases and three browser regressions passed.

## Stage 12G · IGCSE 0580 Exponential Growth and Decay · 11 December 2026

[Chapter 17](arena-stage12g-exponential-growth-decay.md) is complete locally. Four Extended lessons add six models, positive-root rate recovery, whole-period thresholds and chapter tests for Papers 2 and 4. The isolated edition adds 90 tasks and retains 120. Source QA, 88 native tests, eight chapter Chromium cases and three browser regressions passed.

## Stage 12G · IGCSE 0580 Surds · 11 December 2026

[Chapter 18](arena-stage12g-surds.md) is complete locally. Five Extended lessons add seven models, exact simplified-surd grading, rationalisation and two chapter tests for Papers 2 and 4. The isolated edition adds 88 tasks and retains 150. Source QA, 133 native tests, nine chapter Chromium cases and three browser regressions passed.

## Stage 12G · IGCSE 0580 Introduction to Algebra · 11 December 2026

[Chapter 19](arena-stage12g-introduction-to-algebra.md) is complete locally. Three Core and Extended lessons add five models, exact expression and substitution checks and two chapter tests for all four Papers. The isolated edition adds 90 tasks and retains 90. Source QA, 137 native tests, seven chapter Chromium cases and three browser regressions passed.

## Stage 12G · IGCSE 0580 Algebraic Manipulation · 11 December 2026

[Chapter 20](arena-stage12g-algebraic-manipulation.md) is complete locally. Eight lessons add ten models and exact checks for expanded and collected expressions, full factorisation and completed-square form. Test A is available on all Papers and Test B on Papers 2 and 4. The isolated edition adds 90 tasks and retains 240. Source QA, 141 native tests, twelve chapter Chromium cases and three browser regressions passed.

## Stage 12G · IGCSE 0580 Algebraic Fractions · 11 December 2026

[Chapter 21](arena-stage12g-algebraic-fractions.md) is complete locally. Four Extended lessons add seven models, lowest-terms fraction grading, original-domain explanations and two chapter tests for Papers 2 and 4. The isolated edition adds 89 tasks and retains 120. Source QA, 145 native tests, eight chapter Chromium cases and three browser regressions passed.

## Stage 12G · IGCSE 0580 Indices II · 11 December 2026

[Chapter 22](arena-stage12g-indices-ii.md) is complete locally. Five lessons add six models and exact grading for signed and fractional indices. Test A is available on all four Papers and Test B on Papers 2 and 4. The isolated edition adds 88 tasks and retains 150. Source QA, 149 native tests, nine chapter Chromium cases and three browser regressions passed.

## Stage 12G · IGCSE 0580 Equations and Formulae · 11 December 2026

[Chapter 23](arena-stage12g-equations-and-formulae.md) is complete locally. Eight lessons add ten models and exact checks for formulas, complete root sets, ordered pairs and denominator exclusions. Test A is available on all four Papers and Test B on Papers 2 and 4. The isolated edition adds 88 tasks and retains 240. Source QA, 153 native tests, 12 chapter Chromium cases and three browser regressions passed.

## Stage 12G · IGCSE 0580 Inequalities · 11 December 2026

[Chapter 24](arena-stage12g-inequalities.md) is complete locally. Six lessons add seven models, exact checks for intervals and integer sets, and separate diagrams for written graphing prompts and solutions. Test A is available on all four Papers and Test B on Papers 2 and 4. The isolated edition adds 89 tasks and retains 180. Source QA, 157 native tests, 11 chapter Chromium cases and three browser regressions passed.

## Stage 12G · IGCSE 0580 Sequences · 11 December 2026

[Chapter 25](arena-stage12g-sequences.md) is complete locally. Six lessons add six models and exact checks for ordered terms, polynomial rules and exponential rules, including negative multipliers. The isolated edition adds 120 tasks and retains 180. The 27-mark and 29-mark tests each have 12 questions. Source QA, 161 native tests, ten chapter Chromium cases and three browser regressions passed.

## Stage 12G · IGCSE 0580 Direct and Inverse Proportion · 11 December 2026

[Chapter 26](arena-stage12g-direct-and-inverse-proportion.md) is complete locally. Six Extended lessons add six interactive graphs and exact grading of proportion formulas on the positive domain. The isolated edition adds 120 tasks and retains 180. Paper 2 offers the non-calculator practice items. Paper 4 includes both complete 36-mark chapter tests. Source QA, 165 native tests, ten chapter Chromium cases and three browser regressions passed.

## Stage 12G · IGCSE 0580 Practical Graphs · 11 December 2026

[Chapter 27](arena-stage12g-practical-graphs.md) is complete locally. Five lessons add interactive graph models and grading tolerances for tangent readings. The isolated edition adds 120 tasks and retains 150. The chapter contains two nine-question tests and uses manual review for drawings. Source QA, 169 native tests, ten chapter Chromium cases and three browser regressions passed.

## Stage 12G · IGCSE 0580 Graphs of Functions · 11 December 2026

[Chapter 28](arena-stage12g-graphs-of-functions.md) is complete locally. Seven lessons add interactive plotting before reference reveal, exact ordered tables and distinct-root checks tied to graph scale. The isolated edition adds 140 tasks and retains 210. Both complete calculator tests keep their worked-solution gates. Source QA, 173 native tests, twelve chapter Chromium cases and three browser regressions passed.

## Stage 12G · IGCSE 0580 Sketching Curves · 11 December 2026

[Chapter 29](arena-stage12g-sketching-curves.md) is complete locally. Six lessons add 60 sketch cases with exact feature checks, separate drawing strokes and revealable reference curves. The isolated edition adds 120 tasks and retains 180. The two non-calculator tests retain their full marks, drawings and worked-solution gates. Source QA, 177 native tests, thirteen chapter Chromium cases and three browser regressions passed.

## Stage 12G · IGCSE 0580 Differentiation · 11 December 2026

[Chapter 30](arena-stage12g-differentiation.md) is complete locally. Five Extended lessons add live gradient and stationary-point models, drawing export, five A4 revision sheets and two teacher-only assessments. The isolated edition adds 120 tasks and retains 150. Source QA, 181 native tests, ten chapter Chromium cases and three browser regressions passed.

## Stage 12G · IGCSE 0580 Functions · 11 December 2026

[Chapter 31](arena-stage12g-functions.md) is complete locally. Six Extended lessons add interactive functions and mapping diagrams, twelve worked examples, six A4 revision sheets and two teacher-only assessments. The isolated edition adds 120 tasks and retains 180. Source QA, 185 native tests, thirteen chapter Chromium cases and three browser regressions passed.

## Stage 12G · IGCSE 0580 Coordinate geometry · 11 December 2026

[Chapter 32](arena-stage12g-coordinate-geometry.md) is complete locally. Ten lessons add interactive coordinate grids, exact line-equation checks, twenty worked examples, ten A4 revision sheets and two teacher-only assessments. The isolated edition adds 168 tasks and retains 300. Source QA, 189 native tests, fourteen chapter Chromium cases and four browser regressions passed.

## Stage 12G · IGCSE 0580 Geometry · 11 December 2026

[Chapter 33](arena-stage12g-geometry.md) is complete locally. Fifteen lessons add 138 visual model cases, thirty worked examples, fifteen A4 revision sheets, eight calibrated compass worksheets and two teacher-only assessments. The isolated edition adds 198 tasks and retains 450. Source QA, 193 native tests, nineteen chapter Chromium cases and three browser regressions passed.

## Stage 12G · IGCSE 0580 Mensuration · 11 December 2026

[Chapter 34](arena-stage12g-mensuration.md) is complete locally. Thirteen existing lessons now have thirteen live models, 26 additional worked examples, A4 revision sheets and two protected teacher tests. The isolated import adds 284 tasks and retains 394.

## Stage 12G · IGCSE 0580 Trigonometry · 11 December 2026

[Chapter 35](arena-stage12g-trigonometry.md) is complete locally. Ten lessons add ten live models, 67 guided predictions, 20 worked examples, ten A4 revision sheets and two protected teacher tests. The isolated import adds 249 tasks and retains 300.

## Stage 12G · IGCSE 0580 Transformations and vectors · 11 December 2026

[Chapter 36](arena-stage12g-transformations-vectors.md) is complete locally. The edition adds 244 tasks and retains 300 across ten lessons. It adds 101 drawing tasks with a shared construction editor, ten explorers, 20 worked examples and two protected teacher tests.

## Stage 12G · IGCSE 0580 Probability · 11 December 2026

[Chapter 37](arena-stage12g-probability.md) upgrades nine lessons with nine explorers, 18 worked examples, nine A4 revision views and two protected teacher tests. It adds 195 tasks, including 145 with structured diagrams, and retains 270 previous tasks.

## Stage 12G · IGCSE 0580 Statistics · 11 December 2026

[Chapter 38](arena-stage12g-statistics.md) upgrades twelve lessons with 24 worked examples, twelve interactive models, twelve A4 revision sheets and two protected teacher tests. The isolated edition adds 212 tasks, including 72 chart constructions, and retains the 360 earlier tasks. Four box-plot exercises sit outside required practice.


## Cambridge 0862 Stage 7 · Ratio pilot · 11 December 2026

`0862-s7-fractions-ratio@1.1.0` adds a two-part tile lab to [Ratio and direct proportion](http://127.0.0.1:3197/courses/maths4u-0862-stage-7/topics/lower-0862-s7-ratio-proportion#share). Students enter both predictions before seeing the strip or reading the numbers in a table. They can change the total while keeping the ratio fixed. The same lab runs in Classroom Mode. The A4 sheet uses a static strip.

The pilot adds five independent tasks, five fresh variants and a separate written transfer problem. The ratio field requires the simplest form in the stated order. Written explanations use indicative marking criteria. The isolated import kept 176 earlier tasks, their versions, mappings and the four lesson records. Nine groups of progress and related rows matched before and after the import. Reapplying returned `ALREADY_APPLIED` with 187 skips.

Eleven focused tests, TypeScript and ESLint passed. Local Webpack and Chromium checks covered the guest at 375 px, the student at 1280 px, touch and keyboard input, a saved answer after reload, a fresh written variant, Classroom Mode and a worked solution in View as student. The revision sheet printed as one A4 page.

## Cambridge 0862 Stage 7 · Ratio review · 11 December 2026

The existing lessons now connect fractions of a whole, sharing in a ratio, recovering the whole from one colour, and probability. Two new formative checks distinguish the ratio of two parts from the fraction of the whole. A pupil who uses the other part as the denominator gets a worked step and a fresh question. An independent answer links to the existing one-colour transfer question.

[Ratio Review](http://127.0.0.1:3197/courses/maths4u-0862-stage-7/topics/lower-0862-s7-ratio-proportion#review) uses the existing checkpoint timestamp to calculate a review date seven days after independent success. The next-lesson transfer, probability question and end-of-unit camera task stay available in programme order before a check and in View as student. The lesson routes, question bank and Classroom Mode sequence are retained.

Fourteen focused tests, TypeScript and ESLint passed. Local Chromium verified the 375 px guest and 1280 px student routes, return links, reload, equivalent fractions, and a single stored event for repeated submission. View as student returned feedback with no changes to the synthetic teacher or student's checkpoints, practice, attempts, automatic points or reviews.

## Cambridge 0862 Stage 8 · Ratio and common units · 11 December 2026

`0862-s8-fractions-ratio@1.1.0` updates the existing [Stage 8 lesson](http://127.0.0.1:3197/courses/maths4u-0862-stage-8/topics/lower-0862-s8-ratio-proportion#sharing). A two-part entry check and a link to Stage 7 lead into equivalent ratios, common mass units and three-part sharing. The lab checks predictions before revealing the comparison and lets pupils display the same masses in grams or kilograms. The three-share calculation and strip use the existing ratio model.

Four new written tasks and four fresh versions cover pack comparison, conversion errors, open design and direct-proportion transfer. The isolated import kept all 144 prior tasks, their versions and mappings, three lesson records, and the checked progress and assessment rows. Replay returned `ALREADY_APPLIED` with 152 skips.

Twenty focused tests, independent arithmetic and marking checks, KaTeX, TypeScript and ESLint passed. Chromium used the standard Stage 8 route at 375 and 1280 px, including the Stage 7 return, saved progress, written feedback, Classroom Mode and View as student. The revision table printed on one A4 page.

## Cambridge 0862 Stage 9 · Direct and inverse proportion · 11 December 2026

`0862-s9-fractions-ratio-proportion@1.1.0` updates [Ratio and direct or inverse proportion](http://127.0.0.1:3197/courses/maths4u-0862-stage-9/topics/lower-0862-s9-ratio-models#inverse). Pupils predict the two missing table values and choose a model under the stated assumption. They can then compare the exact quotient and product as the input changes. A falling battery reading gives a counterexample. The lesson links to equal parts in Stage 7, a fixed unit rate in Stage 8 and the Stage 9 Checkpoint density check.

Four written tasks and four fresh versions cover model choice, completing a table with units, challenging a claim and transfer to paint coverage. The isolated import retained 220 prior tasks, their versions and mappings, five lesson records and the checked assessment and progress rows. Replay returned `ALREADY_APPLIED` with 228 skips.

Twenty-six focused tests, independent arithmetic, marking checks, KaTeX, TypeScript and ESLint passed. Chromium used the standard Stage 9 route at 375 and 1280 px and checked touch, keyboard input, prerequisite links, exact predictions, saved progress, the written solution, Classroom Mode and View as student. The mixed review link opened its intended check. The revision table printed on one A4 page.

## Cambridge 0862 Stage 8 · Gradient and intersections · 11 December 2026

Card G8 from prompt 7 updates [Gradient, intercepts and graph stories](http://127.0.0.1:3197/courses/maths4u-0862-stage-8/topics/lower-0862-s8-straight-lines#gradient) in `0862-s8-sequences-graphs@1.1.0`. Pupils start from plotting points from a table. For 8As.06 they relate integer gradients and intercepts to steady rates and starting positions. For 8As.07 they explain why the lines meet or stay apart and read a time and a position with units. Constant rates and a shared time origin keep the model within Stage 8.

The lab reuses the 0580 line-intersection calculation and plot. Pupils predict the outcome, then compare the graph and time table for a catch, parallel lines and an exact finish. The independent camera check asks for change per second from two observations. Four original written tasks and four fresh versions cover recovering an intercept, challenging an interpretation, designing two lines and using a falling line for movement towards the start. The lesson links back to the Stage 7 journey graph for the following week.

The isolated import preserved 140 prior tasks, versions and mappings, three lesson records and all ten checked groups of progress and assessment rows. Replay returned `ALREADY_APPLIED` with 148 skips. Twenty-five focused tests, independent arithmetic and rubric checks, TypeScript and ESLint passed.

Chromium verified the guest at 375 px and the student at 1280 px, including graph scales, reconstructed coordinates, touch and keyboard operation, exact checkpoint feedback and saved evidence, fresh written practice, Classroom Mode and View as student. The original 0580 interactive rates chart still passed. The revision sheet printed as one A4 page.

## Cambridge 0862 Stage 7 · Fill the order · 11 December 2026

Prompt 8 adds [an optional game](http://127.0.0.1:3197/courses/maths4u-0862-stage-7/topics/lower-0862-s7-ratio-proportion#ratio-order-game) alongside the two-part ratio lab. Pupils first predict how many full packs can be filled with two colours of beads. They then design two different stocks that each fill exactly two packs. Both rounds show the leftovers by colour. The game keeps its state on the page and uses no timer, sound or curriculum scoring.

`0862-s7-fractions-ratio@1.2.0` adds one original four-mark written transfer task about the recording and editing time available to a radio team. It uses the normal paper practice and marking workflow. The isolated import retained all 187 prior tasks, their versions and mappings, all four lesson records and ten checked groups of progress and assessment rows. Replay returned `ALREADY_APPLIED` with 188 skips.

Twenty-three focused native tests and independent arithmetic checks covered stock limits, both previous package editions, the review trail and the new marking rubric. The whole-pack test checked all 169 stocks offered in the design round.

TypeScript and ESLint passed. Chromium verified the lesson and both rounds on a 375 px touch screen and at 1280 px with a keyboard. The game left the synthetic learner's checkpoint evidence unchanged. The paper link opened the exact transfer task, with worked solutions available to the learner and in View as student. Classroom Mode, the existing A4 revision view and local HTTP health passed.

## Cambridge 0862 Stage 9 · Checkpoint written practice · 11 December 2026

Prompt 9 adds **Original Arena Checkpoint-style practice** to both existing lessons. The supplied April 2025 papers, marking schemes and May examiner report calibrated the reading load, rounding and partial-credit guidance. The four reused questions come from the existing original Arena bank.

| Paper | Planned time | Marks | Mathematical decisions |
| --- | --- | --- | --- |
| [1 · Without a calculator](http://127.0.0.1:3197/courses/maths4u-0862-stage-9/topics/lower-0862-s9-checkpoint-no-calculator#checkpoint-written-practice) | 20 min | 17 | Divide by a fraction and explain the effect, apply Pythagoras and area, distinguish centre from spread, and plot a line from an implicit equation |
| [2 · Calculator allowed](http://127.0.0.1:3197/courses/maths4u-0862-stage-9/topics/lower-0862-s9-checkpoint-calculator#checkpoint-written-practice) | 16 min | 13 | Use radius and round at the appropriate step, track compound units and scale mass, and choose and compare two probability models |

The three new tasks add fraction reasoning, a blank unit coordinate grid for the written plot, and two sample spaces for the envelope draw. The test shows questions first and releases worked solutions and indicative Maths4U marking after the learner confirms completion. Each question paper has a dedicated A4 view with writing space.

The isolated `0862-s9-checkpoint-review@1.1.0` import retained all 96 prior tasks, versions and mappings, both lessons and ten checked groups of assessment and progress rows. Replay returned `ALREADY_APPLIED` with 99 skips. Independent calculations verified all seven keys and both totals. Twenty-six focused tests, TypeScript and ESLint passed.

Chromium checked both lesson routes at 375 px and 1280 px, release after completion, rejection of wrong lesson and paper IDs, and solution access in View as student. Both files printed on two A4 pages with lettered subparts, working space and the Paper 1 grid. The local dev log also showed a concurrent duplicate request failing on the existing lesson-open counter while its companion request and the paper routes succeeded.

## Cambridge 0862 Stage 9 · Checkpoint editorial acceptance · 11 December 2026

| Item | Given and requested | Mathematical choice and verified answer |
| --- | --- | --- |
| 1.1 | Divide a mixed number by seven twelfths and assess Lea’s claim | Count equal groups or use the reciprocal. The quotient is 3 because three groups fit. Division by a positive fraction below 1 increases this positive amount. |
| 1.2 | Find the third side, one section and the area from perpendicular sides of 9 m and 12 m | Choose Pythagoras or a scaled triple, then distinguish length from area. Answers are 15 m, 5 m and 54 m². The paper now says “third side”. |
| 1.3 | Summarise 13, 8 and 6 wins and assess a trend | Mean 9, median 8, range 7. Three days alone give insufficient evidence for a long-term decline. “Give a reason” now makes the last mark explicit. |
| 1.4 | Use three x-values to draw a line and describe the change in y | Substitute or rearrange. Plot (−2, 3), (0, 2), (4, 0). A horizontal step of +2 gives a vertical change of −1. |
| 2.1 | Find the area of an 8.4 m diameter bed and the number of packs needed | Use the radius, round area to 55.42 m² and round coverage up to 19 whole packs. The paper explicitly gives the coverage of one pack. |
| 2.2 | Find density from 187.2 g and 156 cm³, then the mass for 312 cm³ | Divide to obtain 1.2 g/cm³. Scale the mass by the same factor as volume to obtain 374.4 g. The alternative solution names the quantity doubled. |
| 2.3 | Compare mixed pairs from a single box and from two full boxes | Count both orders. The probabilities are 15/28 and 15/32. The second is smaller. The prompt states the accepted decimal precision. |

Both areas test deliberate transfer between distinct shapes and units. The two envelope draws form one comparison within one family. Four questions were curated from the existing original bank. The three additions are independent written families with one question each. No new MC or short families or alternate variants. The three new stems have no matching sequence of twelve English words against the extracted text of the four supplied April 2025 and October 2024 question papers. This comparison supplements the editorial review of the scenarios and mathematical choices.

All seven keys were recomputed and the mark totals remained 17 and 13. Twenty-six native tests passed. Chromium covered both papers, return links, keyboard navigation, a wrong practice response followed by a correct fresh variant, both Classroom Mode entries, View as student, and the completed-paper gate. The four printed A4 pages have room for working and the graph. The isolated replay skipped all 99 items, preserving the 96 legacy mappings and the ten progress and assessment snapshots. Readability and timing are editorial judgements pending classroom observation.

## 2026-12-12 • 0862 Stage 7 Rotation

Local visual pilot at the ordinary lesson route. Edition 1.1.1 adds a versioned SVG to all 48 prior questions. Edition 1.2.0 adds six interactive questions and four written variants. The isolated import retained previous identities, versions and history. The pilot includes coordinate entry, whole-triangle construction, a rotation lab and two A4 forms for classroom observation. [Pilot and checks](arena-stage7-rotation-pilot-ru.md).

## 2026-12-12 • Stage 7 navigation and Symmetry

The Stage 7 course opens to numbered chapters and a lesson search. Chapter 3 expands in place. The Symmetry lesson links to regular polygons, lines of symmetry and rotational symmetry with small diagrams. Practice opens at the question, with the question list and saved position available under Questions. Share links and QR codes open a section or a specific question. Lesson numbering is keyed by the existing chapter and lesson IDs.

Local Edge checks covered the two-click route through Chapter 3 at 375 × 812 and 1280 × 800, search, keyboard dismissal, question history, reload, return to the expanded chapter, sharing and the saved position. Isolated student and View as student sessions opened the first question and revealed its worked solution through the existing support controls. The pilot edits the interface only. Classroom observation is pending.

## 2026-12-12 • Smartboard navigation

The shared lesson tabs scroll with the page above 640 CSS pixels. Phone navigation remains sticky. In Stage 7 and the standalone 0606 lessons, a small button in the page margin opens the lesson menu after the tabs scroll away. It contains section links, time estimates, the glossary and display controls. Closing the sidebar saves the choice for that layout on this device.

Board hides the site header and sidebar, enlarges the lesson and reserves space beside it for section changes and exit. Local browser checks covered Probability 5.1, Symmetry 3.1 and the 0606 Cubic sketch studio, including a drawn stroke across a display change. Chromium touch emulation at 1536 × 864 covered Board and browser fullscreen. Physical smartboard testing remains pending.

## 2026-12-12 • Board across Arena courses

Published course lessons now use Board and the same display controls, including lessons with a course sidebar, lessons with their own contents and legacy topic practice pages. Sidebar settings are saved in the browser. Course lesson sections, answer checking and classroom permissions continue to use their existing routes and components.

## 2026-12-12 • Course directories and visual statements

Every published course uses the Stage 7 approach to its contents. Learners can expand chapters and search across the course by title or by a number such as 3.1. Numbers follow the current course order, with Stage 7 retaining its existing identifiers and fixed numbers. Practice links enter at the first question, and a separate resume control preserves access to saved structured practice. The legacy bank selects the first available answer type in the order short answer, multiple choice and written.

The 0862 maps and transformations queue now has diagrams across its six lessons, including the existing Rotation pilot. The new editions add 244 statement diagrams to the other five lessons and 44 more to Stage 7 Symmetry. They retain the existing prompts, IDs, marks and answer checking. The new investigations cover reflection, the order of two transformations, and testing an axis of symmetry. SVGs use the existing package asset permission checks. An isolated import preserved ten learner and assignment tables and all four editions passed the repeat dry-run.

Browser checks opened a lesson from all 14 public course directories by title and exact number at 375 px. They confirmed a fresh first question and the separate resume route, the student and View as student controls, and diagram loading in six lessons at 375 and 1280 px. The symmetry lab was tested with both shapes. Ten native tests covered figure integrity, immutable answer keys, Rotation and question access.

The remaining editorial work is the rest of the geometry queue, data and models, abstraction, Checkpoint and the separate senior-course queue. The visual plan also calls for classroom observation on the revised questions. These changes are local.

## 2026-12-12 • 0862 Stage 7 geometry and measurement

Five lessons now have 208 additional statement figures. The edition covers congruent triangles, circles and parallel edges, bases and perpendicular heights, prisms and cuboids, and four angle layouts. Sixteen unit-conversion questions already give the relevant quantities directly. Their statements stay text-based. The area investigation lets pupils try two cuts on the same grid, reveal each calculation, and solve an independent question using different dimensions.

The isolated package import added figures to 208 existing tasks in 1.1.2. Edition 1.1.3 corrected the visible joint on ten stepped-cuboid figures. Both editions passed repeat dry runs, and ten learner and assignment tables kept identical snapshots. The six native tests passed. Four Edge checks covered the five lessons at 375 and 1280 px and exercised both the area and the existing symmetry investigations. Fifteen representative figures were also reviewed visually.

Stage 8 geometry is next in the map. Classroom observation and publication are pending.

## 2026-12-12 • 0862 Stage 8 geometry, bearings and constructions

The two 1.1.1 editions add 232 statement figures across five lessons. The figures include exact polygon outlines, labelled heights, prism and pyramid views, given bearing directions and starting objects for compass constructions. The bearing diagrams mark the given angle from north. The construction diagrams leave the requested vertex or bisector to the learner. Twelve distance-conversion questions remain text-based.

In the new area investigation, pupils can change the slant while holding the base and height fixed, move the cut triangle and compare the areas of two new panels. The investigation is optional and links to the first illustrated panel problem.

The isolated imports revised 132 and 100 existing questions with zero additions or retirements. Both packages passed repeat dry runs. Ten learner and assignment tables retained identical snapshots. Six native tests covered all 244 questions and prior visual editions. Eighteen representative figures were reviewed visually. Four Edge checks covered Practice at 375 and 1280 px, the area investigation and a written midpoint question. TypeScript and the Git whitespace check passed.

Stage 9 geometry is the next batch. This work is local and awaits classroom observation.

## 2026-12-12 • 0862 Stage 9 geometry and measurement

The two 1.1.1 editions add 260 figures across six lessons. Compound-shape diagrams distinguish a shared edge, a removed corner and the boundaries of a ring. Solid diagrams separate radius, vertical height and face height. The bearing and compass diagrams show the starting information. Sixteen unit-conversion variants stay text-based.

The Pythagoras investigation draws a square on each side of a right-angled triangle, with the square on the hypotenuse highlighted. Pupils can change the side lengths, turn the triangle, check the areas and try a new problem about a diagonal brace. The section is optional.

The isolated imports updated 164 and 96 questions with zero creations or retirements. Both packages passed repeat dry runs and ten learner and assignment tables retained identical snapshots. Eight native tests covered the geometry bank, the square areas in both orientations and prior visual editions. Four Edge scenarios exercised Practice at 375 and 1280 px, the investigation and written reverse bearings. Eighteen representative statement figures were reviewed visually. The Stage 8 and Stage 9 assets were reproduced byte for byte. TypeScript and the Git whitespace check passed.

The geometry queue for Stage 7–9 now has 744 illustrated variants across 17 lessons. This work is local and awaits classroom observation. The next queue is graphs, data and models.

## 2026-12-12 • 0862 Stage 7 statistics and data displays

Edition 1.1.1 adds 85 figures across Sorting and tables, Bar and pie charts, Interpreting graphs, and Averages and range. It retains 63 prior illustrations and 32 table-focused questions. New figures show a partially filled Venn diagram, grouped times, a badge pictogram with its key, a water level measured relative to a mark, and dot plots or frequency bars for averages. Written questions keep their original statements, parts and marks. Twelve figures were visually reviewed and the SVG package reproduced byte for byte.

In the optional Venn investigation, pupils change the overlap between two fixed groups, predict the number in neither group and reveal the four region counts. The existing averages investigation now shows the adjustable value moving along a number line. The test import updated 85 tasks with zero creations or retirements. The repeat plan returned already applied and ten learner and assignment tables retained identical snapshots.

Six native tests covered the content version, previous charts, progress compatibility and the new formative check. Five Edge scenarios covered the four lessons at 375 and 1280 px, both investigations and a written data correction. TypeScript and the Git whitespace check passed.

The Stage 7 sequences, functions and graph lessons are the next block in this queue. This work is local and awaits classroom observation.

## 2026-12-12 • 0862 Stage 7 sequences, function machines and graphs

Edition 1.1.1 adds 148 figures in four lessons and retains 32 existing journey graphs. All 180 variants now have a visual statement. The figures show term positions, row and panel counts, given inputs and outputs, horizontal and vertical lines, and tank depth over time. Eight written plotting variants give blank axes where pupils still choose the scale and plot their points. One statement now says horizontal where the given line coincides with the x-axis. The grading and marks are unchanged.

The new optional investigations let pupils identify a machine from three input–output pairs and plot three coordinates to check a line. The sequence-pattern and journey investigations remain available. Fifteen representative figures were visually reviewed, the package was reproduced byte for byte, and the isolated import updated 148 tasks with zero creations or retirements. The repeat plan returned already applied and ten learner and assignment tables retained identical snapshots.

Eight native tests passed. Five Edge scenarios exercised all four lessons at 375 and 1280 px, rule selection, feedback on an incorrect plotted point and the blank grid in written practice. TypeScript and the Git whitespace check passed.

Number models and probability in Stage 7 remain in this queue. This work is local and awaits classroom observation.

## 2026-12-12 • Chapter 3 worked-example figures

All 40 worked examples across the six Stage 7 Shape and measure lessons now show the source figure alongside the question. The update adds 34 SVGs and retains six existing figures. Both rotating-logo examples show the repeated motif and use a clearer description of the equal sectors. Solution steps and the practice bank remain intact. The canonical lesson pages passed browser checks at 375 and 1280 px, and the new figure set passed native validation. Available in local edition 1.1.3.

## 2026-12-12 • 0862 Stage 7 number models and chance

The three visual editions add 318 figures across seven lessons. They show starting points on integer and decimal scales, equal wholes for comparing fractions, separate quantities in ratio problems, labelled spinner sectors and observed trial counts. Ten symbolic problems about calculations with brackets remain text-based. Two decimal prompts now specify the direction of change as recorded in their existing solutions. The ratio game and its links remain in edition 1.3.1.

The existing probability simulation now puts theory and observed frequency on the same 0–1 scale. Eighteen representative figures were reviewed visually. Isolated imports updated 44, 182 and 92 tasks. They added and retired no questions. Repeat plans returned already applied and ten learner and assignment tables kept identical snapshots.

Seven native tests covered the revised bank, the ratio game and related Stage 7 material. Four Edge checks covered the seven lessons at 375 and 1280 px, the simulation and the written route exercise. TypeScript and the Git whitespace check passed.

This finishes the Stage 7 visual batches in the graphs, data and models queue. The next batch is Stage 8. The Stage 7 work is local and awaits classroom observation.

## 2026-12-12 • 0862 Stage 8 statistics and data displays

Edition 1.1.1 adds 156 statement figures in Sampling, Tables and charts, Grouped data and graphs, and Comparing data. Ten existing weekly visitor graphs remain in the bank. Thirty classification and table-reading questions retain the shorter statement or table format. The new charts show coverage of a school survey, partial Venn diagrams, stacked votes, unlabelled pie sectors, grouped times, pictograms and pairs of dot plots on a common scale. Empty grids support written construction tasks without pre-plotting the data.

The four lessons now show figures in all 40 worked examples. This adds 35 SVGs and retains five earlier illustrations. Existing solution steps stay intact. In the optional comparison lab, learners move the outside readings in one group and check how the range changes while the median stays fixed.

The isolated import revised 156 existing tasks with zero creations or retirements. Its repeat plan returned already applied and ten learner and assignment tables kept identical snapshots. Six native tests covered the figures, original bank, worked examples and formative check. Four Edge scenarios covered all four lessons in Notes and Practice at 375 and 1280 px, the spread investigation and the blank frequency grid. Fifteen representative figures were reviewed visually. TypeScript and the Git whitespace check passed.

The next Stage 8 block covers sequences, functions and graphs. This work is local and awaits classroom observation.

## 2026-12-12 • 0862 Stage 8 sequences, functions and straight-line graphs

Edition 1.2.1 adds statement figures to all 152 variants in the three lessons. Position strips show the original fraction and integer terms, tile diagrams mark the initial count and the additions, and function machines distinguish the two operations. Coordinate diagrams show the given points and guides. The 16 journey variants give the four points for learners to connect.

All 18 worked examples now have a figure with the question. Two function examples also reveal a completed plot in the last solution step, including the correction of a misplaced point. The original solution text and grading remain intact. The existing coordinate and robot-track labs remain available. The new optional tile investigation lets pupils find a position from a target number of tiles.

The isolated import revised 152 existing tasks with zero creations or retirements. It was already applied on a repeat plan, and the ten learner and assignment tables kept identical snapshots. Eight native tests covered the new figures, existing marks and lesson tools, and earlier data and graph editions. Fifteen representative figures were reviewed visually. Five Edge scenarios covered Notes and Practice at 375 and 1280 px, the tile investigation, the journey construction task and the completed line reveal.

TypeScript and the Git whitespace check passed. This work is local and awaits classroom observation. The remaining Stage 8 work in this queue covers number models and probability.

## 2026-12-12 • 0862 Stage 8 number models and probability

All 348 existing variants and all 55 worked examples now have a labelled SVG across the seven lessons on place value, signed arithmetic, factors and multiples, fractions, decimals and percentage change, ratio, and probability. The drawings include number lines, groups of factors, fraction bars on a common scale, successive price changes, equal parts, fair spinners and empty ordered-outcome grids. Existing worked steps, assessment criteria, routes and lesson tools remain available.

Three isolated imports updated 140, 156 and 52 tasks with zero creations or retirements. The repeated plans returned already applied and ten learner and assignment tables kept identical snapshots. Eighteen representative images were reviewed visually. Nine native tests passed across the Stage 8 models, graphs and data editions. Two broader Stage 7 ratio tests also fail on the preceding commit.

Edge verified Practice and worked figures across the seven lessons at 375 and 1280 px, and the empty outcome grid in a written spinner task. TypeScript and the Git whitespace check passed. The revised lessons are available locally and await classroom observation.

## 2026-12-12 • 9709 Pure 1 secant and tangent explorer

Overview retains the same axes, ticks and curve for a selected function as the contact point and horizontal separation change. The plot shows the axes at zero and keeps the zoom centred on P when the learner explicitly selects Zoom near P. Edge checks at 375 and 1280 px covered the reported contact values of 0.5 and −0.75, Q on either side, and returning from zoom to the fixed overview. TypeScript and the Git whitespace check passed locally.

## 2026-12-12 • Year 7 audit reconciliation and registration plan

The [revised Year 7 plan](ARENA-YEAR7-REVISED-PLAN-RU.md) maps the supplied 63 objectives to 31 lessons at local revision `a25a8b82`. The Rotation pilot accounts for the difference between 1,416 bank records in the spreadsheet and 1,426 locally. Embedded images appear in 1,000 task statements and 54 of 205 worked questions. This count excludes separate labs and text-only tables.

Local probes reproduced the four grading examples, two practice versus assignment discrepancies and five missing ratio links. The baseline lower-secondary suite passed 12 of 14 tests. Mobile WebKit with mocked responses retried registration after a successful creation and interrupted sign-in. Testing on physical Safari and in class is pending. This step changed documentation only.

## 2026-12-12 • Year 7 plan S · Registration and return to a question

The registration form keeps the account creation result. If sign-in fails after creation, the next submit signs in to the existing account. If the creation response is lost, the form offers sign-in before another registration. The form prevents concurrent submits, validates fields with the server's schema and focuses the first invalid field. Course selection can be skipped when the list fails to load. The QR controls wait for the complete question link.

All ten mobile browser scenarios were verified across the main run and a focused keyboard rerun in WebKit and Chromium. These covered the QR link to question 2 in Symmetry, the return after sign-in, field errors, duplicate clicks, a lost creation response and choosing courses later. An isolated MariaDB run used synthetic student and teacher accounts and the real auth handlers over loopback HTTP. It verified one user per registration, the session cookie after reload, sign-out, existing-account sign-in, duplicate rejection, Origin and rate limiting.

Thirteen native tests, targeted lint and TypeScript passed. Physical Safari, device password-manager autofill and camera scanning are pending.

## 2026-12-12 • Year 7 plan A · Exact values and answer format

New editions of Number and calculation 1.1.2, Fractions and ratio 1.3.2, and Probability 1.1.2 revise 24, 10 and 8 questions respectively. They state when a result must be exact, use a specified number of decimal places, be a fraction, or be a ratio in simplest form. Practice, Your turn and new assignments use the same requirement. In formative checks, equivalent values that need a different form receive a prompt without a graded attempt. The new Your turn check distinguishes 3.0 from 3 and 3.00 when rounding 3.01 to one decimal place.

The isolated import created or retired no tasks. All three replays returned ALREADY_APPLIED, ten learner and assignment table snapshots matched, and four historical task versions retained their original keys and scores. Twenty targeted native tests passed. The lower-secondary suite still reports the two failures recorded at baseline. They concern the ratio revision ordering test and missing review routes scheduled for stage C.

Edge at 375 and 1280 CSS pixels passed the four audited Practice cases, Review with a fresh number and the new rounding check. In the isolated database, a synthetic student's 43% entry produced no scored attempt and 301/700 produced one correct attempt. Targeted ESLint, TypeScript and the Git whitespace check passed.

## 2026-12-12 • Year 7 plan B · Clear written conditions and diagrams

Algebra 1.1.1 revises eight ribbon questions. In E01 pupils find one piece, then check whether the remaining ribbon will provide another. In E04 pupils solve the correct equation and test a model that repeats the remainder. Edition 1.1.2 improves the drawing of the short remainder in E01-2. Shape and measure 1.1.4 labels the missing angles x and y on four written questions and two worked examples. Mathematical thinking 1.1.1 fixes the singular wording and explains why adding one mug gives an odd total.

The table uses suffixes of the existing Stage 7 question IDs. Ribbon lengths are in centimetres and the angles are in degrees.

| Lesson and suffix | Answer to (a) | Answer to (b) | Answer to (c) | Marks |
|---|---|---|---|---:|
| 2.3 · E01-0 | 3x + 28 = 58, x = 10 | Yes, 18 cm left | | 4 |
| 2.3 · E01-1 | 4x + 29 = 61, x = 8 | Yes, 21 cm left | | 4 |
| 2.3 · E01-2 | 3x + 8 = 44, x = 12 | No, 4 cm more needed | | 4 |
| 2.3 · E01-3 | 4x + 34 = 70, x = 9 | Yes, 25 cm left | | 4 |
| 2.3 · E04-0 | 3x + 43 = 88, x = 15 | The remainder is counted 3 times, giving 174 cm | | 4 |
| 2.3 · E04-1 | 4x + 44 = 92, x = 12 | The remainder is counted 4 times, giving 224 cm | | 4 |
| 2.3 · E04-2 | 5x + 45 = 95, x = 10 | The remainder is counted 5 times, giving 275 cm | | 4 |
| 2.3 · E04-3 | 3x + 46 = 94, x = 16 | The remainder is counted 3 times, giving 186 cm | | 4 |
| 3.6 · E04-0 | 54° | 36°, vertically opposite | | 4 |
| 3.6 · E04-1 | 53° | 37°, vertically opposite | | 4 |
| 3.6 · E04-2 | 52° | 38°, vertically opposite | | 4 |
| 3.6 · E04-3 | 51° | 39°, vertically opposite | | 4 |
| 3.6 · Worked example 7 | 35° | 55°, vertically opposite | | 4 indicative |
| 3.6 · Worked example 8 | 34° | 56°, vertically opposite | | 4 indicative |
| 9.1 · E03-0 | 35 mugs | An even number plus one is odd | 23 pairs | 6 |
| 9.1 · E03-1 | 37 mugs | An even number plus one is odd | 24 pairs | 6 |
| 9.1 · E03-2 | 39 mugs | An even number plus one is odd | 25 pairs | 6 |
| 9.1 · E03-3 | 41 mugs | An even number plus one is odd | 26 pairs | 6 |

The isolated imports updated 16 existing tasks, with a further version for the E01-2 illustration. The active releases replayed without changes, and the earlier algebra release fingerprint matched its receipt. Ten learner and assignment table snapshots and the earlier task versions matched.

Twelve native tests, targeted lint and TypeScript passed. Edge checked the written questions, both worked examples and the retained geometry illustrations at 375 and 1280 CSS pixels. View as student opened the worked solution and marking guidance. The angle revision sheet now uses the labelled right-angle figure and renders on one A4 page. E1 and F retain the planned checks on repeated symmetry and parallel-edge tasks.

## 2026-12-12 • Year 7 plan C · Ratio review

At `da7ce751`, 12 of 14 lower-secondary tests passed. An outdated test selected the three newest releases as the original game editions. Separately, compatible question-bank updates had lost five links in 4.1, 5.2 and 9.1. These lessons and 4.4 now resolve their study sections through the chapter's spiral and diagram editions. All seven links work in fractions and ratio 1.3.2, probability 1.1.2 and mathematical thinking 1.1.1. The pre-pilot fraction lessons retain their original behaviour. No package or assignment changes were needed.

All 16 lower-secondary tests and both number-model tests passed. They cover 23 lesson and version combinations, the 1.0.0, 1.1.0 and 1.2.0 history, and the active game's four-mark radio task. TypeScript and targeted ESLint passed.

Edge and WebKit followed all seven links at 375 and 1280 CSS pixels, including the camera question in Practice. In isolated QA at 360 pixels, a pupil's assisted answer prompted a fresh check. Resending the same event created no duplicate. Independent success set a review date exactly seven days later, retained after reload. Teacher touch navigation passed at 768 pixels. View as student at 1366 pixels opened the worked solution and two marking rows without recording attempts or checkpoints. Physical Safari and classroom use remain unverified.

## 2026-12-12 • Year 7 plan D · Find a topic and start a question

At `15c9a4b5` the directory missed LCM, median and percentages. Year 7 now uses English only, per the owner's revised scope. The public catalogue exposes 102 topic entries for 31 lessons, including every glossary term. Of these, 89 link directly to an available original practice question. The other 13 lead to notes only. The index contains labels, aliases, section anchors and permitted question IDs. The language switches are absent on Year 7 pages. Other courses and saved account languages are unchanged.

Search ranks topics across chapters. The first two matches for “lines” distinguish angles in 3.6 from graphs in 6.3. The forward links from 3.1 and 4.4 lead to 7.2 and 7.1, with separate links back. Short count fields start blank. The submit button precedes the full format guide. No packages, grading rules or assignments changed.

Teacher phone walkthrough — Open Stage 7 Maths, search for “median” and tap **Median** to read the explanation. Go back and tap **Try a question** for question 2. Enter a draft, go back and select **Practice** for question 1. Open **Questions** and tap **Resume question 2** to restore the draft.

Local checks covered 21 native cases, 11 Edge cases and four WebKit cases. The final English-only controls were rechecked in WebKit on both directory and lesson pages. The teacher's QR decoded to the same question before and after Board. Mobile WebKit retained it through sign-in. Sampled widths ranged from 360 to 1366 CSS pixels. A physical phone, classroom board and pupil timings remain unverified.

Editorial follow-up for 9.1 — `lower-0862-s7-explain-with-models-P03-0` still says “1 books on their own”. The search entry for pairs stays linked to notes only. Leave the versioned correction for the content review.

## 2026-12-12 • Year 7 plan E1 · Symmetry in 3.1 and transfer to 7.2

From `0de3de1b`, Stage 7 Maths → 3.1 → **Six challenges** (`#symmetry-trail`). Use Lesson menu → Share lesson to copy this link or **One week later** (`#symmetry-week`). Schedule the second link manually. [Teacher guide and blank observation sheet](stage7-symmetry-teacher.html) includes local shortcuts and a 40-minute lesson. Show the fold in Board at `#study-check-s7-symmetry-fold`.

| Slot | Pupil action | Source and ID |
| --- | --- | --- |
| 1 | Count mirror lines of a regular triangle | 3.1 bank 1.1.4 · `lower-0862-s7-polygons-symmetry-P01-0` |
| 2 | Find rotational order from the logo | 3.1 bank 1.1.4 · `lower-0862-s7-polygons-symmetry-P03-0` |
| 3 | Predict the image of B under a fold and a half turn | New 3.1 check · `s7-symmetry-fold` |
| 4 | Complete a reflection on a blank half-grid | New 3.1 check · `s7-symmetry-tiles` |
| 5 | Track two marks, choose a move and classify a non-square rhombus | New 3.1 check · `s7-symmetry-badges` |
| 6 | Disprove the equal-area claim on a flag | New 3.1 check · `s7-symmetry-flag` |
| Day 7 A | Find both mirror lines and rotational order for a marked kite | New 3.1 check · `s7-symmetry-kite` |
| Day 7 B | Mark an image after a quarter turn about (1, −1) | 7.2 bank 1.2.1 · `s7-rotation-quarter-turn` |

The bank already covered the counts and the off-origin turn. P12 repeats the nine-sector approach. The five gaps use independently authored formative checks on the 1.1.4 teaching page. The original four sections, six worked examples, 44 bank questions, historical versions, keys and marking remain intact. No package import or schema change. The worked overlays appear after a valid submission. For TWM.03–04, collect the reasoning before the reveal and assess it separately. The 90% unaided start in 30 seconds remains a classroom target.

Local checks covered 13 native tests, seven Edge scenarios including the corrected Board menu selector on rerun, and two mobile WebKit scenarios. Sampled widths were 360, 375, 768, 1280 and 1366 CSS pixels. Checked touch, keyboard, Board, the delayed QR link, guest and authenticated roles, the preview response without a checkpoint and identical checkpoint replay for a synthetic student. The teacher sheet rendered on one A4 page in Edge. Physical printing, Safari, classroom hardware, pupil wording and day-seven data are unverified.

## 2026-12-12 • Year 7 plan E2 · Calculating with fractions, 4.3

Local baseline `33e8baa4`. Use the three numbered routes in Notes or share a section from Lesson menu. [Teacher guide and observation record](stage7-fractions-teacher.md) includes the independent arithmetic checks. Schedule the day-seven link manually. The automatic check only assesses the submitted values or selections. Collect the pupil’s explanation before revealing the solution.

| Slot | Action and new formative ID | Entry / source |
| --- | --- | --- |
| 1 | Predict an extra whole · `s7-fraction-rope` | `#mixed` → calculate the original P01-0 total |
| 2 | Compare and find a share of a share · `s7-fraction-part` | `#multiply` · P02-0 quantities in a garden grid → P06-0 |
| 3 | Explain a false cancellation and repair it · `s7-fraction-repair` | `#shortcuts` → P08-0 |
| 4 | Compare a quantity with a slightly larger measure · `s7-fraction-measure` | `#divide` · P03-0 on a common scale → P07-0 |
| 5 | Choose a calculation independently · `s7-fraction-story` | `#fraction-transfer` · no operation, diagram or choices before the attempt |
| 6 | Distinguish full cups, litres left and fraction of the next cup · `s7-fraction-jug` | `#study-check-s7-fraction-jug` · check by recombining, then vary cup capacity |
| Day 7 A | Recover the whole from three equal sections · `s7-fraction-reverse` | `#fraction-week` · banner |
| Day 7 B | Measure a decimal length in fractional units · `s7-fraction-length` | `#fraction-week` · no strip |

All practice IDs above use the prefix `lower-0862-s7-calculating-fractions-`. The eight new checks, English labels and interactive visuals are teaching additions at 1.3.2. The eight existing worked examples now show the starting quantities and change the diagram with the solution steps. The original 44 bank items, historical checks, half-unit lab, revision sheet and marking rules remain in place. No import or schema change.

Local verification covered 16 native tests, seven Edge cases and two mobile WebKit cases. Widths ranged from 360 to 1366 CSS pixels. Checks included Board, keyboard and touch, all eight example reveals and resets, section sharing, the three cup answers, exact and partial pours, guest, teacher, learner and role preview, and repeated submission of the same event. Classroom observations, physical printing, a real board and Safari remain unverified.

## 2026-12-12 • Year 7 plan E3 · School puzzle challenge, 8.1–8.5

Local baseline `2b669221`. On each of the five teaching pages in `0862-s7-statistics` 1.1.1, select **Start the puzzle investigation** or share `#puzzle-study`. [Teacher guide, arithmetic and observation sheet](stage7-puzzle-teacher.md) includes the discussion rubric. Schedule `#puzzle-week` from 8.5 manually. The initial prediction uses browser storage scoped to the account or guest, with paper as a fallback. The two teams use fixed fictional samples across lessons. The 95-second case changes only the comparison in 8.5.

| Plan slot | Evidence |
| --- | --- |
| 1 · Mean | Existing `lower-0862-s7-averages-range-P01-0`, then both rows in `s7-puzzle-compare` |
| 2 · Median | Existing `lower-0862-s7-averages-range-P02-0`, then the middle pairs in `s7-puzzle-compare` |
| 3 · Extreme observation | `s7-puzzle-outlier` · replace 35 with 95 on a fixed 20–100 scale |
| 4 · Construct a display | `s7-puzzle-table` and `s7-puzzle-chart` · record raw times, build paired bars or a pictogram |
| 5 · Select a typical value | `s7-puzzle-compare` · defend a criterion, then revisit the original decision |
| 6 · Spread and limits | `s7-puzzle-plan`, `s7-puzzle-scale` and the range fields · sample bias, misleading baseline and consistency |
| Day 7 A | `s7-puzzle-frequency` · eight observations, middle pair 15 and 19 |
| Day 7 B | `s7-puzzle-rethink` · a changed observation moves the mean across 25 seconds |

Six new classroom checkpoints and two delayed checks. The checkers assess entries, sampling and scale choices. A teacher assesses the justification, including valid ties or different conclusions depending on the chosen measure. All 224 original bank items remain available, including the four reading-visits questions. No package import, database migration or alteration to previous keys.

Local checks covered 18 native tests, seven Edge scenarios and two mobile WebKit scenarios. Verified the complete five-page path and delayed tasks, both displays, 360–1366 CSS pixels, Board, sharing, touch, keyboard, guest and signed-in flows, preview without an attempt and replay of a synthetic student’s event. Physical hardware, Safari, paper printing and classroom outcomes remain unverified.

## 2026-12-12 • Year 7 F1–F5 and G · Local acceptance

Baseline `50c36ccf`. The [evidence and review register](arena-year7-evidence.md) pins all nine editions. Before and after, 31 lessons, 205 worked examples and 1,426 bank items. No package edits or imports, schema changes, scoring changes to bank items or publication.

| Stage | Delivered |
| --- | --- |
| F1 | Eight priority lessons gained 14 checks on changing representations. The shift in 7.1 starts without a grid. Its diagram appears after a marked response. The statistics route includes all the representation families in the supplied school scheme. |
| F2 | Worked SVGs, place-value and calculation tables, linked samples, signed decimal readings and a fixed-fee model. The Stage 7 probability lab separates the latest batch from the total and resets the prediction. The line lab waits for three plotted points and an explicit reveal. Existing pilot diagrams and semantic source tables remain in use. |
| F3 | Across F1–F3, 45 new English study checks in 29 lessons complement the existing 3.1 and 4.3 pilots. New activities include an error in a rectangle expansion, signed inputs, strict endpoints, completing a construction, two ways to count layers and a counterexample. Six singular-noun errors in 9.1 corrected at display time. |
| F4 | 94 action rows for 63 subject objectives and 8 TWM skills. Technical coverage checks resolve lesson versions, explanation, worked example, task, transfer and revisit references. Teachers assess drawings and arguments independently. |
| F5 | 48 distinct existing checkpoint routes, six per chapter. The third retrieves an earlier skill, the fifth asks for a decision and the sixth is for a week later. Original check identities remain attached to their own lessons. |

**G · Local checks passed**

- 38 native tests, TypeScript and lint on the changed TypeScript files. Independent answers and wrong-field checks for the 45 additions. The source matrix was read only.
- Across focused runs and reruns, 25 Edge/Chromium scenarios and two mobile WebKit scenarios passed. The 31 guest pages returned 200 and all 48 review targets were present. A direct private study-solution request returned 404. Checked guest, teacher, student and role preview, permitted worked solutions, a preview without an attempt and an idempotent student event replay. Additional 375 px checks submitted the kayak, poster and sampling tasks successfully.
- Layouts sampled at 360 × 740, 375 × 812, 768 × 1024, 1280 × 800 and 1366 × 768, including Board, touch emulation and keyboard navigation. The Board heading displacement found during acceptance was corrected and the navigation scenario passed. Chapter 4.2 revision printed to a one-page A4 PDF in memory. Local health returned 200.
- In the isolated QA database all nine repeat import plans returned `ALREADY_APPLIED`. Hashes matched for 67 works, 67 work versions, 76 work items, 69 attempts, 68 answers, 17 reviews, 216 independent checks, one bookmark and 61 lesson presentations. All 44 prior study evidence rows matched. Synthetic teacher and student checks added two rows. No production access.

**Open verification**

Physical Safari and registration on an Apple device, the on-screen keyboard, the classroom board, paper output and comparison to a school diagnostic remain unverified. No pupil comprehension or mastery rate is inferred from software checks. For each class record attendance, independent opens within 30 seconds (target 90%), sign-in, navigation and wording assistance separately, unaided transfer and the matched seven-day return. Record confusing phrases without names.

## 2026-12-12 • 0862 Stage 8 · Visual models, algebra and varied practice

- Added diagrams or tables to 70 worked examples. All 188 now show a model before the solution. Revised the presentation of 138 bank questions. Of 1,192 existing questions, 1,144 show a model or table. The remaining 48 are independent algebra, conversion and sampling prompts. The 137 generated SVGs use public givens. Regenerating the manifest produced the same hash.
- All 24 lessons link to “Try a different problem”. The 43 optional checks include inverse problems, error analysis, counterexamples, constructions and comparisons. Checks mark entered answers only. Pupils explain their reasoning separately. Expressions, equations and intervals, and Test a pattern each add a prediction and investigation with reset.
- Local checks passed for 14 native tests, TypeScript, focused ESLint, all 24 guest routes, five Edge scenarios and one touch WebKit scenario. Covered 375 and 1280 px, Board, a one-page A4 algebra revision PDF, student and role preview access to worked solutions and denial of private answers. Health returned 200.
- All ten isolated QA import plans returned `ALREADY_APPLIED`. Hashes matched for work, versions, work items, attempts, answers, reviews, independent checks, study evidence, bookmarks and lesson presentations. No production changes. Physical Safari, a real classroom board, paper output and pupil comprehension still require observation.

## 2026-12-12 • 0862 Stage 9 · Visuals, algebra and investigations

- All 33 current lessons have an optional challenge. The bank contains 1,555 existing questions. 848 have pictures and the remaining 707 have tables. Of 247 worked examples, 136 have pictures and 111 use tables. The presentation changes cover 1,194 bank prompts. The generator produces 579 distinct SVGs. Fifteen completed constructions or plots accompany the final worked step. Diagram counts include existing illustrations.
- Added 12 prediction and exploration activities, 46 separate formative problems and 222 prompts for discussion after answering. Activities include working backwards, diagnosing a false expansion, comparing samples and defending a counterexample. The [Stage 9 notes](ARENA-0862-STAGE-9-SOURCES.md) pair challenges for eight thinking skills. The two printable Checkpoint papers and earlier versions are preserved.
- Nine native tests passed, including independent answers and incorrect entries, SVG checks, version boundaries and Checkpoint. TypeScript and focused lint passed. All 33 guest pages returned 200 with all 46 checks. Five Edge scenarios and one touch WebKit scenario passed across runs. Covered 375 and 1280 px, Board, a one-page A4 algebra revision PDF, student and role preview access and private solution denial. During simultaneous tests the local dev server restarted and browser navigation or session readiness timed out. The affected investigation test passed separately. Health returned 200.
- All 11 repeat import plans in isolated QA reported `ALREADY_APPLIED`. Hashes matched across ten tables for attempts, answers, reviews, work, bookmarks, presentations and learning evidence. No production changes. Real Safari, physical board and print quality, and independent pupil comprehension remain unverified.

## 2026-12-12 • Practice navigation and overnight release planning

- Planning only. Reproduced two visible Practice links with different destinations in FP1 3.7 and four attempted course requests during a delayed four-click test. [Practice UX](ARENA-PRACTICE-UX-RU.md) specifies contextual links, feedback, question cards, contents and classroom checks.
- Compared 14 Additional Maths archives against local question IDs. Added the [course inventory](ARENA-NIGHT-COURSES-RU.md), [manual tutor controls](ARENA-TUTOR-RU.md), [release plan](ARENA-NIGHT-PLAN-RU.md) and [start or resume prompt](ARENA-NIGHT-START-RU.md). No application, production, provider or billing changes.

## 2026-12-12 • Course feedback and practice entry

- Course links acknowledge navigation and suppress repeated taps. Question bank and lesson Practice now have distinct destinations. Added searchable book contents on published package lessons, explicit lesson starts, direct question links and history. Standard practice shows the card before browsing controls.
- Three focused Edge cases passed across runs. One local server restart refused an initial connection, then the isolated retry passed. The directory lookup returned identical guest data for five catalogues with the indexed query result. See [night log](arena-night-progress.md) for remaining acceptance.

## 2026-12-12 • Further Pure clarity corrections

Eight immutable 1.2.1 editions correct 36 questions, including recurrence indices, reciprocal notation, differential equation constants, the requested quantities, angular conventions and four malformed Maclaurin exponents. Free oscillations and forced resonance have separate links. Six native checks passed. QA repeated eight dry runs as ALREADY_APPLIED with twelve preserved table hashes. TypeScript passed with a larger heap and focused lint passed. No production changes.

## 2026-12-12 • Further Pure practice pilots

- FP1 3.7 and 4.5 add five short tasks and one written task across two additive editions. FP2 5.2 selects three different existing short tasks before variants. 1,668 existing IDs retained. 80 secondary links in 58 lessons resolve to the source task with server visibility checks. The 53 remaining lessons without a direct exam record now have a linked route.
- Nine native tests, lint and TypeScript passed. Repeated isolated import plans were ALREADY_APPLIED, twelve protected tables unchanged. Edge exercised three first sets and written links in both papers. First question fetch once exceeded the short browser timeout. Retest returned the requested UID. Not a full student or print acceptance.

## 2026-12-12 • Further Pure diagnostics and Additional Maths reconciliation

- Added 3 diagnostic decisions per Pure chapter and 10 entry questions per paper. Every response was tested with accepted, incorrect and blank entries. No expected answers or solutions in initial diagnostic data. Edge rendered the chapter controls at 375 and 1280 px. TypeScript and targeted lint passed.
- The [2026–2027 Cambridge syllabus](https://www.cambridgeinternational.org/Images/697357-2026-2027-syllabus.pdf) confirms 75 marks in two hours per Pure paper and MF19 availability. Full mock papers remain outstanding.
- [Archive reconciliation](../scripts/content/reconcile-0606-night.py) validated the 14 local archive fingerprints, 1,124 earlier positions, 1,004 candidate bank rows, 12 extra diagnostic entries, 63 protected positions and 350 mixed references. This is an inventory, not publication approval.

### 2026-12-12 · N6

Edge checked all five live local lab routes at 375 and 1280 px, including chart bounds and reset. The initial pre-hydration input was retried after hydration. Three model tests, focused lint and TypeScript passed. No database changes.

### 2026-12-12 · N6

All 50 Further Statistics lessons have an original two-step worked data example, a separate graded scenario, a practice link and their existing lab. Twelve tests passed including answer withholding, wrong and missing entries, and prior versions. Edge on 375/1280 revealed that the image filter removed the new files. An exact allowlist and regression assertions restored both images in each tested section. TS and focused lint passed before the allowlist fix.

### 2026-12-12 · N7

The 8 S1 chapter suites and statistics cards passed 69 tests, including the pre-existing examples and lab checks. Edge loaded both figures and stepped solutions for Normal at 375 px and Counting at 1280 px. Counting required a retry after a dev server restart. Checked the two-slot control. TypeScript and targeted ESLint passed. This is local QA.

### 2026-12-12 · N8

Admin QA simulator restricts entry to the configured test administrator without preview. Separate enable and grant, 15-minute sample access, four actions and immediate revoke. Tested race, timeout, 429, mixed funding, privilege boundaries and denial after expiry. Local memory only. TypeScript and ESLint passed before the final fixture test. Details in ARENA-TUTOR-RU.md.

### 2026-12-13 · N5

Owner confirmed Maths4U provenance for the five new 0606 releases. Supplied maths checks and seven local tests passed across 36 lessons, including 146 single-choice, 141 other automatic and 729 manually assessed items. The dry run expected 1016 creates, no updates or retirements. Replays made no changes. Fingerprints of twelve protected tables matched. Added motion, growth, boundary and normal experiments and staff-only papers. QA only.

### 2026-12-13 · N4

N4 · 131 new paper questions in protected forms. Tests verified routes, marks, unique stems, disjoint chapter family labels and KaTeX. Typecheck passed before the delayed set, focused tests and lint after it. QA Edge and WebKit 108 endpoint checks with 6 synthetic roles over 18 chapters. Sampled print on three anchors (five, five and four A4 pages), no answers in pupil copies. Repeat on the final candidate. No student outcomes measured.

### 2026-12-13 · N3

N3 · Summation and Matrices 1 extend the previous 1.2.2 pilot with 22 immutable short problems covering the remaining 13 lessons. Extra versions stay reachable. All 15 route tests, prior identities, grading, 80 links and 124 lesson coverage passed. Replays in QA matched with no change in 12 protected tables. A production-copy rehearsal exposed a course tree synchronisation issue when multiple FP1 siblings are awaiting revisions. Recognise precisely the two reviewed chains at 1.2.0 and 1.2.1 in addition to 1.2.2, requiring the original publication receipt. Four tree tests passed.

The reproducible matrix records 409 lessons, 72 chapter packages, 381 Pure retry pairs, 261 matching numeric masks. Replacing arbitrary angle-bracket spans had hidden the inequality in M4U-9231-ODE-V2-L02-P01 and its variant. Stripping recognised HTML tags only preserves the initial-value sign. This explains the earlier 262. Reported shape similarity measures repeated practice, not identity.

### 2026-12-13 · N5

N5 · Checked cross-chapter selection using the pinned archives. Chapter 04 contributed 7 + 14 + 26 = 47 tasks to Equations and M4U-0606-EIG-D10-01 to Logarithms. Five Chapter 02 tasks (109, 113, 119, 121, 123) are in Functions, three (115, 117, 125) in Equations and 41 in Quadratics. Keep the original identities. Of 681 unselected UID positions, 441 are alternatives in families already represented. The 120 remaining families have no direct UID match. This does not establish a content gap. They stay outside the release pending semantic review. No previously withheld tests were returned to practice.

### 2026-12-13 · N9

The rapid WebKit reload/back regression is fixed and tested. Confirmed the 0606 selections against earlier chapter records, including D10 in Logarithms. Validated 409 local practice routes, six role contexts, private file coverage and the 33-package update sequence. See [night run](arena-night-progress.md) for test boundaries and rollback.

### 2026-12-13 · Release verification

Corrected Stage 7 authoring imports after the full Linux lint run. All 116 generator output comparisons and 30 additional example navigation cases passed.

### 2026-12-13 · Mobile release follow-up

Wrapped related problem titles with the existing lesson navigation rule. Added WebKit checks for vectors, induction, hyperbolic equations and matrices. No horizontal page overflow on the four reproductions after the change. See [acceptance](arena-night-progress.md).

### 2026-12-13 · N10 released

Arena b238f33d live. All 33 package receipts matched after refresh. The guest first-question comparison passed on 409 routes. Board, role preview, worked examples and the fixed graph overview were exercised live. See [the release receipt](arena-night-progress.md).

### 2026-12-13 · Further Mathematics and 9709 audit

Checked all 383 lesson routes and 10,874 question mappings in isolated QA. Corrected two projectile derivations in edition 1.1.1, clarified worked steps and practice wording, scoped translation queries and fixed mobile force controls. Both courses now wait for the account context before accepting lab input. The slow sign-in test reproduces the former reset. The [audit report](arena-audit-9231-9709-20261213.md) separates local results from the anonymous live checks. No deployment.

### 2026-12-13 · Further Mathematics archive

Verified 63 image-based schemes and their solutions locally. Restored a matrix and a missing frequency table, clarified mobile mark labels and checked 14 new solutions without creating schemes. The [batch report](audit/arena-9231-ms-20261213.md) records 411 pending images, private review files and the test scope. PDF-only questions were excluded. No deployment.

### 2026-12-13 · Further Mathematics archive, second review

Verified another 87 image-based schemes and their solutions in local QA. The running total is 150 of 474. The [follow-up report](audit/arena-9231-ms-followup-20261213.md) records the corrections, 261 layout checks, the private comparison view and the remaining 324 images. PDF-only cards and questions without schemes were unchanged. No deployment.

### 2026-12-13 · Further Mathematics archive, third review

Checked the solutions and transcribed 62 more image-based schemes in local QA. The running total is 212 of 474. The [third review](audit/arena-9231-ms-batch3-20261213.md) records the 186 layout checks, two recovered continuations and the mismatched June 2019 Paper 21 Q8 held for review. The remaining 262 include that question. PDF-only cards and cards without schemes were unchanged. No deployment.

### 2026-12-13 · Further Mathematics archive, fourth review

Verified another 41 image-based schemes and their worked solutions in local QA. The [fourth review](audit/arena-9231-ms-batch4-20261213.md) covers 253 of 474 images to date, with 221 left. The original paper resolved June 2019 Paper 21 Q8. Recovered two clipped marking sections and reunited the parts of June 2021 Paper 33 Q7. No changes to PDF-only cards or cards without schemes. No deployment.

### 2026-12-13 · Further Mathematics archive, fifth review

Verified 39 more schemes and worked solutions in local QA. The [fifth review](audit/arena-9231-ms-batch5-20261213.md) records 292 of 474 images complete and 182 left. Rejoined the split June 2017 and June 2021 Paper 23 questions and corrected two reviewed mark totals for November 2017 Paper 11. All 44 archive tests and 117 layout checks passed. PDF-only cards and cards without schemes were unchanged. No deployment.

### 2026-12-13 · Further Mathematics archive, sixth review

Verified 35 more image-based schemes and their worked solutions in local QA. The [sixth review](audit/arena-9231-ms-batch6-20261213.md) records 327 of 474 images complete and 147 left. Recovered clipped marks, separated four June 2017 Q11 alternatives and checked the underlying mathematics. All 44 archive tests and 105 layout checks passed. PDF-only cards and cards without schemes were unchanged. No deployment.

### 2026-12-13 · Further Mathematics archive, seventh review

Verified 33 more schemes and solutions in local QA. The [seventh review](audit/arena-9231-ms-batch7-20261213.md) brings the image total to 360 of 474, including all 102 Further Statistics cards. Corrected an invalid final integral formula, checked eight pairs of alternatives and restored a clipped subtotal. All 44 archive tests, 99 layout checks and 66 student browser visits passed. The remaining 114 cards are in Further Pure 2 and Further Mechanics. PDF-only cards and cards without schemes were unchanged. No deployment.

### 2026-12-13 · Further Mathematics archive, eighth review

Completed the remaining 25 Further Pure 2 image schemes from 2008 and 2009 in local QA. The [eighth review](audit/arena-9231-ms-batch8-20261213.md) records 385 of 474 image cards verified. Corrected two displayed mark totals, recovered clipped lines and completed missing working for both alternatives. All 44 tests, 75 layout checks and 50 student visits passed after one mobile adjustment. The next 86 Pure 2 cards start in June 2010. Three Mechanics cards also remain. No deployment.

### 2026-12-13 · Further Mathematics archive, ninth review

Completed the 19 remaining Further Pure 2 image schemes from 2010 and 2011 in local QA. The [ninth review](audit/arena-9231-ms-batch9-20261213.md) records 404 of 474 image cards verified. Restored the missing November 2011 Paper 13 alternative, repaired a derivative and missing vector entries, and corrected five maxima to 14 marks each. All 44 tests, 57 layout checks and 38 student visits passed. The remaining 67 Pure 2 cards start with June 2012 Paper 13 Q4 and Q11. Three Mechanics cards remain. No deployment.

### 2026-12-13 · Further Mathematics archive, tenth review

Completed all 11 outstanding Further Pure 2 image schemes from 2012 and 2013 in local QA. The [tenth review](audit/arena-9231-ms-batch10-20261213.md) records 415 of 474 verified. Corrected a derivative denominator and an alternative plane equation, restored four missing solution branches and checked both options on all five choice cards. All 44 archive tests, 33 layout checks and 22 student visits passed. The next 56 Pure 2 cards begin with June 2014 Paper 11 Q8 and Q12 E. Three Mechanics cards remain. No deployment.

### 2026-12-13 · Further Mathematics archive, eleventh review

Completed all 25 outstanding Further Pure 2 image schemes from 2014 and 2015 in local QA. The [eleventh review](audit/arena-9231-ms-batch11-20261213.md) records 440 of 474 verified. Corrected the November 2014 Paper 12 Q7 maximum, restored missing marking details and checked the geometry, calculus and matrix solutions. All 44 archive tests, 75 layout checks and 50 student visits passed. The next 31 Pure 2 cards start with June 2016 Paper 11 Q11 E and Q11 O. Three Mechanics cards remain. No deployment.

### 2026-12-13 · Further Mathematics archive, twelfth review

Completed all 14 outstanding Further Pure 2 image schemes from 2016 and 2017 in local QA. The [twelfth review](audit/arena-9231-ms-batch12-20261213.md) records 454 of 474 verified. Restored a matrix and four radicals, distinguished the signed integral from the surface area, and kept the printed mark discrepancy visible. Five authenticated SVGs include two sketches in their original scheme cells. All 44 archive tests, 42 layout checks and 28 student visits passed. The remaining 17 Pure 2 cards start with June 2018 Paper 11 Q9. Three Mechanics cards remain. No deployment.

### 2026-12-13 · Further Mathematics archive, thirteenth review

Completed the final 17 Further Pure 2 image schemes from 2018 and 2019 in local QA. The [thirteenth review](audit/arena-9231-ms-batch13-20261213.md) records all 263 Pure 2 cards and 471 of 474 across 9231. Restored the missing Q11 OR option, corrected four reviewed maxima, two trigonometric root sets and two eigenvectors, and added five private SVGs. All 44 archive tests, 51 layout checks and 34 student visits passed. Three Mechanics drafts remain. No deployment.

### 2026-12-13 · Further Mathematics archive, fourteenth review

Completed the last three Further Mechanics drafts in local QA. The [fourteenth review](audit/arena-9231-ms-batch14-20261213.md) records 109 of 109 Mechanics image schemes and 474 of 474 across the 9231 queue. Restored the clipped 2017 total and checked all six marking methods against the original schemes. All 44 archive tests, nine layout checks and six student visits passed. PDF-only cards and records without schemes remain unchanged. No deployment.

### 2026-12-13 · Mathematics 9709 archive, first review

Completed the 29 image-based Pure Mathematics 1 schemes from June 2010 in local QA. The [first review](audit/arena-9709-ms-batch01-20261213.md) records 69 parts, 207 rows, 113 maths checks and 18 revised solutions. All 44 archive tests, 87 layout checks and 58 learner visits passed. The next available series starts at November 2010 Paper 11 Q1. The 164 older Paper 1 cards await full original schemes. PDF-only and missing-MS records are unchanged. No deployment.

### 2026-12-13 · Mathematics 9709 archive, second review

Completed all 30 November 2010 Pure Mathematics 1 image schemes in local QA. The [second review](audit/arena-9709-ms-batch02-20261213.md) covers 64 parts, 212 rows, 18 revised solutions and three protected SVGs. All 132 maths checks, 44 archive tests, 90 layouts and 60 learner visits passed. The corrected graph passed both browser checks again. The queue now has 59 of 3,403 reviewed. June 2011 Paper 11 Q1 is next. Three PDF-only cards were skipped. No deployment.

### 2026-12-13 · Mathematics 9709 archive, third review

Completed 31 June 2011 Pure Mathematics 1 image schemes in local QA. The [third review](audit/arena-9709-ms-batch03-20261213.md) covers 66 parts, 188 rows, 18 revised solutions and four protected SVGs. All 116 mathematical checks, 44 archive tests, 93 layouts and 62 learner visits passed. Both browsers also verified the final 13 Q9 mark labels. Paper 12 Q9 remains PDF-only. The queue has 90 of 3,403 reviewed. Next available is November 2011 Paper 11 Q1. No deployment.

### 2026-12-13 · Mathematics 9709 archive, fourth review

Completed 30 November 2011 Pure Mathematics 1 image schemes in local QA. The [fourth review](audit/arena-9709-ms-batch04-20261213.md) covers 72 parts, 198 rows, 19 revised solutions and six protected SVGs. All 124 mathematical checks, 44 archive tests, 90 layouts and 60 learner visits passed. Both browsers rechecked the final 12 Q9 solution. Paper 12 Q6 remains PDF-only. The queue has 120 of 3,403 reviewed. The next available series starts at June 2012 Paper 11 Q1. No deployment.

### 2026-12-13 · Mathematics 9709 archive, fifth review

Completed all 31 image schemes from the June 2012 Pure Mathematics 1 papers in local QA. The [fifth review](audit/arena-9709-ms-batch05-20261213.md) covers 65 parts, 206 rows, 19 revised solutions and five protected SVGs. Paper 12 Q10 distinguishes the printed interval from the separate zero case. All 141 maths checks, 44 archive tests, 93 layouts and 62 learner visits passed on final verification. Paper 13 Q5 remains PDF-only. The queue has 151 of 3,403 reviewed. November 2012 Paper 11 Q1 is next. No deployment.

### 2026-12-13 · 9709 Paper 5, March 2020

Completed [Paper 52 Q1–7](audit/arena-9709-ms-p5-2020-03.md) in local QA. Verified 50 marks and 56 mathematical checks, removed two repeated extracts and restored the trees and graphs. All 21 comparison layouts and 14 learner visits passed. The image queue has 116 Paper 5 cards and 3,245 overall remaining. The next Paper 5 series is June 2020.

### 2026-12-13 · 9709 Paper 4, June 2010

Completed [Papers 41 and 43](audit/arena-9709-ms-p4-2010-06.md) in local QA. Verified 14 image schemes, 100 marks and 83 mathematical checks. Recovered clipped marking rules and the missing friction coefficient. All 42 comparison layouts and 28 learner visits passed. The queue has 658 Paper 4 cards and 3,231 overall remaining. The next available Paper 4 series is November 2010.

### 2026-12-13 · 9709 Paper 3, June 2010

Completed [Papers 31, 32 and 33](audit/arena-9709-ms-p3-2010-06.md) in local QA. Checked 28 image schemes, 199 marks and 134 mathematical checks. Paper 31 Q10 retains its two stored parts. Two PDF-only questions remain untouched. All 84 comparison layouts and 56 learner visits passed. The queue has 796 Paper 3 cards and 3,203 overall remaining. November 2010 is the next available Paper 3 series.

### 2026-12-13 · 9709 Paper 4, November 2010

Completed [Papers 41–43](audit/arena-9709-ms-p4-2010-11.md) in local QA. Verified 21 schemes, 150 marks and 129 mathematical checks. The evidence records four printed corrections. All 63 comparison layouts and 42 learner visits passed. The queue has 637 Paper 4 cards and 3,182 overall remaining. The next available Paper 4 series is June 2011.

### 2026-12-13 · 9709 Paper 5, June 2020

Completed [Papers 51–53](audit/arena-9709-ms-p5-2020-06.md) in local QA. Checked 21 image schemes, 150 marks and 147 mathematical checks. Preserved the printed three-column layout and recorded the four source corrections. All 63 comparison layouts and 42 learner visits passed. The queue has 95 Paper 5 cards and 3,161 overall remaining. November 2020 is next for Paper 5.

### 2026-12-13 · 9709 Paper 1, November 2012

Completed [Papers 11–13](audit/arena-9709-ms-p1-2012-11.md) in local QA. All 32 image schemes, 216 marks, 157 mathematical checks and 64 learner visits passed. A further MS revision corrected the vector notation in 11 Q9. Paper 12 Q9 remains PDF-only. The queue has 833 Paper 1 cards and 3,129 overall remaining. The next available Paper 1 series is June 2013.

### 2026-12-13 · 9709 Paper 3, November 2010 and local stopping point

Completed [Papers 31 and 33](audit/arena-9709-ms-p3-2010-11.md) in local QA. All 18 schemes, 95 mathematical checks and 36 learner visits passed. Paper 31 Q7 retains its two scanned parts worth five marks. Twelve PDF-only questions remain untouched.

Across the seven batches completed since the June 2012 Paper 1 review, the final readback confirmed 141 distinct cards, 168 MS scans, 299 marking groups and 1,000 marks. All 801 mathematical checks, 423 offline layout checks and 282 authorised learner visits passed. All 2,194 pre-existing revision IDs and hashes were preserved. Two printed third parts remain outside the scanned cards in 2010 Paper 31, June Q10 and November Q7. The remaining image queue is 833 for Paper 1, 99 for Paper 2, 778 for Paper 3, 637 for Paper 4, 95 for Paper 5, 668 for Paper 6 and one unlinked record. No further session was started.

## 2026-12-13 · Presentation library and Arena development plan

Planning only. The [integration and development plan](ARENA-PRESENTATIONS-AND-DEVELOPMENT-PLAN-RU.md) covers a seven-deck pilot, owner-managed access including room 301, theme preferences and future teaching workflows. Static checks resolved 157 presentations, three index pages and all 83 Year 12 schedule entries. The room account still needs confirmation. No content imported, permissions granted, application changes or deployment.

### 2026-12-13 · Private classroom material and independent learning

Expanded the [plan](ARENA-PRESENTATIONS-AND-DEVELOPMENT-PLAN-RU.md#learning) to keep classroom files owner-only unless explicitly shared. Proposed independent study and practice entries, optional video and tutor help, and two public lesson pilots using Arena originals. Seven offline Edge runs measured the local Year 12 planner and S1 8.1 file at 78 ms and 213 ms median respectively. These are [local HTML benchmarks](ARENA-PRESENTATIONS-AND-DEVELOPMENT-PLAN-RU.md#speed). Website benchmarking remains part of the proposed pilot. Documentation only.

### 2026-12-13 · Presentations stage 1 · Local classroom preview

- Run [Open Arena.cmd](../scripts/presentations/Open%20Arena.cmd) on the owner's computer or use `npm run presentations:preview`. The English library opens in the default browser. Keep the terminal open. Choose a lesson to start, **40 min** for a shorter route or **Resume** to return to the last question in this tab. **Contents** returns to the book. **End session** stops the preview. The preview expires after two hours.
- This is a local preview for the person launching it. A one-use link opens a session on the loopback interface. Access to the computer and original files remains governed by the operating system. Seven SHA-256 pinned files are read on demand from `E:\my folder\arena presentations` or `ARENA_PRESENTATION_ROOT`. The sandbox blocks external links. No private files are copied to Git or public storage. No website routes, database changes, user grants or room 301 access in this stage.
- [Focused tests](../tests/presentation-pilot.test.ts) passed with Node 22 and Edge. All 135 full and 23 short question positions matched their source at the prompt, first reveal, full solution and reset, including mathematical notation and SVG geometry. Tested the full and mobile layouts at 1280 × 720 and 375 × 812, ink and undo, fullscreen, theme and resume, navigation, blocked access and session closure. Additional touch and keyboard checks passed on the short S1 route. Targeted TypeScript, ESLint and diff checks passed.
- On this computer the first P1 5.1 lesson opened in a median 219 ms from the preview shelf and 190 ms from disk over seven runs. Next and reveal medians were 20 and 13 ms in the preview over 21 actions each. Timings include font readiness on opening and two animation frames. The physical projector and school network remain untested.

### 2026-12-13 · Presentations stage 2 · Private Arena library

- **Presentations** follows **Exam Archive** on desktop and mobile. The English book view at `/presentations` offers seven lessons, three shorter routes, topic search, a shared pin and a separate resume action. The owner requested presentations only. The library and Statistics player omit the timetable and planner links.
- Only the owner and the linked Room 301 account can open the page, catalogue and individual files. The owner controls the pin, revocation and optional access expiry. The server checks each request. Open tabs recheck every 15 seconds and on return. Files load on demand in a sandbox. The local classroom account retained the password verifier from the 4 December backup. No password was entered during testing.
- Local checks passed for 1280 and 375 px, direct links, guest and unrelated roles, student preview, revocation, re-enabling access, session loss and 158 question positions against the source files. Existing lesson, task, archive and learner record counts were unchanged. The classroom projector and network remain untested.
- Local only. Git excludes the files, account data and grants. A fresh database starts closed. The single `classroom` record in `ClassPresentationLibrary` binds the two existing Arena user IDs. Production would require separate approval, private files under `PRIVATE_STORAGE_PATH/presentations` and an explicit account binding. Set `ARENA_PRESENTATIONS_DISABLED=1` to disable the feature.

### 2026-12-13 · Presentations stage 3 · Full classroom library

- Added 150 lessons to the seven already available. The [private catalogue](../src/lib/presentation-manifest.json) contains metadata and SHA-256 hashes for 157 HTML presentations across 12 chapters. The 21 trigonometry, 24 integration, 87 statistics, 12 additional mathematics and 13 Stage 7 lessons keep their original order. The three index and planner pages, planning PDF and separate PowerPoint stay outside the library. The offline pilot still serves only its seven approved files.
- Chapter selection, search, review links, resume and the next lesson work across full and short versions. The Statistics player excludes calendar data and planner links. Files remain on the owner's drive and load individually.
- The 0606 past-paper review requires both presentation access and current 0606 Exam Archive permission. The protected archive frame serves both versions. The regular file API denies both. The local Room 301 grant covers all four archive programmes through 31 August 2027 in Tashkent. Grants and files stay outside Git.
- [Browser comparison](../scripts/presentations/verify-library.ts) matched 2,259 question positions across 228 runs, including 157 full presentations, 64 short routes, three book-order routes and four timed options. These counts include repeated questions. The check compares rendering with the original, without grading the underlying mathematics. Edge checks at 1280 and 375 px covered the chapter picker, cross-chapter links, modes and both account types. The physical classroom remains untested. No publication or production changes.

### 2026-12-13 · Presentations stage 4 · Site appearance

- Guests can open Account → Appearance. Signed-in visitors can use Account → Settings → Appearance. The admin dashboard also offers Appearance directly. Each palette previews the same formula, graph and button. Academic, Night, Paper and Graphite apply immediately. System follows the device.
- The site reads the existing `maths4u_theme` preference before the first paint, keeps a one-year cookie with a local storage fallback and synchronises open tabs. With both stores blocked, the choice lasts for the current page. The presentation player remembers its own palette on this device. Original diagrams retain their colours and print stays light.
- Local Edge checks covered a browser restart, changes from another tab during loading, keyboard and touch selection, contrast, unavailable storage, 375 and 1280 px layouts, a 16:9 board, A4 print, View as student, Room 301 and independent presentation colours. The physical classroom projector remains untested. No publication or production changes.

### 2026-12-13 · Exam Archive · 766 reviewed mark schemes on Arena

- Imported 474 Further Mathematics 9231 and 292 Mathematics 9709 mark schemes covering 99 papers. One transaction appended 1,548 immutable support revisions, including 16 follow-up corrections. Independent production readback matched all 766 source cards, their paper and topic links, the 929 earlier revisions and every added revision. All 766 current versions have answers, solutions and verified mark schemes totalling 6,976 table rows.
- Replayed 484 private packages on a restored database. The release rejected the wrong target, changed sources and an incomplete package. Forced rollback and repeat import passed. A synthetic learner opened all 766 answers, solutions and schemes locally. All tables passed at 375 and 1280 px. Verified 57 protected SVG requests, including 12 figures in mark schemes. All 59 focused tests passed.
- On the live site the owner opened all three panels on ten cards at 374 and 1280 px. Two diagrams opened at 125% zoom. All 24 unauthenticated panel requests returned 404. Health returned 200. Access grants, assessment records and progress were preserved. The application stayed at `fefa8f49`. Backups, private packages and verification receipts remain outside Git.

### 2026-12-14 · Private presentations · Further Pure Mathematics 1

- Added Chapter 6 Vectors for 9231 FP1. The 23 English lessons retain the coursebook sequence and the 40-minute selection. Only the catalogue and SHA-256 digests enter Git. The existing 157 presentations keep their identifiers and files.
- Lessons 21 and 23 require both classroom access and an active 9231 grant. Only the dedicated Exam Archive frame serves these lessons. Without that grant the library and player omit both entries, linking lesson 20 to 22. Access to 0606 remains independent.
- Local Edge comparisons matched 46 runs and 187 question positions. The owner at 1280 px and Room 301 at 375 px played both archive lessons in both modes and reopened the 0606 review. All 25 focused tests passed. This release needs no database migration or change to account grants.

### 2026-12-14 · Room 301 browser compatibility

- Reproduced the reconnect loop before the first catalogue request with the static AbortSignal helpers unavailable. Use a cancellable browser timer for access checks. Hide private lessons on failed checks and discard stale responses on return to the tab.
- Verified the classroom account locally with those helpers disabled. Vectors lessons 1 and 21 opened, solutions worked, the player resumed after a tab switch and a failed access check hid the lesson until reconnection. The sandbox also handles older browsers without Object.hasOwn or Array.at. The 25 focused tests passed. Grants and lesson files are unchanged.

### 2026-12-14 · Classroom display height

- With dynamic viewport units disabled, the classroom dialog measured 44 px and its lesson frame 0 px. The viewport fallback restored a 1036 px frame at 1920 × 1080 and a 676 px frame at 1280 × 720. The lesson body and its overlays now have compatible heights too. Verified the first Vectors slide, solutions, the archived lesson and return to the tab locally. All 25 focused tests passed.

### 2026-12-14 · Vectors notation in classroom presentations

- Updated the local digests for the 23 private 9231 FP1 Vectors lessons. Lesson 10 now gives the two lines in unit-vector notation, identifies the independent parameters and asks for the coordinates of the two points. The other exit questions, worked steps, lab labels and answer prompts use the same conventions. Identifiers, paths and programme access are unchanged.
- Compared the offline files and local Arena frames in both modes across 187 question positions. Checked opening and hiding the exit answers at 375 and 1280 pixels, plus lesson 10 at 1920 pixels. Both archive lessons still require a 9231 grant. No production changes.

### 2026-12-15 · Classroom answer checks and Further Mathematics

- Reproduced the blocked Check button on Stage 7 Mirror lines and turns. Click, touch and Enter now invoke the local answer handler inside the sandbox. Native form submission remains blocked.
- Registered the 21 verified 9231 chapters (577 lessons including 23 revised Vectors lessons). Private files can be staged by digest without replacing the previous release. Archive lessons require the matching 0606, 9709 or 9231 grant.
- Matched 1,382 offline and classroom runs across 6,789 question positions. Local owner and Room 301 tests covered 1280 and 375 px, including feedback, worked solutions and 84 API checks.

### 2026-12-16 · Private classroom presentations

- Registered 273 files from 12 verified chapters. Further Pure 2 now includes chapters 22–24. Pure 1 adds 1–4 and 6–8 alongside the original chapters 5 and 9. Pure Mathematics 2 & 3 opens with Algebra and Logarithmic and exponential functions. Its unfinished Trigonometry chapter stays local.
- Preserved all 734 earlier entries. The 40 additional archive files require the matching programme grant. Short practice labels use the supplied duration. Chapter links and search results distinguish courses with the same chapter title.
- All 20 focused tests passed. Compared 546 new player runs with the originals across 4,204 question positions. Checked answer submission and lab controls in all 12 chapters, plus 48 local player visits as the owner and Room 301 at 1280 and 375 px.

### 2026-12-17 · Private classroom presentations

- Added 261 lessons and 65 restricted practice files from Pure Mathematics 2 & 3 chapters 3–11, Mechanics 1–9 and Additional Mathematics 2 and 6. All 1,007 previous entries retain their identifiers and digests. The unfinished Additional Mathematics chapter 3 stays local.
- Limited the original eleven-lesson cutoff to Additional Mathematics 5. The new chapter menus respect programme grants and preserve links across gaps. Kept the drawing layer inside the writing area and gave zoomed diagrams more space on short landscape screens.
- All 20 focused tests passed. Matched 652 player runs against the originals across 6,415 question positions. Checked answer submission and lab controls in all 20 chapters and opened 76 routes with local owner and Room 301 sessions at 1280 and 375 px.

### 2026-12-17 · Complete Additional Mathematics classroom library

- Registered the 13 remaining 0606 chapters in book order. All 16 chapters now contain 258 files, including the Functions Challenge and five 20-minute reviews. Preserved the previous 1,333 catalogue entries and their digests.
- Added 170 private presentations and 46 past paper files. All 52 Additional Mathematics archive files require a separate active 0606 grant. Chapter menus retain access to ordinary practice after restricted files.
- Passed 21 focused tests and matched 432 player runs against the originals across 4,983 question positions. Checked 720 menu links, 3,457 zoom states, and answer submission and lab controls in each new chapter. Opened 100 local routes as the owner and Room 301 across 375 and 1280 px.
- Verified the live catalogue after release, including all 16 chapter openers, each chapter with exam practice, all five 20-minute reviews and Functions Challenge. All 84 protected guest requests returned 404.
- Fixed a loading issue found during these checks. The player now accepts a lesson that arrives after 15 seconds and offers Retry for the same lesson and mode. Verified with a delayed 4.09 exam lesson and a simulated 503 followed by a successful 4.10 lab load. Access checks and the iframe sandbox remain in force.

### 2026-12-20 · Lower Secondary classroom presentations

- Added 655 verified lessons in 61 chapters. The library now covers all 16 Stage 7 chapters, 16 Stage 8 chapters and 30 Stage 9 chapters. Kept the original 13 Shapes and symmetry links and all 1,549 existing file pins. Each stage has a separate chapter menu.
- Matched 1,310 full and short player runs against the originals across 14,333 question positions. Checked 1,188 menu links, answer submission and interactive models in all 61 new chapters.
- Verified 244 local chapter openings as the owner and Room 301 at 375 and 1280 px, 21 access cases and 24 API checks. Private HTML stays outside Git. Stage the files in private storage before promoting the catalogue to main.

### 2026-12-20 · Further Maths classroom access

- Limited student access to the owner's two approved 2026–27 Further Maths classes. Active members can read the four 9231 courses. The server checks membership for the page, catalogue, heartbeat and lesson requests. Leaving a class or archiving it removes that class's access.
- Preserved full access for the owner and Room 301. Students see 639 ordinary lessons and up to 53 more with a separate active 9231 Exam Archive grant. No archive grants changed.
- Passed 25 presentation tests, TypeScript and ESLint. Locally checked both class IDs, an unrelated class with the same title, revocation, cross-course requests and read-only controls. Opened lessons in all four courses at 375 and 1280 px with a temporary student account.

### 2026-12-21 · IGCSE Mathematics 0580 classroom presentations

- Registered all 24 Core and Extended chapters in book order. The owner and Room 301 can open 345 classroom lessons. The other 27 lessons also require an active 0580 Exam Archive grant and use its dedicated route. Losing that grant closes the viewer. Further Maths student access is unchanged.
- Preserved all 2,204 previous entries. Matched all 668 Lower Secondary lessons against the originals and the catalogue in `origin/main` at `c0d8b8a8`. The 16 Stage 7 chapters include the original 13 Shapes and symmetry lessons. Stages 8 and 9 have 16 and 30 chapters respectively. Verified the saved release archive for the other 655 lessons.
- Matched 744 local player runs to the originals across 7,907 full and 4,038 short question positions. Checked 1,338 directory links and answer entry in all 24 chapters. Local browser tests at 375 and 1280 px used simulated roles and the Arena renderer for 260 lesson openings across 0580 and 0862. All 26 presentation tests, scoped TypeScript and ESLint passed.
- Only metadata and hashes are in Git. Stage the 372 private HTML files in Arena storage before promoting this catalogue to main.

### 2026-12-21 · Public lessons and independent practice planning

- Recorded the [public lesson and practice plan](ARENA-PUBLIC-LESSONS-AND-PRACTICE-PLAN-RU.md). The proposal keeps in-lesson practice unchanged and gives visitors a separate way to solve questions directly. Read and Presentation share a 60-minute lesson. Tutor access remains a separate owner-controlled decision.
- Indexed 107 units and 601 source entries from 14 local schemes of work in a separate planning workbook. The entries await syllabus and public-content review. Proposed 32 experiments and an initial 0580 solids audit.
- Checked the standalone English concept in Chrome at 320, 375, 736 and 1280 px with keyboard and simulated touch. Sample hints are predefined. No Arena code, data, access, provider or production changes.

### 2026-12-21 · 0580 Mensuration public lesson audit

- Recorded the [C5.4 and E5.4 audit](arena-0580-mensuration-sow-audit.md) against the 2025–2027 syllabus and scheme of work. Opened all 13 routes and mapped 24 combinations of solid, quantity and level. Evidence covers 13 proposed task scenarios directly and 11 through related examples. The first unresolved task is Solids 11, cylinder capacity from a diameter.
- Verified the existing guest route to a question, local draft recovery, three consecutive checks and the sign-in prompt in Question bank. Checked 24 primary and three additional worked solutions at both 375 and 1280 px. Student and teacher preview checks used the server role context without creating login sessions.
- Added coverage for the 24 selected tasks and isolated the 369 Mensuration model states within the shared registry. All seven native tests and 17 selected browser tests passed. Checksums for 22 local tables matched. No changes to lesson practice, application code, data, access, AI or production.

### 2026-12-21 · Independent Practice for 0580 Mensuration

- Added **Practice** after Courses in the main navigation and on the homepage. `/practice` starts with a Core cone-volume question. Visitors can change topic, paper and answer type, follow a question link, move through the set without repeats and restart it. The pilot covers only 0580 Mensuration. A sample written link is `/practice?topic=prisms&paper=4&mode=written&item=M4U-0580-PKG34-08-Q021`.
- The server checks the published package and public mappings. It sends one prompt and the permitted summaries. The client prepares one adjacent question. The existing services handle checks, hints, worked solutions, drafts and progress. The bound classroom uses temporary answers. Entering Practice never opens or completes a lesson.
- Matched the [original audit](arena-0580-mensuration-sow-audit.md) for all 13 lessons, 678 UIDs, paper eligibility, 24 solution checks per role, the lesson guest flow and Question bank. Verified 14 native tests, 17 selected lesson browser tests and eight new Practice browser tests. ESLint, TypeScript, Webpack build and local health check passed. The 22 table checksums matched. Browser account scenarios used fixtures. Real account writes and the physical classroom screen remain untested.
- In local Chrome, ten fresh contexts at each width gave median time to an enabled answer field of 357 ms at 375 px and 370 ms at 1280 px. For 30 transitions per width, median / p95 were 53 / 77 ms and 52 / 90 ms respectively. Decoded HTML was 38,259 bytes. These are loopback measurements. No deployment, content import, presentation changes or AI calls.

### 2026-12-21 · Stage 2 · Public cone lesson for 0580 Mensuration

- Added **Cones · Which height matters?** at `/courses/maths4u-0580/topics/igcse-0580-mensuration-cones` within the existing Cones and pyramids lesson. This 60-minute English pilot covers the cone part of C5.4 and E5.4 in the [SoW audit](arena-0580-mensuration-sow-audit.md). The original reference, examples, lesson practice, paper links, revision sheet and independent Practice are still available.
- Read and Presentation share eight steps, one worked example, five ungraded server-checked answers and the current lab settings. Work stays in memory while switching formats on the same page. The two SVG experiments compare equal-base volumes and open a curved sheet into a sector. The A4 summary at `?view=cone-summary` uses the same diagrams. These are Maths4U teaching examples from the public lesson plan. No bank items, grades, private slides or AI calls were added.
- Verified 17 native tests and 33 browser tests (8 cone, 17 Mensuration and 8 Practice). Checked all 101 opening positions, π and unit handling, the two projections, a failed request with retry, full screen and its fallback, keyboard, touch, deep links and a single A4 page. TypeScript, ESLint, Webpack and local health passed. Compared the guest flow, 678 UIDs and 24 solution checks per role with the original audit, including a simulated View as student. Checksums matched for 22 local tables. Real account writes and the classroom panel were outside the local run.
- In local Chrome, ten fresh contexts per width gave a median of 484 ms at 375 px and 441 ms at 1280 px to the first section diagram and format controls. For 30 warm slide changes per width, median / p95 from a scripted click to the frame after the DOM update were 12 / 13 ms and 12 / 16 ms. Decoded HTML was 327,706 bytes. These loopback figures exclude the school network. No push or deployment.

### 2026-12-21 · Stage 3 · 9709 Normal areas and Quadratics

- Added two 60-minute English lessons to the existing S1 8.1 and P1 1.1 pages. They share the Read and Presentation controls with Cones. The new labs explore a fixed normal cutoff, repeatable samples and parabola intersections. Each lesson has ungraded checks and a one-page A4 summary.
- The P1 zero-root example includes a local clip, English captions, a transcript and a separate question. Video loads only on request. The existing practice and revision flows are unchanged.
- [Scope, verification and timing results](arena-9709-public-pilots.md) cover 36 native tests, 19 browser scenarios and checks against the prior local build. Desktop P1 showed intermittent slow first loads. No push, deployment, database writes or AI calls.

### 2026-12-21 · Stage 4 · 0862 Symmetry and Triangular prisms

- Added two 60-minute English sequences with Read, Presentation and A4 summaries. Pupils can test a fold, place reflected points by touch or keyboard, rotate and join prisms, and compare measurements. Added an in-window fallback for browsers without native modal support.
- [Curriculum decisions, verification and timings](arena-0862-public-pilots.md) cover 27 native tests, 32 browser scenarios and comparison with the previous build. All 92 task mappings and 22 local table checksums matched. Classroom hardware and pupil trials remain unverified. Local only.

### 2026-12-21 · Stage 5 · 0580 Mensuration

- Completed Read and Presentation on all 13 existing routes. Added 12 English sequences, a pyramid comparison, 71 ungraded fields, interactive SVG and 3D experiments and A4 handouts. Preserved the original lesson practice and standalone Practice.
- [C/E5.1–5.5, task evidence, timings and scope](arena-0580-mensuration-lessons.md) cover 42 native tests, 62 browser scenarios, 678 unchanged task mappings and 22 matching table checksums. One slow desktop load was not reproduced in ten follow-up visits. No production writes, push or deployment.

### 2026-12-21 · Stage 6 · 0580 Number · 1 · Types of number

- Added five public English Read and Presentation lessons, five interactive experiments, 30 ungraded checks and five illustrated A4 summaries. Added the chapter to standalone Practice. The default and all 248 in-lesson tasks are unchanged.
- [C1.1 and E1.1, edition, verification and continuation](arena-0580-number-lessons.md). Local Webpack, lint, 47 native tests and 31 browser scenarios passed. No push, deployment or private presentation changes.

### 2026-12-21 · Stage 6 · 0580 Number · 2 · Sets and Venn diagrams

- 4 public 60-minute lessons and standalone Practice. 209 in-lesson tasks retained. 6 native tests and 5 browser scenarios passed. [Scope and verification](arena-0580-number-lessons.md). Local only.

### 2026-12-21 · Stage 6 · 0580 Number · 3 · Powers and roots

- 4 public 60-minute lessons and standalone Practice. 204 in-lesson tasks retained. 7 native tests and 5 browser scenarios passed. [Scope and verification](arena-0580-number-lessons.md). Local only.

### 2026-12-21 · Stage 6 · 0580 Number · 4 · Fractions, decimals and percentages

- 4 public 60-minute lessons and standalone Practice. 205 in-lesson tasks retained. 8 native tests and 5 browser scenarios passed. [Scope and verification](arena-0580-number-lessons.md). Local only.

### 2026-12-21 · Stage 6 · 0580 Number · 5 · Ordering

- 3 public 60-minute lessons and standalone Practice. 162 in-lesson tasks retained. 9 native tests and 4 browser scenarios passed. [Scope and verification](arena-0580-number-lessons.md). Local only.

### 2026-12-21 · Stage 6 · 0580 Number · 6 · The four operations

- 6 public 60-minute lessons and standalone Practice. 283 in-lesson tasks retained. 10 native tests and 7 browser scenarios passed. [Scope and verification](arena-0580-number-lessons.md). Local only.

### 2026-12-21 · Stage 6 · 0580 Number · 7 · Indices I

- 4 public 60-minute lessons and standalone Practice. 205 in-lesson tasks retained. 11 native tests and 5 browser scenarios passed. [Scope and verification](arena-0580-number-lessons.md). Local only.

### 2026-12-21 · Stage 6 · 0580 Number · 8 · Standard form

- 4 public 60-minute lessons and standalone Practice. 210 in-lesson tasks retained. 12 native tests and 5 browser scenarios passed. [Scope and verification](arena-0580-number-lessons.md). Local only.

### 2026-12-21 · Stage 6 · 0580 Number · 9 · Estimation

- 4 public 60-minute lessons and standalone Practice. 210 in-lesson tasks retained. 13 native tests and 5 browser scenarios passed. [Scope and verification](arena-0580-number-lessons.md). Local only.

### 2026-12-21 · Stage 6 · 0580 Number · 10 · Limits of accuracy

- 4 public 60-minute lessons and standalone Practice. 209 in-lesson tasks retained. 14 native tests and 5 browser scenarios passed. [Scope and verification](arena-0580-number-lessons.md). Local only.

### 2026-12-21 · Stage 6 · 0580 Number · 11 · Ratio and proportion

- 4 public 60-minute lessons and standalone Practice. 204 in-lesson tasks retained. 15 native tests and 5 browser scenarios passed. [Scope and verification](arena-0580-number-lessons.md). Local only.

### 2026-12-21 · Stage 6 · 0580 Number · 12 · Rates

- 5 public 60-minute lessons and standalone Practice. 236 in-lesson tasks retained. 16 native tests and 6 browser scenarios passed. [Scope and verification](arena-0580-number-lessons.md). Local only.

### 2026-12-21 · Stage 6 · 0580 Number · 13 · Percentages

- 5 public 60-minute lessons and standalone Practice. 237 in-lesson tasks retained. 17 native tests and 6 browser scenarios passed. [Scope and verification](arena-0580-number-lessons.md). Local only.

### 2026-12-21 · Stage 6 · 0580 Number · 14 · Using a calculator

- 4 public 60-minute lessons and standalone Practice. 208 in-lesson tasks retained. 18 native tests and 5 browser scenarios passed. [Scope and verification](arena-0580-number-lessons.md). Local only.

### 2026-12-21 · Stage 6 · 0580 Number · 15 · Time

- 4 public 60-minute lessons and standalone Practice. 210 in-lesson tasks retained. 19 native tests and 5 browser scenarios passed. [Scope and verification](arena-0580-number-lessons.md). Local only.

### 2026-12-21 · Stage 6 · 0580 Number · 16 · Money

- 4 public 60-minute lessons and standalone Practice. 209 in-lesson tasks retained. 20 native tests and 5 browser scenarios passed. [Scope and verification](arena-0580-number-lessons.md). Local only.

### 2026-12-21 · Stage 6 · 0580 Number · 17 · Exponential growth and decay (Extended)

- 4 public 60-minute lessons and standalone Practice. 210 in-lesson tasks retained. 21 native tests and 5 browser scenarios passed. [Scope and verification](arena-0580-number-lessons.md). Local only.

### 2026-12-21 · Stage 6 · 0580 Number · 18 · Surds

- 5 public 60-minute lessons and standalone Practice. 238 in-lesson tasks retained. 23 native tests and 6 browser scenarios passed. [Scope and verification](arena-0580-number-lessons.md). Local only.

### 2026-12-21 · Public lesson pilot · 0580 Different types of numbers

- Local English book and presentation at `/lessons/0580` with 60 original, ungraded teaching questions. The 60-minute selection covers 19 questions, including three exit checks. The original reading, practice and A4 links remain available. No private library dependencies, account writes or imports.
- Scheme of Work 2025–27, table 2 row 2 (C1.1 and E1.1) and table 4 row 2 (C1.5 and E1.5). The lesson uses classification cards, exact values, factor pairs, comparison signs, a number line and large numbers. See [the source map](arena-0580-number-lessons.md). Definitions, prompts, worked steps and seven SVG or code models were authored for public study. No textbook or assessment statements are included.
- The library remembers theme, last question, bookmarks and the self-check setting in this browser. Answers, working, lab changes and notes are in memory only. The 60-minute plan is a suggested pacing guide.
- Webpack, TypeScript, ESLint and 18 native tests passed. Five Playwright scenarios passed across the initial run and targeted reruns after scoping network checks to Arena and Reset to the timer. Both routes, all 60 questions at 375 and 1280 px, touch controls in a simulated 1366 × 768 classroom browser, seven model edits at 390 px and the one-page A4 sheet were checked. Unchanged practice snapshots at both widths, 248 existing mappings, 15 sample solutions under guest, synthetic learner and simulated student view, and 22 local table checksums. No physical classroom panel or live accounts tested.

### 2026-12-21 · Public lesson 1.2 · 0580 Multiples and factors

- Added the English lesson at `/lessons/0580/multiples-and-factors`. The suggested 60-minute route selects 21 of 97 original ungraded questions, including three exit checks. The full set contains 12 card selections and 85 numerical responses. Both routes have step-by-step solutions, hints and eight worked examples. No private lesson assets or imported questions.
- Scheme of Work 2025–27, table 2 row 2 (C1.1 and E1.1, Core and Extended). Students trace jumps, synchronise two signals, build tile rectangles, compare factor cards, cut strips, pack identical kits and recover a pair from its HCF and LCM. The exercises ask which quantity must divide the other and distinguish a cut length, a piece count and a cut count.
- Both lessons share the book, presentation controls and theme. Each retains its own bookmarks, last question and self-check setting. The original 1.1 links still work. Reading, in-lesson Practice, the A4 sheet and private presentations are unchanged.
- Local Webpack, TypeScript, ESLint and 21 native tests passed, including independent answers and 14,400 HCF/LCM pairs. Ten Edge scenarios covered all 157 cards at 375 and 1280 px, timed routes, touch input, model edits, saved state and both one-page handouts. Chrome checks covered mobile navigation, all 97 solutions without JavaScript and unchanged Practice snapshots. The read-only comparison retained 49 tasks here, 248 mappings across the existing package, 15 sample solution checks for guest, synthetic student and student preview, and 22 table checksums. No physical classroom panel or live student account tested.

### 2026-12-21 · Public lesson 1.3 · 0580 Prime numbers

- Added `/lessons/0580/prime-numbers` to the English public book and the existing prime-products reader. The 60-minute route has 21 teaching questions including three exit checks. The full route has 82 original, ungraded questions (16 card selections, 53 numerical responses and 13 prime products), eight worked examples and two or more steps per solution. No private content, imported tasks or student records were used to author the questions.
- Mapped to C1.1 and E1.1, Core and Extended, Scheme of Work 2025–27 table 2 row 2. Factor cards, a sieve and small-prime tests support classification. The two-squares extension tests a conjecture. A branching tree and repeated division lead to index notation, squares, cubes, HCF, LCM and digit tests. The prime-product field accepts reordered factors, repeated multiplication and positive integer indices. It rejects a composite base even if the numerical product is right.
- Webpack, TypeScript, ESLint and 25 native tests passed. Checks included every answer, all trial values and sieve cells, tree splits up to 360 and pairwise HCF and LCM for 2–360. The final 15 Edge scenarios covered 239 questions at 375 and 1280 px, three timed routes, touch controls, model editing, saved state and one-page A4 handouts. Chrome verified the grid at 1366 × 768, mobile selection, navigation, all 82 no-script solutions and unchanged in-lesson Practice snapshots. Guest, synthetic learner and simulated student checks retained all 248 mappings, including 48 here, and 15 sample solution comparisons. Checksums of 22 local tables matched. No physical classroom panel or live student account tested.

### 2026-12-21 · Public lesson 1.4 · 0580 Powers and roots

- Added the English public book entry and lesson at `/lessons/0580/powers-and-roots`. The 60-minute selection contains 22 questions including three exit checks. The full set contains 124 original ungraded questions (6 card selections and 118 numerical answers), nine worked examples and 10 interactive models. Three-digit question links, bookmarks and resume now work.
- Core and Extended C1.3 and E1.3, syllabus pp. 13 and 32, Scheme of Work 2025–27 table 2 row 5. The lesson includes both directions of the required square and cube facts, odd-number subtraction, square palindromes below 1000, a rotatable cube with removable layers, signs, fractions, decimals, higher roots, prime groups and order of operations. Reading, revision and Practice links follow the selected section across the four existing topics.
- Local Webpack, TypeScript, ESLint, 29 native tests and 20 Edge scenarios across the main run and three additional 1.4 checks passed. All 363 cards were exercised at 375 and 1280 px. Verified the 22-question sequence, model edits, rotation, touch, three-digit navigation and four one-page A4 sheets. Chrome confirmed all 124 solutions without JavaScript and unchanged Practice snapshots for all four readers at both widths. Read-only checks matched 22 table checksums, 204 topic mappings and 12 sample solutions across guest, synthetic learner and student preview. No private materials, real accounts or physical classroom panel used for testing.

### 2026-12-21 · Public lesson 1.5 · 0580 Working with directed numbers

- Added `/lessons/0580/working-with-directed-numbers` and reader entry points for signed operations, signed ordering and local time. The 60-minute route selects 20 of 64 original questions, including three exit checks. The full set has 10 card selections, 54 numerical responses and eight worked examples.
- Scheme of Work 2025–27 tables 2 (rows 2, 3 and 6) and 4 (row 2). Core and Extended 1.1, 1.5, 1.6 and 1.15 cover signed positions and comparisons, arithmetic and temperature changes, local clocks and journeys. Eight interactive models include a draggable temperature trace, zero pairs, running balances and two clocks with quarter-hour offsets.
- Local Webpack, TypeScript, ESLint, 32 native tests and five Edge scenarios passed. Both 375 and 1280 px runs exercised all 64 checks and solutions. Tested the timed route, bookmarks, touch, keyboard, no-JS view, three one-page A4 sheets and the existing Practice controls. Read-only QA preserved all 655 mapped tasks across three Number chapters and 22 table checksums, with guest, synthetic learner and student preview access checked. No live accounts, physical classroom display or production services used.

### 2026-12-21 · Public lesson 1.6 · 0580 Order of operations

- Combined grouping and calculator work into one public book entry at `/lessons/0580/order-of-operations`. The 60-minute route selects 27 questions, including three exit checks. The full set has 148 original questions (36 card selections and 112 numerical responses), ten worked examples and nine interactive models.
- Scheme of Work 2025–27 table 2 row 3 (C1.6 and E1.6), table 2 row 5 (C1.3 and E1.3) and table 4 row 3 (C1.9 and E1.9). Learners can change the grouping of an operation tree, evaluate it step by step, build four-fours puzzles, vary the reach of a root, compare calculator inputs and check a shared cost against an estimate.
- Local Webpack and TypeScript build, ESLint, 35 native checks and six Edge scenarios passed. Checked all 320 four-fours trees, 575 distinct public prompts across 1.1–1.6, all 148 cards with solutions at 375 and 1280 px and the complete timed route. Chrome covered keyboard, touch, branch selection, exact fractions, zero divisors and no-JS reading. Verified the one-page A4 sheet, unchanged Practice snapshots, 283 mapped tasks across the operations chapter and 22 table checksums on read-only QA. No real accounts or physical classroom panel used.

### 2026-12-21 · Public lesson 1.7 · 0580 Rounding numbers

- Added `/lessons/0580/rounding-numbers` and links from the four estimation readers. The 60-minute lesson selects 22 of 72 original questions including three exit checks. The full route has ten card selections, 62 numerical responses, seven worked examples and seven interactive models.
- Syllabus pp. 14 and 34, C1.9 and E1.9, Scheme of Work 2025–27 table 4 row 3. Midpoint controls, digit strips, direct and double rounding, estimates and complete groups demonstrate when a final zero or an extra whole item matters. The 35 written-accuracy checks use a public lesson format that keeps the requested decimal places. Existing graded checks are unchanged.
- Local Webpack, TypeScript, ESLint, 38 native tests and six Edge scenarios passed. Verified 647 unique prompts across 1.1–1.7, every 1.7 question at 375 and 1280 px, the timed route, mobile touch, keyboard, themes, no-JS solutions and four one-page A4 sheets. Practice controls and question IDs matched before and after. Read-only QA confirmed all 210 estimation mappings and unchanged checksums for 22 tables. No production services, real accounts or physical panel used.

### 2026-12-21 · Public 0580 Chapter 1 review

- Added the mixed 60-minute chapter review at `/lessons/0580/number-review`. The route selects 19 questions, including three exit checks. The full route contains 52 new questions (seven card selections, two prime products and 43 numerical responses), seven worked examples and 41 existing interactive models. The eight Chapter 1 routes contain 699 distinct prompts.
- Reviewed Core and Extended 1.1, 1.3, 1.5, 1.6, 1.9 and 1.15 against Scheme of Work 2025–27 tables 2 and 4. Learners choose HCF or LCM, test a prime factorisation, rotate and peel a cube, interpret signed changes, check grouped calculations and justify precision. The reading, Practice and A4 links follow the selected review section.
- Local Webpack, TypeScript, ESLint and 40 native tests passed. Thirteen Edge checks passed initially. A navigation check acted on the previous page before the review opened. After waiting for the destination URL and active book entry, all four related timed-route checks passed. Verified 52 questions at both widths, no-JS solutions, seven A4 sheets, cube controls and 14 unchanged Practice snapshots. Read-only QA matched 22 table checksums and 204 power mappings. Used local browsers and synthetic access only.

### 2026-12-21 · Public lesson 2.1 · 0580 Using letters to represent unknown values

- Opened Chapter 2, Making sense of algebra, in the public book. Added `/lessons/0580/using-letters` and a launch link in Letters and expressions. The 60-minute route selects 19 of 60 original questions including three exit checks. There are 13 card selections, 21 numerical responses, 26 algebraic inputs, eight worked examples and eleven models.
- Syllabus pp. 17 and 37, C2.1 and E2.1, Scheme of Work 2025–27 table 2 row 7. Included positive index notation from table 2 row 4 and constructing expressions and simple equations from table 5 row 2. Learners compare sums, products and squares, vary a frame pattern, read a fee graph and test a balance. The existing exact polynomial checker loads on demand for ungraded expression input.
- Local Webpack, TypeScript, ESLint, 47 native tests and eight Edge scenarios passed. Checked each expression against an alternative form and incorrect examples, all 60 cards at 375 and 1280 px, chapter switching, the timed route, touch, keyboard, no-JS worked solutions and A4. Confirmed 759 distinct public prompts, unchanged Practice controls and IDs, 180 original and existing practice mappings across the three introduction topics, matching guest and student preview worked solutions and 22 unchanged table checksums on local QA. No production or physical classroom testing.

### 2026-12-21 · Public lesson 2.2 · 0580 Substitution

- Added `/lessons/0580/substitution` with links from Substitution and Formulae. The 60-minute route selects 27 questions including three exit checks. The full route contains 110 original questions, 13 card selections and 97 numerical responses including seven precision checks. Ten worked examples and ten interactive models cover signed inputs, lengths, areas, tables, charges and undefined quotients.
- Syllabus pp. 17 and 37, C2.1 and E2.1, Scheme of Work 2025–27 table 2 row 7 and C2.5 and E2.5 in table 5 row 2. Applications draw on table 3 row 8, table 7 row 8 and table 9 row 8. Learners trace how changing a value alters the calculation, a table row and its plotted point.
- Local Webpack, TypeScript, ESLint, 49 native tests and six Edge scenarios passed. Verified 869 distinct public prompts, all 110 cards at 375 and 1280 px, touch, keyboard, timed route, themes, A4 and no-JS solutions. Both topics kept their Practice controls and IDs. Local read-only checks confirmed 180 mappings, guest and simulated student solution access and 22 unchanged table checksums. No production or physical classroom testing.

### 2026-12-21 · Public lesson 2.3 · 0580 Simplifying expressions

- Added `/lessons/0580/simplifying-expressions` with 150 original questions, 12 worked examples and 11 interactive models. The 60-minute route selects 29 questions including three exit checks. The full route has 22 card selections, 89 collected expressions and 39 numerical responses, including ordered values and a fraction in lowest terms. The public self-check explains when a correct expression still requires simplification.
- Syllabus pp. 17, 37 and 38. Scheme of Work 2025–27 table 2 row 8 covers collecting signed terms (C2.2 and E2.2). Table 8 row 3 supports positive powers (C2.4 and E2.4). Table 5 rows 1 and 2 support the Extended quotients and restrictions (E2.3) and constructing expressions (C2.5 and E2.5). Learners pair signed tiles, vary rectangle dimensions and test the missing input after cancellation.
- Local Webpack, TypeScript, ESLint and 60 native tests passed. Five Edge scenarios passed on the first run. The remaining test matched three slider outputs as well as the result. It passed after targeting the result explicitly. Checked all cards at both widths, touch, keyboard, two one-page A4 sheets, timed route, themes, no-JS solutions and 1,019 distinct prompts. Both Practice snapshots and the original topic identifiers matched at both widths. Read-only local QA confirmed 330 manipulation and 209 fractions mappings, guest and simulated student access and 22 unchanged table checksums. No production or physical panel testing.

### 2026-12-21 · Public lesson 2.4 · 0580 Working with brackets

- Added `/lessons/0580/working-with-brackets` and links from the single, double and Extended product readers. The 60-minute route selects 30 of the 89 original questions, including three exit checks. The full lesson has 60 algebraic inputs, eight card selections, 21 numerical responses, nine worked examples and nine interactive models.
- Syllabus pp. 17 and 37, C2.2 and E2.2, Scheme of Work 2025–27 table 2 row 8. Learners trace a signed multiplier, reverse a change in area, combine signed rows and select products in a grid. A counterexample table distinguishes agreement at zero from an identity. Extended work includes xy terms and six products for a third bracket.
- Independently checked all 60 algebraic keys by expanding the inputs. Webpack, TypeScript, ESLint, 63 native tests and six Edge scenarios passed. The numerical test treats signed zero as zero. Verified 1,108 distinct prompts, all 89 questions at 375 and 1280 px, keyboard, touch, timed route, themes, three one-page A4 sheets and no-JS solutions. All six Practice snapshots matched. Local read-only QA confirmed 330 mappings, guest and simulated student solution access and 22 unchanged table checksums. No production or physical panel testing.

### 2026-12-21 · Public lesson 2.5 · 0580 Indices

- Added `/lessons/0580/indices` and links from all nine Indices I and II topics. Combined the four parts in a full route of 208 original questions, 15 worked examples and 13 models. The 60-minute route selects 27 questions including three exit checks. There are 20 selections, 13 prime products, 11 collected terms and 164 numerical responses, including 16 fractions in lowest terms.
- Syllabus pp. 12, 14, 17, 32, 33 and 38. Scheme of Work 2025–27 table 2 row 4 and table 8 row 3 cover C1.7 and E1.7, prime products from C1.1 and E1.1 and C2.4 and E2.4. Learners change the scope of a minus, cancel equal factors, step through zero, compare indices and match exponents. Extended work covers real roots, rational indices and equations with a change of base.
- Local Webpack, TypeScript, ESLint and 74 native tests passed, including substitution back into the original equations. Checked 1,316 unique prompts, all 208 questions at 375 and 1280 px, themes, timed route, keyboard, no-JS solutions and nine one-page A4 sheets. Five Edge scenarios passed initially. The touch test passed after targeting the actual ladder and grouping buttons on the two non-SVG models. All 18 Practice snapshots matched. Read-only local checks verified 443 mappings, guest and simulated student solution access and 22 unchanged table checksums. No production or physical panel testing.

### 2026-12-21 · Public 0580 Chapter 2 review

- Added `/lessons/0580/algebra-review` with 49 new questions built around a makers’ fair, checking claims and comparing sums and products of powers. The timed route selects 21 questions in 60 minutes including three exits. The full review has seven selections, 18 algebraic and 24 numerical responses, eight worked examples and 36 existing models. Chapter 2 now has 666 questions over five lessons and the review.
- Revisits Scheme of Work 2025–27 table 2 rows 7–8, table 5 rows 1–2 and table 8 row 3 for C2.1–2.2, E2.1–2.3, C2.4–2.5 and E2.4–2.5. Reading, revision and Practice follow the selected group. All eight readers retain the links to their original lessons.
- Webpack, TypeScript, ESLint, 76 native tests and five Edge scenarios passed. Verified 1,365 distinct public prompts, each review question at 375 and 1280 px, timed route, bookmarks, touch, keyboard, themes, eight one-page A4 sheets, no-JS solutions and 16 matching Practice snapshots. Local read-only verification covered 748 mappings, guest and simulated student solution access and 22 matching table checksums. No production or physical panel testing.

### 2026-12-21 · Public lesson 3.1 · 0580 Lines and angles

- Opened Chapter 3, Lines, angles and shapes, at `/lessons/0580/lines-and-angles`. The five parts form one full route of 112 original questions, 29 selections and 83 numerical responses. The timed route selects 30 questions in 60 minutes including three exits. Ten worked examples accompany nine interactive models.
- C4.1 and E4.1, C4.2 and E4.2, C4.6 and E4.6. Scheme of Work 2025–27 table 3 row 9, table 2 row 10 and table 7 row 5. Learners read geometric marks, drag a protractor pointer from either zero, construct reflex turns, test ten angle equations and tilt a line to investigate the parallel-line converses.
- Webpack, TypeScript, ESLint, 63 native tests and six Edge scenarios passed. Verified all 360 pointer directions, 1,477 distinct prompts, 112 questions at 375 and 1280 px, timed route, themes, keyboard and touch, four A4 sheets and no-JS solutions. After improving the contrast where rays cross scale numbers, rebuilt and repeated the two Edge interaction tests and Chrome visual and touch checks. Eight Practice snapshots matched. Read-only checks verified 648 geometry mappings, guest and simulated student access and 22 unchanged table checksums. No production or physical panel testing.

### 2026-12-21 · Public lesson 3.2 · 0580 Triangles

- Added `/lessons/0580/triangles` with 32 original questions (18 selections, 14 numerical), 18 in the 60-minute route including three exits, seven worked examples and six interactive models. Shared geometry readers retain the 3.1 launch alongside 3.2.
- C4.1 and E4.1, C4.2 and E4.2, C4.6 and E4.6. Scheme of Work 2025–27 table 3 row 9, table 2 row 10 and table 7 row 5. Classify by sides and angles, test rod lengths, drag a vertex, prove the angle sum with a parallel, prove the exterior angle result and combine equal sides with transversals.
- Webpack, TypeScript, ESLint, 66 native tests and seven Edge scenarios passed. Checked 8,000 rod combinations, all angle pairs in the models, all 14 numerical results independently, 1,509 unique prompts, both reader launches, A4 revision, all 32 questions at 375 and 1280 px, touch, keyboard, themes, bookmarks and no-JS solutions. Matched eight Practice snapshots, 648 geometry mappings and 22 read-only table checksums including guest and simulated student access checks. No production or physical panel testing.

### 2026-12-21 · Public lesson 3.3 · 0580 Quadrilaterals

- Added `/lessons/0580/quadrilaterals` with 26 original questions (15 selections, 11 numerical including an ordered pair), 17 on the 60-minute route including three exits, six examples and five interactive models.
- C4.1 and E4.1, C4.6 and E4.6, with plane symmetry from C4.5 and E4.5. Scheme of Work 2025–27 table 3 row 9 and table 7 rows 4–5. Inspect eight marked shapes, vary four diagonal arms, split a quadrilateral, drag a hinged parallelogram and vary the angles between parallel bases. Counterexamples distinguish possible conclusions from guaranteed ones.
- Webpack, TypeScript, ESLint, 69 native tests and eight Edge scenarios passed. Tested 32,805 diagonal combinations, 10,201 pairs of base angles and 1,110 hinge positions. Verified 1,535 unique prompts, 26 cards at 375 and 1280 px, prior launches, touch, keyboard, themes, bookmarks, A4 and no-JS solutions. Eight Practice snapshots, 648 geometry mappings and 22 table checksums matched with local read-only guest and simulated student checks. No production or physical panel testing.

### 2026-12-21 · Public lesson 3.4 · 0580 Polygons

- Added `/lessons/0580/polygons` with 36 original questions (nine selections, 27 numerical including exact and ordered answers), 18 in the 60-minute route including three exits, eight examples and six interactive models.
- C4.1 and E4.1, C4.6 and E4.6. Scheme of Work 2025–27 table 3 row 9 and table 7 row 5. Move a vertex into a concave position, justify the sum by triangulation, follow the perimeter, compare regular polygons and test tilings. Extended tasks include irregular angle equations, reversing a sum and separating a local corner fit from a proof of tiling.
- Webpack, TypeScript, ESLint, 72 native tests and nine Edge scenarios passed. Checked fan areas, 60 identical and 1,000 mixed tile configurations, 1,571 unique prompts, 36 cards at 375 and 1280 px, prior launches, touch, keyboard, themes, bookmarks, A4 and no-JS solutions. Visual QA led to hiding the numerical gap or overlap until Check model and adjusting three chart starting rows. Rebuilt, repeated the three native and six Edge lesson tests and checked all five revised cards in Chrome. Matched six Practice snapshots, 648 geometry mappings and 22 table checksums in local read-only QA with guest and simulated student checks. No production or physical panel testing.

### 2026-12-21 · Public lesson 3.5 · 0580 Circles

- Added `/lessons/0580/circles` with 26 original questions (15 selections and 11 numerical), 19 in the 60-minute route including three exits, six examples and seven models.
- C4.1 and E4.1, radius–tangent and semicircle objectives within C4.7 and E4.7. Scheme of Work 2025–27 table 3 row 9 and table 7 row 6. Draw using endpoints, compare major and minor regions, slide a line across a circle, move a point on a semicircle and diagnose an incorrect tangent proof. The two tangent diagrams distinguish angles given at the centre and at the external point.
- Webpack, TypeScript, ESLint, 75 native tests and six Edge scenarios passed. Checked all model angles, arc directions, right angles, numerical answers, 1,597 distinct prompts, 26 cards at 375 and 1280 px, touchscreen and keyboard drawing, themes, bookmarks, A4 and no-JS solutions. Matched four Practice snapshots, 648 geometry mappings and 22 table checksums in local read-only QA with guest and simulated student checks. No production or physical panel testing.

### 2026-12-21 · Public lesson 3.6 · 0580 Construction

- Added `/lessons/0580/construction` with 21 original questions (nine selections, 12 numerical including an ordered pair), 12 in the 60-minute route including three exits, six worked examples and six models. The timed plan allows for drawing and checking lengths on paper. The screen illustrates the construction and is not a physical scale.
- C4.2 and E4.2 measurement and triangle construction, E4.1 congruence and the perpendicular bisector of a chord in E4.8. Scheme of Work 2025–27 table 2 row 10, table 3 row 9 and table 10 row 2. Transfer a length, investigate two compass openings, troubleshoot missing crossings, construct bisectors and a rhombus and find a missing centre.
- Webpack, TypeScript, ESLint, 78 native tests and eight Edge scenarios passed. Checked 438,976 length triples, 5,776 equal-opening settings, 1,618 unique prompts, 21 cards at 375 and 1280 px, shared links, touch, keyboard, themes, bookmarks, A4 and no-JS solutions. Matched four Practice snapshots, 648 geometry mappings and 22 table checksums in local read-only QA with guest and simulated student checks. No production, physical panel or physical ruler test.

### 2026-12-21 · Public lesson 3.R · 0580 Lines, angles and shapes review

- Added `/lessons/0580/geometry-review` with 48 original questions (11 selections, 37 numerical including ordered responses), 23 in the 60-minute route including three exits, ten worked examples and 31 existing models. Chapter 3 now has six lessons and a review with 301 original questions, 106 selections and 195 numerical responses. No exam or classroom material was imported.
- Mixed practice in C4.1, C4.2, C4.5, C4.6, C4.7 and the corresponding Extended objectives. Learners justify angles, test counterexamples, draw with compasses and use two approaches for the three mixed challenges. The eight linked readers retain their original lesson launches.
- Webpack, TypeScript, ESLint, 80 native tests and five Edge scenarios passed. Recalculated all 37 numerical responses and verified 1,666 unique prompts, 48 review cards at 375 and 1280 px, touch, keyboard, themes, bookmarks, A4 and no-JS solutions. Matched 16 Practice snapshots, 648 geometry mappings and 22 table checksums in local read-only QA with guest and simulated student checks. No production or physical panel testing.

### 2026-12-22 · Public lesson 4.1 · 0580 Collecting and classifying data

- Opened Chapter 4, Collecting, organising and displaying data, at `/lessons/0580/collecting-and-classifying-data`. Both parts share a full route of 82 original questions (43 selections, 39 numerical including ordered responses), 27 in 60 minutes including three exits, 12 worked examples and 11 models.
- C9.1 and E9.1, C9.2 and E9.2, simple frequencies in C9.4 and E9.4. Scheme of Work 2025–27 table 2 row 9 and table 3 rows 5 and 7. Test survey wording, simulate ten draws, vary the sample, track data sources, and compare counts, proportions and bounds on non-response.
- Webpack, TypeScript, ESLint and 84 native tests passed. Edge exposed a feedback error showing a travel value instead of its data type. Corrected it, added five regression checks and rebuilt. All six Edge scenarios passed across the rerun and a focused repeat after correcting the scale test to Q22. Chrome confirmed all five explanations. Verified 1,748 distinct prompts, 82 cards at 375 and 1280 px, touch, keyboard, themes, bookmarks, A4 and no-JS solutions. Four Practice snapshots, 572 statistics mappings and 22 checksums matched. The read-only access check used chart drafts for guest and simulated student solutions. No production or physical panel testing.

### 2026-12-22 · Public lesson 4.2 · 0580 Organising data

- Added `/lessons/0580/organising-data` with 78 original questions (15 selections and 63 numerical responses), 27 in 60 minutes including three exits, 12 worked examples and ten models. Two readers shared with 4.1 retain both lesson launches.
- C9.1–C9.4 and E9.1–E9.4, Scheme of Work 2025–27 table 2 row 9 and table 3 rows 5–7. Build tallies and two-way tables one entry at a time, shift class boundaries, compare stem-and-leaf diagrams, decode decimal keys and check units in reference tables.
- Webpack, TypeScript, ESLint, 87 native tests and seven Edge scenarios passed. Checked 1,826 distinct prompts and all 78 cards at 375 and 1280 px, including touch, keyboard, bookmarks, themes, A4 and no-JS solutions. Chrome matched ten Practice snapshots. Read-only local checks matched 572 statistics mappings and 22 checksums with guest and simulated student solution access. No production or physical panel testing.

### 2026-12-22 · Public lesson 4.3 · 0580 Using charts to display data

- Added `/lessons/0580/using-charts-to-display-data` with 69 original questions (24 selections and 45 numerical responses), 30 in 60 minutes including three exits, 12 worked examples and eight interactive models.
- C9.4 and E9.4, C9.2 and E9.2, Scheme of Work 2025–27 table 3 rows 5 and 7. Reuse one survey in three displays. Draw partial symbols, rotate and stack bars, test truncated axes, turn a sector, compare unequal samples and challenge forecasts.
- Corrected a missing type import. Webpack, TypeScript, ESLint, 91 native tests and six Edge scenarios passed. Independently recalculated all 45 numerical answers and checked 232 choice combinations, 1,895 unique prompts and 71 sets of SVG inputs. Checked every card at 375 and 1280 px, keyboard extremes, touch, themes, bookmarks, A4 and no-JS solutions. Chrome matched four Practice snapshots. Local guest and simulated student checks matched 572 statistics mappings and 22 checksums. No production or physical panel testing.

### 2026-12-22 · Public lesson 4.R · 0580 Collecting, organising and displaying data review

- Added `/lessons/0580/statistics-review` with 49 original questions (nine selections, 40 numerical responses), 27 in 60 minutes including three exits, ten worked examples and 22 interactive models. Chapter 4 totals 278 original cards (91 selections, 187 numerical), 111 on the timed routes and 28 distinct models.
- C9.1–C9.4 and E9.1–E9.4. Use evidence to test a survey claim, recover missing frequencies, compare samples and assess a forecast. The new frequency chart lets learners rebuild the scale from a player count. A second challenge checks the angle change after a recount. All seven readers retain their previous launches.
- Replaced an approximate ratio with the exact key 7/6 and checked 56/48 in Chrome. Webpack, TypeScript, ESLint, 94 native tests and seven Edge scenarios passed. Verified 1,944 unique prompts, 40 numerical responses and 88 choice combinations. Checked all 49 cards at 375 and 1280 px, touch, keyboard, themes, bookmarks, A4 and no-JS solutions. Matched 14 Practice snapshots, 572 statistics mappings and 22 checksums with local guest and simulated student checks. No production or physical panel testing.

### 2026-12-22 · Public lesson 5.1 · 0580 Equivalent fractions

- Opened Chapter 5, Fractions and standard form, at `/lessons/0580/equivalent-fractions`. Added 40 original questions (12 selections and 28 numerical responses), 25 in 60 minutes including three exits, seven worked examples and seven interactive models.
- C1.4 and E1.4 with fraction scaling from C1.6 and E1.6 and a first link to percentages in C1.13 and E1.13. Scheme of Work 2025–27 table 3 rows 2–3 and table 2 row 3. Split strips, change the size of the whole, match marks, test divisors and group a hundred square.
- Recalculated all 28 numerical answers with exact fractions. Verified 192 choice combinations, 53 SVG input sets and 1,984 distinct prompts. Webpack, TypeScript, ESLint, 96 native tests and six Edge scenarios passed. Refined labels and spacing after visual review, rebuilt and repeated the focused checks. Verified 375 and 1280 px, touch, keyboard extremes, themes, bookmarks, A4 and no-JS solutions. Four Practice snapshots, 205 mappings and 22 checksums matched in local guest and simulated student checks. No production or physical panel testing.

### 2026-12-22 · Public lesson 5.2 · 0580 Operations on fractions

- Added `/lessons/0580/operations-on-fractions`. Both parts share a full route of 89 original questions (ten selections, 79 numerical responses), with 27 in 60 minutes including three exits, 12 worked examples and nine models, eight new.
- C1.6 and E1.6, C1.4 and E1.4 and proportional reasoning from C1.11 and E1.11. Scheme of Work 2025–27 table 2 row 3, table 3 row 2 and table 6 row 7. Explore overlap, common units, cross-cancellation, brackets, groups and remainders. Track a new reference whole after each change.
- Recalculated all 79 numerical answers using exact fractions. Checked 96 choice combinations, 98 sets of SVG inputs and 2,073 distinct prompts. Webpack, TypeScript, ESLint, 100 native tests and six Edge scenarios passed. Checked all cards at 375 and 1280 px, keyboard extremes, touch, themes, bookmarks, A4 and no-JS solutions. Four Practice snapshots, 283 mappings and 22 checksums matched with local guest and simulated student checks. No production or physical panel testing.

### 2026-12-22 · Public lesson 5.3 · 0580 Percentages

- Added `/lessons/0580/percentages` with 116 original questions across three parts (12 selections and 104 numerical responses), 26 in 60 minutes including three exits, 13 worked examples and ten models, nine new.
- C1.4 and E1.4, C1.13 and E1.13, C1.9 and E1.9 and C1.14 and E1.14. Scheme of Work 2025–27 table 3 rows 2–3, table 4 row 3 and table 7 row 12. Work from hundredths to changing bases and interest. Labelled Extended material covers recurring decimals, successive changes and reverse percentages. Annual balances retain exact values until display, including a half-cent rounding check.
- Recalculated 104 numerical answers with exact fractions. Verified 168 choice combinations, 129 SVG states and 2,189 unique prompts. Webpack, TypeScript, ESLint, 112 native tests and six Edge scenarios passed. Checked all 116 cards at 375 and 1280 px, touch, keyboard extremes, themes, bookmarks, A4 and no-JS solutions. Matched 18 Practice snapshots, 651 mappings and 22 checksums in local guest and simulated student checks. Verified Money practice IDs via the existing Copy link action with a test-only clipboard. No production or physical panel testing.

### 2026-12-22 · Public lesson 5.4 · 0580 Standard form

- Added `/lessons/0580/standard-form` with 72 original questions across two parts (eight selections and 64 numerical responses), 27 in 60 minutes including three exits, 11 worked examples and seven new models.
- C1.8 and E1.8, C1.7 and E1.7 and C1.9 and E1.9. Scheme of Work 2025–27 table 9 row 2, table 2 row 4 and table 4 row 3. Move digits, trade a factor of ten between coefficient and power, align decimal scales and check units and rounding. Core calculations are identified as Paper 3.
- Independently recomputed all 64 numerical responses and checked 96 choice combinations, 86 SVG states and 2,261 unique prompts. Webpack, TypeScript, ESLint, 107 native tests and six Edge scenarios passed. Grouped the full divisor in the diagram after visual review, rebuilt and retested with an accessible-name assertion. Verified all cards at 375 and 1280 px, keyboard extremes, touch, themes, bookmarks, A4 and no-JS solutions. Matched eight Practice snapshots, 210 mappings and 22 checksums in local guest and simulated student checks. No production or physical panel testing.

### 2026-12-22 · Public lesson 5.5 · 0580 Your calculator and standard form

- Added `/lessons/0580/your-calculator-and-standard-form` with 46 original tasks (11 selections, 35 numerical), 25 in 60 minutes including three exits and seven worked examples.
- Scheme of Work 2025–27 table 7 row 12 and table 4 rows 2–3. C1.14 and E1.14, C1.5 and E1.5, C1.9 and E1.9. Five models explore display styles, exponent keypad errors, grouping, final precision and saving the quotient before rounding.
- Recomputed 35 numerical keys and tested 144 choice combinations, 55 SVG states, 38,700 model comparisons and 2,307 distinct prompts. Webpack, TypeScript, ESLint, 110 native tests and six Edge scenarios passed. Inspected desktop and mobile views. Checked all questions at 375 and 1280 px, touch, keyboard, reset, themes, bookmarks, A4 and no-JS solutions. Six Practice snapshots matched along with 208 mappings and 22 checksums in local guest and simulated student checks. No live or physical panel checks.

### 2026-12-22 · Public lesson 5.6 · 0580 Estimation

- Added `/lessons/0580/estimation` with 31 original tasks (eight selections and 23 numerical), 21 in 60 minutes including three exits, six examples and seven models. Five new labs compare replacements, show the effect of rounding, bracket square roots, measure error and check budgets.
- C1.9 and E1.9, C1.14 and E1.14. Scheme of Work 2025–27 table 4 row 3 and table 7 row 12. The first reader check found the Number launcher only showed 1.7. It now uses the existing list of lessons, keeping 1.7 first and offering 5.6 alongside it in all four readers.
- Recomputed 23 numerical keys and tested 88 choice combinations, 71,040 model comparisons, 36 SVG states and 2,338 distinct prompts. Rebuilt and verified Webpack, TypeScript, ESLint, 113 native tests and nine Edge scenarios including 1.4, 1.7 and 5.5 regressions. Checked 375 and 1280 px, touch, keyboard, themes, bookmarks, A4 and no-JS solutions. Matched eight Practice snapshots, 210 mappings and 22 checksums with local guest and simulated student checks. No live or physical panel testing.

### 2026-12-22 · Public lesson 5.R · 0580 Fractions and standard form review

- Added `/lessons/0580/fractions-review` with 22 mixed questions, 11 original exam-style questions and three exits. Six selections and 30 numerical tasks, 25 in 60 minutes, eight examples and 27 existing models. The seven routes in chapter 5 now contain 430 distinct questions, 176 timed questions and 64 worked examples.
- Scheme of Work 2025–27 table 2 row 3, table 3 rows 2–3, table 4 row 3, table 7 row 12 and table 9 row 2. C and E objectives 1.4, 1.6, 1.13, 1.8, 1.9 and 1.14. Extended reverse changes are identified. No imported examination tasks.
- Recomputed all 30 numerical keys, checked 72 choice combinations, 84 SVG states in six lab modules, and 2,374 distinct public prompts. Webpack, TypeScript, ESLint, 139 native tests and five Edge scenarios passed, including 375 and 1280 px, touch, theme, resume, A4 and nine readers. Checked keyboard limits and no-JS worked solutions. Matched 18 Practice snapshots, 1,562 mappings and 22 checksums with local guest and simulated student checks. No live or physical panel testing.

### 2026-12-22 · Public lesson 6.1 · 0580 Further expansions of brackets

- Opened Equations and rearranging formulae in the public book. Added `/lessons/0580/further-expansions-of-brackets` alongside the retained 2.4 links on three readers. 51 original tasks (27 collected expressions, seven selections and 17 numerical), 27 in 60 minutes including three exits, seven examples and eight labs.
- C2.1 and E2.1, C2.2 and E2.2, C2.5 and E2.5. Scheme of Work 2025–27 table 2 rows 7–8 and table 5 row 2. Five new models align signed products by power and let learners isolate a column, reverse a multiplier or switch between adding and subtracting quadratic products.
- Independently verified all 44 constructed responses by symbolic expansion or exact arithmetic, 104 choice combinations, 67 SVG states and 2,425 distinct public prompts. Adjusted the Q46 constant range and fixed route and test imports before the successful Webpack and TypeScript build. ESLint, 117 native tests and seven Edge scenarios passed. Checked 375 and 1280 px, keyboard, touch, themes, resume, A4 and no-JS solutions. Six Practice snapshots, 330 mappings and 22 checksums matched on local QA with guest and simulated student checks. No live or physical panel checks.

### 2026-12-22 · Public lesson 6.2 · 0580 Solving linear equations

- Added `/lessons/0580/solving-linear-equations` across both parts with 51 original tasks (11 selections and 40 numerical), 29 in 60 minutes including three exits, eight examples and six labs. Three equation readers launch the lesson and two index readers retain 2.5 first.
- C2.5 and E2.5, C2.4 and E2.4. Scheme of Work 2025–27 table 5 row 2 and table 8 row 3. Reverse a number machine, test signed fractions on a balance, apply reversible operations step by step, clear denominators, distribute signs and match powers. Trial values now show the entered fraction alongside its reduction.
- Recomputed all 40 numerical keys independently, tested 144 choice combinations, 66 SVG states and 2,476 distinct public prompts. Webpack, TypeScript, ESLint, 124 native tests and seven Edge scenarios passed after the visual and accessible-name adjustments. Verified all cards at 375 and 1280 px, touch, keyboard, themes, resume, A4 and no-JS solutions. Ten Practice snapshots, 566 mappings and 22 checksums matched in local guest and simulated student tests. No live or physical panel testing.

### 2026-12-22 · Public lesson 6.3 · 0580 Factorising algebraic expressions

- Added `/lessons/0580/factorising-algebraic-expressions` with 39 original tasks (26 factorised inputs, five selections and eight numerical), 24 in 60 minutes including three exits, six examples and six models. C2.2 and E2.2, Scheme of Work 2025–27 table 2 row 8.
- Linked only the public self-check to Arena’s existing factorised-form check. Different factor orders and equivalent sign choices pass. A partially factorised product or a sum with the right expansion gets a prompt to finish. Practice and the exact-answer engine are unchanged.
- Independently expanded all 26 products and recalculated eight numbers. Checked 80 choice combinations, 51 SVG states and 2,515 distinct prompts. Webpack, TypeScript, ESLint, 123 native tests and nine Edge scenarios passed, including earlier 2.1, 2.3 and 6.1 controls. Verified 375 and 1280 px, touch, keyboard, themes, resume, A4 and no-JS solutions. Matched six Practice snapshots, 330 mappings and 22 checksums using local guest and simulated student checks. No live or physical panel testing.

### 2026-12-22 · Public lesson 6.4 · 0580 Rearrangement of a formula

- Added `/lessons/0580/rearrangement-of-a-formula` combining two parts. 39 original tasks (11 expressions, 14 numerical and 14 selections), 26 in 60 minutes including three exits, seven examples and six models. C2.1 and E2.1, C2.5 and E2.5. Scheme of Work 2025–27 table 2 row 7 and table 5 row 2.
- Change the order of inverse operations, slide a triangle vertex at fixed area, examine excluded inputs before and after collecting x and compare factors inside and outside the radical. The square graph distinguishes real values from non-negative lengths.
- Checked all 25 constructed answers independently, 208 choice combinations, 50 SVG states and 2,554 distinct prompts. Webpack, TypeScript, ESLint, 126 native tests and six Edge scenarios passed. Verified 375 and 1280 px, touch, keyboard limits, themes, resume, A4 and no-JS solutions. Matched four Practice snapshots, 328 mappings and 22 checksums with local guest and simulated student checks. No live or physical panel testing.

### 2026-12-22 · Public lesson 6.R · 0580 Equations and rearranging formulae review

- Added `/lessons/0580/equations-review` with 18 mixed originals, seven original exam-style problems and three exits. 11 algebraic answers, 12 numerical and five selections. The 60-minute route includes 22 tasks. Seven worked examples and 18 models connect the methods. The five chapter 6 routes total 208 distinct questions with 128 in the timed selections.
- C2.1 and E2.1, C2.2 and E2.2, C2.5 and E2.5 and E1.4. Scheme of Work 2025–27 table 2 rows 7–8, table 5 row 2 and table 3 row 2. The Extended review connects matching recurring tails with solving an equation.
- Recomputed 23 answers independently and checked 48 choice combinations, 64 SVG states and 2,582 distinct public prompts. Webpack, TypeScript, ESLint, 136 native tests and five Edge scenarios passed. Verified 375 and 1280 px, touch, keyboard, themes, resume, A4 and no-JS solutions. Matched 14 Practice snapshots, 863 mappings and 22 checksums with local guest and simulated student checks. No live or physical panel testing.

### 2026-12-22 · Public lesson 7.1 · 0580 Perimeter and area in two dimensions

- Added `/lessons/0580/perimeter-and-area-in-two-dimensions` with eight parts, 151 original tasks (138 numerical and 13 selections), 28 in 60 minutes including three exits and eight worked examples. SoW 2025–27 table 2 rows 10 and 12, table 3 rows 8–9 and table 8 rows 2, 4–5. C/E5.1–5.3 and 5.5 with supporting C/E4.1–4.2 and a cube application of C/E5.4.
- Seven interactive models cover a rotatable gridded cube, sliding heights, cuts, fixed fencing, circular stock, sector sweeps and seams. Compare a corner with a central notch, test a perimeter claim and distinguish a curved indentation from a shared edge.
- Recalculated all 138 numerical keys, checked 176 choice combinations, 152 SVG cases, 5,400 projected views, 23,250 polygon areas, 40,200 rings and 2,733 distinct prompts. Webpack, TypeScript, ESLint, 135 native tests and six Edge scenarios passed. Tested 375 and 1280 px, touch rotation, keyboard control, themes, resume, A4 and no-JS solutions. Matched 14 Practice snapshots, 678 mappings on active Mensuration 1.3.1 and 22 local checksums with guest and simulated student checks. No live or physical panel testing.

### 2026-12-22 · Public lesson 7.2 · 0580 Three-dimensional objects

- Added `/lessons/0580/three-dimensional-objects` with nine original drawing and investigation tasks and three exit tasks, four numerical and eight selections. All fit the 60-minute route with three worked examples. SoW 2025–27 table 3 row 9 and table 2 row 10, C4.1 / E4.1 and C4.2 / E4.2.
- Rotate prisms and pyramids with dashed hidden edges. Fold a labelled cube net through its actual hinges, change the final flap, mark a face and trace its edge and vertex. Two layouts close. A third shows the overlap. Three Geometry readers retain their previous links and Practice.
- Checked 273 hinge states, 16 polyhedra, 184 choice combinations, four numerical keys, 776 rendered views and 2,745 distinct prompts. Webpack, TypeScript, ESLint, 136 native tests and 11 Edge scenarios passed, including earlier readers and cube controls. Verified 375 and 1280 px, touch rotation, keyboard, A4, no-JS, six Practice snapshots, 648 mappings and 22 local checksums with guest and simulated student checks. No physical panel or production testing.

### 2026-12-22 · Public lesson 7.3 · 0580 Surface areas and volumes of solids

- Added `/lessons/0580/surface-areas-and-volumes-of-solids` combining two parts. 49 original tasks (45 numerical, four selections), 23 in 60 minutes including three exits and seven worked examples. SoW 2025–27 table 8 rows 4–5, table 2 rows 10 and 12, table 3 row 9 and table 9 row 3. C/E5.4–5.5, C/E5.1, C/E4.1–4.2 and E4.4.
- Nine rotatable models include a trapezium channel, prism and cylinder nets, height and slope comparisons, joined domes and a frustum. Curved meshes use sampled profiles for display. Answers use analytic formulae. All six readers and the earlier cones lesson remain available.
- Verified all numerical keys, 72 choice combinations, 67 SVG cases, 102 mesh volumes against analytic values (within 1.3% for curved display meshes) and 2,794 distinct prompts. Webpack, TypeScript, ESLint, 143 native tests and six Edge scenarios passed. Verified 375 and 1280 px, touch rotation, keyboard, A4, no-JS, 12 Practice snapshots, 678 mappings and 22 checksums, including simulated student access. No live or physical panel testing.

### 2026-12-22 · Public lesson 7.R · 0580 Perimeter, area and volume review

- Added `/lessons/0580/mensuration-review` with 24 mixed originals, six original exam-style tasks and three exits. 26 numerical and seven selection questions, 22 in 60 minutes, six worked examples. SoW 2025–27 C/E5.1–5.5, C/E4.1–4.2, E4.4 and a C/E6.1 check on measured sides.
- All 18 models from 7.1–7.3 are used. Chapter 7 totals 245 distinct tasks, 85 timed across four hours, 32 selections and 24 worked examples. Seven reader links still launch their earlier lessons.
- Recalculated 26 numerical answers and checked 120 choice combinations, 69 SVG cases and 2,827 distinct prompts. Webpack, TypeScript, ESLint, 149 native tests and five Edge scenarios passed. Verified 375 and 1280 px, touch rotation, keyboard limits, A4, no-JS and resume. Matched 14 Practice snapshots, 1,326 mappings and 22 checksums with local guest and simulated student access. No physical panel or production testing.

### 2026-12-22 · Public lesson 8.1 · 0580 Basic probability

- Added `/lessons/0580/basic-probability` with 19 original tasks (14 numerical and five selections), 17 in 60 minutes including three exits and four worked examples. SoW 2025–27 table 7 rows 2–3, C8.1 / E8.1 and C8.2 / E8.2.
- Place a chance on a scale, record hits and misses, pool unequal samples and extend or replay a simulated run of up to 500 trials. The tally distinguishes no observations from an observed share of zero.
- Recalculated 14 answers, checked 128 choice combinations, 26 SVG cases, 450,000 reproducible draws and 2,846 distinct prompts. Webpack, TypeScript, ESLint, 147 native tests and six Edge scenarios passed. Checked 375 and 1280 px, touch, keyboard, singular labels, A4, no-JS and resume. Matched four Practice snapshots, 465 mappings and 22 local checksums with guest and simulated student access. No physical panel or production testing.

### 2026-12-22 · Public lesson 8.2 · 0580 Theoretical probability

- Added `/lessons/0580/theoretical-probability` with 19 original tasks (15 numerical, four selections), 17 in 60 minutes including three exits and four examples. SoW 2025–27 table 7 rows 2–3, C8.1 / E8.1 and C8.2 / E8.2.
- Change the selection rule on numbered cards, add counters with repeated symbols and replay a twelve-sector wheel. Compare a theoretical probability with a sample and investigate a game that cannot have the advertised odds. Both readers retain Basic probability.
- Verified 15 numerical keys, 64 choice combinations, 24 SVG cases, all 49 wheel layouts and 2,865 distinct prompts. Webpack, TypeScript, ESLint, 150 native tests and seven Edge scenarios passed. Checked 375 and 1280 px, touch, keyboard, A4, no-JS, resume, four Practice snapshots, 465 mappings and 22 local checksums with guest and simulated student access. No physical panel or production testing.

### 2026-12-22 · Public lesson 8.3 · 0580 The probability that an event does not happen

- Added `/lessons/0580/the-probability-that-an-event-does-not-happen` with 23 original tasks (19 numerical and four selections), 19 in 60 minutes, three exits and four worked examples. SoW 2025–27 table 7 rows 2–3 and a supporting overlap example from table 9 row 7, C/E8.1–8.3.
- Change the counts in an event and its complement, exclude a row of a semantic frequency table and compare expected counts on a common scale. Includes inverse questions and an impossible target. Both readers keep the 8.1 and 8.2 launches.
- Verified all 19 numerical keys, 64 choice combinations, 29 SVG cases and 2,888 distinct prompts. Webpack, TypeScript, ESLint, 153 native tests and eight Edge scenarios passed. Checked 375 and 1280 px, touch, keyboard, A4, no-JS, resume, four Practice snapshots, 465 mappings and 22 checksums with local guest and simulated student access. No physical panel or production testing.

### 2026-12-22 · Public lesson 8.4 · 0580 Possibility diagrams

- Added `/lessons/0580/possibility-diagrams` for C8.3/E8.3 with a relative frequency link to C8.2/E8.2. Six worked examples support 21 checks in 60 minutes or all 37 in order, including three exit questions. Four interactive models explore ordered pairs, events, repeated labels and simulated frequencies.
- Recalculated all 32 numerical keys and tested 80 choice combinations and 41 diagram states. Webpack, TypeScript, lint, 157 native tests and nine Edge checks passed. Verified 2,925 unique prompts, keyboard and touch controls, 375/1280 layouts, printable and script-free access and unchanged Practice snapshots, mappings and package hashes. Local only.

### 2026-12-22 · Public lesson 8.5 · 0580 Combining independent and mutually exclusive events

- Added `/lessons/0580/combining-independent-and-mutually-exclusive-events` for C8.3/E8.3. The 60-minute route uses 21 of 38 original checks. Six examples and four interactive models cover overlapping regions, independent branches, two-way tables and longer trials. Three exit checks separate the rules for adding and multiplying probabilities.
- Recomputed 31 numerical keys, checked all 96 choice combinations and 90 diagram states. Webpack, TypeScript, lint, 160 native and six Edge tests passed. Checked all 2,963 prompts for duplicates, both reader launches, A4, no-JS, touch and keyboard at 375/1280. Four Practice snapshots, 465 mappings and 22 local checksums matched. Local only.

### 2026-12-22 · Public lesson 8.R · 0580 Introduction to probability review

- Added `/lessons/0580/probability-review` for C8.1–8.3/E8.1–8.3. Seven worked examples and all 18 models support 31 mixed questions, 14 original exam-style problems and three exits. The 60-minute route selects 24. Chapter 8 now contains 184 checks across six lessons, including 119 timed choices.
- Recalculated 40 numerical answers and checked 112 choice combinations and 84 SVG states. Across Chapter 8, 188 altered inputs failed as expected and 123 equivalent fractions passed. Webpack, TypeScript, lint, 161 native and five Edge tests passed. Verified 3,011 unique prompts, keyboard and touch controls, 375/1280, no-JS, A4 and all ten Practice snapshots. All 465 mappings and 22 local checksums matched. Local only.

### 2026-12-22 · Public lesson 9.1 · 0580 Sequences

- Opened Chapter 9 at `/lessons/0580/sequences`. Five strands cover C2.7/E2.7 from the 2025–27 SoW (table 9, row 8) and syllabus pp. 18 and 39. The 60-minute route selects 23 of 112 original checks, with 13 examples and nine models. Explore six growing designs, differences, fractional terms, combined rules and subscripts. Model rules can be revealed after trying a pattern. Sequence expression help uses n.
- Recalculated 72 numerical keys, 25 symbolic expressions and 15 selections. Checked 224 choice combinations, 127 SVG states and 192 independently counted diagrams. Webpack, TypeScript, ESLint, 162 native and seven Edge tests passed. Checked 3,123 unique prompts, six A4 readers, no-JS, keyboard, touch, 375/1280 and the earlier algebra input. Twelve Practice snapshots, 300 mappings and 22 local checksums matched. Local only.

### 2026-12-22 · Public lesson 9.2 · 0580 Rational and irrational numbers

- Added `/lessons/0580/rational-and-irrational-numbers` for C1.1/E1.1, C1.4/E1.4 and C1.5/E1.5. The recurring notation and conversion sections are marked Extended in line with syllabus pp. 13 and 33. Six labs, nine worked examples and 75 original checks include a 24-question timed route. Pupils can align recurring blocks, step through remainders, reduce denominators, vary gaps and test exact bounds.
- Independently checked 53 numerical keys, 312 choice subsets, 45,000 conversions and 133 SVG states. Webpack, TypeScript, lint, 170 native and eight Edge tests passed. Checked 3,198 unique prompts, touch, keyboard, 375/1280, A4, no-JS and existing 5.1/5.3 links. All six Practice snapshots, 443 mappings and 22 local checksums matched. Local only.

### 2026-12-22 · Public lesson 9.3 · 0580 Sets

- Added `/lessons/0580/sets` across five strands mapped to C1.2/E1.2 (SoW table 11, rows 2–3) and C1.1/E1.1. The 60-minute plan selects 24 of 147 checks. Fifteen examples and nine models cover lists, endpoints, inclusion, ordered pairs and Venn regions. Extended sections distinguish three-set diagrams, membership and subset notation. Survey models retain impossible counts for discussion.
- Recalculated 109 numerical answers. Checked 640 choice subsets, 227 SVG states, all region selections for 16 expressions and the rendered shading at 96 points. Webpack, TypeScript, ESLint, 170 native and six Edge tests passed. Verified 3,345 unique prompts, no-JS, touch, keyboard, 375/1280, A4, all eight Practice snapshots, 209 mappings and 22 checksums locally.

### 2026-12-22 · Public lesson 9.R · 0580 Sequences and sets review

- Added `/lessons/0580/sequences-and-sets-review` with 38 mixed tasks, 18 original exam-style problems, three exit checks, 24 interactive models and nine examples. The 60-minute selection covers 27 questions from C2.7/E2.7 and C1.1, C1.2, C1.4 with their Extended objectives. The chapter now has 393 checks.
- Matched 39 numerical and ten symbolic keys, all 144 subsets of ten choice questions and 107 SVG states. Webpack, TypeScript, lint, 183 native and five Edge tests passed. Verified 3,404 unique prompts, keyboard, touch, A4, no-JS, 375/1280, 26 Practice snapshots, 952 mappings and 22 checksums locally.

### 2026-12-22 · Public lesson 10.1 · 0580 Straight lines

- Added `/lessons/0580/straight-lines` across eight strands. The 60-minute plan selects 24 of 235 original checks with 17 worked examples. Eleven interactive grids link a table to its graph, compare slopes, isolate intercepts, build parallels and perpendiculars and measure segments. Mapped C3.1–3.3, C3.5–3.6 and E3.1–3.7 to SoW table 6 rows 2–6 and table 10 rows 3–4. Extended material includes two-point gradients, implicit equations, distance, midpoint and perpendicular bisectors.
- Independently verified 156 numeric, 48 algebraic and 31 selection answers, 424 choice subsets, 255 SVG states, 83,232 segments and 39,304 direction cases. Webpack, TypeScript, lint, 174 native and five Edge tests passed. Checked 3,639 unique prompts, keyboard, touch, 375/1280, A4, no-JS and all ten readers. All 20 Practice snapshots, 468 mappings and 22 local checksums matched. No publishing.

### 2026-12-22 · Public lesson 10.2 · 0580 Quadratic (and other) expressions

- Added `/lessons/0580/quadratic-and-other-expressions` for C2.2/E2.2 and E2.5 (SoW table 2 row 8 and table 5 row 2, syllabus pp. 17, 37–38). Six strands lead from two-bracket products to solving by factorisation. The 60-minute selection includes 29 of 186 original checks, with 15 examples and 12 models. New models include a rotatable cuboid, two area rearrangements, signed factor pairs and a graph with a movable probe.
- Verified 72 numerical, 99 algebraic and 15 selection answers independently, 240 subsets, 94 SVG states, 109,744 cuboids and 7,581 graph configurations. Webpack, TypeScript, ESLint, 181 native and five Edge tests passed. Checked 3,825 unique prompts, no-JS, keyboard, touch, A4 and 375/1280 px. Verified all 13 reader launches, 12 unchanged Practice snapshots, 658 mappings and 22 checksums locally.

### 2026-12-22 · Public lesson 10.R · 0580 Straight lines and quadratic equations review

- Added `/lessons/0580/lines-and-quadratics-review`. The full route has 33 mixed checks, seven original exam-style questions and three exit checks. The 60-minute plan selects 23 questions. Nine examples and 23 models connect the chapter’s C3/E3 objectives to C2.2/E2.2 and E2.5. The chapter now has 464 checks.
- Independently checked 27 numeric, 11 symbolic and five selection answers, 72 choice subsets and 89 SVG states. Webpack, TypeScript, ESLint, 186 native and five Edge tests passed. Verified 3,868 distinct prompts, no-JS, 375/1280, touch rotation, keyboard extremes and A4. The local checks matched 32 Practice snapshots, 1,126 mappings and 22 checksums.

### 2026-12-22 · Public lesson 11.1 · 0580 Pythagoras’ theorem

- Added `/lessons/0580/pythagoras-theorem` for C6.1/E6.1 and C4.1/E4.1 with E3.4 coordinate applications (SoW table 5 row 5, table 3 row 9, table 6 row 5). The 60-minute plan includes 26 of 54 original checks. Eight worked examples and eight models explore rotated triangles, the four-piece area proof, missing legs, the converse and exact squared heights.
- Verified 34 numerical keys, 20 selections, 192 choice subsets, 70 SVG states and 1,345 rendered dissections and triangles. Webpack, TypeScript, ESLint, 186 native and five Edge scenarios passed after correcting an out-of-range coordinate in the touch test. Checked 3,922 unique prompts, A4, 375/1280, keyboard, touch and no-JS. Four Practice snapshots, 1,017 mappings and 22 checksums matched locally.

### 2026-12-22 · Public lesson 11.2 · 0580 Understanding similar triangles

- Added `/lessons/0580/understanding-similar-triangles` for C4.4/E4.4 and C4.1/E4.1 (SoW table 9 row 3 and table 3 row 9). Seven worked examples and six interactive models connect angle matching, parallel lines and crossings to shadow and mirror measurements. The 60-minute plan selects 23 of 35 original checks.
- Independently checked 23 numerical answers, 12 selections, 136 choice subsets, 47 SVG states and 963 diagram cases. Webpack, TypeScript, ESLint, 183 native and five Edge scenarios passed. Verified 3,957 distinct prompts, 375/1280, A4, no-JS, touch and keyboard controls. Four Practice snapshots, 648 mappings and 22 checksums matched locally.

### 2026-12-22 · Public lesson 11.3 · 0580 Understanding similar shapes

- Added `/lessons/0580/understanding-similar-shapes` for C4.4/E4.4 (SoW table 9 row 3). Eight examples and eight models connect hinged frames, grid areas and borders to similar solids. Learners can rotate two parcels, stretch just one dimension, remove layers and separate a cone from a frustum. The 60-minute plan selects 29 of 72 original checks.
- Verified 59 numerical answers, 13 selections, 144 choice subsets, 86 SVG states and 1,080 rendered geometry cases. Webpack, TypeScript, ESLint, 185 native and five Edge tests passed. Checked 4,029 unique prompts, A4, no-JS, 375/1280, keyboard and touch rotation on all four solid models. Four Practice snapshots, 648 mappings and 22 checksums matched locally.

### 2026-12-22 · Public lesson 11.4 · 0580 Understanding congruence

- Added `/lessons/0580/understanding-congruence` for C4.1/E4.1. SoW table 3 row 9 and syllabus pages 21 and 45 identify triangle tests and proofs as enrichment. The lesson distinguishes these from the required vocabulary. Seven examples, six models and 49 original checks include tracing, cutting, folding and compass experiments. The timed route selects 27 checks for 60 minutes.
- Verified 22 numerical answers, 27 selections, 324 choice subsets, 51 SVG states and 1,264 geometry cases. Corrected the independent checker’s expected choice position at Q5. Webpack, TypeScript, ESLint, 187 native and five Edge tests passed. Checked 4,078 unique prompts, A4, no-JS, 375/1280, keyboard and touch. Four Practice snapshots, 648 mappings and 22 checksums matched locally.

### 2026-12-22 · Public lesson 11.R · 0580 Pythagoras and similarity review

- Added `/lessons/0580/pythagoras-and-similarity-review`. The 60-minute route selects 20 of 24 checks. Six examples and 17 models cover C4.1/E4.1, C4.4/E4.4, C6.1/E6.1 and linear equations in C2.5/E2.5. A rotatable cuboid shows both right triangles in true shape for E6.6 distances (SoW table 11 row 5). Chapter 11 now has 234 checks including three new exam-style review problems.
- Verified 20 numerical answers, four selections, 40 choice subsets, 58 SVG states and 832 3D projections. Webpack, TypeScript, ESLint, 193 native and five Edge tests passed. After an initial mobile timeout, the touch sequence passed with controls centred and four further direct taps passed after fresh loads. Checked 4,102 unique prompts, 375/1280, keyboard, no-JS and A4. Eight Practice snapshots, 1,197 mappings and 22 checksums matched locally.

### 2026-12-22 · Public lesson 12.1 · 0580 Different types of average

- Opened chapter 12 at `/lessons/0580/different-types-of-average` for C9.2/E9.2, C9.3/E9.3 and C9.4/E9.4 (SoW table 3 rows 5–7). Eight examples and eight models explore fair sharing, middle positions, categories, stem keys, extremes, transformations and missing or pooled observations. The 60-minute route selects 28 of 53 checks.
- Verified 42 numerical keys, 11 selections, 136 choice subsets, 65 SVG states and 1,951 plotted cases. Webpack, TypeScript, ESLint, 191 native and five Edge tests passed. Checked 4,155 unique prompts, no-JS, A4, touch, keyboard and 375/1280. Four Practice snapshots matched. The statistics adapter supplied the required chart draft for the read-only access checks, confirming 572 mappings and 22 local checksums.

### 2026-12-22 · Public lesson 12.2 · 0580 Making comparisons using averages and ranges

- Added `/lessons/0580/making-comparisons-using-averages-and-ranges` for C9.2/E9.2 and C9.3/E9.3 (SoW table 3 rows 5–6). Five examples and four interactive plots compare centres, spreads, the effect of one delayed observation and success rates with unequal sample sizes. The 60-minute plan selects 18 of 20 original checks.
- Verified 11 numerical answers, nine selections, 120 choice subsets, 24 SVG states and 960 rendered plot cases. Webpack, TypeScript, ESLint, 193 native and five Edge tests passed. Checked 4,175 distinct prompts, 375/1280, keyboard, touch, A4 and no-JS. Four Practice snapshots, 572 mappings and 22 checksums matched locally.

### 2026-12-22 · Public lesson 12.3 · 0580 Calculating averages and ranges for frequency data

- Added `/lessons/0580/calculating-averages-and-ranges-for-frequency-data` for C9.1/E9.1, C9.3/E9.3 and C9.4/E9.4 (SoW table 2 row 9 and table 3 rows 6–7). Seven examples and seven models show products, running ranks, a trial frequency, incoming records, two clubs and whole or split stems. The 60-minute plan selects 26 of 50 checks.
- Verified 43 numerical answers, seven selections, 88 choice subsets, 42 SVG states and 796 diagram cases after correcting Q33’s expected option position in the independent checker. Webpack, TypeScript, ESLint, 195 native and five Edge tests passed. Checked 4,225 distinct prompts, 375/1280, keyboard, touch, A4 and no-JS. Six Practice snapshots, 572 mappings and 22 checksums matched locally.

### 2026-12-22 · Public lesson 12.4 · 0580 Calculating averages and ranges for grouped continuous data

- Added `/lessons/0580/calculating-averages-and-ranges-for-grouped-continuous-data` for class membership (C9.1/E9.1) and grouped estimates and modal classes (E9.3, SoW table 2 row 9 and table 3 row 6). Five worked examples and five models test endpoints, midpoint estimates, hidden measurements, ranges and integer bands. The timed route selects 18 of 20 original questions.
- Verified 13 numeric answers, seven selections, 120 choice subsets, 24 SVG states and 1,420 diagram cases. Improved the readability of boundary labels and separated adjacent dots, then repeated Webpack, TypeScript and five Edge tests. ESLint and 197 native tests passed. Checked 4,245 unique prompts, 375/1280, touch, keyboard, A4 and no-JS. Four Practice snapshots, 572 mappings and 22 checksums matched locally.

### 2026-12-22 · Public lesson 12.5 · 0580 Percentiles and quartiles

- Added `/lessons/0580/percentiles-and-quartiles` for C9.2/E9.2 and E9.3 (SoW table 3 rows 5–6). Seven worked examples and six models explore ranks, stated conventions for odd samples, moving extremes, ties and comparisons. Nearest-rank percentiles are an investigation. Cumulative frequency curves follow in chapter 20. The 60-minute route selects 25 of 38 original questions.
- Verified 28 numerical answers, ten selections, 144 choice subsets, 41 SVG states and 1,009 rendered diagrams. Webpack, TypeScript, ESLint, 199 native and five Edge tests passed. Checked 4,283 distinct prompts, 375/1280, keyboard, touch, A4 and no-JS. Four Practice snapshots, 572 mappings and 22 checksums matched locally.

### 2026-12-22 · Public lesson 12.6 · 0580 Box-and-whisker plots

- Added `/lessons/0580/box-and-whisker-plots` for C9.2/E9.2 and E9.3 (SoW table 3 rows 5–6). Box plots are a visual aid for centre, spread and limitations. Seven examples and five models cover reading a ruler, constructing a plot, hidden observations, paired plots and target counts. The 60-minute route selects 22 of 34 original checks.
- Recalculated 22 numeric answers and checked 12 selections, 176 choice subsets, 35 SVG layouts and all 310 model states. Webpack, TypeScript, ESLint, 201 native and five Edge tests passed. Checked 4,317 distinct prompts, 375/1280, keyboard, touch, A4 and no-JS. Four Practice snapshots, 572 mappings and 22 checksums matched locally.

### 2026-12-22 · Public lesson 12.R · 0580 Averages and measures of spread review

- Added `/lessons/0580/averages-and-spread-review` with 20 review checks, seven original exam-style questions and three exits. The 60-minute route selects 23. Eight examples and 17 models include a new histogram builder for C9.1–C9.4/E9.1–E9.4 and E9.7 (SoW table 2 row 9, table 3 rows 5–7 and table 12 row 3). The seven lessons from 12.1 to 12.R contain 245 checks, 160 timed and 36 distinct models.
- Verified 24 numerical keys, six selections, 88 subsets, 61 SVG layouts and 3,993 histogram inputs. Across these seven lessons the checker rejected 253 altered entries and accepted 206 equivalent fractions. Webpack, TypeScript, ESLint, 203 native and five Edge tests passed. Checked 4,347 distinct prompts, touch, keyboard, 375/1280, A4 and no-JS. Twelve Practice snapshots, 572 mappings and 22 checksums matched locally.

### 2026-12-22 · Public lesson 12.S · 0580 Structured questions for Units 1–3

- Added `/lessons/0580/units-1-3-structured-questions` with 40 original linked questions, three exits, 22 timed selections, nine examples and 11 models. New experiments compare ordered draws and delayed pulses. Three rotating models connect areas, prisms and algebra. SoW tables 2, 3, 5, 8, 9 and 11 cover C1.1–1.2/E1.1–1.2, C2.2/E2.2, E2.4, C2.5/E2.5, C5.2/E5.2, C5.4/E5.4, C6.1/E6.1, E8.3 and C9.4/E9.4.
- Verified 38 numerical responses, five selections, 56 choice subsets, 59 SVG layouts and 1,920 sampling and pulse states. Webpack, TypeScript, ESLint, 247 native and five Edge tests passed. Checked 4,390 distinct prompts, three 3D touch rotations, keyboard, 375/1280, A4 and no-JS. Fourteen Practice snapshots, 342 mappings and 22 local checksums matched.

### 2026-12-22 · Public lesson 12.E · 0580 Exam-style questions for Units 1–3

- Added `/lessons/0580/units-1-3-exam-style-questions` with 18 original mixed problems and three exits, 18 timed, five examples and ten models. A new two-way table lets learners change the eligible group and event separately. C1.1/E1.1, E1.2, C2.4/E2.4, C2.7/E2.7 and C4.1/E4.1 follow SoW tables 2, 3, 8, 9 and 11. Conditional probability appears in SoW table 9 row 7 and separately as E8.4 on syllabus page 54.
- Verified 17 numerical keys, four selections, 56 choice subsets, 41 SVG layouts and 2,025 group and event variations. Webpack, TypeScript, ESLint, 237 native and five Edge tests passed. Checked 4,411 distinct prompts, touch, keyboard, 375/1280, A4 and no-JS. Ten Practice snapshots, 248 mappings and 22 checksums matched after using complete diagram inputs for the local probability check.

### 2026-12-22 · Public lesson 13.1 · 0580 Understanding units

- Opened Chapter 13 at `/lessons/0580/understanding-units` with 63 original checks, 25 selected for an hour, 11 worked examples and six models. A rotating grid distinguishes layers from individual cube sizes. Compare close readings, inspect powers of ten and use remainders. C5.1/E5.1, C5.4/E5.4 and C1.8/E1.8 follow SoW table 2 row 12, table 8 row 4 and table 9 row 2. Applications preview C1.10/E1.10, C1.15–1.16/E1.15–1.16 and C2.9/E2.9.
- Verified 54 numeric keys, nine selections, 152 subsets, 74 SVG layouts and 3,516 rendered cases including 1,000 stacks. Webpack, TypeScript, ESLint, 217 native and five Edge tests passed. Checked 4,474 distinct prompts, touch rotation, keyboard, 375/1280, A4 and no-JS. Ten Practice snapshots, 265 mappings and 22 checksums matched locally.

### 2026-12-22 · Public lesson 13.2 · 0580 Time

- Added `/lessons/0580/time` for C1.15/E1.15, C1.16/E1.16 and C1.12/E1.12 (SoW table 2 rows 6 and 11, table 6 row 8). Eight examples and six interactive models cover moving hands, dates, travel, wages, timetable choices and time zones. The 60-minute route selects 26 of 40 original checks.
- Verified 27 numerical keys, 13 selections, 208 choice subsets, 50 SVG layouts and 4,872 rendered states. Native coverage includes 14,400 dated intervals and 6,240 transfer scenarios. Webpack, TypeScript, ESLint, 221 native and five Edge tests passed. Checked 4,514 distinct prompts, touch, keyboard, 375/1280, A4 and no-JS. Fourteen Practice snapshots, 348 mappings and 22 local checksums matched.

### 2026-12-22 · Public lesson 13.3 · 0580 Upper and lower bounds

- Added `/lessons/0580/upper-and-lower-bounds` for C1.10/E1.10 (SoW table 10 row 5). Six models and 13 examples cover half-open intervals, counts, independent limits, tolerances and reliable digits. The 60-minute route selects 25 of 78 original checks. Applications include gradients, angles, Pythagoras, means and expected frequencies.
- Verified 58 numerical keys, 20 selections, 256 subsets, 89 SVG layouts and the plotted endpoints, integer counts, operation arrows and panel scales. Webpack, TypeScript, ESLint, 216 native and five Edge tests passed. Checked 4,592 distinct prompts, touch, keyboard, 375/1280, A4 and no-JS. Eight local Practice snapshots, 209 mappings and 22 checksums matched.

### 2026-12-22 · Public lesson 13.4 · 0580 Conversion graphs

- Added `/lessons/0580/conversion-graphs` for C2.9/E2.9 and C1.16/E1.16 (SoW table 7 row 7 and table 2 row 11). Five models and six worked examples cover tracing in both directions, exchange comparisons, shifted scales, drawing a graph and physical limits. The hourly plan selects 24 of 34 original checks. Time remains the first link for the shared reader.
- Verified 24 numerical keys, ten selections, 128 subsets, 42 SVG layouts and 585 plotted configurations. Webpack, TypeScript, ESLint, 223 native and five Edge tests passed. Checked 4,626 distinct prompts, touch, keyboard, 375/1280, A4 and no-JS. Six local Practice snapshots, 157 mappings and 22 checksums matched.

### 2026-12-22 · Public lesson 13.5 · 0580 More money

- Added `/lessons/0580/more-money` for C1.16/E1.16 (SoW table 2 row 11), applying ratios and rounding. Five models and five examples cover bills, pack sizes, exchange direction, fees and intermediate cash payments. The 60-minute plan selects 20 of 24 original checks.
- Verified 19 numerical answers, five selections, 80 subsets, 34 layouts, 450 rendered comparisons, 104,580 transfers and 27,761 fee scenarios. Webpack, TypeScript, ESLint, 222 native and seven Edge tests passed including the two shared interest-reader regressions. Checked 4,650 distinct prompts, touch, keyboard, 375/1280, A4 and no-JS. Four Practice snapshots, 149 mappings and 22 local checksums matched.

### 2026-12-22 · Public lesson 13.R · 0580 Understanding measurement review

- Added `/lessons/0580/understanding-measurement-review` with 26 original checks, 21 on the hourly route, seven examples and 11 interactive models including a rotatable block. The review brings together all five lessons and distinguishes Extended endpoint arguments. It follows the Chapter 13 references above.
- Verified 21 numerical keys, five selections, 64 subsets and 48 model layouts. Webpack, TypeScript, ESLint, 243 native and five Edge tests passed. Checked 4,676 distinct prompts, 375/1280, keyboard, touch rotation, A4 and no-JS. Fourteen Practice snapshots, 374 mappings and 22 checksums matched locally. Across all six Chapter 13 routes, the checks rejected 270 incorrect inputs and accepted 177 equivalent fractions.

### 2026-12-22 · Public lesson 14.1 · 0580 Simultaneous linear equations

- Opened Chapter 14 at `/lessons/0580/simultaneous-linear-equations` with 108 original tasks, 20 selected for an hour, 14 worked examples and six models. C2.5/E2.5 follows SoW table 5 row 2, supported by C3.2/E3.2, C2.10/E2.10 and C2.6/E2.6 (tables 6, 7 and 8). Token swaps lead to a shared grid, substitution, scaling and practical modelling. The original 6.2 and 10.1 reader links remain primary.
- Verified 81 numerical keys independently, 27 selections, 344 subsets, 108 layouts and 618 rendered states. Webpack, TypeScript, ESLint, 231 native and seven Edge tests passed including shared-reader regressions. Checked 4,784 distinct prompts, 375/1280, keyboard, touch, A4 and no-JS. Eight Practice snapshots, 170 mappings and 22 checksums matched locally.

### 2026-12-22 · Public lesson 14.2 · 0580 Linear inequalities

- Added `/lessons/0580/linear-inequalities` for C2.6/E2.6 (SoW table 8 row 8, syllabus pp. 18 and 39). Core and Extended learners interpret number lines. Extended work includes transformations, chains and practical decisions. Five models, ten examples and 63 original checks support a 23-question hourly route.
- Verified 21 numerical keys, 42 selections, 632 subsets, 73 layouts, 2,532 rendered number lines and 26,058 comparisons of proposed solutions. Webpack, TypeScript, ESLint, 230 native and five Edge tests passed. Checked 4,847 distinct prompts, 375/1280, keyboard, touch, A4 and no-JS. Eight Practice snapshots, 181 mappings and 22 checksums matched locally.

### 2026-12-22 · Public lesson 14.3 · 0580 Regions in a plane

- Added `/lessons/0580/regions-in-a-plane` for E2.6 objectives 3–4 (SoW table 8 row 8, syllabus p. 39). Five models shade unwanted sides and distinguish dashed from solid edges. The 60-minute route selects 23 of 37 original checks with six worked examples.
- Verified 15 numerical keys, 22 selections, 360 subsets, 45 layouts and 11,408 shading checks against rendered polygons, plus all boundary styles and lattice positions. Webpack, TypeScript, ESLint, 232 native and five Edge tests passed. Checked 4,884 distinct prompts, 375/1280, keyboard, touch, A4 and no-JS. Four local Practice snapshots, 88 mappings and 22 checksums matched.

### 2026-12-22 · Public lesson 14.4 · 0580 Linear programming · Optional enrichment

- Added `/lessons/0580/linear-programming` as optional enrichment. SoW table 8 row 8 and syllabus p. 39 explicitly exclude linear programming from 2025–2027 assessment. The lesson uses E2.6 as a prerequisite. Four worked examples and three interactive experiments compare continuous plans with integer choices. The 60-minute plan selects 14 of 15 original checks. The existing 14.3 link stays first.
- Verified 12 numerical keys, three selections, 48 subsets, 21 layouts and 1,550 rendered objective lines, vertex diagrams and lattice tables. Webpack, TypeScript, ESLint, 234 native and seven Edge tests passed including 14.3 and 11.1 regressions. Checked 4,899 distinct prompts, keyboard, touch, 375/1280, A4 and no-JS. Two Practice snapshots, 44 mappings and 22 local checksums matched.

### 2026-12-22 · Public lesson 14.5 · 0580 Completing the square

- Added `/lessons/0580/completing-the-square` for E2.2.5 and E2.5.6 with E1.18 surds (SoW table 2 row 8, table 5 rows 2 and 4, syllabus pp. 37–38). The 60-minute route selects 25 of 37 original checks with eight worked examples. Four interactive SVG models connect corner corrections to identities, turning points and roots. The original quadratic reader link stays first.
- Verified 32 typed answers, 80 subsets across five selections, 170 substitution checks, 5,973 square levels and 35,178 horizontal cuts. Webpack, TypeScript, ESLint, 241 native tests and five Edge tests passed. Checked 4,936 distinct prompts, 375/1280, touch, keyboard, A4 and no-JS. Four Practice snapshots, 91 mappings and 22 read-only checksums matched.

### 2026-12-22 · Public lesson 14.6 · 0580 Quadratic formula

- Added `/lessons/0580/quadratic-formula` for E2.5.6 and E1.18 (SoW table 5 rows 2 and 4, syllabus p. 38). Eleven worked examples and four experiments lead from signed coefficients to exact and rounded roots and real restrictions. The 60-minute plan selects 28 of 52 original checks. The builder now accepts fraction strings within unordered pairs. The assessment code and previous links are unchanged.
- Checked 48 typed answers, 64 selection subsets, 53,235 coefficient triples and 1,104 SVG component states. Improved the graph scale after mobile review and retested no crossing, tangency and two intersections. Webpack, TypeScript, ESLint, 240 native and five Edge scenarios passed, including 375/1280, touch and A4. Verified keyboard, no-JS, 4,988 unique prompts, two Practice snapshots, 50 mappings and 22 read-only checksums.

### 2026-12-22 · Public lesson 14.7 · 0580 Factorising quadratics with a leading coefficient other than 1

- Added `/lessons/0580/factorising-non-monic-quadratics` for E2.2.4 (SoW table 2 row 8, syllabus p. 37). The two parts cover cross-products, the ac method, common factors and substitution. Five interactive SVG models and ten worked examples support 53 original checks, 26 in the 60-minute plan. All three original reader links stay first.
- Verified 49 exact products against the prompts, 172 grid comparisons, 56,448 signed cross-product cases and 854 rendered states. Adjusted the diagram connectors and checked them again on mobile. Webpack, TypeScript, ESLint, 243 native and five Edge tests passed. Checked 5,041 unique prompts, 375/1280, touch, keyboard, A4, no-JS and equivalent factors. Six Practice snapshots, 123 mappings and 22 checksums matched.

### 2026-12-22 · Public lesson 14.8 · 0580 Algebraic fractions

- Added `/lessons/0580/algebraic-fractions` for E2.3 and E2.5.3 (SoW table 5 rows 1–2, syllabus pp. 37–38). Four parts with 125 original checks, 22 in the hour, 15 worked examples and nine SVG experiments cover cancellation, restrictions and all four operations. The new public answer option uses the existing exact reduced-fraction checker. The 6.2 and 14.1 links retain their order.
- Verified 119 reduced expressions independently with SymPy, 357 alternative inputs, 32 option subsets and 241 rendered states. Webpack, TypeScript, ESLint, 251 native and eight Edge scenarios passed. Checked all 5,166 prompts for duplicates, keyboard, touch, 375/1280, A4 and no-JS. Ten Practice snapshots, 250 mappings and 22 local checksums matched.

### 2026-12-22 · Public lesson 14.R · 0580 Chapter review

- Added `/lessons/0580/further-equations-and-inequalities-review` covering C2.5/E2.5, C2.6/E2.6, E2.2, E2.3 and E1.18 (SoW tables 2 row 8, 5 rows 1, 2 and 4, 8 row 8). The 39 original checks include 24 in the hour, with 12 worked examples and 26 interactive models. Four optional optimisation questions appear only in the full route.
- Verified balances, endpoints, roots, factorisations and resource limits independently. All 80 choice subsets and eight equivalent algebra pairs passed. Webpack, TypeScript, scoped lint, 255 native tests and five Edge scenarios passed, plus keyboard, no-JS, equivalent inputs, 375/1280, A4 and touch checks. All 5,205 prompts are distinct. All 16 Practice snapshots, 377 mappings and 22 checksums matched.

### 2026-12-22 · Public lesson 15.1 · 0580 Scale drawings

- Opened chapter 15 with `/lessons/0580/scale-drawings` for C4.3/E4.3 (SoW table 6 row 9) with C4.2/E4.2, C1.11/E1.11, C6.1/E6.1 and an E6.2 angle check (table 9 row 4). Two readers link to 24 original questions, 20 in the hour, eight examples and five SVG labs. Construct an orchard with two arcs, reflect it, compare sight lines and check a resized plan.
- Independent checks covered 13,547 triangle configurations, 360 reciprocal directions, all 16 option subsets, scales, areas and 726 rendered states. Webpack, TypeScript, lint, 259 native tests and five Edge scenarios passed. Reviewed 375/1280, themes, touch, keyboard, no-JS, A4 and all five lab switches with fresh page state per viewport. All 5,229 prompts are distinct. Four Practice snapshots, 118 mappings and 22 checksums matched.

### 2026-12-22 · Public lesson 15.2 · 0580 Bearings

- Added `/lessons/0580/bearings` for C4.3/E4.3 (SoW table 6 row 9) with C4.2/E4.2 and C6.1/E6.1. The existing geometry reader keeps Scale drawings first. Four SVG labs explore turns, reciprocal directions, a scaled station map and independent journeys. There are 23 original checks, 21 in the hour and seven worked examples.
- The new public bearing input checks leading zeros, order and optional degree signs. Replaced a sample matching Q1 with a neutral placeholder and added a regression. Validated every integer bearing, 25,920 route configurations, 843 SVG states and 5,252 distinct prompts. Webpack, TypeScript, ESLint, 263 native tests, six Edge scenarios and a 15.1 reader regression passed. Verified touch, keyboard, 375/1280, no-JS and A4. Two Practice snapshots, 45 mappings and 22 checksums matched.

### 2026-12-22 · Public lesson 15.3 · 0580 Understanding the tangent, cosine and sine ratios

- Added `/lessons/0580/right-triangle-ratios` covering C6.2/E6.2, C6.1/E6.1, E6.3 and unit-circle connections to E6.4 (SoW table 9 rows 4–6 and table 5 row 5). All seven parts share one 60-minute route with 30 selected checks, 199 original prompts in full, 15 examples and 11 SVG labs. The full route keeps two optional identity questions. The existing Pythagoras reader remains linked to 11.1.
- Verified all 100 rounded answers independently, exact ratios, reflected coordinates, every acute integer angle, 392 choice combinations and 1,140 rendered states. Adjusted a label and the endpoint descriptions after visual review. Webpack, TypeScript, lint, 268 native tests and five Edge scenarios passed, with focused rebuild and rechecks of the adjusted models. Verified 375/1280, keyboard, touch, A4, no-JS, 5,451 distinct prompts, six unchanged Practice snapshots, 177 mappings and 22 checksums.

### 2026-12-22 · Public lesson 15.4 · 0580 Solving problems using trigonometry

- Added `/lessons/0580/solving-problems-using-trigonometry` for C6.2/E6.2, C6.1/E6.1 and E6.6 (SoW table 9 row 4, table 5 row 5 and table 11 row 5). Two parts include 31 original checks, 23 timed, eight examples and nine labs. Learners can rotate a square pyramid, switch the section from midpoint to corner, unfold the right triangle, lift a bridge and split regular polygons.
- Verified distances, angles, areas by coordinates, 6,480 3D camera positions, 546 rendered states and all 16 choice combinations. Webpack, TypeScript, 272 native tests, six Edge scenarios and three reader regressions passed. Removed an unused calculation and confirmed identical markup for 200 eye heights and views. Scoped lint is clean. Checked 375/1280, drag, keyboard, touch, A4, no-JS, 5,482 distinct prompts, eight unchanged Practice snapshots, 217 mappings and 22 checksums.

### 2026-12-22 · Public lesson 15.5 · 0580 Sines, cosines and tangents of angles more than 90°

- Added `/lessons/0580/trigonometric-functions-beyond-90` for E6.4 and E6.3 (SoW table 9 rows 5–6). Three parts bring 60 original prompts, 27 in the hour, ten examples and four interactive SVG labs. Learners can project an angle, count crossings, follow periods and compare two levels. Questions 52–57 are optional and full-route only.
- Verified 5,409 graph configurations by root count and substitution, branch breaks, closed endpoints, rounded pairs in either order, 96 option subsets and 288 rendered states. Webpack, TypeScript, lint, 276 native tests and five Edge scenarios passed. Checked 375/1280, keyboard, touch, no-JS, A4 and 5,542 distinct prompts. All six Practice snapshots, 182 mappings and 22 checksums matched.

### 2026-12-22 · Public lesson 15.6 · 0580 The sine and cosine rules

- Added `/lessons/0580/sine-and-cosine-rules` for E6.5.1. Four ordered sections and exit cover opposite pairs, the ambiguous case, hinged and three-sided triangles, and bearings. 60 original checks, 26 timed in 60 minutes, four examples and five interactive models.
- Verified 57 numerical keys, 40 choice subsets, 7,160 circle intersections and 732 renders. 279 native tests, ESLint, isolated Webpack and five Edge checks passed, including 375/1280, touch, readers and A4. Checked keyboard, no JS and both themes. Six Practice snapshots, 180 mappings and 22 read-only checksums matched.

### 2026-12-22 · Public lesson 15.7 · 0580 Area of a triangle

- Added `/lessons/0580/area-of-a-triangle` for E6.5.2. 26 original questions, 21 in the 60-minute route, four examples and five models. The three new diagrams track an external altitude, two areas sharing a base and the four parts of crossing diagonals.
- Recomputed 24 numerical keys independently, tested 16 choice subsets, 945 diagram renders, 282 native tests, ESLint and the isolated Webpack build. Five Edge tests passed including 375/1280, touch, themes, A4 and reader links. Confirmed no-JS, keyboard, six Practice snapshots, 157 mappings and 22 read-only checksums.

### 2026-12-22 · Public lesson 15.8 · 0580 Trigonometry in three dimensions

- Added `/lessons/0580/trigonometry-in-three-dimensions` for E6.6, including the flagpole activity. 28 original questions with 23 timed, five examples and three rotatable 3D models. Switch planes on the cuboid, place a wire anchor and compare true shapes with pyramid sections.
- Checked all 23 numerical responses, 48 choice subsets, 256 orthogonal projections, 420 renders and 285 native tests. ESLint, isolated Webpack, five Edge tests, 375/1280 drag, keyboard rotation, no-JS, A4 and both themes passed. Six Practice snapshots, 158 mappings and 22 read-only checksums matched.

### 2026-12-22 · Public lesson 15.R · 0580 Chapter review

- Added `/lessons/0580/scale-drawings-bearings-and-trigonometry-review`. C/E4.3, C/E6.1–2 and E6.4–6.6. 25 summary checks, 23 applications, ten timed challenges and three exit questions. 27 selected for 60 minutes, 12 examples, 20 existing models and a Core route in notes.
- Verified 58 quantitative keys, 32 choice subsets, 288 native tests and ESLint. Split a long Q48 expression after a mobile finding. Rebuilt locally with Webpack and passed all five Edge checks, including 375/1280, A4, touch and themes. Checked keyboard and fallback. 16 Practice snapshots, 448 mappings and 22 read-only checksums matched.

### 2026-12-22 · Public lesson 16.1 · 0580 Introduction to bivariate data

- Opened Chapter 16 with `/lessons/0580/introduction-to-bivariate-data` for C9.5 / E9.5, SoW 11.4. 61 original checks, 27 timed, nine examples. Six illustrative data sets support cross plotting, sample size, manually positioned fit lines and estimates in both directions.
- Checked 35 quantitative keys, 216 answer subsets, 817 renders, 292 native tests, ESLint, isolated Webpack and five Edge tests. Verified 375/1280, drag and keyboard, paired data tables, no JS, themes, A4, horizontal and extrapolated readings. Two Practice snapshots, 50 mappings and 22 read-only checksums matched.

### 2026-12-22 · Public lesson 16.R · 0580 Chapter review

- Added `/lessons/0580/scatter-diagrams-and-correlation-review` for C9.5 / E9.5. Four new sample investigations, 21 original checks and four worked examples. The 60-minute route covers 20 checks. Comparing two lines is optional in the full route.
- Verified predictions, gaps and repeats, 80 choice subsets, 525 renders, 295 native tests and ESLint. Isolated Webpack and ten Edge tests passed for both Chapter 16 routes at 375/1280. Confirmed paired tables, keyboard, no JS, A4 and off-grid warnings. Two Practice snapshots, 50 mappings and 22 read-only checksums matched.

### 2026-12-22 · Public lesson 17.1 · 0580 Earning money

- Added `/lessons/0580/earning-money` in Chapter 17. C/E1.16, 1.12–14 and 9.3. 104 original questions, 28 selected for 60 minutes, 14 examples and 12 models including seven new payroll activities. Ten contracts recur across three comparisons. Five optional investigations are full-route only.
- Checked all 97 numerical keys, 56 choice subsets, 54,015 minute splits, 100,000 band increments, 314 renders and 299 native tests. ESLint, isolated Webpack and five Edge tests passed, including 375/1280, A4, touch and reader links. Checked keyboard, no JS and all pay controls. 12 Practice views, 317 mappings and 22 read-only checksums matched.

### 2026-12-22 · Public lesson 17.2 · 0580 Borrowing and investing money

- Added `/lessons/0580/borrowing-and-investing-money` for C/E1.13–14, C/E1.16 and E1.17. 93 original questions, 26 selected for 60 minutes, 12 examples, seven models including four new visual investigations.
- Verified 91 quantitative keys, 16 choice subsets, exact cents, 249 renders, 303 native tests and ESLint. Isolated Webpack and five Edge tests passed, including 375/1280, touch, A4, keyboard and no JS. Confirmed 14 Practice views, 344 mappings and 22 read-only checksums.

### 2026-12-22 · Public lesson 17.3 · 0580 Buying and selling

- Added `/lessons/0580/buying-and-selling` for C/E1.13, C/E1.14 and C/E1.16. The 49 original questions include 27 in 60 minutes. Eight worked examples and six models include new comparisons of reference prices, three trades and successive discounts.
- Recalculated all 46 numerical keys and checked 40 choice subsets, 108 renders, 306 native tests, ESLint and isolated Webpack. Five Edge tests passed plus keyboard and no-JS checks. Compared ten Practice views at 375 and 1280, 276 mappings and 22 read-only checksums.

### 2026-12-22 · Public lesson 17.R · 0580 Chapter review

- Added `/lessons/0580/managing-money-review` covering C/E1.12–14, C/E1.16 and E1.17. 37 original questions, 27 timed in 60 minutes, eight worked examples and 13 models for earnings, financing and trade.
- Recalculated all 36 quantitative answers and corrected a parcel invoice before commit. Checked all 16 choice subsets, 308 native tests, isolated Webpack, five Edge tests plus keyboard and no JS. Removing an unused constant left the exported deck identical and ESLint clean. Matched 14 Practice views, 322 mappings and 22 read-only checksums.

### 2026-12-22 · Public lesson 18.1 · 0580 Drawing quadratic graphs (the parabola)

- Added `/lessons/0580/drawing-quadratic-graphs` aligned with C/E2.9–11, C/E3.3 and E2.13. 73 original questions, 24 timed, 13 examples and ten models include six new SVG activities for plots, reflection, intercepts and clearance.
- Recalculated 65 numerical keys, tested 200 choice subsets and 212 layouts. All 311 native tests, ESLint, isolated Webpack and five Edge tests passed. Reviewed the arch and mirror at 1280/375, keyboard, A4 and no JS. Verified ten Practice views, 246 mappings and 22 read-only checksums.

### 2026-12-22 · Public lesson 18.2 · 0580 Drawing reciprocal graphs (the hyperbola)

- Added `/lessons/0580/drawing-reciprocal-graphs` for C/E2.9–10 and E2.11. 31 original questions, 24 selected in 60 minutes, six worked examples and four SVG models. Branches stay separate through sign changes and the zero input is excluded.
- Verified all 25 numerical answers, 96 choice subsets, 110 renders, 314 native tests, ESLint, isolated Webpack and five Edge tests. Additional checks covered the shifted asymptote, keyboard, 375/1280, touch, no JS and A4. Matched six Practice views, 144 mappings and 22 read-only checksums.

### 2026-12-22 · Public lesson 18.3 · 0580 Using graphs to solve quadratic equations

- Added `/lessons/0580/using-graphs-to-solve-quadratic-equations` for C/E2.10. 23 questions in a full 60-minute workshop, seven worked examples and four models including a sliding level and a check of the two half-step limits.
- Verified all 21 numeric keys, 32 choice subsets, 68 renders, 317 native tests, ESLint and isolated Webpack. Five Edge tests plus keyboard and no-JS checks passed. Matched six Practice views at 375/1280, 150 mappings and 22 read-only checksums.

### 2026-12-22 · Public lesson 18.4 · 0580 Using graphs to solve simultaneous linear and non-linear equations

- Added `/lessons/0580/using-graphs-to-solve-simultaneous-equations` for E2.10 and E2.5. 19 original questions in 60 minutes, five worked examples and two interactive SVG models with a shared coordinate probe.
- Verified 16 numerical keys, 48 choice subsets, 2052 line/curve configurations and 66 renders. Passed 319 native tests, ESLint, isolated Webpack and five Edge tests, plus keyboard and no JS. Checked four-field answers at 375/1280 and matched six Practice views, 150 mappings and 22 read-only checksums.

### 2026-12-22 · Public lesson 18.5 · 0580 Other non-linear graphs

- Added `/lessons/0580/other-non-linear-graphs` for E2.10, E2.11, E1.17 and Core recognition of lines and quadratics. The full lesson has 61 original questions, with 25 in 60 minutes, nine worked examples and eight models. Six new SVG investigations include a zoomed cubic, two reflections and temperature above ambient.
- Verified 56 quantitative keys, 128 choice subsets, 17,629 cubic configurations and 182 renders. Passed 323 native tests, ESLint, isolated Webpack and five Edge tests. Also checked visual scales, keyboard, no JS and A4. Matched 14 Practice views at 375/1280, 363 mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 18.6 · 0580 Finding the gradient of a curve

- Added `/lessons/0580/finding-the-gradient-of-a-curve` for E2.12 with C/E3.3 and C/E2.9. All 17 original questions fit the 60-minute route, with seven worked examples and four models. The three new SVG labs let learners pivot a line, shorten a chord and read rates in context.
- Checked all numerical answers, 32 selection subsets, centred slopes, reading triangles and 50 renders. Corrected the trolley tangent readings before the final build. Passed 326 native tests, ESLint, isolated Webpack, five Edge tests including A4 and touch, keyboard and no JS. Matched six Practice views at 375/1280, 154 mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 18.7 · 0580 Derived functions

- Added `/lessons/0580/derived-functions` for E2.12, E3.5 and E3.6 with a separate optional normal using E3.7. The 60-minute route selects 29 of 126 original questions, with 12 worked examples and seven models. Switch between function and derivative, compare tangents and explore an open 3D tray with its net.
- Checked numerical keys and 26 symbolic derivatives at nine inputs, all choice subsets, 299 tray settings, centred differences and 196 renders. Passed 329 native tests, ESLint, isolated Webpack and five Edge tests, including touch and A4. Checked keyboard, 3D drag and no JS. Matched 12 Practice views at 375/1280, 312 mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 18.R · 0580 Chapter review

- Added `/lessons/0580/curved-graphs-review` for C/E2.9–2.11 and E2.12. The review has 73 original prompts, 33 selected for 60 minutes, 12 worked examples and 19 models. The new labs compare four sketches and let learners read a tangent on different scales. Core sections are identified explicitly.
- Recalculated 64 quantitative answers, checked 144 choice combinations, 420 tangent configurations and 32 new lab renders. Passed 331 native tests, ESLint, isolated Webpack and five Edge tests with A4 and touch. Checked keyboard and no JS. Matched 18 Practice views at 375/1280, 462 mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 19.1 · 0580 Symmetry in two dimensions

- Opened Chapter 19 at `/lessons/0580/symmetry-in-two-dimensions` for C/E4.5 and C/E4.1. The route has 84 original questions, 36 timed, ten examples and eight models. Test candidate mirrors, unfold a punch on an equal-scale grid, rotate marked and unmarked outlines, and inspect a horizontal plane in 3D.
- Checked 21 outlines across 15,120 turns and reflections, 64 fold settings, all badge angles and 124 new renders. Passed 334 native tests, ESLint, isolated Webpack and five Edge tests with touch and A4. Verified keyboard and no JS. Matched six Practice views at 375/1280, 127 mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 19.2 · 0580 Symmetry in three dimensions

- Added `/lessons/0580/symmetry-in-three-dimensions` for E4.5. All 27 questions fit the 60-minute route with seven worked examples. Ten 3D solids have draggable views, actual plane sections, independent camera and rotation controls, and original outlines for comparison.
- Checked 810 sections, 14,400 axis and angle settings and 51 renders. Corrected the order of the horizontal face-centre axis of the cube. Passed 337 native tests, ESLint, isolated Webpack and five Edge tests with A4 and touch, plus keyboard, drag and no JS. Matched six Practice views at 375/1280, 126 mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 19.3 · 0580 Symmetry properties of circles

- Added `/lessons/0580/symmetry-properties-of-circles` for E4.8 with C/E4.1, C/E4.7 and C/E6.1. All 23 original questions, five worked examples and four SVG investigations fit the hour. Move parallel chords, recover a diameter from the rise and compare reflected tangent triangles.
- Recalculated 21 numerical keys, checked all choice subsets, 1,633 geometric settings and 61 SVG renders. Passed 339 native tests, ESLint, isolated Webpack and five Edge tests with A4 and touch. Verified keyboard and no JS. Matched six Practice views at 375/1280, 134 mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 19.4 · 0580 Angle relationships in circles

- Added `/lessons/0580/angle-relationships-in-circles` for C/E4.7, C/E4.6, C/E4.1, E4.4 and E4.8. The lesson has 62 questions, 30 timed, eight worked examples and eight models. Four new investigations cover arcs, cyclic quadrilaterals, similar triangles and the alternate segment. Kept 11.2 and 11.3 first in the similarity reader and extended its regression check.
- Checked 45 numerical keys, 272 choice combinations, 11,915 geometric configurations and 90 new SVG renders. All 342 native tests, ESLint, isolated Webpack and five Edge tests passed, including touch and A4. Verified keyboard and no JS. Matched eight Practice views at 375/1280, 173 mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 19.R · 0580 Chapter review

- Added `/lessons/0580/symmetry-review` for C/E4.5, C/E4.7 and E4.8 with C/E4.1, C/E4.6 and C/E6.1. The 60-minute route selects 35 of 52 questions. Twelve examples and 14 models include eight new square stamps, cell-by-cell reflections and turns, 3D axes and circle arguments.
- Checked 48 quantitative keys, 64 choice combinations, 64 stamp transformations and 17 renders. Passed 344 native tests, ESLint, isolated Webpack, five Edge tests, keyboard, no JS, A4 and touch. Rechecked the exact reader name for Circles after adding Angle relationships in circles. Matched 12 Practice views at 375/1280, 272 mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 20.1 · 0580 Histograms

- Added `/lessons/0580/histograms` with 62 original checks, 36 on the 60-minute route and ten examples. Core foundations C/E9.1–3 lead to E9.3 midpoint estimates and E9.7 density, equal and unequal bars and median estimates. Six models include touch drawing, boundary steps and adjustable area windows.
- Recomputed totals, estimates, extreme counts and all answer selections. Checked 105 SVG states, 347 native tests, ESLint, isolated Webpack, five Edge tests at 375/1280, pointer and keyboard edits, touch, A4 and no JS. Matched ten Practice views, 242 mappings and 22 read-only table checksums.

### 2026-12-23 · Public lesson 20.2 · 0580 Cumulative frequency

- Added `/lessons/0580/cumulative-frequency` with 62 original checks, 29 timed prompts in 60 minutes, eleven examples and seven models. Matched SoW E9.6 upper limits, cumulative totals, class recovery, medians, percentiles and IQR with E9.3 estimates and C/E9.2 interpretation. Students can plot a missing total, trace readings and switch unequal samples between counts and percentages.
- Independently checked interpolations, keys, all answer selections, flat intervals, inverse readings and percentage scaling. Passed 105 SVG states, 350 native tests, ESLint, isolated Webpack, five Edge tests at 375/1280, keyboard, pointer, touch, A4 and no JS. All twelve Practice views, 288 mappings and 22 read-only checksums matched.

### 2026-12-23 · Public lesson 20.R · 0580 Chapter review

- Added `/lessons/0580/histograms-and-frequency-distribution-review` with 33 original checks, 26 on the 60-minute route, seven examples and five models. Linked graphs, time windows and trial sectors cover E9.7, E9.6 and E9.3 alongside Core and Extended C/E9.1 and C/E9.4. All review tasks use newly authored data.
- Verified counts, areas, interpolated thresholds, percentages, angles and all option combinations. Passed 59 SVG states, 352 native tests, ESLint, isolated Webpack, five Edge tests at 375/1280, pointer, keyboard, touch, A4 and no JS. Ten Practice views, 238 mappings and 22 read-only checksums matched.

### 2026-12-23 · Public lesson 21.1 · 0580 Working with ratio

- Added `/lessons/0580/working-with-ratio` with 119 original questions, a 29-question hour, nineteen examples and seven models. SoW C/E1.11, C/E1.12, C/E4.3 and C/E5.1 support ratios in context, rates and unit conversions. Students can regroup strips, balance products, divide a total, test alloy purity and turn the dome and sphere for the C/E5.4 and E4.4 links.
- Recalculated keys independently and verified order, conversion factors, share sums, all choice subsets and 172 SVG states. Passed 355 native tests, ESLint, isolated Webpack, five Edge tests at 375/1280, keyboard controls, 3D drag, touch, A4 and no JS. Unchanged Practice across 14 views, 369 mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 21.2 · 0580 Ratio and scale

- Added `/lessons/0580/ratio-and-scale` with 49 original checks, a 32-question 60-minute route, ten examples and seven models. Matched SoW C/E4.3 scale drawings with C/E5.1, C/E1.11 and C/E5.2. Includes a turning dome, reversible scale comparison, direct versus tracked routes and adjustable wall thickness.
- Checked each key independently, both unit forms, map geometry and wall deductions. Passed 61 SVG states, 358 native tests, ESLint, isolated Webpack and five Edge tests at 375/1280 including A4 and touch, with separate keyboard and no-JS checks. Ten Practice views, 264 mappings and 22 read-only checksums matched.

### 2026-12-23 · Public lesson 21.3 · 0580 Rates

- Added `/lessons/0580/rates` with 33 original tasks, 30 on the 60-minute route, nine examples and six models for C/E1.12 and C/E1.15. Includes a distance triangle, flow balance, speed units and comparisons of moving versus elapsed averages.
- Recomputed every key and checked 60 SVG states. Resolved a model identifier collision with 15.3 before commit. All 362 native tests, ESLint, isolated Webpack and five Edge tests at 375/1280 passed, including touch, A4, keyboard and no-JS checks. Twelve Practice views, 283 mappings and 22 read-only checksums matched.

### 2026-12-23 · Public lesson 21.4 · 0580 Kinematic graphs

- Added `/lessons/0580/kinematic-graphs` with 77 original checks, 31 timed questions, fifteen examples and seven interactive models. C/E2.9 travel tables and graph construction lead to E2.9 gradient and speed–time area with C/E1.12 whole-trip averages. Includes missing-point drawing, signed gradients, vertical flight and linked speed and distance traces.
- Verified all trip vertices and distances, independent keys, selection combinations and 145 SVG states. Passed 365 native tests, ESLint, isolated Webpack, five Edge tests at 375/1280, keyboard and pointer plotting, touch, A4 and no JS. Matched twelve Practice views, 297 mappings and 22 read-only table checksums.

### 2026-12-23 · Public lesson 21.5 · 0580 Proportion

- Added `/lessons/0580/proportion` with 52 original checks, 30 timed questions, eleven examples and eight models. SoW C/E1.11, C/E1.12 and C/E2.9 link unit prices, fixed charges, conversion graphs, recipes and work shared by changing teams. Algebraic proportion is reserved for E2.8.
- Recomputed all answers and checked pack counts, recipe limits, conversion direction and fixed work. Passed 88 SVG states, 368 native tests, ESLint, isolated Webpack, five Edge tests at 375/1280, keyboard, pointer, touch, A4 and no JS. Fourteen Practice views, 338 mappings and 22 read-only checksums matched.

### 2026-12-23 · Public lesson 21.6 · 0580 Direct and inverse proportion in algebraic terms

- Added `/lessons/0580/direct-and-inverse-proportion` with 42 original tasks, 33 timed checks, ten examples and seven models. SoW E2.8 uses only the Extended label, with a separate C/E1.11 fixed-work connection. Activities fit ten variation laws, reverse inputs and test candidate predictions, domain limits and two-input changes.
- Recalculated constants and predictions independently. Verified zero exclusions, inverse operations and 92 SVG states. Passed 371 native tests, ESLint, isolated Webpack, five Edge tests at 375/1280, keyboard, touch, A4 and no JS. Matched twelve Practice views, 300 mappings and 22 read-only table checksums.

### 2026-12-23 · Public lesson 21.7 · 0580 Increasing and decreasing amounts by a given ratio

- Added `/lessons/0580/changing-amounts-by-ratio`. Both routes use all twelve original investigations with explicit discussion and experiment time, five examples and three models. C/E1.11 comparisons and changes use links to C/E1.13 percentages and C/E4.4 corresponding lengths.
- Checked all ratios, inverse operations, equal-term exceptions, diagonal alignment and 48 SVG states. Updated the similarity reader expectation to retain previous links and add 21.7. Passed 373 native tests, ESLint, isolated Webpack, five Edge tests at 375/1280, keyboard, touch, A4 and no JS. Eight Practice views, 206 mappings and 22 read-only checksums matched.

### 2026-12-23 · Public lesson 21.R · 0580 Chapter review

- Added `/lessons/0580/ratio-rate-and-proportion-review` with 46 original checks, 36 selected for one hour and ten examples across seventeen models. C/E1.11, C/E1.12, C/E4.3 and C/E2.9 lead to E2.8 and E2.9. Connected tasks cover festival allocations, timing a train and comparing two vehicles.
- Independently checked all keys and the maximum separation from successive areas. Passed 375 native tests, isolated Webpack, five Edge tests at 375/1280, keyboard, touch, A4 and no JS. Removed an unused constant and rechecked focused tests and ESLint. All sixteen Practice views, 419 mappings and 22 read-only checksums matched.

### 2026-12-23 · Public lesson 22.1 · 0580 Setting up equations to solve problems

- Added `/lessons/0580/setting-up-equations` with 67 original questions, worked solutions and a 60-minute route. C/E2.1 and C/E2.5 lead from the order of operations to comparisons. E2.5 and E2.10 extend to valid roots and restricted time windows. Explore rectangle boundaries, polygon diagonals, similar cuts, threshold graphs and a rotating open cylinder.
- Verified mathematical keys, self-checks, 377 native tests, ESLint, isolated Webpack and five Edge tests at 375 / 1280 px including touch, plus keyboard, A4 and no-JS access. Matched 10 Practice views, 241 mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 22.2 · 0580 Using and rearranging formulae

- Added `/lessons/0580/using-and-rearranging-formulae` with 85 original questions, worked solutions and a 60-minute route. C/E2.1 and C/E2.5 cover substitution and simple changes of subject. E2.5 distinguishes both signs from a principal root, factors out a repeated subject and checks denominators. The 20 models include a circle unit switch, equal coefficients and five rotating solids.
- Verified mathematical keys, self-checks, 379 native tests, ESLint, isolated Webpack and five Edge tests at 375 / 1280 px including touch, plus keyboard, A4 and no-JS access. Matched 10 Practice views, 248 mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 22.3 · 0580 Functions and function notation

- Added `/lessons/0580/functions-and-function-notation` with 173 original questions, worked solutions and a 60-minute route. E2.13 covers mapping notation, domain, range, composition and inverses, supported by E2.5 input equations and E2.3 quotient restrictions. Four new SVG tools trace exact signed and fractional inputs, interval images, swapped order and reflected branches.
- Verified mathematical keys, self-checks, 382 native tests, ESLint, isolated Webpack and five Edge tests at 375 / 1280 px including touch, plus keyboard, A4 and no-JS access. Matched 12 Practice views, 300 mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 22.R · 0580 Chapter review

- Added `/lessons/0580/more-equations-formulae-and-functions-review` with 53 original questions, worked solutions and a 60-minute route. C/E2.1, C/E2.5, E2.5, E2.13 and C/E2.6 link 20 summary checks, 17 exam-style prompts, 13 timed challenges and three exits. Fifteen interactive models support equations, signed roots, inverse branches and boundary tests.
- Verified mathematical keys, self-checks, 383 native tests, ESLint, isolated Webpack and five Edge tests at 375 / 1280 px including touch, plus keyboard, A4 and no-JS access. Matched 20 Practice views, 461 mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 23.1 · 0580 Simple plane transformations

- Added `/lessons/0580/simple-plane-transformations` with 113 original questions, worked solutions and a 60-minute route. C/E7.1, E7.1, C/E4.4 and E4.4 cover mirror lines, rotations, translations, positive enlargement and similarity. Six interactive tools include signed grid coordinates, ordered vertex tables, a room clearance test and a proportional photo resizer.
- Verified mathematical keys, self-checks, 385 native tests, ESLint, isolated Webpack and five Edge tests at 375 / 1280 px including touch, plus keyboard, A4 and no-JS access. Matched 12 Practice views, 313 mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 23.2 · 0580 Vectors

- Added `/lessons/0580/vectors` with 148 original questions, worked solutions and a 60-minute route. C/E7.1 provides the translation link. E7.2, E7.3 and E7.4 develop vector arithmetic, magnitude, position, internal division, midpoint and median proofs. Seven new interactive diagrams use an equal-scale grid.
- Verified mathematical keys, self-checks, 388 native tests, ESLint, isolated Webpack and five Edge tests at 375 / 1280 px including touch, plus keyboard, A4 and no-JS access. Matched 10 Practice views, 264 mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 23.3 · 0580 Further transformations

- Added `/lessons/0580/further-transformations` with 32 original questions, worked solutions and a 60-minute route. Extended E7.1 covers sloping reflections, general centres, signed enlargements and two-step moves. Three interactive figures show perpendicular construction, switching the factor sign and pausing or reversing a sequence.
- Verified mathematical keys, self-checks, 391 native tests, ESLint, isolated Webpack and five Edge tests at 375 / 1280 px including touch, plus keyboard, A4 and no-JS access. Matched 8 Practice views, 224 mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 23.R · 0580 Chapter review

- Added `/lessons/0580/vectors-and-transformations-review` with 59 original questions, worked solutions and a 60-minute route. C/E7.1, E7.1–4 and E4.4 link 19 summary checks, 29 exam-style problems, eight timed prompts and three exit questions. Fourteen interactive models support construction, displacement, area, magnitude and a shared-start proof.
- Verified mathematical keys, self-checks, 393 native tests, ESLint, isolated Webpack and five Edge tests at 375 / 1280 px including touch, plus keyboard, A4 and no-JS access. Matched 18 Practice views, 481 mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 24.1 · 0580 Using tree diagrams to show outcomes

- Added `/lessons/0580/using-tree-diagrams-to-show-outcomes` with 28 original questions, worked solutions and a 60-minute route. C/E8.3, C/E8.1, C/E8.2, C1.2 and E1.2 connect nine interactive models. New selectable tree paths and a matching ordered grid show why colour paths can have unequal probabilities. Forecasts and two- and three-set counts are checked separately.
- Verified mathematical keys, self-checks, 395 native tests, ESLint, isolated Webpack and five Edge tests at 375 / 1280 px including touch, plus keyboard, A4 and no-JS access. Matched 12 Practice views, 312 mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 24.2 · 0580 Calculating probability from tree diagrams

- Added `/lessons/0580/calculating-probability-from-tree-diagrams` with 26 original questions, worked solutions and a 60-minute route. C/E8.3 and C/E8.1 connect the independent forks of a tree with a selectable area diagram, including substitution of unequal branch weights, disjoint paths, replacement and complements.
- Verified mathematical keys, self-checks, 397 native tests, ESLint, isolated Webpack and five Edge tests at 375 / 1280 px including touch, plus keyboard, A4 and no-JS access. Matched 4 Practice views, 104 mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 24.3 · 0580 Calculating probability from Venn diagrams

- Added `/lessons/0580/calculating-probability-from-venn-diagrams` with 37 original questions, worked solutions and a 60-minute route. C/E8.3, C/E8.1 and C/E1.2 cover survey reconstruction, missing counts, complements and formal events. Extended E8.4 draws on the conditional probability activity in SoW table 9 row 7. Tested each SVG region against points inside and outside both circles.
- Verified mathematical keys, self-checks, 399 native tests, ESLint, isolated Webpack and five Edge tests at 375 / 1280 px including touch, plus keyboard, A4 and no-JS access. Matched 8 Practice views, 207 mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 24.4 · 0580 Conditional probability

- Added `/lessons/0580/conditional-probability` with 56 original questions, worked solutions and a 60-minute route. E8.4 and E8.3 follow the conditional probability work in the SoW combined events teaching pack. Learners compare the two directions of a condition, draw without replacement and trace unequal second forks. Independently enumerated ordered pairs and weighted paths.
- Verified mathematical keys, self-checks, 402 native tests, ESLint, isolated Webpack and five Edge tests at 375 / 1280 px including touch, plus keyboard, A4 and no-JS access. Matched 6 Practice views, 154 mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 24.R · 0580 Chapter review

- Added `/lessons/0580/probability-trees-venn-review` with 41 original questions, worked solutions and a 60-minute route. C/E8.1–3, E8.4 and C/E1.2 connect frequency estimates, independent trials, sampling without replacement, reverse conditions and set inclusion. Added a three-draw tree and a nested survey. Checked the eight paths by enumerating ordered triples.
- Verified mathematical keys, self-checks, 404 native tests, ESLint, isolated Webpack and five Edge tests at 375 / 1280 px including touch, plus keyboard, A4 and no-JS access. Matched 14 Practice views, 361 mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 24.S · 0580 Structured questions for Units 4–6

- Added `/lessons/0580/units-4-6-structured-questions` with 61 original questions, worked solutions and a 60-minute route. The 26-question hour and full sequence use 30 models across numerical bounds, spring laws, angles, inequalities, probability, ratios, rates, transformations, journeys and algebra. Checked the SoW objectives in tables 2, 3 and 5–10. Verified the four new interactive diagrams at both viewport widths, including extreme inputs.
- Verified mathematical keys, self-checks, 407 native tests, ESLint, isolated Webpack and five Edge tests at 375 / 1280 px including touch, plus keyboard, A4 and no-JS access. Matched 30 Practice views, 776 mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 1.1 · 0862 Stage 7 Adding and subtracting integers

- Added `/lessons/0862/stage-7` with 67 original questions, worked explanations and a 60-minute route. Opened the Stage 7 book using the shared player with separate contents, theme and saved positions. SoW table 7 row 2 covers 7Ni.01, TWM.01 and TWM.02. Revisits 7Ni.04 and 7Ni.06 at the start. Learners reverse signed moves, compare thermometer readings and rebuild addition pyramids. Three 0580 player regression tests passed.
- Checked independent answers and self-checks, 410 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 88 task-version mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 1.2 · 0862 Stage 7 Multiplying and dividing integers

- Added `/lessons/0862/stage-7/multiplying-and-dividing-integers` with 51 original questions, worked explanations and a 60-minute route. Stage 7 SoW table 7 rows 3–4 (7Ni.02 and 7Ni.03). The 28-question timed route links signed steps, inverse operations, estimates and brackets. A full 48-position sequence plus three exit checks uses seven models including new jump, inverse, division wheel and product square labs.
- Checked independent answers and self-checks, 412 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 132 task-version mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 1.3 · 0862 Stage 7 Lowest common multiples

- Added `/lessons/0862/stage-7/lowest-common-multiples` with 27 original questions, worked explanations and a 60-minute route. Stage 7 SoW table 9 row 3, LCM part of 7Ni.04. The 21-question timed route uses ordered lists, a shared hundred board and a three-signal trace to compare first and later matches. Verified all board markers and three-period combinations.
- Checked independent answers and self-checks, 414 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 44 task-version mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 1.4 · 0862 Stage 7 Highest common factors

- Added `/lessons/0862/stage-7/highest-common-factors` with 48 original questions, worked explanations and a 60-minute route. Stage 7 SoW table 9 row 3 (7Ni.04) and a fraction application of 7Nf.04 (table 31 row 2). Nine examples and eight models connect complete factor pairs with cutting, equal groups, fraction reduction and exhaustive searches. Checked all pairs of positive inputs below 100.
- Checked independent answers and self-checks, 416 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 142 task-version mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 1.5 · 0862 Stage 7 Tests for divisibility

- Added `/lessons/0862/stage-7/tests-for-divisibility` with 58 original questions, worked explanations and a 60-minute route. Stage 7 SoW table 9 row 2 (7Ni.05, TWM.07 and TWM.08). Pupils compare quick tests with division, change one digit, find counterexamples and repair rules. Exhaustively tested every three-digit slot and the quick tests for 101–9999.
- Checked independent answers and self-checks, 418 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 44 task-version mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 1.6 · 0862 Stage 7 Square roots and cube roots

- Added `/lessons/0862/stage-7/square-roots-and-cube-roots` with 72 original questions, worked explanations and a 60-minute route. Stage 7 SoW table 9 row 4 (7Ni.06, TWM.04), with 7Ni.02 and 7Ni.04 revisited. The full sequence includes 69 positions and three exit tasks, a rotatable block and folding net, root bounds, power gaps and cube-sum borders. Verified actual touch drags on both solids at both widths.
- Checked independent answers and self-checks, 421 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 88 task-version mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 1.R · 0862 Stage 7 Integers · Check your progress

- Added `/lessons/0862/stage-7/integers-review` with 22 original questions, worked explanations and a 60-minute route. The 19-position review and three exit tasks cover 7Ni.01–06 and TWM.01, .02, .04, .07 and .08 (SoW tables 7 and 9). The route uses 16 chapter models. Verified mixed navigation, all three related readers and touch rotation of both cube tasks.
- Checked independent answers and self-checks, 423 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 176 task-version mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 1.P · 0862 Stage 7 Project 1 · Mixed-up properties

- Added `/lessons/0862/stage-7/mixed-up-properties` with 8 original questions, worked explanations and a 60-minute route. Five project tasks and three exit checks revisit 7Ni.04–06 and TWM.04, .07 and .08 (SoW table 9). The 3 × 3 matching board has one solution. Replacing a pair as in the exit task gives exactly two. Independently enumerated both and traversed all eight Chapter 1 routes at both widths.
- Checked independent answers and self-checks, 425 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 88 task-version mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 2.1 · 0862 Stage 7 Constructing expressions

- Added `/lessons/0862/stage-7/constructing-expressions` with 77 original questions, worked explanations and a 60-minute route. Includes all 26 chapter warm-up positions followed by 48 expression tasks and three exits. Aligned with 7Ae.01, .02 and .04, warm-up .06 and TWM.02, .05, .06, .07 (SoW tables 12, 14, 16). Verified equivalent expressions, rejected order errors, all triangle settings and comparison bars.
- Checked independent answers and self-checks, 428 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 169 task-version mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 2.2 · 0862 Stage 7 Using expressions and formulae

- Added `/lessons/0862/stage-7/using-expressions-and-formulae` with 54 original questions, worked explanations and a 60-minute route. Stage 7 SoW table 12 row 3 and table 14 row 3 (7Ae.02, 7Ae.05, TWM.07). A 34-question route includes consistent time and money units, a receipt in cents or dollars, an area grid, a missing-input model and checks on equivalent expressions.
- Checked independent answers and self-checks, 431 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 44 task-version mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 2.3 · 0862 Stage 7 Collecting like terms

- Added `/lessons/0862/stage-7/collecting-like-terms` with 71 original questions, worked explanations and a 60-minute route. 7Ae.02–03 and TWM.07, SoW table 12 row 3. Signed terms, reordered products, algebra walls and fraction strips follow the five-part sequence. Checked exact equivalence, rejection of unfinished integer sums, all signed strip combinations and reverse wall sums.
- Checked independent answers and self-checks, 434 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 88 task-version mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 2.4 · 0862 Stage 7 Expanding brackets

- Added `/lessons/0862/stage-7/expanding-brackets` with 59 original questions, worked explanations and a 60-minute route. SoW table 12 row 3 covers 7Ae.02–03 and TWM.07. Pupils follow both products in a signed multiplication box, challenge a proposed expansion with trial inputs and explain the changing top angle of an isosceles triangle.
- Checked independent answers and self-checks, 437 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 88 task-version mappings and 22 read-only checksums.

### 2026-12-23 · Public lesson 2.5 · 0862 Stage 7 Constructing and solving equations

- Added `/lessons/0862/stage-7/constructing-and-solving-equations` with 63 original questions, worked explanations and a 60-minute route. SoW 16/2 covers 7Ae.06 with 7Ae.01–02 and TWM.02 in the fixed-perimeter investigation (12/2). Pupils use balances, a measured row, adjustable equal sides and nine card pairs. A regression check protects the separate factor-pair model in 1.4.
- Checked independent answers and self-checks, 441 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 169 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 2.6 · 0862 Stage 7 Inequalities

- Added `/lessons/0862/stage-7/inequalities` with 54 original questions, worked explanations and a 60-minute route. SoW table 16 rows 3–4 cover 7Ae.07 and its comparison with 7Ae.06. A movable trial point, two scales, a walk to the first three integers and a point-versus-ray comparison distinguish excluded values from the arrow direction.
- Checked independent answers and self-checks, 443 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 81 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 2.R · 0862 Stage 7 Expressions, formulae and equations · Check your progress

- Added `/lessons/0862/stage-7/expressions-review` with 29 original questions, worked explanations and a 60-minute route. Chapter 2 review covers 7Ae.01–07 with TWM.02 and TWM.07 (SoW 12/2–3, 14/2–3 and 16/2–4). Fourteen models support comparisons of operations, explanations of missing products and a fixed-perimeter generalisation. Traversed all seven Chapter 2 links at both widths.
- Checked independent answers and self-checks, 445 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 169 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 3.1 · 0862 Stage 7 Multiplying and dividing by powers of 10

- Added `/lessons/0862/stage-7/powers-of-ten` with 122 original questions, worked explanations and a 60-minute route. SoW table 5 rows 2–3 cover 7Np.01 and a 7Np.02 warm-up. A fixed decimal separator, three-level scaling wall, power builder, division sequence and four metric units let learners test place shifts and reverse them. Exact integer checks cover all metric routes.
- Checked independent answers and self-checks, 448 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 88 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 3.2 · 0862 Stage 7 Rounding

- Added `/lessons/0862/stage-7/rounding` with 47 original questions, worked explanations and a 60-minute route. SoW table 5 row 3 covers 7Np.02. Pupils compare midpoint readings, test the two ends of a rounding range, round exact quotients and split a bill in cents. Checks cover carried nines, written zeros and the difference between equal rounded payments and an exact total.
- Checked independent answers and self-checks, 451 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 88 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 3.R · 0862 Stage 7 Place value and rounding · Check your progress

- Added `/lessons/0862/stage-7/place-value-review` with 20 original questions, worked explanations and a 60-minute route. Reviewed both 7Np objectives from SoW table 5 rows 2–3. Pupils combine exact scaling, conversion, precision and a time report using nine models. Checked all three Chapter 3 links at both widths.
- Checked independent answers and self-checks, 453 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 88 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 4.1 · 0862 Stage 7 Ordering decimals

- Added `/lessons/0862/stage-7/ordering-decimals` with 75 original questions, worked explanations and a 60-minute route. Covered 7Nf.01 and .06 (SoW 29/3) with 7Nf.07–08 arithmetic warm-ups (31/3–5). Learners locate the first different column, replace a digit, compare common units and mark thousandths between endpoints. Included a hundred square, all four comparison signs and mixed representations.
- Checked independent answers and self-checks, 456 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 226 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 4.2 · 0862 Stage 7 Adding and subtracting decimals

- Added `/lessons/0862/stage-7/adding-and-subtracting-decimals` with 54 original questions, worked explanations and a 60-minute route. SoW 31/3 covers 7Nf.07. Pupils estimate first, adjust a near-integer jump, use aligned columns, compare the sum and gap of two bars and predict a signed journey through zero. Independent tests cover both operations with either sign.
- Checked independent answers and self-checks, 459 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 102 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 4.3 · 0862 Stage 7 Multiplying decimals

- Added `/lessons/0862/stage-7/multiplying-decimals` with 39 original questions, worked explanations and a 60-minute route. SoW 31/4, multiplication strand of 7Nf.08. Pairs link whole-number and decimal products, reveal a grid cell by cell and check a workshop order. Exact unit checks cover every supported multiplier and spare-kit count.
- Checked independent answers and self-checks, 462 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 102 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 4.4 · 0862 Stage 7 Dividing decimals

- Added `/lessons/0862/stage-7/dividing-decimals` with 49 original questions, worked explanations and a 60-minute route. Completed the division strand of 7Nf.08 (SoW 31/4). A stepped short division diagram, inverse check, multiple table and five-die activity cover remainders, internal zeros and rounding. Tested all 7776 ordered dice outcomes and every supported divisor.
- Checked independent answers and self-checks, 465 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 102 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 4.5 · 0862 Stage 7 Making decimal calculations easier

- Added `/lessons/0862/stage-7/making-decimal-calculations-easier` with 42 original questions, worked explanations and a 60-minute route. SoW 27/5 and 31/2–5 cover 7Nf.04, .07–08 and TWM.07. Pupils critique operations on factors and divisors, compare partial products and calculate a sports festival paint order. Tested all 336 orders in the lab for cost and coverage.
- Checked independent answers and self-checks, 468 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 200 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 4.R · 0862 Stage 7 Decimals · Check your progress

- Added `/lessons/0862/stage-7/decimals-review` with 22 original questions, worked explanations and a 60-minute route. Reviewed 7Nf.01, .04, .06–08 and TWM.07 (SoW 27/5, 29/3, 31/2–5). Learners use eleven models to justify decimal ordering, arithmetic and simplifications, including the distinction between product and division rules. Traversed all six chapter links at both widths.
- Checked independent answers and self-checks, 470 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 324 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 5.1 · 0862 Stage 7 A sum of 360°

- Added `/lessons/0862/stage-7/a-sum-of-360-degrees` with 56 original questions, worked explanations and a 60-minute route. Covered 7Gg.11–12 and drawing links to .14 with TWM.03–04 (SoW 26/3–4). Learners slide a ray, gather four corners, explain a diagonal proof including a dart, and compare all six joins of matching triangles. Checked 111 SVG renders including boundary settings.
- Checked independent answers and self-checks, 473 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 192 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 5.2 · 0862 Stage 7 Intersecting lines

- Added `/lessons/0862/stage-7/intersecting-lines` with 33 original questions, worked explanations and a 60-minute route. Used SoW 26/2–4 for 7Gg.13–14 with .11–12, TWM.03–04. Learners predict and justify 24 angles at six crossings, change a transversal, test limiting positions and fit rhombi at a point. Checked 38 new SVG renders.
- Checked independent answers and self-checks, 475 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 192 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 5.3 · 0862 Stage 7 Drawing lines and quadrilaterals

- Added `/lessons/0862/stage-7/drawing-lines-and-quadrilaterals` with 36 original questions, worked explanations and a 60-minute route. Covered 7Gg.14, .13 and .11 and TWM.03–04 (SoW 17/15, 26/2–4). Learners slide a set square, build a quadrilateral, compare rounded lengths and test whether measurements determine a unique shape. Checked 47 new SVG renders and all 39,015 frame measurements.
- Checked independent answers and self-checks, 477 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 192 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 5.R · 0862 Stage 7 Angles and constructions · Check your progress

- Added `/lessons/0862/stage-7/angles-and-constructions-review` with 10 original questions, worked explanations and a 60-minute route. Reviewed 7Gg.11–14 and TWM.03–04 (SoW 26/2–4) through a missing pair of angle marks, a measured sign and a network with a moving transversal. Verified that the set square aligns with the edited position of P across the two routes.
- Checked independent answers and self-checks, 479 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 192 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 5.P · 0862 Stage 7 Project 2 · Clock rectangles

- Added `/lessons/0862/stage-7/clock-rectangles` with 16 original questions, worked explanations and a 60-minute route. Investigated 7Gg.11, .13–14 and supporting .03 with TWM.03–05 (SoW 26/2–4 and 20/2). Learners test marks on a dial and count unordered diameter pairs. Compared against 53,130 coordinate constructions on dials of 4–24 marks, checked 46 SVG renders and followed all five chapter links at both widths.
- Checked independent answers and self-checks, 481 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 192 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 6.1 · 0862 Stage 7 Conducting an investigation

- Added `/lessons/0862/stage-7/conducting-an-investigation` with 56 original questions, worked explanations and a 60-minute route. Mapped 7Ss.01, .03–05 and TWM.05–06 to SoW 55/2–6, 57/2–3,5 and 61/2. Learners sort recording cards, try survey boundaries, compare estimates and test predictions against a trial log. Checked 81 SVG renders, all pilot prefixes and threshold inclusions.
- Checked independent answers and self-checks, 484 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 208 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 6.2 · 0862 Stage 7 Taking a sample

- Added `/lessons/0862/stage-7/taking-a-sample` with 48 original questions, worked explanations and a 60-minute route. Aligned 7Ss.01–05 and TWM.05–08 to SoW 57/2–5, 59/2–4 and 61/2. Learners critique selection, compare repeated draws, sample pages and improve a timed survey. Checked all 30 shuffle sequences, four die trials and 68 SVG renders.
- Checked independent answers and self-checks, 487 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 208 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 6.R · 0862 Stage 7 Collecting data · Check your progress

- Added `/lessons/0862/stage-7/collecting-data-review` with 17 original questions, worked explanations and a 60-minute route. Reviewed 7Ss.01–05 and TWM.05–08 (SoW 57/2–5, 59/2–4, 61/2) through a sports trial, a rating table and a gym survey. Verified all three chapter links at both widths.
- Checked independent answers and self-checks, 489 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 208 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 7.1 · 0862 Stage 7 Ordering fractions

- Added `/lessons/0862/stage-7/ordering-fractions` with 58 original questions, worked explanations and a 60-minute route. Aligned 7Nf.01 and .06 with 29/3, and warm-up links to .02 and .04 with TWM.04 and .07 at 33/2–3. Added route markers, fraction sorting and long division with recurring digits as enrichment. Verified 61 SVG renders and independently compared exact rounding and truncation.
- Checked independent answers and self-checks, 492 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 222 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 7.2 · 0862 Stage 7 Adding mixed numbers

- Added `/lessons/0862/stage-7/adding-mixed-numbers` with 29 original questions, worked explanations and a 60-minute route. Covered 7Nf.02 and .04 with TWM.04 and .07 (SoW 33/2–3). Learners regroup strips, walk perimeters, check board lengths and defend an unattainable bound. Verified every pair of positive proper fractional parts with denominators to 12, plus 70 SVG renders.
- Checked independent answers and self-checks, 494 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 98 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 7.3 · 0862 Stage 7 Multiplying fractions

- Added `/lessons/0862/stage-7/multiplying-fractions` with 38 original questions, worked explanations and a 60-minute route. Covered 7Nf.03–04 and TWM.07 (SoW 33/3) with overlap grids, cancellation, changing group sizes and disjoint areas. Verified product bounds for denominators through 25, rejected non-reduced answers where required and checked 53 SVG renders.
- Checked independent answers and self-checks, 496 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 98 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 7.4 · 0862 Stage 7 Dividing fractions

- Added `/lessons/0862/stage-7/dividing-fractions` with 31 original questions, worked explanations and a 60-minute route. Compared common units, scaling and reciprocals for 7Nf.03–04 and TWM.07 (SoW 33/3). Learners use a hundred square to interpret a remainder and move across one on a quotient scale. Checked all 10,000 cell and group-size pairs, inverse multiplication and 55 SVG renders.
- Checked independent answers and self-checks, 498 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 98 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 7.5 · 0862 Stage 7 Making fraction calculations easier

- Added `/lessons/0862/stage-7/making-fraction-calculations-easier` with 49 original questions, worked explanations and a 60-minute route. Mapped 7Nf.04 and TWM.07 to SoW 31/2 and 33/3. Learners compare factor paths, count omitted parts, regroup copies and diagnose bracket errors. Verified both orders of the divisions and 76 SVG renders.
- Checked independent answers and self-checks, 500 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 98 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 7.R · 0862 Stage 7 Fractions · Check your progress

- Added `/lessons/0862/stage-7/fractions-review` with 16 original questions, worked explanations and a 60-minute route. The review brings together 7Nf.06, 7Nf.02–04, TWM.04 and .07 (SoW 29/3, 31/2 and 33/2–3). Learners defend close comparisons, question an estimate and interpret a fractional scoop using 11 familiar activities.
- Checked independent answers and self-checks, 502 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 222 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 7.P · 0862 Stage 7 Project 3 · Fraction averages

- Added `/lessons/0862/stage-7/fraction-averages` with 9 original questions, worked explanations and a 60-minute route. Aligned to 7Nf.06, 7Nf.02, TWM.04 and linked 7Ss.04 (SoW 29/3, 33/2, 59/2). Explored fixed averages and varying range using fractional robot times. Checked 4,000 frequency distributions, 33 SVG renders and all seven Chapter 7 routes at both widths.
- Checked independent answers and self-checks, 505 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 318 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 8.1 · 0862 Stage 7 Identifying the symmetry of 2D shapes

- Added `/lessons/0862/stage-7/identifying-the-symmetry-of-2d-shapes` with 33 original questions, worked explanations and a 60-minute route. SoW 19/4 (7Gg.10) covers the five-tip star, constructions with specified symmetry and why the minimum order is one. Validated all 512 mosaics against eight independent permutations, 21 outlines and 46 SVG renders.
- Checked independent answers and self-checks, 508 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 100 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 8.2 · 0862 Stage 7 Circles and polygons

- Added `/lessons/0862/stage-7/circles-and-polygons` with 22 original questions, worked explanations and a 60-minute route. SoW 20/2 covers 7Gg.03, 7Gg.01 and TWM.05. Learners label all six circle parts and sketch three regular polygons. Checked 30 SVG renders, closed chord routes and all parallel side counts from 3 to 12 sides.
- Checked independent answers and self-checks, 510 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 200 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 8.3 · 0862 Stage 7 Recognising congruent shapes

- Added `/lessons/0862/stage-7/recognising-congruent-shapes` with 19 original questions, worked explanations and a 60-minute route. SoW 19/2–3 (7Gg.02, TWM.05) uses tracing, three comparisons with a square and matching vertices under reflections. Checked turns, flips, angle and length invariants, plus 37 SVG renders.
- Checked independent answers and self-checks, 512 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 100 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 8.4 · 0862 Stage 7 3D shapes

- Added `/lessons/0862/stage-7/three-dimensional-shapes` with 28 original questions, worked explanations and a 60-minute route. SoW 24/4 covers 7Gg.06 and .08 here. Fold a net, turn solids and draw front, right and top views. Checked all 15,625 block settings, 48 SVG renders, mobile projections and touch rotation of nine models at both widths.
- Checked independent answers and self-checks, 515 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 202 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 8.R · 0862 Stage 7 Shapes and symmetry · Check your progress

- Added `/lessons/0862/stage-7/shapes-and-symmetry-review` with 8 original questions, worked explanations and a 60-minute route. A museum design brief reviews 7Gg.10, .01, .02, .06, .08 and TWM.05 (SoW 19/2–4, 20/2 and 24/4). Verified all five Chapter 8 routes and touch rotation of the prism, block stacks and viewing model at both widths.
- Checked independent answers and self-checks, 517 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 8 Practice views, 402 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 9.1 · 0862 Stage 7 Generating sequences (1)

- Added `/lessons/0862/stage-7/generating-sequences-one` with 74 original questions, worked explanations and a 60-minute route. SoW 43/2 (7As.01, TWM.01 and .03). Includes the 32 opening positions, 39 main tasks and three exits. Tested 100 starting pairs, rule comparisons, stopping conditions and 117 SVG renders.
- Checked independent answers and self-checks, 520 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 112 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 9.2 · 0862 Stage 7 Generating sequences (2)

- Added `/lessons/0862/stage-7/generating-sequences-two` with 31 original questions, worked explanations and a 60-minute route. SoW 41/2 and 43/2 (7As.01, TWM.01 and .03) applied to growing spatial patterns. Verified 67 SVG renders, all frame dimensions and every supply of 4–61 sticks for whole diamonds.
- Checked independent answers and self-checks, 523 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 112 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 9.3 · 0862 Stage 7 Using the nth term

- Added `/lessons/0862/stage-7/using-the-nth-term` with 41 original questions, worked explanations and a 60-minute route. SoW 43/3 (7As.02) covers multiples, shifted sequences, and why doubling the position differs from doubling a previous term. Checked equivalent algebraic inputs, all 14,043 rule and target combinations and 66 SVG renders.
- Checked independent answers and self-checks, 526 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 112 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 9.4 · 0862 Stage 7 Representing simple functions

- Added `/lessons/0862/stage-7/representing-simple-functions` with 31 original questions, worked explanations and a 60-minute route. SoW 45/2–3 (7As.03, .04, TWM.02 and .03). Learners trace arrows, exchange three-step machines and compare donation rules. Verified inverse steps for 76,250 settings, 12,710 paired offers and 63 SVG renders.
- Checked independent answers and self-checks, 529 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 88 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 9.R · 0862 Stage 7 Sequences and functions · Check your progress

- Added `/lessons/0862/stage-7/sequences-and-functions-review` with 19 original questions, worked explanations and a 60-minute route. SoW 43/2–3 and 45/2–3 revisit 7As.01–04 and TWM.01–03. Eleven models connect numerical and spatial rules to positive positions, equivalent expressions and reversible machines.
- Checked independent answers and self-checks, 531 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 200 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 9.P · 0862 Stage 7 Project 4 · Mole and goose

- Added `/lessons/0862/stage-7/mole-and-goose` with 9 original questions, worked explanations and a 60-minute route. SoW 41/2, 43/2 (7As.01, TWM.01 and .03). Two trails distinguish visiting a shared mark from arriving in the same round. Verified all 13,689 settings, 37 SVG renders and all six Chapter 9 routes at both widths.
- Checked independent answers and self-checks, 533 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 112 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 10.1 · 0862 Stage 7 Fractions, decimals and percentages

- Added `/lessons/0862/stage-7/fractions-decimals-and-percentages` with 71 original questions, worked explanations and a 60-minute route. Mapped 7Nf.01, .05 and .06 to SoW 29/2–3. Includes 13 opening skills, 55 main prompts, three exits and interactive sectors, disjoint cell groups, bars and eighths.
- Checked independent answers and self-checks, 535 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 124 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 10.2 · 0862 Stage 7 Percentages large and small

- Added `/lessons/0862/stage-7/percentages-large-and-small` with 78 original questions, worked explanations and a 60-minute route. SoW 29/2–3, 7Nf.01, .05 and .06. A magnified cell, three boards and a thirds comparison show percentages outside 1–100, exact versus rounded values and how the reference changes.
- Checked independent answers and self-checks, 537 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 124 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 10.R · 0862 Stage 7 Percentages · Check your progress

- Added `/lessons/0862/stage-7/percentages-review` with 20 original questions, worked explanations and a 60-minute route. SoW 29/2–3, 7Nf.01 and .05. Review of whole and partial cells, changing the denominator, double counting, fractional amounts and increases. All three chapter routes checked through the contents at both widths.
- Checked independent answers and self-checks, 539 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 124 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 11.1 · 0862 Stage 7 Functions

- Added `/lessons/0862/stage-7/functions` with 58 original questions, worked explanations and a 60-minute route. SoW 45/2–3, 7As.04 and TWM.02–03. Opens with 13 coordinate, table and variable prompts for 7As.05–07. Compares a fixed difference with a rate through signed inputs, geometry and unit costs.
- Checked independent answers and self-checks, 541 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 248 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 11.2 · 0862 Stage 7 Graphs of functions

- Added `/lessons/0862/stage-7/graphs-of-functions` with 55 original questions, worked explanations and a 60-minute route. SoW 47/3, 7As.04–05 and TWM.02–03. Plotted addition and multiplication tables, interpreted points and scales, distinguished continuous from whole inputs and tested 363 pairs of rules for exact intersections.
- Checked independent answers and self-checks, 543 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 192 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 11.3 · 0862 Stage 7 Lines parallel to the axes

- Added `/lessons/0862/stage-7/lines-parallel-to-the-axes` with 45 original questions, worked explanations and a 60-minute route. SoW 47/2, 7As.06. Used fixed-coordinate lines, square centres and rectangle boundaries to test axes and perpendicular distances. Verified 28,561 combinations of boundaries and 147 centre settings, plus navigation across the three completed Graphs lessons at both widths.
- Checked independent answers and self-checks, 545 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 104 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 11.4 · 0862 Stage 7 Interpreting graphs

- Added `/lessons/0862/stage-7/interpreting-graphs` with 62 original questions, worked explanations and a 60-minute route. SoW 49/2, 7As.07, 7As.04 and TWM.05/.01. Interpret fixed and changing rates and test possible stories. Verified conservation of water for all tank settings, plus touch rotation of the 3D model at both widths.
- Checked independent answers and self-checks, 548 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 144 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 11.R · 0862 Stage 7 Graphs · Check your progress

- Added `/lessons/0862/stage-7/graphs-review` with 19 original questions, worked explanations and a 60-minute route. SoW 45/2–3, 47/2–3 and 49/2, 7As.04–07 and TWM.01–03/.05. Check ordered pairs, square positions, intersections and rates. Tested the 3D tank by touch at both widths.
- Checked independent answers and self-checks, 550 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 248 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 11.P · 0862 Stage 7 Project 5 · Four steps

- Added `/lessons/0862/stage-7/four-steps` with 10 original questions, worked explanations and a 60-minute route. SoW 47/2–3, 7As.05/.06 and TWM.02–03. Two grid experiments distinguish ordered moves from reachable endpoints. Enumerated every route up to five steps. Tested all six chapter links at both widths. Removing two unused bindings after the build left all 1,280 walk previews identical and ESLint clean.
- Checked independent answers and self-checks, 552 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 104 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 12.1 · 0862 Stage 7 Simplifying ratios

- Added `/lessons/0862/stage-7/simplifying-ratios` with 66 original questions, worked explanations and a 60-minute route. SoW 35/2–4, 7Nf.10, 7Nf.09, 7Gp.01 and TWM.07. Includes the chapter warm-up. Test remainders when making equal packs, match ingredients or totals and calibrate a plan from a measured wall. Verified all pack counts up to 36 and minimal multipliers for three bases.
- Checked independent answers and self-checks, 554 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 210 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 12.2 · 0862 Stage 7 Sharing in a ratio

- Added `/lessons/0862/stage-7/sharing-in-a-ratio` with 35 original questions, worked explanations and a 60-minute route. SoW 35/3, 7Nf.11, 7Nf.10 and TWM.07. Move a bracket between the total, either share and the gap. Compare two offers and test when whole objects can be shared. Checked all 128,000 allocations in the model range, fractional shares and two algebraic generalisations.
- Checked independent answers and self-checks, 556 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 122 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 12.3 · 0862 Stage 7 Using direct proportion

- Added `/lessons/0862/stage-7/using-direct-proportion` with 28 original questions, worked explanations and a 60-minute route. SoW 35/2 and 35/4, 7Nf.09, 7Gp.01 and TWM.07. Compare a batch multiplier with the unitary method, scale five ingredients and infer a map scale. Verified all serving counts, 1440 rate pairs, fixed fees and early rounding. The 15 review positions follow separately.
- Checked independent answers and self-checks, 558 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 210 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 12.R · 0862 Stage 7 Ratio and proportion · Check your progress

- Added `/lessons/0862/stage-7/ratio-and-proportion-review` with 18 original questions, worked explanations and a 60-minute route. SoW 35/2–3, 7Nf.10, 7Nf.11, 7Nf.09 and TWM.07. All 15 review positions and three exit questions are in the timed route. Verified the four chapter links at both widths, including the active page and horizontal fit.
- Checked independent answers and self-checks, 559 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 122 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 13.1 · 0862 Stage 7 The probability scale

- Added `/lessons/0862/stage-7/the-probability-scale` with 42 original questions, worked explanations and a 60-minute route. SoW 38/3 and 40/2–3, 7Sp.01–03, 7Sp.05, TWM.04 and TWM.07. Includes ten warm-up positions, paired tests on a fair die, a scale with three linked markers, and ticket trades. Checked every die setting and all 441 bag compositions including the empty bag.
- Checked independent answers and self-checks, 561 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 204 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 13.2 · 0862 Stage 7 Mutually exclusive outcomes

- Added `/lessons/0862/stage-7/mutually-exclusive-outcomes` with 73 original questions, worked explanations and a 60-minute route. SoW 38/2 and 40/2, 7Sp.03, 7Sp.04 and TWM.02. Compare labels on a wheel or tickets, enumerate two-digit codes and replay higher or lower. Verified all 8820 group sizes, 50 code rules and every turn in 1300 practice packs.
- Checked independent answers and self-checks, 563 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 204 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 13.3 · 0862 Stage 7 Experimental probabilities

- Added `/lessons/0862/stage-7/experimental-probabilities` with 44 original questions, worked explanations and a 60-minute route. SoW 40/3 and 38/2, 7Sp.05 and 7Sp.04. Simulate blind draws with replacement and follow one digit through a running estimate. Checked prefixes for all 400 bag and run combinations, reproduced the trial digits with integer arithmetic and independently verified 100 decimal places of pi.
- Checked independent answers and self-checks, 565 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 96 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 13.R · 0862 Stage 7 Probability · Check your progress

- Added `/lessons/0862/stage-7/probability-review` with 17 original questions, worked explanations and a 60-minute route. SoW 38/2–3 and 40/2–3, 7Sp.01–05 and TWM.02, .04, .07. Includes the 14 review positions and three exits. Independently reproduced 20, 100 and 500 spin counts. Checked all four chapter links and active states at both widths.
- Checked independent answers and self-checks, 567 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 204 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 14.1 · 0862 Stage 7 Maps and plans

- Added `/lessons/0862/stage-7/maps-and-plans` with 52 original questions, worked explanations and a 60-minute route. SoW 35/4, 50/2–6, 52/3 and 54/2–3, 7Gp.01, 7Gg.02, 7Gp.03–05 and TWM.04. Includes eight readiness positions, a route key and a rotatable furniture footprint. Adjusted only the browser assertion for the transformations reader to require its original first item `s7-rotation-quarter-turn`, confirmed by both pre-edit snapshots and the existing symmetry test.
- Checked independent answers and self-checks, 569 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 298 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 14.2 · 0862 Stage 7 The distance between two points

- Added `/lessons/0862/stage-7/the-distance-between-two-points` with 41 original questions, worked explanations and a 60-minute route. SoW 52/2–3, 7Gp.02, 7Gg.02 and TWM.04. Work without a grid before revealing a ruler. Reconstruct positions using six matching rectangles. Verified all half-unit endpoint pairs in both directions and all 144 tile sizes.
- Checked independent answers and self-checks, 571 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 188 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 14.3 · 0862 Stage 7 Translating 2D shapes

- Added `/lessons/0862/stage-7/translating-2d-shapes` with 31 original questions, worked explanations and a 60-minute route. SoW 52/3–4, 7Gp.03, 7Gp.02, 7Gg.02 and TWM.02. Match coordinates without a grid, restore a faulty corner, compare the intermediate and final positions and combine two slides. Tested both orders on each shape and all repair offsets.
- Checked independent answers and self-checks, 573 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 188 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 14.4 · 0862 Stage 7 Reflecting shapes

- Added `/lessons/0862/stage-7/reflecting-shapes` with 34 original questions, worked explanations and a 60-minute route. SoW 54/2 and 50/2, 7Gp.04, 7Gg.02 and TWM.04. Compare both coordinate axes, follow corresponding corners and justify congruence. Verified fixed points, signed perpendicular distances and every pairwise distance in all 968 grid configurations.
- Checked independent answers and self-checks, 575 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 210 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 14.5 · 0862 Stage 7 Rotating shapes

- Added `/lessons/0862/stage-7/rotating-shapes` with 33 original questions, worked explanations and a 60-minute route. SoW 54/3, 7Gp.05 and 7Gg.02. Turn triangles and houses repeatedly about the origin, move a pivot and count shared unit squares. Verified the overlap with an independent cell-centre calculation in all 36,864 configurations and checked both turn directions.
- Checked independent answers and self-checks, 578 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 210 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 14.6 · 0862 Stage 7 Enlarging shapes

- Added `/lessons/0862/stage-7/enlarging-shapes` with 37 original questions, worked explanations and a 60-minute route. SoW 54/4, 7Gp.06 and 7Gg.02. Follow matching rays from a fixed centre and repair a frame. Tested slope changes on each shape, factor one, and 16,200 perimeter and dimension comparisons.
- Checked independent answers and self-checks, 580 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 210 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 14.R · 0862 Stage 7 Position and transformation · Check your progress

- Added `/lessons/0862/stage-7/position-and-transformation-review` with 13 original questions, worked explanations and a 60-minute route. SoW 35/4, 52/2–4 and 54/2–4, 7Gp.01–06, 7Gg.02 and TWM.02, .04. All ten review positions and three exits use the timed route. Checked seven chapter links, the active item and viewport fit on desktop and mobile.
- Checked independent answers and self-checks, 582 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 298 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 15.1 · 0862 Stage 7 Converting between units for area

- Added `/lessons/0862/stage-7/converting-between-units-for-area` with 56 original questions, worked explanations and a 60-minute route. SoW 22/2, 7Gg.04 with TWM.03 and .04. Includes 14 warm-up positions, a magnified grid for explaining both scale factors, and cut-out floors with two ways of counting tiles. Rechecked lint and 59 SVG states after removing two unused bindings.
- Checked independent answers and self-checks, 584 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 96 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 15.2 · 0862 Stage 7 Using hectares

- Added `/lessons/0862/stage-7/using-hectares` with 35 original questions, worked explanations and a 60-minute route. SoW 22/2, 7Gg.04 and TWM.03, .04. Compare a hectare with a square kilometre by keeping the same shading. Contrast fence length with area and test whole pens in a grid. The final Practice and data checks passed on rerun.
- Checked independent answers and self-checks, 586 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 96 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 15.3 · 0862 Stage 7 The area of a triangle

- Added `/lessons/0862/stage-7/the-area-of-a-triangle` with 34 original questions, worked explanations and a 60-minute route. SoW 17/6 and 22/3, 7Gg.05 and .04 with TWM.02 and .04. Slide the vertex beyond either end, prove the rule by subtraction and test equal areas for a roof and notch.
- Checked independent answers and self-checks, 588 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 96 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 15.4 · 0862 Stage 7 Calculating the volume of cubes and cuboids

- Added `/lessons/0862/stage-7/calculating-the-volume-of-cubes-and-cuboids` with 41 original questions, worked explanations and a 60-minute route. SoW 17/8, 24/2 and 24/4, 7Gg.07 with TWM.02. Checked touch rotation at both widths for unit layers, vertical and horizontal cuts and recasting. Reproduced the mobile Practice baseline before guest sign-in resolved and checked the signed-out state separately.
- Checked independent answers and self-checks, 590 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 114 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 15.5 · 0862 Stage 7 Calculating the surface area of cubes and cuboids

- Added `/lessons/0862/stage-7/calculating-the-surface-area-of-cubes-and-cuboids` with 31 original questions, worked explanations and a 60-minute route. SoW 24/3 and 24/4, 7Gg.09 with .06, .08, .04 and .07. Match opposite faces on the net and box, remove a lid and estimate paint. Checked equivalent expressions, bounds for whole tins and touch rotation of three models.
- Checked independent answers and self-checks, 593 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 298 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 15.R · 0862 Stage 7 Shapes, area and volume · Check your progress

- Added `/lessons/0862/stage-7/shapes-area-and-volume-review` with 17 original questions, worked explanations and a 60-minute route. SoW 22/2–3 and 24/2–4, 7Gg.04, .05, .07, .09. All 14 review positions and three exits fit the timed route. Verified separate counts for a single lid and both horizontal faces, with touch rotation on the layer and box models.
- Checked independent answers and self-checks, 595 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 298 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 15.P · 0862 Stage 7 Project 6 · Removing cubes

- Added `/lessons/0862/stage-7/removing-cubes` with 9 original questions, worked explanations and a 60-minute route. SoW 24/2–4, 7Gg.06–09. Six project tasks and three exits. Tested every cut for edges 3 to 6, three orthographic views, touch rotation for three solids and all seven chapter links. Confirmed 24 and 15 occupied squares in the two tunnel views after changing the edge.
- Checked independent answers and self-checks, 597 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 202 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 16.1 · 0862 Stage 7 Two-way tables

- Added `/lessons/0862/stage-7/two-way-tables` with 58 original questions, worked explanations and a 60-minute route. SoW 55/4–6, 57/5, 59/3 and 61/2, 7Ss.03, .05 plus .04 and .01. 29 warm-up positions lead to 26 table questions and three exits. Tested hidden and transposed cells, including a zero, and distinguished team counts from shares.
- Checked independent answers and self-checks, 599 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 208 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 16.2 · 0862 Stage 7 Dual and compound bar charts

- Added `/lessons/0862/stage-7/dual-and-compound-bar-charts` with 42 original questions, worked explanations and a 60-minute route. SoW 55/4, 55/6 and 57/5, 7Ss.03 and .05. Ten data sets link bars with tables. Tested grouping, stacked totals, non-additive temperature readings, the scale and an unordered set of scores.
- Checked independent answers and self-checks, 601 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 112 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 16.3 · 0862 Stage 7 Pie charts and waffle diagrams

- Added `/lessons/0862/stage-7/pie-charts-and-waffle-diagrams` with 31 original questions, worked explanations and a 60-minute route. SoW 55/4, 55/6 and 57/5, 7Ss.03, .05. One set of responses drives the sector diagram, equal cells and angle table. Verified sector totals, empty groups and a full circle.
- Checked independent answers and self-checks, 603 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 112 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 16.4 · 0862 Stage 7 Infographics

- Added `/lessons/0862/stage-7/infographics` with 38 original questions, worked explanations and a 60-minute route. SoW 57/5 and 61/2, 7Ss.01–03 and .05. Rebuild a caption, check a key and compare rates with counts in four illustrative surveys. Tested the difference between scaling picture area and a single length.
- Checked independent answers and self-checks, 605 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 112 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 16.5 · 0862 Stage 7 Representing data

- Added `/lessons/0862/stage-7/representing-data` with 43 original questions, worked explanations and a 60-minute route. SoW 55/4, 55/6, 57/5 and 61/2, 7Ss.01–03, .05. Tested continuous interval endpoints, regrouping, paired coordinates, separate time and trend guides and unsupported predictions.
- Checked independent answers and self-checks, 607 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 112 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 16.6 · 0862 Stage 7 Using statistics

- Added `/lessons/0862/stage-7/using-statistics` with 48 original questions, worked explanations and a 60-minute route. SoW 59/3–4 and 61/2, 7Ss.01–05. Move a single value, follow tied modes and middle ranks, compare two sets of dice frequencies with the 36 ordered pairs, then check sports claims against comparable fixtures.
- Checked independent answers and self-checks, 609 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 208 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 16.R · 0862 Stage 7 Interpreting results · Check your progress

- Added `/lessons/0862/stage-7/interpreting-results-review` with 32 original questions, worked explanations and a 60-minute route. Stage 7 SoW 55/4–6, 57/5 and 59/3–4. Check missing cells in both directions, compare drink compositions, distinguish proportions from paired observations and interpret spread. All seven chapter links passed at both widths.
- Checked independent answers and self-checks, 611 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 208 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 1.1 · 0862 Stage 8 Factors, multiples and primes

- Added `/lessons/0862/stage-8` with 101 original questions, worked explanations and a 60-minute route. SoW Stage 8 3/12 and 7/5, 8Ni.03 with TWM.01 and TWM.04. Compare factor trees, keep repeated prime copies, choose HCF or LCM and justify why the HCF divides the LCM. Readiness revisits signs, powers and roots. Verified the product rule and divisibility on 6,400 positive pairs. Stage 8 reader checks identify the opening Practice question by its visible heading.
- Checked independent answers and self-checks, 613 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 206 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 1.2 · 0862 Stage 8 Multiplying and dividing integers

- Added `/lessons/0862/stage-8/multiplying-and-dividing-integers` with 76 original questions, worked explanations and a 60-minute route. Stage 8 SoW 9/2–4. Extend a table through zero, reverse product pyramids, compare signed estimates and use all possible pairs to defend extreme quotients. Four interactive models include explicit handling of a zero divisor.
- Checked independent answers and self-checks, 615 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 106 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 1.3 · 0862 Stage 8 Square roots and cube roots

- Added `/lessons/0862/stage-8/square-roots-and-cube-roots` with 64 original questions, worked explanations and a 60-minute route. Stage 8 SoW 7/4, 9/4 and 24/2. Distinguish the principal square root from solutions, use signed cube roots, move a strip to justify a product and classify rational values within nested sets. Checked both signs and zero across every input of the root model.
- Checked independent answers and self-checks, 617 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 206 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 1.4 · 0862 Stage 8 Indices

- Added `/lessons/0862/stage-8/indices` with 80 original questions, worked explanations and a 60-minute route. Stage 8 SoW 7/2–3, with prime factors from 7/5. Learners test swapped powers, trace the step down to zero and compare joining, cancelling and repeating equal factors. Three new models. The third classroom part belongs to the chapter review.
- Checked independent answers and self-checks, 619 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 206 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 1.R · 0862 Stage 8 Integers · Check your progress

- Added `/lessons/0862/stage-8/integers-review` with 31 original questions, worked explanations and a 60-minute route. Stage 8 SoW 7/2–5 and 9/2–4. The chapter review combines prime products, grouping, signed operations, roots and indices. All five chapter routes and selected entries checked at both widths.
- Checked independent answers and self-checks, 621 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 206 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 2.1 · 0862 Stage 8 Constructing expressions

- Added `/lessons/0862/stage-8/constructing-expressions` with 74 original questions, worked explanations and a 60-minute route. SoW 12/2 and 12/6. Read letters in different roles, model two-step and fractional operations, and compare charges and dimensions in three new models. Checked equivalent algebraic forms and invalid responses. Stage 8 reader first-title checks now share a map.
- Checked independent answers and self-checks, 623 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 62 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 2.2 · 0862 Stage 8 Using expressions and formulae

- Added `/lessons/0862/stage-8/using-expressions-and-formulae` with 81 original questions, worked explanations and a 60-minute route. Stage 8 SoW 12/2 and 12/5. Substitution with powers, measures, comparing volumes and changing a formula’s subject. Checked negative inputs, two conversion scales and a triangular prism with a matching box, including dragging and keyboard rotation.
- Checked independent answers and self-checks, 625 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 138 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 2.3 · 0862 Stage 8 Expanding brackets

- Added `/lessons/0862/stage-8/expanding-brackets` with 53 original questions, worked explanations and a 60-minute route. Stage 8 SoW 12/3–4. Track signed coefficients and powers along two paths, including cubic terms. Find counterexamples and correct incomplete expansions. Verified both the required expanded form and algebraic equivalence.
- Checked independent answers and self-checks, 627 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 62 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 2.4 · 0862 Stage 8 Factorising

- Added `/lessons/0862/stage-8/factorising` with 56 original questions, worked explanations and a 60-minute route. SoW 12/3–4. Identify a shared factor across three terms, including squares and cubes, verify complete products, improve partial work and find missing dimensions. Checked non-zero and zero coefficients as well as equivalent and incomplete factorisations.
- Checked independent answers and self-checks, 629 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 62 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 2.5 · 0862 Stage 8 Constructing and solving equations

- Added `/lessons/0862/stage-8/constructing-and-solving-equations` with 52 original questions, worked explanations and a 60-minute route. SoW 12/2–3 and 14/2–3. Translate ages, compare matching sides, reconstruct angle totals and solve by expansion, division and clearing fractions. The three new models test fixed age differences, equal widths and adjacent angles.
- Checked independent answers and self-checks, 631 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 138 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 2.6 · 0862 Stage 8 Inequalities

- Added `/lessons/0862/stage-8/inequalities` with 70 original questions, worked explanations and a 60-minute route. SoW 14/4 (8Ae.07). Probe a ray, toggle the ends of a segment and combine two conditions. Tasks cover integer counts, fractional ends, empty intervals and designing inequalities to meet a brief.
- Checked independent answers and self-checks, 633 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 76 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 2.R · 0862 Stage 8 Expressions, formulae and equations · Check your progress

- Added `/lessons/0862/stage-8/expressions-formulae-and-equations-review` with 26 original questions, worked explanations and a 60-minute route. The ten review positions cover the six sections in sequence. Further tasks link panel dimensions to formulae and intervals, test false claims and repair products (SoW 12/2–6, 14/2–4, TWM.07–08).
- Checked independent answers and self-checks, 635 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 138 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 2.P · 0862 Stage 8 Project 1 · Algebra chains

- Added `/lessons/0862/stage-8/algebra-chains` with 23 original questions, worked explanations and a 60-minute route. Project 1 follows the algebra review and precedes 3.1. The six missing-card positions lead into investigations of equivalent rules, squares, cubes and ambiguous clues (SoW 12/2–4, 14/2–3). All eight chapter links passed at both widths. Webpack trace collection succeeded with a local 11264 MiB heap after an 8192 MiB limit.
- Checked independent answers and self-checks, 637 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 138 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 3.1 · 0862 Stage 8 Multiplying and dividing by 0.1 and 0.01

- Added `/lessons/0862/stage-8/multiplying-and-dividing-by-tenths-and-hundredths` with 94 original questions, worked explanations and a 60-minute route. SoW 5/2–4. Use grouped hundredths, a fixed decimal marker and pairs of inverse operations to generalise (8Np.01, TWM.02). Double-check the scale after the significant-figure warm-up (8Np.02).
- Checked independent answers and self-checks, 639 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 112 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 3.2 · 0862 Stage 8 Rounding

- Added `/lessons/0862/stage-8/rounding` with 74 original questions, worked explanations and a 60-minute route. SoW 5/3–5. Compare cuts for decimal places and significant figures, rearrange a set of six cards and contrast a rounded area with an estimate. Includes TWM.03, TWM.01 and TWM.04, checked trailing zeros and midpoints.
- Checked independent answers and self-checks, 641 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 112 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 3.R · 0862 Stage 8 Place value and rounding · Check your progress

- Added `/lessons/0862/stage-8/place-value-and-rounding-review` with 26 original questions, worked explanations and a 60-minute route. SoW 5/2–5 and TWM.01–04. The fifteen review positions lead to a label design investigation, counterexamples and precision checks. All three chapter routes tested at both widths.
- Checked independent answers and self-checks, 643 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 112 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 4.1 · 0862 Stage 8 Ordering decimals

- Added `/lessons/0862/stage-8/ordering-decimals` with 82 original questions, worked explanations and a 60-minute route. SoW 24/4 and 9/5. A 15-item warm-up precedes the full comparison sequence. Four models compare signed cards and common units, rank times and track fifth terms. All six comparison symbols are tested.
- Checked independent answers and self-checks, 645 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 226 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 4.2 · 0862 Stage 8 Multiplying decimals

- Added `/lessons/0862/stage-8/multiplying-decimals` with 69 original questions, worked explanations and a 60-minute route. SoW 9/5 (8Nf.07). Explore signed scale changes, factor pairs with a fixed product, area grids and a three-column table with estimates and exact results.
- Checked independent answers and self-checks, 647 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 114 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 4.3 · 0862 Stage 8 Dividing by decimals

- Added `/lessons/0862/stage-8/dividing-by-decimals` with 58 original questions, worked explanations and a 60-minute route. SoW 9/5. Scale both parts of a division, check signed quotients and test a price per metre. Includes short division, zero placeholders, exact fractions and single rounding.
- Checked independent answers and self-checks, 649 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 114 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 4.4 · 0862 Stage 8 Making decimal calculations easier

- Added `/lessons/0862/stage-8/making-decimal-calculations-easier` with 48 original questions, worked explanations and a 60-minute route. SoW 9/6 and 26/4. Try different bracket placements, subtract a measured strip, pair factors and check a split of one whole. The combined decimal and fraction tasks use exact values throughout.
- Checked independent answers and self-checks, 651 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 114 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 4.R · 0862 Stage 8 Decimals · Check your progress

- Added `/lessons/0862/stage-8/decimals-review` with 27 original questions, worked explanations and a 60-minute route. The first twenty checks review signed comparisons, decimal multiplication, division and efficient arithmetic (SoW 24/4, 9/5–6 and 26/4). The investigation compares a one-off fee with per-metre costs.
- Checked independent answers and self-checks, 653 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 226 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 4.P · 0862 Stage 8 Project 2 · Diamond decimals

- Added `/lessons/0862/stage-8/diamond-decimals` with 23 original questions, worked explanations and a 60-minute route. SoW 9/6, 26/4. The six opening positions lead to a midpoint investigation, a return test for inconsistent clues and construction of several solutions. All six chapter routes passed at both widths.
- Checked independent answers and self-checks, 655 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 114 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 5.1 · 0862 Stage 8 Parallel lines

- Added `/lessons/0862/stage-8/parallel-lines` with 53 original questions, worked explanations and a 60-minute route. Mapped 8Gg.11, .10 and .12 to Stage 8 SoW 38/2, 37/2 and 40/2. All eight starter positions precede 42 angle investigations and three exits. Learners rotate two crossings, vary one line, challenge a false proof and derive triangle and parallelogram results. Checked labels in 32 configurations including extreme opposite inclinations.
- Checked independent answers and self-checks, 657 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 232 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 5.2 · 0862 Stage 8 The exterior angle of a triangle

- Added `/lessons/0862/stage-8/the-exterior-angle-of-a-triangle` with 39 original questions, worked explanations and a 60-minute route. Aligned with Stage 8 SoW 37/2 and 38/2 (8Gg.10 and .11). Includes the two 180° equations, a movable cut, parallel-line proof, a five-tip turn experiment and a second proof via triangle ALR. Checked all 361 star configurations against coordinate geometry.
- Checked independent answers and self-checks, 659 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 96 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 5.3 · 0862 Stage 8 Constructions

- Added `/lessons/0862/stage-8/constructions` with 45 original questions, worked explanations and a 60-minute route. SoW 40/2–3 (8Gg.12). Learners step through SSS, SAS, ASA and RHS constructions, compare compass openings, construct bisectors, choose and test a circle centre, and explain how scale is fixed. Verified both centre conditions at all 90 grid positions.
- Checked independent answers and self-checks, 662 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 136 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 5.R · 0862 Stage 8 Angles and constructions · Check your progress

- Added `/lessons/0862/stage-8/angles-and-constructions-review` with 24 original questions, worked explanations and a 60-minute route. Stage 8 SoW 38/2, 37/2 and 40/2–3. All 15 ordered review positions, six design and critique prompts and three exits. A sliding intersection supports independent transversal arguments. Confirmed navigation between all four Chapter 5 routes at both widths.
- Checked independent answers and self-checks, 664 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 232 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 6.1 · 0862 Stage 8 Data collection

- Added `/lessons/0862/stage-8/data-collection` with 51 original questions, worked explanations and a 60-minute route. Mapped to Stage 8 SoW 57/2 and 62/9, 8Ss.01 and .02 with TWM.04, .07 and .08. Eight starter positions, 40 collection questions and three exits. The models test variable type, wording and response coverage, sampling fractions, pilot times and systematic observations.
- Checked independent answers and self-checks, 666 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 96 task-version mappings and 22 read-only checksums.

### 2026-12-24 · Public lesson 6.2 · 0862 Stage 8 Sampling

- Added `/lessons/0862/stage-8/sampling` with 31 original questions, worked explanations and a 60-minute route. 8Ss.02 and .01, SoW 57/2, TWM.04, .07, .08. A museum queue, an original 100-word story and ten bundles of papers let learners test coverage and bias. Verified all systematic starts, sample uniqueness, the story counts and bounds from missing replies.
- Checked independent answers and self-checks, 668 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 96 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 6.R · 0862 Stage 8 Collecting data · Check your progress

- Added `/lessons/0862/stage-8/collecting-data-review` with 22 original questions, worked explanations and a 60-minute route. SoW 57/2, 8Ss.01 and .02 with TWM.04, .07 and .08. Four initial investigation positions, an extended paired trial and composition experiment, and three exits. Verified all 121 player combinations and all three Chapter 6 routes at both widths.
- Checked independent answers and self-checks, 670 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 96 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 7.1 · 0862 Stage 8 Fractions and recurring decimals

- Added `/lessons/0862/stage-8/fractions-and-recurring-decimals` with 72 original questions, worked explanations and a 60-minute route. SoW 24/3–4 and 26/2–4. Fourteen starter positions lead to 55 division, prediction and notation problems, followed by three exits. Learners place dots on the smallest recurring block and compare cut-off and rounded values. Verified all supported divisors against independent integer division for five representative numerators.
- Checked independent answers and self-checks, 672 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 350 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 7.2 · 0862 Stage 8 Ordering fractions

- Added `/lessons/0862/stage-8/ordering-fractions` with 57 original questions, worked explanations and a 60-minute route. SoW 24/4 (8Nf.06). Magnified signed fractions, three-card comparisons, strict grid interiors and success rates. Independently checked the signed endpoints, every card order and 3564 signed grid cases.
- Checked independent answers and self-checks, 674 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 112 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 7.3 · 0862 Stage 8 Subtracting mixed numbers

- Added `/lessons/0862/stage-8/subtracting-mixed-numbers` with 38 original questions, worked explanations and a 60-minute route. SoW 26/2 (8Nf.02). The exchange model separates whole and fractional parts and the second model links cut lengths with an addition pyramid. Tested all 18,225 pairs of proper fractional parts with denominators from 2 to 16, plus inverse and simplest-form checks.
- Checked independent answers and self-checks, 676 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 124 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 7.4 · 0862 Stage 8 Multiplying an integer by a mixed number

- Added `/lessons/0862/stage-8/multiplying-an-integer-by-a-mixed-number` with 46 original questions, worked explanations and a 60-minute route. SoW 26/3 (8Nf.03, TWM.08). Compare partitioning, cancellation and correction from a nearby whole. Separate strip-area and multiplier models connect the diagrams to the calculation. Checked 8640 combinations of copies, whole parts and proper fractional parts.
- Checked independent answers and self-checks, 678 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 124 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 7.5 · 0862 Stage 8 Dividing an integer by a fraction

- Added `/lessons/0862/stage-8/dividing-an-integer-by-a-fraction` with 57 original questions, worked explanations and a 60-minute route. SoW 26/3, 8Nf.03 and TWM.08. Models connect grouping across unit boundaries, hourly scaling and changing a divisor. Worked solutions distinguish remaining units from partial groups. Verified all 2160 groupings for proper divisors in the model.
- Checked independent answers and self-checks, 680 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 124 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 7.6 · 0862 Stage 8 Making fraction calculations easier

- Added `/lessons/0862/stage-8/making-fraction-calculations-easier` with 68 original questions, worked explanations and a 60-minute route. SoW 26/4, 8Nf.04. Covered the 65 positions and three exits. Split a common factor, move brackets and follow a signed brick sequence. Compare the exact calculation with a rounded display.
- Checked independent answers and self-checks, 682 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 238 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 7.R · 0862 Stage 8 Fractions · Check your progress

- Added `/lessons/0862/stage-8/fractions-review` with 22 original questions, worked explanations and a 60-minute route. SoW 24/3–4 and 26/2–4. Revisit all 11 positions across 8Nf.01, .06, .02, .03 and .04, then challenge rounded comparisons and improve a cutting plan (TWM.08). Verified all seven chapter links at both widths.
- Checked independent answers and self-checks, 684 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 350 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 8.1 · 0862 Stage 8 Quadrilaterals and polygons

- Added `/lessons/0862/stage-8/quadrilaterals-and-polygons` with 85 original questions, worked explanations and a 60-minute route. SoW 17/2–3 (TWM.05, .06 and .02), 19/2 and 21/2,5. All 27 readiness and 55 section positions plus three exits. New mirror and turn model, branching family tree and draggable 3D prisms and pyramids. Verified closed meshes with 3–12 base sides, rotation by drag and keyboard, scale views and necessary and sufficient clues.
- Checked independent answers and self-checks, 687 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 195 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 8.2 · 0862 Stage 8 The circumference of a circle

- Added `/lessons/0862/stage-8/the-circumference-of-a-circle` with 43 original questions, worked explanations and a 60-minute route. SoW 19/2, 8Gg.02. The 40 positions and three exits include a string experiment, a wheel that rolls to scale, a table of approximation errors, a reversible radius diagram and five outside-edge walks. Checked rounding and unit changes.
- Checked independent answers and self-checks, 689 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 99 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 8.3 · 0862 Stage 8 3D shapes

- Added `/lessons/0862/stage-8/3d-shapes` with 47 original questions, worked explanations and a 60-minute route. SoW 21/2 and 21/5, 8Gg.05 and .07. The full route follows all 44 positions with three exits. Rotate a clipped cube, project a hall or triangular prism onto a scale grid, and vary hidden stacks without changing three outlines. Checked incidence counts, scale factors, projections and hidden-height limits.
- Checked independent answers and self-checks, 693 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 96 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 8.R · 0862 Stage 8 Shapes and symmetry · Check your progress

- Added `/lessons/0862/stage-8/shapes-and-symmetry-review` with 22 original questions, worked explanations and a 60-minute route. SoW 17/2–3, 19/2 and 21/2,5. Ten review positions in order plus hands-on checks of Euler’s formula, hidden stacks, and an arched sign design. TWM.02, .05 and .06 with counterexamples, generalisation and classification.
- Checked independent answers and self-checks, 695 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 195 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 8.P · 0862 Stage 8 Project 3 · Quadrilateral tiling

- Added `/lessons/0862/stage-8/quadrilateral-tiling` with 24 original questions, worked explanations and a 60-minute route. SoW 17/2, 8Gg.01, TWM.05 and .06. Six project positions lead to a construction, counterexamples and a repeat argument. Tested 32 tile and starting-edge combinations for matched interior edges, four distinct corners and the correct repeat area. Verified all five chapter routes at both widths.
- Checked independent answers and self-checks, 697 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 99 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 9.1 · 0862 Stage 8 Generating sequences

- Added `/lessons/0862/stage-8/generating-sequences` with 73 original questions, worked explanations and a 60-minute route. SoW 44/2–4 and 46/2. The 16 readiness and 54 section positions lead to three exits. Explore pairs and triangular growth, reveal missing terms with fractions or decimals and feed results back through two operations. 8As.01 supported by .02 and .03 with TWM.02.
- Checked independent answers and self-checks, 699 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 236 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 9.2 · 0862 Stage 8 Finding rules for sequences

- Added `/lessons/0862/stage-8/finding-rules-for-sequences` with 33 original questions, worked explanations and a 60-minute route. SoW 44/2–4, 8As.01 and .02, TWM.02. All 30 pattern positions plus exits. Separate the fixed dots, count shared sticks and border tiles, and reveal skipped positions. Verified equivalent algebraic expressions against independent edge and area counts.
- Checked independent answers and self-checks, 701 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 112 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 9.3 · 0862 Stage 8 Using the nth term

- Added `/lessons/0862/stage-8/using-the-nth-term` with 68 original questions, worked explanations and a 60-minute route. SoW 44/4, 8As.02, TWM.02. Worked through the 65 positions on signed and fractional nth terms, candidate positions, shape counts and common values before three exits. Cross-checked shared-term rules for all 81 positive digit pairs and graded equivalent forms.
- Checked independent answers and self-checks, 704 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 112 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 9.4 · 0862 Stage 8 Representing simple functions

- Added `/lessons/0862/stage-8/representing-simple-functions` with 47 original questions, worked explanations and a 60-minute route. SoW 46/2 and 47/2, 8As.03 and .04, TWM.05. All 44 positions and exits. Check single outputs with arrows and tables, reverse fractional machines, and compare fee and rate models. Removed an unused local binding and repeated focused tests, answer checks and zero-warning lint.
- Checked independent answers and self-checks, 707 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 124 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 9.R · 0862 Stage 8 Sequences and functions · Check your progress

- Added `/lessons/0862/stage-8/sequences-and-functions-review` with 25 original questions, worked explanations and a 60-minute route. SoW 44/2–4, 46/2 and 47/2, TWM.02, .05. Review all 16 positions for 8As.01–04, then connect price sequences to budgets and recover inputs. Verified all five chapter links at 375 and 1280 px.
- Checked independent answers and self-checks, 709 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 236 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 10.1 · 0862 Stage 8 Percentage increases and decreases

- Added `/lessons/0862/stage-8/percentage-increases-and-decreases` with 74 original questions, worked explanations and a 60-minute route. SoW 28/2, 8Nf.05. Ten embedded readiness and 61 section positions, plus three exits. Compare reference amounts, magnify fractions of one per cent, trace successive changes, distinguish absolute and signed changes and account for fixed charges. Check zero bases and physical limits.
- Checked independent answers and self-checks, 712 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 114 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 10.2 · 0862 Stage 8 Using a multiplier

- Added `/lessons/0862/stage-8/using-a-multiplier` with 78 original questions, worked explanations and a 60-minute route. SoW 28/2, 8Nf.05. All 75 pre-review positions and three exit questions. Experiment with three interpretations of a percentage, compare two offers, read consecutive intervals and distinguish percentage points from percentage changes on two tank gauges.
- Checked independent answers and self-checks, 715 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 114 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 10.R · 0862 Stage 8 Percentages · Check your progress

- Added `/lessons/0862/stage-8/percentages-review` with 25 original questions, worked explanations and a 60-minute route. SoW 28/2, 8Nf.05. Preserved the sequence of six embedded review positions separately. Repair percentage claims, negotiate a tie, test a price boundary and compare forecast errors. Checked all three chapter links at both widths.
- Checked independent answers and self-checks, 717 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 114 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 11.1 · 0862 Stage 8 Functions

- Added `/lessons/0862/stage-8/functions` with 66 original questions, worked explanations and a 60-minute route. SoW 46/2, 47/2 and 49/4–5. 8As.04 with 8As.05 and 8As.07, TWM.05. Seven readiness positions plus 56 in order, then three exits. Compare travel, prices and discrete production, test a draining model at its limit, trace a cut-out perimeter and vary lines through one point.
- Checked independent answers and self-checks, 720 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 252 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 11.2 · 0862 Stage 8 Plotting graphs

- Added `/lessons/0862/stage-8/plotting-graphs` with 71 original questions, worked explanations and a 60-minute route. SoW 49/2 and 49/4. 8As.05, 8As.04, TWM.05. 68 ordered positions and three exits. Build a table, plot points, adjust both scales, test pairs beyond the visible grid and use axis crossings in a story.
- Checked independent answers and self-checks, 723 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 124 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 11.3 · 0862 Stage 8 Gradient and intercept

- Added `/lessons/0862/stage-8/gradient-and-intercept` with 74 original questions, worked explanations and a 60-minute route. SoW 49/3–4, 8As.06 with 8As.04, 8As.05 and TWM.05. 71 ordered positions plus exits. Trace signed steps in both directions, compare line families, find a rule from two points and interpret rates with the correct units.
- Checked independent answers and self-checks, 726 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 252 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 11.4 · 0862 Stage 8 Interpreting graphs

- Added `/lessons/0862/stage-8/interpreting-graphs` with 52 original questions, worked explanations and a 60-minute route. SoW 49/5 and 49/4, 8As.07 with 8As.04 and TWM.05. All 49 positions followed by three exits. Trace two lead changes, adjust the race, interpret return trips, distinguish equal readings from equal rates, and explain when a quote crossing is off-screen.
- Checked independent answers and self-checks, 729 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 252 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 11.R · 0862 Stage 8 Graphs · Check your progress

- Added `/lessons/0862/stage-8/graphs-review` with 25 original questions, worked explanations and a 60-minute route. SoW 49/2–5, 8As.04–07 and TWM.05. All 14 embedded review positions, a five-edge frame with a positive domain, investigation, critique and exits. The following project has its own lesson.
- Checked independent answers and self-checks, 731 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 252 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 11.P · 0862 Stage 8 Project 4 · Straight line mix-up

- Added `/lessons/0862/stage-8/straight-line-mix-up` with 24 original questions, worked explanations and a 60-minute route. SoW 49/2–3, 8As.05, 8As.06 and TWM.05. Separate Project 4 includes all 11 project positions and an extension. Recover nine equations, sort the graph cards by gradient and intercept, test intersections, and design a new row. Checked all six chapter links on both viewports.
- Checked independent answers and self-checks, 733 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 252 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 12.1 · 0862 Stage 8 Simplifying ratios

- Added `/lessons/0862/stage-8/simplifying-ratios` with 83 original questions, worked explanations and a 60-minute route. SoW 28/3–4, 8Nf.10 with 8Nf.09 and 8Nf.11. Fourteen readiness and 66 ordered section positions plus exits. Test divisibility of every term, convert units and overlay similar rectangles. The model registry check caught a name collision before build. Assigned a separate identifier and reran validation.
- Checked independent answers and self-checks, 736 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 112 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 12.2 · 0862 Stage 8 Sharing in a ratio

- Added `/lessons/0862/stage-8/sharing-in-a-ratio` with 40 original questions, worked explanations and a 60-minute route. SoW 28/4, 8Nf.11. All 37 ordered positions plus three exits. Find one part, test whole shares under simplified and unsimplified weights, trace a full triangle or rectangle and allocate a fund according to contributions or shortfall.
- Checked independent answers and self-checks, 739 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 112 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 12.3 · 0862 Stage 8 Ratio and direct proportion

- Added `/lessons/0862/stage-8/ratio-and-direct-proportion` with 39 original questions, worked explanations and a 60-minute route. SoW 28/3, 8Nf.09 with 8Nf.10. The 36 section positions lead into three exits. Compare equal wholes, scale two quantities together, predict admissible totals and settle close comparisons by exact fractions.
- Checked independent answers and self-checks, 742 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 112 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 12.R · 0862 Stage 8 Ratio and proportion · Check your progress

- Added `/lessons/0862/stage-8/ratio-and-proportion-review` with 25 original questions, worked explanations and a 60-minute route. SoW 28/3–4, 8Nf.09, 8Nf.10 and 8Nf.11. All eleven embedded review positions, a similar-sign investigation, an allocation audit and three exit checks. Checked all four chapter links at both widths.
- Checked independent answers and self-checks, 744 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 112 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 13.1 · 0862 Stage 8 Calculating probabilities

- Added `/lessons/0862/stage-8/calculating-probabilities` with 117 original questions, worked explanations and a 60-minute route. SoW 29/2–4, 31/2–4, 8Sp.01–.03 and TWM.02/.03/.04/.07. Ten introductory positions, all 104 section positions, three exit questions and seven models. Compare fair outcomes with unequal totals, test complements and trace ordered paths without replacement.
- Checked independent answers and self-checks, 747 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 142 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 13.2 · 0862 Stage 8 Experimental and theoretical probabilities

- Added `/lessons/0862/stage-8/experimental-and-theoretical-probabilities` with 45 original questions, worked explanations and a 60-minute route. SoW 29/5, 33/2–3, 8Sp.04 with 8Sp.02–.03 and TWM.03/.07. All 42 positions plus three exit prompts. Test a repeatable simulation of three independent dice, compare estimates and model probabilities, pool unequal samples and investigate a checked 60-place prefix of π.
- Checked independent answers and self-checks, 750 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 142 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 13.R · 0862 Stage 8 Probability · Check your progress

- Added `/lessons/0862/stage-8/probability-review` with 20 original questions, worked explanations and a 60-minute route. SoW 29/2–5, 31/2–4 and 33/2–3, 8Sp.01–.04. The eleven review positions lead to an audit of probability claims, small and large samples and three exits. Checked all three chapter links at both widths.
- Checked independent answers and self-checks, 751 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 142 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 13.P · 0862 Stage 8 Project 5 · High fives

- Added `/lessons/0862/stage-8/high-fives` with 20 original questions, worked explanations and a 60-minute route. SoW 31/3–4, 33/2–3 and 8Sp.02–.04. All fourteen project positions, three extensions and three exits. Compare replayable trials with counts from nested rectangles, account for ties and test unequal wheel sizes. Verified every maximum on grids up to 10 by 10 and all four chapter links.
- Checked independent answers and self-checks, 754 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 142 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 14.1 · 0862 Stage 8 Bearings

- Added `/lessons/0862/stage-8/bearings` with 67 original questions, worked explanations and a 60-minute route. SoW 34/2,6 and 36/2, 8Gp.01 with 8Gg.03. Revisit translations and reflections (50/2–3, 52/2 and 54/2). Eleven opening positions, 53 direction tasks and three exits. Plot a map radius and test a change of direction against parallel north lines, with exact three-digit checks.
- Checked independent answers and self-checks, 756 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 308 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 14.2 · 0862 Stage 8 The midpoint of a line segment

- Added `/lessons/0862/stage-8/the-midpoint-of-a-line-segment` with 48 original questions, worked explanations and a 60-minute route. SoW 34/7, 41/2, 8Gp.02 with TWM.07/.08. Compare three locating methods, critique estimates and recover endpoints. All 45 positions and three exits. An independent calculation caught and corrected the fractional midpoint at Q24 before the final checks.
- Checked independent answers and self-checks, 758 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 136 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 14.3 · 0862 Stage 8 Translating 2D shapes

- Added `/lessons/0862/stage-8/translating-2d-shapes` with 47 original questions, worked explanations and a 60-minute route. SoW 50/2, 52/2, 8Gp.03. All 44 positions and three exits, with a live KaTeX vector, vertex tracks and five candidates for testing translation and congruence. Reverse and combine vectors to recover unknown coordinates.
- Checked independent answers and self-checks, 760 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 112 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 14.4 · 0862 Stage 8 Reflecting shapes

- Added `/lessons/0862/stage-8/reflecting-shapes` with 73 original questions, worked explanations and a 60-minute route. SoW 50/3 and 54/2, 8Gp.04. All 70 positions and three exits use perpendicular joins, both diagonal rules, a four-mirror pattern, independent and successive images and a gallery to identify the mirror from corresponding pairs.
- Checked independent answers and self-checks, 762 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 112 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 14.5 · 0862 Stage 8 Rotating shapes

- Added `/lessons/0862/stage-8/rotating-shapes` with 38 original questions, worked explanations and a 60-minute route. SoW 50/4 and 54/3, 8Gp.05. Use a tracing pin, rotate about centres away from the origin, locate a pin from a labelled pair and compare equivalent turns. Covered 35 positions, three exits and independent numerical rotation checks.
- Checked independent answers and self-checks, 764 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 120 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 14.6 · 0862 Stage 8 Enlarging shapes

- Added `/lessons/0862/stage-8/enlarging-shapes` with 37 original questions, worked explanations and a 60-minute route. SoW 50/5, 54/4, 8Gp.06 with TWM.05. Use whole-number factors on rays, compare corresponding lengths and find a centre by undoing equal steps. All 34 positions followed by three exit prompts.
- Checked independent answers and self-checks, 766 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 120 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 14.R · 0862 Stage 8 Position and transformation · Check your progress

- Added `/lessons/0862/stage-8/position-and-transformation-review` with 24 original questions, worked explanations and a 60-minute route. SoW 36/2, 41/2, 52/2, 54/2–4 and 8Gp.01–.06. Fifteen review positions plus a centre check, five comparison tasks and three exits. Verified the four reader links, Practice snapshots and all seven chapter links at both sizes.
- Checked independent answers and self-checks, 767 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 8 Practice views, 464 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 15.1 · 0862 Stage 8 Converting between miles and kilometres

- Added `/lessons/0862/stage-8/converting-between-miles-and-kilometres` with 61 original questions, worked explanations and a 60-minute route. SoW 34/2 and 36/2, 8Gg.03 with 8Gp.01. The nine opening positions include a metric ruler, triangle and two rotatable solid checks. Follow 26 conversion and 23 comparison positions using two scales, a journey graph and a scale map.
- Checked independent answers and self-checks, 769 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 196 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 15.2 · 0862 Stage 8 The area of a parallelogram and a trapezium

- Added `/lessons/0862/stage-8/the-area-of-a-parallelogram-and-a-trapezium` with 32 original questions, worked explanations and a 60-minute route. SoW 15/4 and 19/3–4, 8Gg.04 and TWM.02. Slide an end triangle, split unequal ends, pair a rotated copy, compare the mean-width rectangle and work backwards from an area. Covers 9 + 14 + 6 positions and three exits.
- Checked independent answers and self-checks, 771 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 100 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 15.3 · 0862 Stage 8 Calculating the volume of triangular prisms

- Added `/lessons/0862/stage-8/calculating-the-volume-of-triangular-prisms` with 36 original questions, worked explanations and a 60-minute route. SoW 15/6 and 21/3, 21/5, 8Gg.06, 8Gg.07 and TWM.02. Compare a prism and its box, move an apex or a slice, separate a roof from its walls and design to a target volume. The 12 + 9 + 12 positions and exits all have rotatable models.
- Checked independent answers and self-checks, 773 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 96 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 15.4 · 0862 Stage 8 Calculating the surface area of triangular prisms and pyramids

- Added `/lessons/0862/stage-8/calculating-the-surface-area-of-triangular-prisms-and-pyramids` with 28 original questions, worked explanations and a 60-minute route. SoW 15/8 and 21/4–5, 8Gg.08 and TWM.02. Match faces of seven prism designs and six square pyramids to nets, inspect the underside, distinguish the face height and work back from the total. Includes all 15 + 10 positions and exits.
- Checked independent answers and self-checks, 775 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 96 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 15.R · 0862 Stage 8 Distance, area and volume · Check your progress

- Added `/lessons/0862/stage-8/distance-area-and-volume-review` with 21 original questions, worked explanations and a 60-minute route. SoW 19/3–4, 21/3–5 and 36/2, 8Gg.03, .04, .06 and .08. An exhibition route, panel cuts, capacity, nets and canopy compare length, area and volume. Twelve review positions plus six comparisons and three exits. Checked the five chapter links.
- Checked independent answers and self-checks, 776 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 196 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 15.P · 0862 Stage 8 Project 6 · Biggest cuboid

- Added `/lessons/0862/stage-8/biggest-cuboid` with 13 original questions, worked explanations and a 60-minute route. SoW 15/8 and 21/4, 8Gg.08 and TWM.02. Six project positions, four transfer cases and three exits. Rotate the box, test exact grid layouts and compare capacity by shortest edge. A second search agreed for all ordered dimension triples on side lengths 6–10. Verified all six chapter links.
- Checked independent answers and self-checks, 778 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 96 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 16.1 · 0862 Stage 8 Interpreting and drawing frequency diagrams

- Added `/lessons/0862/stage-8/interpreting-and-drawing-frequency-diagrams` with 51 original questions, worked explanations and a 60-minute route. SoW 55/4–6, 59/2 and 61/2, 8Ss.03–.05. Keep 14 introductory positions and both sequences of 18 and 16. Draw bars, regroup a list of twenty times, move a boundary marker and compare samples of unequal size. Three exits.
- Checked independent answers and self-checks, 780 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 392 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 16.2 · 0862 Stage 8 Time series graphs

- Added `/lessons/0862/stage-8/time-series-graphs` with 41 original questions, worked explanations and a 60-minute route. SoW 55/4, 55/6 and 59/2, 8Ss.03 and .05. Two runs of 19 positions plus exits move from unequal time intervals and straight-line estimates to paired series, forecast error and quarterly patterns.
- Checked independent answers and self-checks, 782 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 248 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 16.3 · 0862 Stage 8 Stem-and-leaf diagrams

- Added `/lessons/0862/stage-8/stem-and-leaf-diagrams` with 37 original questions, worked explanations and a 60-minute route. SoW 55/4–5, 59/2 and 61/2, 8Ss.03 and .04. Order repeated observations, retain empty stems, interpret three scales, insert new data and compare two sides using median and range. All 34 positions and three exits.
- Checked independent answers and self-checks, 784 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 258 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 16.4 · 0862 Stage 8 Pie charts

- Added `/lessons/0862/stage-8/pie-charts` with 31 original questions, worked explanations and a 60-minute route. SoW 55/4, 55/6 and 59/2, 8Ss.03 and .05. Compare sectors across two different totals, recover counts from exact angles and test an inconsistent chart. Retained 18 + 10 positions followed by three exits.
- Checked independent answers and self-checks, 786 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 248 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 16.5 · 0862 Stage 8 Representing data

- Added `/lessons/0862/stage-8/representing-data` with 46 original questions, worked explanations and a 60-minute route. SoW 55/4, 55/6 and 59/2, 8Ss.03 and .05. A set of twenty paired observations links a scatter diagram, Venn regions and a Carroll table. Compare totals and proportions, spot an unusual observation and distinguish association from causation. Includes 24 + 19 positions and three exits.
- Checked independent answers and self-checks, 788 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 248 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 16.6 · 0862 Stage 8 Using statistics

- Added `/lessons/0862/stage-8/using-statistics` with 45 original questions, worked explanations and a 60-minute route. SoW 55/2, 55/5–6, 57/2 and 61/2, 8Ss.01, .04 and .05. Compare means, medians, modes and spread on one scale, unpack a frequency table, test dice predictions and challenge claims about a wider population. Includes 28 + 14 positions and exits.
- Checked independent answers and self-checks, 790 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 374 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 16.R · 0862 Stage 8 Interpreting and discussing results · Check your progress

- Added `/lessons/0862/stage-8/interpreting-and-discussing-results-review` with 22 original questions, worked explanations and a 60-minute route. SoW 55/4–6, 59/2 and 61/2, 8Ss.03–.05. Thirteen review positions cover boundaries, leaves, shares and distributions. Six applied comparisons and three exits check the conclusions in a museum report. Verified all seven chapter links.
- Checked independent answers and self-checks, 791 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 392 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 1.1 · 0862 Stage 9 Indices

- Added `/lessons/0862/stage-9` with 58 original questions, worked explanations and a 60-minute route. Stage 9 opens at its own book route. SoW 3/3, 5/2–4, 9Ni.02 and 9Ae.02 with TWM.01 and TWM.02. Explore an index ladder, match signed powers and turn a cuboid with fractional sides. Kept the opening I0 and all 8 + 15 + 26 + 6 positions before three exits.
- Checked independent answers and self-checks, 793 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 202 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 1.2 · 0862 Stage 9 Standard form

- Added `/lessons/0862/stage-9/standard-form` with 37 original questions, worked explanations and a 60-minute route. SoW 3/4, 3/6, 5/5–6 for 9Ni.03 and 9Np.01. Explore normalisation, the effect of a carry, a rolling wheel and an exact 64-square doubling board. Covered 13 + 11 + 10 positions and three exits.
- Checked independent answers and self-checks, 795 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 80 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 1.3 · 0862 Stage 9 Small numbers

- Added `/lessons/0862/stage-9/small-numbers` with 35 original questions, worked explanations and a 60-minute route. SoW 3/4, 3/6 and 5/5–6 for 9Ni.03 and 9Np.01. Use negative powers, equivalent forms and a shared microscope scale with clipping and zoom. Covered 11 + 15 + 6 positions, three exits and all three Chapter 1 links.
- Checked independent answers and self-checks, 797 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 80 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 2.1 · 0862 Stage 9 Squares on a right triangle

- Added `/lessons/0862/stage-9/squares-on-a-right-triangle` with 12 original questions, worked explanations and a 60-minute route. SoW 16/8 and 23/2–3, 9Gg.10, TWM.01 and TWM.02. Compare a five-piece dissection, adjoining squares and a second area proof. Checked all 361 dissection inputs. A1a–e, I1, T1, W1–2 and three exits.
- Checked independent answers and self-checks, 799 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 104 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 2.2 · 0862 Stage 9 The hypotenuse

- Added `/lessons/0862/stage-9/the-hypotenuse` with 22 original questions, worked explanations and a 60-minute route. SoW 16/8, 23/2–3 for 9Gg.10, TWM.01–02. Identify a direct length, filter integer triples and analyse a field and a semicircle. Checked all filter results through 65, the arc construction, 8 + 7 + 4 positions and three exits.
- Checked independent answers and self-checks, 801 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 104 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 2.3 · 0862 Stage 9 A shorter side

- Added `/lessons/0862/stage-9/a-shorter-side` with 16 original questions, worked explanations and a 60-minute route. SoW 16/8 and 23/2–3, 9Gg.10 with TWM.01 and TWM.02. Subtract square areas, check a proposed triangle, compare tiles and use a ratio or a shared height. Covered 9 + 4 positions and three exits.
- Checked independent answers and self-checks, 803 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 104 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 2.4 · 0862 Stage 9 Linked triangles

- Added `/lessons/0862/stage-9/linked-triangles` with 9 original questions, worked explanations and a 60-minute route. SoW 16/8 and 23/2–3, 9Gg.10 with TWM.01 and TWM.02. Build a second triangle on a shared hypotenuse, keep an exact intermediate square and reverse a target design. Six linked positions, three exits and all four Chapter 2 routes.
- Checked independent answers and self-checks, 805 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 104 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 3.0 · 0862 Stage 9 Data collection and sampling

- Added `/lessons/0862/stage-9/data-collection-and-sampling` with 27 original questions, worked explanations and a 60-minute route. Unit opener 3.0 preserves the three introductory parts (6 + 11 + 7 positions) before the project. SoW 53/2–3, 55/2 and 59/2, 9Ss.01–02 with TWM.08. Compare 384 repeatable book samples and pilot overlapping, incomplete and corrected time bands. The chapter picker now opens the first listed lesson, with Stage 7 and 8 entries unchanged.
- Checked independent answers and self-checks, 808 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 60 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 3.1 · 0862 Stage 9 Choose one investigation

- Added `/lessons/0862/stage-9/choose-one-investigation` with 20 original questions, worked explanations and a 60-minute route. SoW 53/2–3, 55/2, 59/2, 9Ss.01–02 and TWM.08. Five original investigations let pupils collect simulated data, compare pilot and full samples, present evidence and improve a plan. All 15 project positions, K2, T6, three exits and both Chapter 3 routes verified.
- Checked independent answers and self-checks, 810 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 60 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 4.1 · 0862 Stage 9 Circumference of a circle

- Added `/lessons/0862/stage-9/circumference-of-a-circle` with 22 original questions, worked explanations and a 60-minute route. SoW 16/2 and 18/3–4, 9Gg.01 with TWM.07–08. Unroll a wheel, compare values of π, trace five boundary types, critique a join and measure extra distance between circular lanes. Covered 8 + 7 + 4 positions and exits.
- Checked independent answers and self-checks, 812 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 124 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 4.2 · 0862 Stage 9 Area of a circle

- Added `/lessons/0862/stage-9/area-of-a-circle` with 29 original questions, worked explanations and a 60-minute route. SoW 16/2, 16/4, 18/3–4 and 19/2, 9Gg.01 and 9Gg.03 with TWM.07–08. Rearrange sectors, count partial cells, critique early rounding and test all 256 configurations of a square logo. Covered 11 + 7 + 8 positions and exits.
- Checked independent answers and self-checks, 814 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 124 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 4.3 · 0862 Stage 9 Discs, frames and rings

- Added `/lessons/0862/stage-9/discs-frames-and-rings` with 15 original questions, worked explanations and a 60-minute route. SoW 16/2, 16/4, 18/3–4 and 19/2 for 9Gg.01, 9Gg.03 and TWM.07–08. Contrast constant coverage with rim length, trace a spiral and test a claim about semicircles. Covered all 7 + 5 positions and exits and checked Chapter 4 navigation.
- Checked independent answers and self-checks, 816 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 124 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 5.0 · 0862 Stage 9 Order of operations

- Added `/lessons/0862/stage-9/order-of-operations` with 10 original questions, worked explanations and a 60-minute route. SoW 9/3 and 11/2, 9Ae.01. The opening unit precedes 5.1. Calculate independent branches, distinguish signed powers and compare three operation paths with a common input. All seven positions and three exits.
- Checked independent answers and self-checks, 818 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 58 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 5.1 · 0862 Stage 9 Brackets, fraction bars and substitution

- Added `/lessons/0862/stage-9/brackets-fraction-bars-and-substitution` with 20 original questions, worked explanations and a 60-minute route. SoW 9/3, 11/2 for 9Ae.01. Both parts of 5.1 share a lesson in order, with 11 bracket and fraction positions, six substitution and comparison tasks and three exits. Check exact grouping, undefined expressions and Chapter 5 links.
- Checked independent answers and self-checks, 820 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 58 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 6.1 · 0862 Stage 9 Large and small distances

- Added `/lessons/0862/stage-9/large-and-small-distances` with 31 original questions, worked explanations and a 60-minute route. SoW 16/3 and 18/2 for 9Gg.02. Track a light signal, compare one-way and round-trip time, change eight metric prefixes, magnify specimens and count turns. Checked all 9 + 13 + 6 positions and exits.
- Checked independent answers and self-checks, 822 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 168 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public release packaging

- The first Hostinger build of e6d112ec generated 326 pages and exhausted the 6 GiB heap during file tracing. Keep the 7112 original figures in the shared standalone output through the API routes. Exclude the repeated include list from all 322 static public lessons. Use the verified 11 GiB heap ceiling for the Next build process and its workers only.
- Checked route matching against the full public catalogue, source asset coverage, subprocess options, credential filtering and ESLint. The lesson content, runtime settings, access rules and database schema are unchanged.

### 2026-12-25 · Public lesson 6.2 · 0862 Stage 9 Units for mass and capacity

- Added `/lessons/0862/stage-9/units-for-mass-and-capacity` with 42 original questions, worked explanations and a 60-minute route. SoW 16/3 and 18/2, 9Gg.02. Compare mass and capacity, estimate portions and correct unit errors. Rotatable tanks link changes in dimensions, depth and capacity. Four models cover all 15 + 12 + 12 positions, then three exits.
- Checked independent answers and self-checks, 824 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 168 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 6.3 · 0862 Stage 9 Digital storage

- Added `/lessons/0862/stage-9/digital-storage` with 21 original questions, worked explanations and a 60-minute route. All 18 positions and exits. 9Gg.02 prefix transfer (SoW 16/3 and 18/2), 9Nf.06 decimal division and TWM.02 (24/6 and 26/6). Predict the last file that fits, challenge a rule about doubling file size and distinguish bits from bytes.
- Checked independent answers and self-checks, 826 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 222 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 7.1 · 0862 Stage 9 Interpreting and discussing results

- Added `/lessons/0862/stage-9/interpreting-and-discussing-results` with 36 original questions, worked explanations and a 60-minute route. SoW 53/4–6, 55/3–5 and 57/3 for 9Ss.03–05 and TWM.08. Challenge headlines with two kinds of distance, scatter, fitted lines, circle areas, frequency profiles and unequal widths. Checked 7 + 10 + 8 + 8 positions and exits.
- Checked independent answers and self-checks, 828 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 172 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 7.2 · 0862 Stage 9 Stem-and-leaf diagrams and frequency polygons

- Added `/lessons/0862/stage-9/stem-and-leaf-diagrams-and-frequency-polygons` with 23 original questions, worked explanations and a 60-minute route. SoW 53/4–6, 55/5 and 57/3, 9Ss.03–05 and TWM.08. Preserve ordered leaves when splitting, compare centres, and test a claim about class midpoints. Four sets of five positions and three exits.
- Checked independent answers and self-checks, 830 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 110 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 7.3 · 0862 Stage 9 Choosing a representation

- Added `/lessons/0862/stage-9/choosing-a-representation` with 10 original questions, worked explanations and a 60-minute route. SoW 53/4, 53/6, 55/3–5, 9Ss.03 and 9Ss.05 with TWM.08. Translate overlaps, tally visits, compare counts with proportions and challenge a prediction at a tie. T6–T12 and three exits complete.
- Checked independent answers and self-checks, 832 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 110 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 8.1 · 0862 Stage 9 Volume of a prism

- Added `/lessons/0862/stage-9/volume-of-a-prism` with 33 original questions, worked explanations and a 60-minute route. 9Gg.04 and SoW 16/5, 21/2. Derive volume by sweeping sections, compare equal-area ends and move between flat and rotated views. Check cylinder bores and immersed cubes in 3D. All 8 + 5 + 7 + 7 + 3 positions and exits.
- Checked independent answers and self-checks, 834 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 212 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 8.2 · 0862 Stage 9 Surface area of a prism

- Added `/lessons/0862/stage-9/surface-area-of-a-prism` with 18 original questions, worked explanations and a 60-minute route. 9Gg.04–05 and SoW 16/5–6, 21/3–4. Unroll a cylinder, reconstruct exposed faces, check roof slopes by Pythagoras and test a fixed-volume conjecture with three rotatable models. All 5 + 6 + 4 positions and exits.
- Checked independent answers and self-checks, 836 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 280 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 8.3 · 0862 Stage 9 Pendant design and plane symmetry

- Added `/lessons/0862/stage-9/pendant-design-and-plane-symmetry` with 9 original questions, worked explanations and a 60-minute route. 9Gg.04–06 and SoW 16/5–7, 21/4. Design six new pendants T9–T14, sketch and unfold the nets, test reflected vertices and compare equal areas or perimeters in a rotating 3D lab. Checked all Chapter 8 links.
- Checked independent answers and self-checks, 838 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 176 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 9.1 · 0862 Stage 9 Rational and irrational numbers

- Added `/lessons/0862/stage-9/rational-and-irrational-numbers` with 45 original questions, worked explanations and a 60-minute route. 9Ni.01, supporting 9Ni.04, SoW 3/2, 3/5, 7/2 and 8/2, TWM.01 and .04. Test decimal rules, enumerate unordered root pairs, compare areas and diagonals, justify universal claims and supply counterexamples. All 9 + 8 + 7 + 9 + 9 positions and exits.
- Checked independent answers and self-checks, 840 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 44 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 10.1 · 0862 Stage 9 Mutually exclusive events

- Added `/lessons/0862/stage-9/mutually-exclusive-events` with 32 original questions, worked explanations and a 60-minute route. 9Sp.01 and SoW 31/2, 33/2. Decide when to add, challenge a partition, balance linked probabilities and test exact prime counts against rounded displays. All 9 + 8 + 6 + 6 positions and exits.
- Checked independent answers and self-checks, 842 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 62 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 10.R · 0862 Stage 9 Section 1 review

- Added `/lessons/0862/stage-9/section-1-review` with 22 original questions, worked explanations and a 60-minute route. Section 1 review across 11 readers and 12 objectives. SoW 5, 8, 11, 18, 21, 23, 33, 55 and 57. Test special cases, generalise, challenge evidence and improve a sampling frame. All 7 + 7 + 5 positions, three exits, two rotatable prisms and Chapter 10 links.
- Checked independent answers and self-checks, 844 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 22 Practice views, 812 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 11.1 · 0862 Stage 9 Upper and lower limits

- Added `/lessons/0862/stage-9/upper-and-lower-limits` with 48 original questions, worked explanations and a 60-minute route. 9Np.02 and SoW 9/2, 15/2. Recover possible counts, test continuous boundaries on a seven-pin production run, compare records and vary both field dimensions. All 18 + 27 positions and exits.
- Checked independent answers and self-checks, 846 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 50 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 11.2 · 0862 Stage 9 Multiplying and dividing by powers of 10

- Added `/lessons/0862/stage-9/multiplying-and-dividing-by-powers-of-10` with 55 original questions, worked explanations and a 60-minute route. 9Np.01 and SoW 3/6, 5/5–6. Shift digits between fixed columns, compare inverse operations and extend one-step rows to a gridded rotatable cube. Test ratio direction and recover missing powers. All 23 + 29 positions and exits.
- Checked independent answers and self-checks, 848 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 80 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 11.3 · 0862 Stage 9 Further multiplication and division

- Added `/lessons/0862/stage-9/further-multiplication-and-division` with 44 original questions, worked explanations and a 60-minute route. 9Nf.06, SoW 24/6 and 26/6, TWM.02. Compare lattice and area products, generalise the effect of decimal factors and check layouts and fuel prices. All 7 + 16 + 12 + 6 positions and exits. Verified Chapter 11 links.
- Checked independent answers and self-checks, 850 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 54 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 12.1 · 0862 Stage 9 Analysing and comparing grouped data

- Added `/lessons/0862/stage-9/analysing-and-comparing-grouped-data` with 40 original questions, worked explanations and a 60-minute route. 9Ss.04–05 and SoW 53/5–6, 57/2–3, TWM.08. Regroup integer sizes, slide continuous data without changing frequencies, compare raw times and illustrative monthly temperatures, improve claims and reconstruct tables. All 10 + 6 + 4 + 17 positions and exits.
- Checked independent answers and self-checks, 852 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 110 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 12.2 · 0862 Stage 9 Interpreting graphs and ‘fake news’

- Added `/lessons/0862/stage-9/interpreting-graphs-and-fake-news` with 40 original questions, worked explanations and a 60-minute route. 9Ss.05, supporting 9Ss.01–02 and .04, SoW 53/6, 57/3 and 59/2, TWM.08. Repair a bar scale, compare counts and percentages, trial a travel enquiry and match age profiles to check a reversed ranking. All 7 + 10 + 6 + 6 + 8 positions, exits and Chapter 12 links.
- Checked independent answers and self-checks, 854 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 6 Practice views, 170 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 13.1 · 0862 Stage 9 Symmetry in three dimensions

- Added `/lessons/0862/stage-9/symmetry-in-three-dimensions` with 27 original questions, worked explanations and a 60-minute route. 9Gg.06 and SoW 16/7, 21/4. Find mirrors of six families, compare prisms and pyramids and build nine-column solids from 19,683 height plans. Test every candidate with 3D reflections including a staircase. All 13 + 11 positions and exits.
- Checked independent answers and self-checks, 856 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 88 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 13.2 · 0862 Stage 9 Enlargement

- Added `/lessons/0862/stage-9/enlargement` with 21 original questions, worked explanations and a 60-minute route. 9Gp.06 and SoW 48/5, 52/2–3. Construct corresponding rays from outside, on and inside a shape. Recover hidden centres and test a stretched candidate against all vertices. All 6 + 5 + 7 positions and exits.
- Checked independent answers and self-checks, 858 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 118 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 13.3 · 0862 Stage 9 Combinations of transformations

- Added `/lessons/0862/stage-9/combinations-of-transformations` with 23 original questions, worked explanations and a 60-minute route. 9Gp.03–05 and SoW 48/2–4, 50/2. Reverse a pair of rigid moves, match a marker to four targets and justify congruence. All 6 + 8 + 6 positions and exits.
- Checked independent answers and self-checks, 860 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 110 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 13.4 · 0862 Stage 9 Describing transformations

- Added `/lessons/0862/stage-9/describing-transformations` with 9 original questions, worked explanations and a 60-minute route. 9Gp.03–06 and SoW 48/2–5, 50/2, 52/3. Recover each move independently, reconstruct the middle frame and refute a false match. Both sets of three positions, exits and all chapter links checked.
- Checked independent answers and self-checks, 862 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 228 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 14.1 · 0862 Stage 9 Recurring and terminating decimals

- Added `/lessons/0862/stage-9/recurring-and-terminating-decimals` with 35 original questions, worked explanations and a 60-minute route. 9Nf.01 and TWM.03 from SoW 3/7, 8/3. Trace division and dot notation, classify reduced fractions and challenge six conjectures with a moving window of twelve fractions. All 11 + 7 + 14 positions and exits.
- Checked independent answers and self-checks, 864 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 60 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 14.2 · 0862 Stage 9 Addition and subtraction

- Added `/lessons/0862/stage-9/addition-and-subtraction` with 25 original questions, worked explanations and a 60-minute route. 9Nf.02, 9Nf.04 and SoW 24/2, 24/4, 26/2, 26/5. Predict, compare two signed paths, calculate in two exact forms and track stock to a whole-millilitre purchase. All 6 + 16 positions and exits.
- Checked independent answers and self-checks, 866 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 104 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 14.3 · 0862 Stage 9 Multiplication and division

- Added `/lessons/0862/stage-9/multiplication-and-division` with 40 original questions, worked explanations and a 60-minute route. 9Nf.03, 9Nf.04, 9Nf.06, TWM.02 and TWM.04 from SoW 24/3–4, 24/6, 26/3, 26/5–6. Justify reciprocals, cancel factors, compare grouped powers, model overtaking and repack deliveries. All 8 + 13 + 7 + 9 positions, exits and three chapter links.
- Checked independent answers and self-checks, 868 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 98 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 15.1 · 0862 Stage 9 Expanding the product of two algebraic expressions

- Added `/lessons/0862/stage-9/expanding-the-product-of-two-algebraic-expressions` with 20 original questions, worked explanations and a 60-minute route. 9Ae.02, TWM.02 and SoW 9/4, 11/3–4. Distribute with signed and proportional grids, identify perpendicular heights and remove a corner. Check coefficients by interpolation. All 7 + 10 positions and exits.
- Checked independent answers and self-checks, 870 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 58 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 15.2 · 0862 Stage 9 Expanding by inspection

- Added `/lessons/0862/stage-9/expanding-by-inspection` with 36 original questions, worked explanations and a 60-minute route. 9Ae.02 and TWM.02 from SoW 9/4, 11/3–4. Generalise sign changes, test both conditions for integer factors and explain the missing square in a fixed-perimeter construction. All 13 + 13 + 7 positions and exits.
- Checked independent answers and self-checks, 872 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 58 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 15.3 · 0862 Stage 9 Simplifying algebraic expressions

- Added `/lessons/0862/stage-9/simplifying-algebraic-expressions` with 32 original questions, worked explanations and a 60-minute route. 9Ae.02, 9Ni.02, TWM.01 and TWM.02 from SoW 3/3, 5/2–4. Compare powered lengths and apply signed index rules to four shapes. Independently checked expressions at 25 input pairs. All 8 + 13 + 8 positions and exits.
- Checked independent answers and self-checks, 874 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 4 Practice views, 114 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 15.4 · 0862 Stage 9 Simplifying algebraic fractions

- Added `/lessons/0862/stage-9/simplifying-algebraic-fractions` with 31 original questions, worked explanations and a 60-minute route. 9Ae.02 and SoW 24/9, 26/4. Preserve excluded inputs, simplify complete factors and reconstruct lengths with tiles and four border strips. Extended the coefficient range of the Stage 9 board for the new fractions. All 10 + 11 + 7 positions, exits and four links.
- Checked independent answers and self-checks, 876 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 58 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 16.1 · 0862 Stage 9 Independent and combined events

- Added `/lessons/0862/stage-9/independent-and-combined-events` with 63 original questions, worked explanations and a 60-minute route. 9Sp.02–03 and TWM.07 from SoW 31/3–4 and 33/3–5. Compare sampling rules, audit independence in six samples, simulate unequal spinners and calculate paths with two and three types. All 9 + 10 + 14 + 9 + 11 + 7 positions, exits and chapter navigation.
- Checked independent answers and self-checks, 878 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 62 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 17.1 · 0862 Stage 9 Constructions

- Added `/lessons/0862/stage-9/constructions` with 33 original questions, worked explanations and a 60-minute route. 9Gg.11 and TWM.05 from SoW 36/5, 40/2–3. Reconstruct equal arcs, halve angles, repair a bisector, locate a centre and inscribe and nest four polygons. All 5 + 5 + 8 + 7 + 5 positions and exits.
- Checked independent answers and self-checks, 880 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 114 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 17.2 · 0862 Stage 9 Polygons

- Added `/lessons/0862/stage-9/polygons` with 27 original questions, worked explanations and a 60-minute route. 9Gg.07–08 and TWM.01, .02 and .04 from SoW 36/2–3 and 38/2–4. Derive the sum by triangles, measure signed turns and test tiling constraints and a growing honeycomb. All 6 + 7 + 6 + 5 positions and exits.
- Checked independent answers and self-checks, 882 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 100 task-version mappings and 22 read-only checksums.

### 2026-12-25 · Public lesson 17.3 · 0862 Stage 9 Angle relationships and polygons

- Added `/lessons/0862/stage-9/angle-relationships-and-polygons` with 15 original questions, worked explanations and a 60-minute route. 9Gg.07–09 from SoW 36/2–4 and 38/5. Solve linked angles using marked equal sides and parallel lines, then exchange a hidden-angle diagram. Independent vector checks for every angle label. All 4 + 5 + 3 positions, exits and links.
- Checked independent answers and self-checks, 884 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 100 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 18.1 · 0862 Stage 9 Algebraic expressions

- Added `/lessons/0862/stage-9/algebraic-expressions` with 37 original questions, worked explanations and a 60-minute route. 9Ae.03 from SoW 9/5 and 11/5. Translate words into expressions and back, check powers and real roots, model photograph margins and rotate a cube, gable prism and regular octahedron. All 10 + 12 + 12 positions and exits.
- Checked independent answers and self-checks, 886 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 58 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 18.2 · 0862 Stage 9 Formulae

- Added `/lessons/0862/stage-9/formulae` with 59 original questions, worked explanations and a 60-minute route. 9Ae.04 from SoW 9/6 and 11/6. Reverse operations, recover dimensions, inspect polyhedra and a cylinder, separate cube arrays and prove a hexagon area two ways. All 8 + 12 + 9 + 10 + 8 + 9 positions, exits and links.
- Checked independent answers and self-checks, 888 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 88 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 19.1 · 0862 Stage 9 Expected and relative frequencies

- Added `/lessons/0862/stage-9/expected-and-relative-frequencies` with 42 original questions, worked explanations and a 60-minute route. 9Sp.04 from SoW 31/5 and 35/2–3. TWM.03–04 through prediction and evidence. Compare a manual tally, repeated die runs, linked sum grid, triangular spinner and complementary graphs. All 10 + 6 + 7 + 10 + 6 positions, exits and links.
- Checked independent answers and self-checks, 890 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 72 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 20.1 · 0862 Stage 9 Equations

- Added `/lessons/0862/stage-9/equations` with 34 original questions, worked explanations and a 60-minute route. 9Ae.05 from SoW 9/7 and 13/2. Preserve equivalence and excluded inputs, translate division into words, compare radial lengths, opposite sides and trapezium areas. All 9 + 12 + 10 positions and exits.
- Checked independent answers and self-checks, 892 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 50 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 20.2 · 0862 Stage 9 Inequalities

- Added `/lessons/0862/stage-9/inequalities` with 34 original questions, worked explanations and a 60-minute route. 9Ae.07 from SoW 9/9 and 15/3–4. Negative multipliers and reflection, compare linear graphs with a movable probe, draw strict and inclusive endpoints and intersect real-world restrictions. All 9 + 13 + 9 positions and exits.
- Checked independent answers and self-checks, 894 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 50 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 20.R · 0862 Stage 9 Section 2 review

- Added `/lessons/0862/stage-9/section-2-review` with 21 original questions, worked explanations and a 60-minute route. Section 2 review. Eleven objectives and eight readers from SoW 11, 15, 26, 33, 35, 40, 52 and 57. TWM.02, .03, .04, .05, .07 and .08 through generalisation, prediction, evidence, construction, challenge and improving estimates. All 5 + 6 + 7 positions, exits and links.
- Checked independent answers and self-checks, 895 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 16 Practice views, 596 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 21.1 · 0862 Stage 9 Term-to-term rules

- Added `/lessons/0862/stage-9/term-to-term-rules` with 27 original questions, worked explanations and a 60-minute route. 9As.01 from SoW 41/2 and 43/2. TWM.01, .07, .08 through sample selection, critique and revision. Compare position and feedback, turn layers of cubes, reverse powers and reach a target. All 7 + 11 + 6 positions and exits.
- Checked independent answers and self-checks, 897 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 70 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 21.2 · 0862 Stage 9 The nth term

- Added `/lessons/0862/stage-9/the-nth-term` with 25 original questions, worked explanations and a 60-minute route. 9As.02 from SoW 41/3 and 43/3. Discrete positions, coverable card sequences, exact fractional changes, proving a match and inverse membership. All 18 + 4 positions and exits.
- Checked independent answers and self-checks, 899 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 70 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 21.3 · 0862 Stage 9 Non-linear sequences

- Added `/lessons/0862/stage-9/non-linear-sequences` with 58 original questions, worked explanations and a 60-minute route. 9As.01–02 from SoW 41/2–3, 43/2–4. TWM.01, .07 and .08 through examples, a counterexample and an improved position rule. Difference triangles, shifted squares, coloured tile arrays and rotatable cuboids. All 12 + 16 + 16 + 11 positions, exits and links.
- Checked independent answers and self-checks, 901 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 70 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 22.1 · 0862 Stage 9 Compound percentages

- Added `/lessons/0862/stage-9/compound-percentages` with 38 original questions, worked explanations and a 60-minute route. 9Nf.05 from SoW 24/5 and 28/2. Compare simple and compound growth, retention and inverse factors, two-fund crossings, first whole periods and four frequencies with final rounding only. All 6 + 7 + 9 + 6 + 7 positions, exits and links.
- Checked independent answers and self-checks, 903 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 60 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 23.1 · 0862 Stage 9 Scale and area factors of enlargement

- Added `/lessons/0862/stage-9/scale-and-area-factors-of-enlargement` with 21 original questions, worked explanations and a 60-minute route. 9Gp.07 with 9Gp.06 from SoW 48/5–6 and 52/2–3. Tiling proof, comparison plot, inverse area ratios, unequal stretches and moving the centre. All 6 + 7 + 5 positions, exits and links.
- Checked independent answers and self-checks, 905 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 118 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 24.1 · 0862 Stage 9 Inputs and outputs

- Added `/lessons/0862/stage-9/inputs-and-outputs` with 32 original questions, worked explanations and a 60-minute route. 9As.03 from SoW 41/4 and 45/2. Link four function representations, distinguish missing or shared outputs, reverse square and cube operations and compare two graphs at a horizontal target. All 6 + 7 + 6 + 10 positions and exits.
- Checked independent answers and self-checks, 907 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 44 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 24.2 · 0862 Stage 9 Linear functions

- Added `/lessons/0862/stage-9/linear-functions` with 33 original questions, worked explanations and a 60-minute route. 9As.04 from SoW 41/5, 45/2 and 47/2. Rearrange linear rules, distinguish fixed charges and variable rates and enumerate feasible whole pairs for seats, sales and transport. All 10 + 8 + 12 positions, exits and links.
- Checked independent answers and self-checks, 909 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 44 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 25.1 · 0862 Stage 9 Line segments

- Added `/lessons/0862/stage-9/line-segments` with 42 original questions, worked explanations and a 60-minute route. 9Gp.02 from SoW 41/9 and 47/7–8. Signed coordinate splits, midpoint and missing endpoints, symmetric kite, labelled steps, extensions and a tower with collinear corners. All 7 + 12 + 12 + 8 positions, exits and links.
- Checked independent answers and self-checks, 911 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 110 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 26.1 · 0862 Stage 9 Surds

- Added `/lessons/0862/stage-9/surds` with 29 original questions, worked explanations and a 60-minute route. 9Ni.04 and 9Ni.01 from SoW 3/5 and 7/2. Classify irrational roots, bracket and round with a midpoint test, transfer bounds to a rectangle diagonal, perimeters and surfaces of rotatable cubes. All 7 + 7 + 6 + 6 positions, exits and links.
- Checked independent answers and self-checks, 913 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 44 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 27.1 · 0862 Stage 9 Plotting functions

- Added `/lessons/0862/stage-9/plotting-functions` with 26 original questions, worked explanations and a 60-minute route. 9As.05 from SoW 41/6 and 47/2–3. TWM.05 through characterising shifted square curves. Construct tables, plot lines and smooth quadratics, test intercepts and common points. All 7 + 9 + 7 positions and exits.
- Checked independent answers and self-checks, 915 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 64 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 27.2 · 0862 Stage 9 Deducing equations from graphs

- Added `/lessons/0862/stage-9/deducing-equations-from-graphs` with 95 original questions, worked explanations and a 60-minute route. 9As.06 from SoW 41/7 and 47/4. TWM.05–06 through signed triangles, horizontal and vertical exceptions, classifying equations and reflecting a graph. Corrected the fractional intercept of D in independent QA. All 27 + 35 + 18 + 12 positions and exits.
- Checked independent answers and self-checks, 917 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 64 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 27.3 · 0862 Stage 9 Solving simultaneous equations graphically

- Added `/lessons/0862/stage-9/solving-simultaneous-equations-graphically` with 18 original questions, worked explanations and a 60-minute route. 9Ae.06 from SoW 13/3. TWM.07 by critiquing reversed coordinates and dependent conditions. Two-line plotter with exact signed coordinates, parallel and coincident lines, constructions and triangle area. All 10 + 5 positions and three exits.
- Checked independent answers and self-checks, 919 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 48 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 27.4 · 0862 Stage 9 Approximate solutions

- Added `/lessons/0862/stage-9/approximate-solutions` with 14 original questions, worked explanations and a 60-minute route. 9Ae.06 and TWM.07 from SoW 13/3. Evaluate precision, compare competing readings and diagnose early rounding with a three-scale plot and signed discrepancies. W7, D1a–D5b and three exits. Checked readings by bisection and the required decimal places.
- Checked independent answers and self-checks, 921 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 48 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 27.5 · 0862 Stage 9 Solving simultaneous equations algebraically

- Added `/lessons/0862/stage-9/solving-simultaneous-equations-algebraically` with 26 original questions, worked explanations and a 60-minute route. 9Ae.06 from SoW 13/3. TWM.07 critiques a subtraction and the precision of a graph. Scalable coefficient board and two-line lab, whole-equation operations, recovery and checking. All 7 + 16 positions and three exits, with independent quarter-grid verification.
- Checked independent answers and self-checks, 923 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 48 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 27.6 · 0862 Stage 9 Harder cases

- Added `/lessons/0862/stage-9/harder-cases` with 21 original questions, worked explanations and a 60-minute route. 9Ae.06 from SoW 13/3 with TWM.07. Scale full equations and critique dependent or inconsistent data. Two proportional strips model lengths, prices and tile areas. All 8 + 10 positions and exits, checked all six chapter links.
- Checked independent answers and self-checks, 925 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 48 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 28.1 · 0862 Stage 9 Bearings and distances

- Added `/lessons/0862/stage-9/bearings-and-distances` with 27 original questions, worked explanations and a 60-minute route. 9Gp.01 from SoW 36/6 and 40/4–5. Added TWM.04 evidence through independent bearings and route verification. Movable sight rays and a shared flight ruler, island and town clues. Complete 6 + 5 + 4 + 3 + 6 sequence and exits.
- Checked independent answers and self-checks, 927 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 114 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 29.1 · 0862 Stage 9 Ratio

- Added `/lessons/0862/stage-9/ratio` with 26 original questions, worked explanations and a 60-minute route. 9Nf.08, SoW 24/8 and 30/3. Added TWM.04 by justifying comparison denominators and triangle feasibility. Counts and normalised bars, decimal weights, fixed totals and perimeter lab. Complete 9 + 8 + 6 positions and exits.
- Checked independent answers and self-checks, 929 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 52 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 29.2 · 0862 Stage 9 Working backwards with ratios

- Added `/lessons/0862/stage-9/working-backwards-with-ratios` with 23 original questions, worked explanations and a 60-minute route. 9Nf.08, SoW 24/8 and 30/3. Added TWM.04 by testing proposed counts and polygon designs. A movable bracket identifies a share or gap, and an angle display checks strict convexity. Full 13 + 7 positions, linked ratios and three exits.
- Checked independent answers and self-checks, 931 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 52 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 29.3 · 0862 Stage 9 Direct proportion

- Added `/lessons/0862/stage-9/direct-proportion` with 23 original questions, worked explanations and a 60-minute route. 9Nf.07, SoW 24/7 and 30/2. TWM.07 critiques fixed fees and purchase constraints. Reversible double number line with additive charge, pack comparison, classroom exchange rates and fixed-team bridge model. Complete 14 + 6 positions and exits.
- Checked independent answers and self-checks, 933 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 52 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 29.4 · 0862 Stage 9 Inverse proportion

- Added `/lessons/0862/stage-9/inverse-proportion` with 21 original questions, worked explanations and a 60-minute route. 9Nf.07 from SoW 24/7 and 30/2. TWM.07 tests a fixed delay, percentage claim and strict deadline. Shared-scale work rectangles and a staffing comparison with the next smaller team. All 11 + 7 positions, exits and four chapter links.
- Checked independent answers and self-checks, 935 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 52 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 30.1 · 0862 Stage 9 Travel graphs

- Added `/lessons/0862/stage-9/travel-graphs` with 42 original questions, worked explanations and a 60-minute route. 9As.07, SoW 41/8 and 47/6. TWM.07 distinguishes a secant from a tangent. Seven graph settings with moving cursor, paired traces, switchable tangent and numerical data in prompts. All 6 + 10 + 15 + 8 positions and exits, checked using independent motion simulation, area sums and centred differences.
- Checked independent answers and self-checks, 937 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 60 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 30.2 · 0862 Stage 9 Graphs in real-life contexts

- Added `/lessons/0862/stage-9/graphs-in-real-life-contexts` with 25 original questions, worked explanations and a 60-minute route. 9As.07 from SoW 41/8 and 47/5. TWM.07 critiques extrapolation and distinguishes observations from hypotheses. Five cost, value, water and conversion plots, adjustable fan ramps and paired cooling predictions. All 10 + 9 + 3 positions and exits.
- Checked independent answers and self-checks, 939 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 2 Practice views, 60 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public lesson 30.R · 0862 Stage 9 Section 3 review

- Added `/lessons/0862/stage-9/section-3-review` with 25 original questions, worked explanations and a 60-minute route. Complete Section 3 review through K10c with three exits, ten objectives mapped to nine readers (SoW 7/2, 28/2, 30/2, 40/4–5, 43/3–4, 47/2–8 and 52/2). TWM.05–07 by characterising rules, classifying lines and evaluating estimates. Includes a rotatable cube and adjustable price plot with accessible table. Checked all three chapter links.
- Checked independent answers and self-checks, 941 native tests, ESLint, isolated Webpack, five Edge tests at 375 and 1280 px including touch, A4, keyboard and no-JS access. Matched 18 Practice views, 692 task-version mappings and 22 read-only checksums.

### 2026-12-26 · Public Interactive Lessons directory

- Added Interactive Lessons beside Practice on Home. The book at `/lessons` links to 384 public lessons across 88 chapters. The 246 Lower Secondary lessons cover Stage 7 (88), Stage 8 (83) and Stage 9 (75), including 60 new Stage 9 lessons since 2410c7c3. IGCSE 0580 has 136 lessons and 9709 has two pilots.
- Search by stage, course, topic or section. Choose a title for contents or the 60 min button to present. The library remembers the selected chapter and shares colour settings with each public book. Private Presentations, assessment, Practice and database logic are unchanged.
- Local release checks passed. ESLint, 955 native tests, Webpack and standalone output, all 382 lesson documents with 18,181 questions and solutions, and 7,112 original figure checksums. Edge covered the 768 directory links at 375 and 1280 px, five navigation tests including a JavaScript-disabled reader, 15 representative routes and touch checks with the fullscreen API unavailable in all 60 new lessons.

### 2026-12-26 · Public lesson queue after f81561cc

- Reconciled the [work queue](arena-public-lessons-queue.json) with the published directory and the [production plan](ARENA-PUBLIC-LESSONS-AND-PRACTICE-PLAN-RU.md#queue). Retain the 382 complete book entries and extend both 9709 pilot topics in place. Start with 0606 Quadratic functions, objective 2.1.
- Mapped 65 queued units to 252 local SoW rows. Defer 9709 P2 and P6 until a separate decision. Keep 9231 Further Statistics in scope. Track separate Practice and deployment checks outside the lesson queue. No shift started.

### 2026-12-26 · 0606 Quadratic functions · 2.1 Completing the square and turning points

- Added the public 0606 book at `/lessons/0606` and linked it from Interactive Lessons and the existing turning-point reader. SoW 2025–27 table 3 row 3 covers objective 2.1. The new 60-minute route selects 21 of 29 original questions, with six examples, worked solutions, two square models and two new SVG experiments on symmetry and restricted domains.
- Verified all answers, equivalent inputs, KaTeX and 4,160 closed interval cases. No matching prompts found among 18,181 public questions or in the nine local 0606 quadratics files. ESLint, 958 native tests, TypeScript, Webpack and standalone output passed.
- Edge passed five library checks and six lesson checks including 375 and 1280 px, touch edits, reading without JavaScript, saved position, themes and A4. Also tested the 1366 × 768 classroom fallback without the fullscreen API. Both Practice views, 72 task/version mappings and checksums for 22 local tables matched the baseline. Local only.

### 2026-12-26 · 0606 Quadratic functions · 2.2 Sketching quadratics and finding the range

- Added `/lessons/0606/sketching-and-range` to the public book and bounded-range reader for SoW 2025–27 table 3 row 4. The 60-minute route selects 21 of 30 original questions. Six worked examples lead from sketching and matching equations to restricted domains. Three SVG labs reveal intercepts, compare open and closed ends and switch from an interval to integer settings.
- Checked the answers, all card combinations, KaTeX, 2,886 intercept cases, 3,300 domain cases and 2,071 rendered graphs. Separated adjacent discrete readings on narrow screens. No matching prompts among 18,210 earlier public questions or the nine 0606 quadratics files.
- Passed ESLint, 962 native tests, TypeScript, Webpack, standalone output and 18 Edge tests across the catalogue and both 0606 lessons. The checks included 375 and 1280 px, touch, bookmarks, themes, A4 and reading without JavaScript. Verified the classroom fallback at 1366 × 768. Both Practice views, 48 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Quadratic functions · 2.3a The discriminant and real roots

- Added `/lessons/0606/discriminant-and-real-roots` to the public book and existing discriminant reader for the first part of SoW 2025–27 table 3 row 5. Six examples and 21 of 30 original questions form the 60-minute route. Three SVG experiments connect the sign of the discriminant to the graph, move through a repeated root and compare scaled equations. The line and curve cases follow in 2.3b.
- Verified every answer, card combination and KaTeX expression, all 12,789 coefficient triples, 4,930 translation settings, 1,080 scaling cases and 1,461 rendered plots. No matching prompts among 18,240 previous questions or nine local quadratics files. Kept the plot clear of the axis label and checked the zoom for close roots.
- Passed ESLint, 966 native tests, TypeScript, Webpack, standalone output and 12 Edge tests. Covered both routes, 375 and 1280 px, touch edits, saved position, themes, A4, no JavaScript and a 1366 × 768 classroom fallback. Both Practice views, 75 task/version mappings and 22 table checksums matched. Local only.

### 2026-12-26 · 0606 Quadratic functions · 2.3b Lines, parabolas and tangency

- Added `/lessons/0606/lines-and-parabolas` and linked the existing tangency reader for the second part of SoW 2025–27 table 3 row 5. Six examples and 21 of 30 original questions form the 60-minute route. Three SVG experiments switch between the original graphs and their difference, slide a parallel line through contact and turn a line about a fixed point.
- Checked all answers and KaTeX, 4,680 pairs of graph views, all 3,978 parallel family boundaries, 3,094 pivot settings and 2,083 rendered plots. No matching prompts among the 18,270 earlier public questions or the nine 0606 quadratics files.
- Passed ESLint, 970 native tests, TypeScript, Webpack, standalone output and 12 Edge tests. Reviewed 375 and 1280 px, 18 graph and label checks, touch controls, saved position, themes, A4, reading without JavaScript and the classroom fallback. Both Practice views, 54 task/version mappings and 22 table checksums matched. Local only.

### 2026-12-26 · 0606 Quadratic functions · 2.4 Solving quadratic equations exactly

- Added `/lessons/0606/solving-quadratics-exactly` to the public book and existing reader for SoW 2025–27 table 3 row 6. The 60-minute route selects 21 of 30 original questions with six examples. Three SVG experiments test the factors, move the target of a square and compare exact surds with calculator values. The exit check includes a restricted interval.
- Verified all answers, every card combination, KaTeX, 46,875 factor trials, 47,724 formula settings, 3,025 square targets and 664 rendered plots. No matching prompts among 18,300 earlier questions or nine local quadratics files.
- Passed ESLint, 974 native tests, TypeScript, Webpack, standalone output and 12 Edge tests. Reviewed 20 mobile exact and decimal views, substitution after scrolling, the 375 and 1280 px routes, touch controls, themes, bookmarks, A4, no JavaScript and the classroom fallback. Both Practice views, 84 task/version mappings and 22 table checksums matched. Local only.

### 2026-12-26 · 0606 Quadratic functions · 2.5 Quadratic inequalities and sign diagrams

- Added `/lessons/0606/quadratic-inequalities` to the public book and existing reader for SoW 2025–27 table 3 row 7. The 60-minute route uses six examples and 21 of 30 new questions. Three SVG experiments link curve signs to interval endpoints, compare crossings with a repeated root and filter integer inputs.
- Verified all answers, card combinations, KaTeX, 3,528 paired root and window settings, 1,521 square targets, 16,068 interval checks and 1,407 rendered plots. Checked inclusion at exact irrational boundaries. No matching prompts among 18,330 earlier questions or the nine local quadratics files.
- Passed ESLint, TypeScript, 978 native tests, Webpack, standalone preparation and 12 Edge tests, including 375 and 1280 px, touch, themes, saved positions, A4 and reading without JavaScript. Checked the 1366 × 768 classroom fallback, timer and notes. Both Practice views, 89 task/version mappings and 22 local table checksums matched.
- Unit 2 now covers objectives 2.1–2.5 in six hours with 36 worked examples, 19 interactive models and 179 original questions, including 126 on the timed routes. Rechecked all six contents links, timed starts and first and last questions at both widths. Local only.

### 2026-12-26 · 0606 Logarithmic and exponential functions · 6.1a Exponential graphs and the number e

- Added `/lessons/0606/exponential-graphs-and-e` and the next public chapter, linked to the existing exponential graphs reader. The first part of SoW 2025–27 table 6 row 3 covers comparing powers, estimating the gradient at (0, 1), sketching transformations and applying restricted domains. Six worked examples and 21 of 30 original questions form the hour. Logarithms and their inverse relationship follow next.
- Three SVG experiments compare bases, zoom in on a shrinking chord and test a horizontal line against a shifted exponential. Verified all answers, choices and KaTeX, 36 power inputs, 20 chord gradients, 8,112 transformation and height combinations and 8,235 rendered plots. Independently checked rounding at 52-digit precision. No identical prompts in 18,360 earlier questions or seven local logarithms files.
- Passed ESLint, TypeScript, 982 native tests, Webpack, standalone preparation and 12 Edge tests. Verified both directions between chapters at 375 and 1280 px, 29 Night theme touch states, the 1366 × 768 classroom fallback, notes, timer, A4 and reading without JavaScript. Both Practice views, 42 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Logarithmic and exponential functions · 6.1b Logarithms as powers and natural inverses

- Added `/lessons/0606/logarithms-as-powers` and linked the existing logarithm reader. The next part of SoW 2025–27 table 6 row 3 introduces logarithms as missing exponents, common and natural logs, restrictions and the inverse of the exponential function. The 60-minute route uses six examples and 21 of 30 new questions. Transformed logarithm graphs follow in 6.1c.
- Four SVG experiments connect whole and fractional powers to logarithms, check bases and arguments on number lines, reverse exp and ln, and reflect a graph in the line y = x. Verified all answers and choices, KaTeX, exact powers, 54-digit rounding checks and 3,684 rendered states. No matching prompts in 18,390 earlier questions or the seven local logarithms files.
- Passed ESLint, TypeScript, 987 native tests, Webpack, standalone preparation and 12 Edge tests. Checked 375 and 1280 px, 30 additional Night theme touch states, reflected coordinates, reading without JavaScript, A4 and the 1366 × 768 classroom fallback. Both Practice views, 99 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Logarithmic and exponential functions · 6.1c Graphs of transformed logarithms

- Added `/lessons/0606/transformed-logarithms` and linked the existing reader. This completes SoW 2025–27 table 6 row 3. The 60-minute route uses six examples and 21 of 30 new questions. Three SVG experiments test inputs against an asymptote, follow points from the original curve and move a horizontal line through a transformed logarithm.
- Verified all answers, choices, KaTeX, 528 signed coefficient triples, 25,872 trial inputs, 7,920 mapping and height settings, 4,255 SVGs and 685,055 plotted points. Independently checked exact boundary equations and numerical results at 54-digit precision. No matching prompts among 18,420 earlier questions or seven local logarithms files.
- Passed ESLint, TypeScript, 991 native tests, Webpack, standalone preparation and 12 Edge tests. Checked the three 6.1 routes at 375 and 1280 px, 30 extra Night theme touch states, reading without JavaScript and A4. The 1366 × 768 fallback, timer and notes check passed after waiting for the changed heading on navigation. Both Practice views, 37 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Logarithmic and exponential functions · 6.2a Laws of logarithms

- Added `/lessons/0606/laws-of-logarithms` and linked the existing laws reader. The first part of SoW 2025–27 table 6 row 4 derives the product, quotient and power laws from exponent rules. Six examples and 21 of 30 original questions fill the hour. Change of base follows in 6.2b.
- Four SVG experiments trace exponents, test counterexamples, arrange signed powers in a fraction and reject extraneous roots. Verified all answers and choices, KaTeX, 2,457 exponent settings, 864 comparisons, 3,549 coefficient combinations, 45,150 equation trials and 7,549 rendered states. Independently checked algebraic roots and 52-digit evaluations. No matching prompts among 18,450 earlier questions or seven local logarithms files.
- Passed ESLint, TypeScript, 996 native tests, Webpack, standalone preparation and 12 Edge tests. Checked 375 and 1280 px, 30 extra Night theme touch states, the classroom fallback, A4 and reading without JavaScript. Moved the guide clear of the exponent labels and rechecked ten mobile settings. Both Practice views, 115 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Logarithmic and exponential functions · 6.2b Changing the base of a logarithm

- Added `/lessons/0606/change-of-base` and linked the existing change-of-base reader. Completed SoW 2025–27 table 6 row 4 by deriving the formula, comparing calculator accuracy and solving equations in a shared base. The hour includes six examples and 21 of 30 original questions.
- Four SVG experiments compare calculator keys, show an exponent ratio as a slope, chain two changes of base and investigate mixed-base equations. Checked answers and KaTeX, 52-digit calculations, 256,000 calculator settings, 648 grid points, 1,024 chains, 120,120 trials and 5,756 renders. No prompt matches among 18,480 previous questions or seven local logarithms files.
- Passed ESLint, TypeScript, 1,001 native tests, Webpack, standalone preparation and 12 Edge tests. Covered 375 and 1280 px, 37 additional Night theme touch cases, classroom fullscreen fallback, notes, A4 and reading without JavaScript. Both Practice views, 91 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Logarithmic and exponential functions · 6.3 Solving exponential equations

- Added `/lessons/0606/solving-exponential-equations` and connected the existing reader. The [0606 syllabus](https://www.cambridgeinternational.org/Images/662470-2025-2027-syllabus.pdf#page=15) and SoW 2025–27 table 6 row 5 guide six examples and 21 of 30 new questions in the hour. Four SVG experiments compare exponents, isolate a positive power, track two growth rates and test which quadratic roots give real solutions.
- Checked answers, response formats, KaTeX and 14 approximations at 65-digit precision. Verified 29,484 common-base pairs, 42,120 isolations, 112,896 growth comparisons, 7,350 quadratic substitutions and 9,071 SVG renders. No matching prompts among 18,510 prior questions or seven local logarithms files.
- Passed ESLint, TypeScript, 1,006 native tests, Webpack, standalone preparation and 12 Edge tests. Covered 375 and 1280 px, 36 extra Night theme touch cases, classroom fallback, notes, A4 and reading without JavaScript. Both Practice views, 177 task/version mappings and 22 local table checksums matched.
- Chapter 6 covers 6.1–6.3 in six hours with 36 examples, 180 distinct questions, 126 timed questions and 22 models. Verified the chapter links, first slides and return paths from all six readers. Local only.

### 2026-12-26 · 0606 Straight-line graphs · 7.1 Equations of straight lines

- Added chapter 7 to the 0606 book and linked `/lessons/0606/equations-of-straight-lines` to the existing reader. SoW 2025–27 table 8 row 3 covers equations, gradients and intercepts in context and simultaneous equations. The hour includes six examples and 21 of 30 original questions. Four SVG experiments test point membership, reverse rise and run, operate a tank pump and move a crossing.
- Verified all answers, KaTeX, 4,477 coefficient sets, 260,642 directed point pairs, 125,341 volume targets, 3,332 trial readings and 38,734 systems. Checked 8,798 renders and marker placement in all 8,630,000 settings with a single crossing. Independent rational checks covered line construction, tank readings and intersections. No prompt matches among 18,540 earlier questions and three local banks.
- Passed ESLint, TypeScript, 1,011 native tests, Webpack, standalone preparation and 12 Edge tests. Fixed clipped markers and long negative axis labels on distant intersections. Retested 40 Night theme touch cases, 375 and 1280 px, classroom fallback, A4 and reading without JavaScript. Both Practice views, 116 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Straight-line graphs · 7.2 Parallel and perpendicular lines

- Added `/lessons/0606/parallel-and-perpendicular-lines` and linked the existing reader. SoW 2025–27 table 8 row 4 guides six examples and 21 of 30 original questions in the hour. Four equal-scale SVG experiments compare lines, rotate signed steps, construct lines through a point and move a perpendicular along a segment. Applications include locating a mast and completing a square.
- Checked answers, exact substitutions, KaTeX, 21,609 comparisons, 676 turns, 42,250 constructions, 28,125 bisector settings and 8,357 rendered states. Verified the markers, line membership, equal distances and horizontal and vertical cases. No matching prompts among 18,570 earlier questions and three local banks.
- Passed ESLint, TypeScript, 1,016 native tests, Webpack, standalone preparation and 12 Edge tests. Checked 375 and 1280 px, 47 additional Night theme touch cases, board fullscreen fallback, A4 and reading without JavaScript. Both Practice views, 145 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Straight-line graphs · 7.3a Midpoints, lengths and perpendicular bisectors

- Added `/lessons/0606/midpoints-and-lengths` and linked the existing distance reader. The first hour for SoW 2025–27 table 8 row 5 uses six examples and 21 of 30 original questions. Four SVG experiments investigate exact lengths, missing endpoints, fixed-distance constraints and the symmetry axis of an isosceles triangle.
- Verified all answers and KaTeX, 649 exact radicals, 130,321 segments, 203,125 endpoint trials, 6,786 circle intersections and 46,875 triangle configurations including collinear points. Checked 9,044 SVG renders and 43 independent rational cases. No matching prompts among 18,600 prior questions and three local banks.
- Passed ESLint, TypeScript, 1,021 native tests, Webpack, standalone preparation and 12 Edge tests. Checked 375 and 1280 px, 49 additional Night theme touch cases, board fallback, A4 and reading without JavaScript. Both Practice views, 98 task/version mappings and 22 local table checksums matched. Polygon problems follow in 7.3b. Local only.

### 2026-12-26 · 0606 Straight-line graphs · 7.3b Quadrilaterals, area and perimeter

- Added `/lessons/0606/quadrilaterals-area-and-perimeter` and linked the existing areas reader. This completes the polygon work in SoW 2025–27 table 8 row 5 with six examples, 21 of 30 original questions in the hour and four SVG experiments on intercept triangles, quadrilateral proofs, sliding sides and scaled plots.
- Independently checked all 30 answers, 8,281 line settings, 28,561 quadrilateral constructions, 124,488 signed-height cases, 54,400 plot settings and 7,327 SVG renders. No matching prompts among 18,630 prior questions and three local banks.
- Passed ESLint, TypeScript, 1,026 native tests, Webpack, standalone preparation and 12 Edge tests. Checked 375 and 1280 px, 42 additional Night theme touch cases, board fallback, A4 and reading without JavaScript. Both Practice views, 90 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Straight-line graphs · 7.4a Transforming relationships to straight-line form

- Added `/lessons/0606/transforming-to-straight-line-form` with six worked examples, 21 of 30 original questions in the hour and links to the existing reader. Four SVG experiments track the same reading through changes of axes for power, exponential, reciprocal and quadratic expressions. This covers the forward direction of SoW 2025–27 table 8 row 6.
- Independently checked all 30 answers, log bases, root restrictions, paired inputs, line extensions, rounding and 4,581 SVG renders. No matching prompts among 18,660 prior questions and three local banks.
- Passed ESLint, TypeScript, 1,031 native tests, Webpack, standalone preparation and 12 Edge tests. Checked 375 and 1280 px, 93 additional Night theme touch states, board fallback, reading without JavaScript and A4. Both Practice views, 148 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Straight-line graphs · 7.4b Recovering equations from transformed graphs

- Added `/lessons/0606/recovering-equations-from-transformed-graphs` and linked the existing reader. The reverse direction of SoW 2025–27 table 8 row 6 has six examples, 21 timed questions and 30 original worked problems. Five SVG experiments trace the slope triangle, substitution and recovery of original pairs under log, square, exponential and cube transformations.
- Independently checked all 30 answers, exact gradients, coincident and vertical points, invalid inputs, strict endpoints, sign branches and 5,151 SVG renders. No matching prompts among 18,690 prior questions and three local banks.
- Passed ESLint, TypeScript, 1,036 native tests, Webpack, standalone preparation and 12 Edge tests. Checked 375 and 1280 px, 121 extra Night theme touch cases, board fallback, A4 and reading without JavaScript. Both Practice views, 116 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Straight-line graphs · 7.4c Finding and using straight-line models from data

- Added `/lessons/0606/straight-line-models-from-data` and linked the existing reader. Six examples and 21 of 30 original questions form the hour. Four SVG labs use 16 data sets to fit two transformed readings, check another observation, estimate either variable and test extrapolations.
- Independently checked the 30 answers, all row pairs and adjustments, inverse domains, rounding, horizontal fits and 4,831 SVG renders. No matching prompts among 18,720 prior questions and three local banks.
- Passed ESLint, TypeScript, 1,041 native tests, Webpack, standalone preparation and 12 Edge tests. Checked 375 and 1280 px, 112 extra Night theme touch cases, board fallback, A4 and reading without JavaScript. Both Practice views, 123 task/version mappings and 22 local table checksums matched.
- Completed SoW 2025–27 table 8 rows 3–6. Rechecked all seven book entries, readers, timed routes and Practice titles against the unit and confirmed all 836 task/version mappings unchanged. The unit contains 210 questions and 29 experiments across seven hours. Local only.

### 2026-12-26 · 0606 Equations, inequalities and graphs · 4.1a Linear modulus equations

- Opened chapter 4 in the public book following the SoW order. Covered the linear cases of 0606 4.1 (2025–27 table 11 row 3) through a signed height table, reflection and intersections with a level, a line and another modulus. The 60-minute route uses 21 of 30 original questions with six worked examples.
- Verified all 30 answers, six examples and homework independently by linear interpolation and substitution. Checked 6,090 rendered models, 87 extra touch states, rejected roots and coincident branches. No prompt matches across 18,750 existing questions and four relevant bank files.
- Passed ESLint, TypeScript, 1,046 native tests, Webpack, standalone preparation and 12 Edge tests including 375 and 1280 px, reading without JavaScript and A4. Checked the emulated 1366 × 768 board fallback, timer and notes. Both Practice views, 73 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Equations, inequalities and graphs · 4.1b Quadratic modulus equations

- Completed 0606 objective 4.1 (2025–27 SoW table 11 row 3) with a 60-minute route of 21 from 30 original questions and six worked examples. Four labs connect a table of heights to a reflected parabola, signed levels, a variable turning point and a restricted interval. The graph splits at its zeros so each reflected arc keeps its exact shape.
- Independently verified all 30 answers, six examples and homework by solving quartics and substituting with SymPy. Checked 8,640 SVG renders, 90 extra touch states, radicals, tangencies, empty intervals and closed endpoints. No prompt matches across 18,780 public questions and four relevant bank files.
- Passed ESLint, TypeScript, 1,051 native tests, Webpack, standalone preparation and 12 Edge tests including 375 and 1280 px, reading without JavaScript and A4. Checked the emulated 1366 × 768 board fallback, timer and notes. Both Practice views, 68 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Equations, inequalities and graphs · 4.2a Linear modulus inequalities

- Covered the linear comparisons of 0606 4.2 (2025–27 SoW table 11 row 4). The 60-minute route uses 21 of 30 original questions, six worked examples and four interactive labs. Learners compare graphs, shade solution intervals, test endpoint inclusion and sample integer settings.
- Verified all 30 answers, six examples and homework independently using SymPy with real domains. Checked 9,390 SVG states, 112 additional touch states, coincident arms, singleton intervals and exact boundaries. No duplicate prompts across 18,810 public questions and four relevant bank files.
- Passed ESLint, TypeScript, 1,056 native tests, Webpack, standalone preparation and 12 Edge tests including 375 and 1280 px, reading without JavaScript and A4. Checked the emulated 1366 × 768 board fallback, timer and notes. Both Practice views, 69 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Equations, inequalities and graphs · 4.2b Quadratic modulus inequalities

- Completed 0606 objective 4.2 (2025–27 SoW table 11 row 4). The 60-minute route selects 21 of 30 original questions with six worked examples. Four labs compare the signed strip and the folded curve, test individual regions, vary the turning height and sample integer inputs. The reader links to both 4.1b and 4.2b.
- Independently verified all answers, examples and homework using SymPy quartic inequalities. Checked 9,690 SVG states, 140 additional mobile touch states, radical boundaries, tangent points, integer ranges and vertical access to the final table row. No prompt matches across 18,840 public questions and four relevant bank files.
- Passed ESLint, TypeScript, 1,061 native tests, Webpack, standalone preparation and 12 Edge tests including 375 and 1280 px, no-JavaScript reading and A4. Checked the emulated 1366 × 768 board fallback, timer and notes. Both Practice views, 68 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Equations, inequalities and graphs · 4.3 Equations by quadratic substitution

- Covered 0606 objective 4.3 (2025–27 SoW table 11 row 5) with six worked examples and a 60-minute selection of 21 from 30 original questions. Five labs compare substitutions, move the centre of a square, reverse fractional powers, change the base or argument of a logarithm and clear a reciprocal exponential. Graphs distinguish roots in u from recovered values of x.
- Independently checked all answers, examples and homework using SymPy real roots, inverse operations and substitution. Verified 6,840 SVG states and 150 additional mobile touch states including rejected and repeated roots. No prompt matches across 18,870 public questions and four relevant bank files.
- Passed ESLint, TypeScript, 1,066 native tests, Webpack, standalone preparation and 12 Edge tests including 375 and 1280 px, no-JavaScript reading and A4. Checked the emulated 1366 × 768 board fallback, timer and notes. Both Practice views, 66 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Equations, inequalities and graphs · 4.4 Cubic graphs and their moduli

- Covered objective 4.4 (2025–27 SoW table 11 row 6) with six worked examples and 21 of 30 original questions selected for 60 minutes. Four labs use exact cubic arcs to label both axes, merge roots, investigate scaling and reflect negative arcs. A comparison line lets learners count intersections on the folded graph.
- Independently checked all answers, examples and homework using SymPy. Verified 8,949 rendered SVG states and 117 additional mobile touch states, including double and triple contacts and the six intersections at y = 2. No prompt matches across 18,900 public questions and four relevant bank files.
- Passed ESLint, TypeScript, 1,071 native tests, Webpack, standalone preparation and 12 Edge tests covering 375 and 1280 px, no-JavaScript reading and A4. Checked the emulated 1366 × 768 board fallback, timer and notes. Both Practice views, 67 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Equations, inequalities and graphs · 4.5 Cubic inequalities

- Covered objective 4.5 (2025–27 SoW table 11 row 7) with six worked examples and 21 of 30 original questions selected for 60 minutes. Five labs compare a cubic with a movable line, shade the solution intervals, distinguish tangencies from crossings, undo signed scaling and select integer inputs.
- Checked all keys, examples, rounding and homework independently with SymPy. Verified boundary counts and interval tests for 125,001 combinations of roots and line heights, 5,853 rendered SVG states and 120 additional mobile touch states. No prompt matches across 18,930 earlier questions and four relevant bank files.
- Passed ESLint, TypeScript, 1,077 native tests, Webpack, standalone preparation and 12 Edge tests covering 375 and 1280 px, no-JavaScript reading and A4. Checked a 1366 × 768 emulated board, notes and timer. Both Practice views, 55 task/version mappings and 22 local table checksums matched.
- Completed 0606/4 (table 11 rows 3–7) with seven timed lessons, 210 questions, 147 selected, 42 examples and 30 models. Verified all seven book entries, timed starts, graphics, reader links and Practice headings across six readers with 398 preserved mappings. Local only.

### 2026-12-26 · 0606 Factors of polynomials · 3.1a Polynomials, roots and factors

- Opened the chapter with the first part of 0606 objective 3.1 (2025–27 SoW table 13 row 3). Six worked examples and 21 of 30 original questions form a 60-minute route. Five labs sort powers, combine coefficient rows, build quadratic and cubic graphs and test factors by substitution.
- Verified all keys, examples and homework independently with SymPy. Checked 651,605 power selections, 260,642 row operations, 78,141 factor tests, 39,304 scaled products, 5,695 SVG renders and 150 extra mobile touch states. No matching prompts across 18,960 existing questions and two polynomial files.
- Passed ESLint, TypeScript, 1,082 native tests, Webpack, standalone preparation and 12 Edge tests including 375 and 1280 px, no-JavaScript reading and A4. Checked the emulated 1366 × 768 board fallback, timer and notes. Both Practice views, 76 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Factors of polynomials · 3.1b The factor theorem and unknown coefficients

- Continued 0606 objective 3.1 (2025–27 SoW table 13 row 3) with six worked examples and a 60-minute selection of 21 from 30 original questions. Five labs locate the zero of a bracket, vary the constant or the power carrying an unknown, clear fractional inputs and compare two coefficient conditions. Cases include impossible and redundant conditions.
- Independently verified every key, example and homework part with SymPy division and linear systems. Checked 102,168 rational trials including 6,966 zero multipliers, 18,225 two-input settings, 6,821 SVG renders and 150 extra mobile touch states. No matching prompts among 18,990 earlier questions and two polynomial files.
- Passed ESLint, TypeScript, 1,087 native tests, Webpack, standalone preparation and 12 Edge tests including 375 and 1280 px, reading without JavaScript and A4. Checked the emulated 1366 × 768 board fallback, notes and timer. Both Practice views, 90 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Factors of polynomials · 3.1c The remainder theorem

- Covered 0606 syllabus 3.1 and SoW 2025–27 table 13 row 3. The 60-minute lesson selects 21 of 30 original questions. Six examples and five SVG experiments link the division identity to signed and fractional remainders, missing coefficients and predictions from two readings.
- Verified all solutions, examples and homework independently by exact polynomial division. Checked the model seeds, 6,431 SVG renders and 150 extra Night touch states. Found no repeated prompts across 19,020 earlier questions and two unit banks.
- Passed ESLint, TypeScript, 1,092 native tests, Webpack, standalone preparation and 12 Edge tests including 375 and 1280 widths, touch, no JavaScript and A4. Checked board fallback, notes and timer. Both Practice views, 84 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Factors of polynomials · 3.2a Polynomial long division

- Covered syllabus 3.2 and SoW 2025–27 table 13 row 4. Six examples and 30 original questions include 21 on the 60-minute route. Five SVG experiments show how to cancel leading terms, align powers, divide by non-monic linear polynomials, rebuild a cubic and obtain a quadratic factor.
- Verified all questions, examples and homework by independent exact division, substitution and expansion. Checked 5,932 SVG renders, 160 additional Night touch states and 30 bar selections. No repeated prompts across 19,050 previous questions or either unit bank.
- Passed ESLint, TypeScript, 1,098 native tests, Webpack, standalone preparation and 12 Edge tests including 375 and 1280 widths, touch, no JavaScript and A4. Verified board fallback, timer and notes. Both Practice views, 50 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Factors of polynomials · 3.2b Comparing coefficients and synthetic division

- Completed the alternatives to long division in syllabus 3.2 and SoW 2025–27 table 13 row 4. Five SVG experiments connect a product grid to coefficient equations, synthetic rows, non-monic scaling and changing factor order. The 60-minute route uses 21 of 30 original questions and six examples.
- Checked all answers, examples and homework independently by expansion and exact division. Compared both methods with long division and checked 6,207 SVG states and 210 additional Night touch states. No prompt matches across 19,080 earlier questions or the two unit banks.
- Passed ESLint, TypeScript, 1,103 native tests, Webpack, standalone preparation and 12 Edge tests including 375 and 1280 widths, touch, no JavaScript and A4. Tested the 3.1b and 3.2b links on the shared reader, board fallback, notes and timer. Both Practice views, 90 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Factors of polynomials · 3.3 Solving cubic equations

- Covered syllabus 3.3 and SoW 2025–27 table 13 row 5. Six examples, 30 original questions and five SVG experiments address first factors, zero roots, multiplicity, exact surds and line intersections. The 60-minute route selects 21 questions.
- Independently checked all answers, examples and homework with exact real roots and multiplicities. Verified 5,232 SVG states, 150 additional Night touch states and label bounds. No prompt matched the 19,110 earlier questions or either unit bank.
- Passed ESLint, TypeScript, 1,108 native tests, Webpack, standalone preparation and 12 Edge tests across 375 and 1280 widths, touch, A4 and no JavaScript. Checked board fallback, timer and notes. Both Practice views, 87 mappings and 22 local table checksums matched.
- Unit 3 review passed for all six lessons, 180 questions, 126 timed selections, 36 examples, 30 models, five readers and 387 distinct task/version mappings. Verified the directory, first timed questions, graphics, reader links and Practice headings. Local only.

### 2026-12-26 · 0606 Simultaneous equations · 5.1a Solving a linear and a non-linear equation

- Covered the line and curve work in syllabus 5.1 and SoW 2025–27 table 15 row 3. Six examples and 30 original questions cover substitution in either direction, coordinate pairing, chords, tangency, no intersection and mixed products. The 60-minute route selects 21 questions. Five SVG models let learners test points and swap partners.
- Independently solved all questions, examples and homework with SymPy. Verified exact coordinates and chord lengths across 455,625 systems, 6,519 rendered diagrams and 150 Night touch states. No prompt matched the 19,140 earlier questions or either unit bank.
- Passed ESLint, TypeScript, 1,113 native tests, Webpack, standalone preparation and 12 Edge tests at 375 and 1280, including touch, A4 and reading without JavaScript. Checked board fallback, timer, notes and navigation. Both Practice views, 68 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Simultaneous equations · 5.1b Non-linear simultaneous equations

- Completed syllabus 5.1 and SoW 2025–27 table 15 row 3 with six examples, 30 original questions and five SVG experiments. The 60-minute route selects 21 questions. Learners test sign combinations, eliminate a product, check division by zero and ratio domains, and recover missing geometric terms.
- SymPy verified every answer, the examples and three homework systems. Checked all 15,674 model settings, 18,570 exact coordinate pairs, 6,837 rendered diagrams and 150 Night touch states. No prompt matched the 19,170 previous questions or either unit bank.
- ESLint, TypeScript, 1,119 native tests, Webpack, standalone preparation and 12 Edge tests passed at 375 and 1280, including touch, A4 and reading without JavaScript. Checked board fallback, timer, notes and navigation. Both Practice views, 55 task/version mappings and 22 local table checksums matched.
- Unit 5 review passed across both lessons, 60 questions, 42 timed selections, 12 examples, ten models, two readers and 123 mappings. Verified directory links, timed starts, graphics, reader links and Practice headings. Local only.

### 2026-12-26 · 0606 Permutations and combinations · 11.1 Permutations or combinations?

- Opened unit 11 in SoW order. Covered syllabus 11.1 and SoW 2025–27 table 17 row 3 through swaps, systematic line-ups, a pair grid, complementary groups and labelled positions. Six examples and five SVG models support 30 original questions, with 21 on the 60-minute route.
- Independent enumeration confirmed every key, example and homework problem. No prompt matched the 19,200 earlier questions or either unit bank. Checked 675 rendered states and 150 Night touch states. Fixed the layout for six orders of three people and added a regression check for tile bounds.
- Passed ESLint, TypeScript, 1,125 native tests, Webpack, standalone preparation and 12 Edge tests across 375 and 1280, including touch, A4 and reading without JavaScript. Checked all group sizes on a small phone, board fallback, timer, notes and navigation. Both Practice views, 47 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Permutations and combinations · 11.2a Factorials and ordered selections

- Covered factorials and the permutation formula from syllabus 11.2 and SoW 2025–27 table 17 row 4. Learners insert a sixth and seventh card, reach zero factorial, cancel factors, fill named positions and count completions of a fixed start. Six examples, 30 original questions and five SVG models support 21 timed choices in 60 minutes.
- Independent enumeration, exact fractions and algebra verified every key, example and homework problem. Checked 2,895 rendered states and 150 Night touch states including zero places, reciprocal ratios and impossible selections. No prompt matched the 19,230 earlier questions or either unit bank.
- Passed ESLint, TypeScript, 1,131 native tests, Webpack, standalone preparation and 12 Edge tests at 375 and 1280, including touch, A4 and reading without JavaScript. Verified board fallback, timer, notes and both links from the shared reader. Both Practice views, 47 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Permutations and combinations · 11.2b Combinations and symmetry

- Completed syllabus 11.2 and SoW 2025–27 table 17 row 4 with six examples, 30 original questions and five SVG models. The 60-minute route selects 21 questions. Learners derive both factorials, cancel factors, exchange chosen and omitted objects, compare neighbouring counts and check totals by including or omitting a card.
- Independently enumerated every key, example and homework problem. Checked 26,061 rendered states and 150 Night touch states including tile reduction, complement sizes, adjacent counts and empty selections. No prompt matched the 19,260 earlier questions or either unit bank.
- Passed ESLint, TypeScript, 1,137 native tests, Webpack, standalone preparation and 12 Edge tests at 375 and 1280 including touch, A4 and no JavaScript. Checked board fallback, timer, notes and navigation. Both Practice views, 97 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Permutations and combinations · 11.3a Arrangements in a row

- Covered the arrangements part of syllabus 11.3 and SoW 2025–27 table 17 row 5. Six worked examples, 30 original questions and five SVG models explore fixed places, packing a block, exact separation, different gaps and cases for two pairs. The 60-minute route uses 21 questions.
- Independently enumerated 46,232 rows to check all answers, examples and homework. Checked 27,189 rendered model states and 150 Night touch settings, including impossible positions and overlaps between the pair counts. No prompt duplicated any of 19,290 previous questions or either unit bank.
- Passed ESLint, TypeScript, 1,143 native tests, Webpack, standalone preparation and 12 Edge tests at 375 and 1280 including touch, A4 and no JavaScript. Checked board fallback, timer, notes and navigation. Both Practice views, 72 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Permutations and combinations · 11.3b Ordered selections with restrictions

- Covered the ordered selections part of syllabus 11.3 and SoW 2025–27 table 17 row 5 with six examples, 30 original questions and five SVG models. The 60-minute route selects 21 questions. Learners compare role restrictions, required people, codes and integers, parity cases and strict boundaries.
- Independently listed assignments and digit strings to verify all answers, examples and homework. Checked 6,300 boundaries with and without equality, 43,419 rendered states and 150 Night touch settings. Separated digit choices visually to distinguish them from whole numbers. No prompt duplicated the 19,320 prior questions or either unit bank.
- Passed ESLint, TypeScript, 1,149 native tests, Webpack, standalone preparation and 12 Edge tests at 375 and 1280 including touch, A4 and no JavaScript. Checked board fallback, timer, notes and navigation. Both Practice views, 78 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Permutations and combinations · 11.3c Selections with restrictions

- Covered unordered selections in syllabus 11.3 and SoW 2025–27 table 17 row 5. Six examples, 30 original questions and five SVG models explore required names, exact quotas, ranges, pair rules and three-colour splits. The 60-minute route selects 21 questions.
- Independently enumerated subsets to verify all keys, examples and homework. Checked 73,827 SVG states and 150 Night touch settings including impossible quotas, overlapping conditions and the difference between a one-way requirement and both or neither. No prompt duplicated the 19,350 earlier questions or either unit bank.
- Passed ESLint, TypeScript, 1,155 native tests, Webpack, standalone preparation and 12 Edge tests at 375 and 1280 including touch, A4 and no JavaScript. Checked classroom board fallback, timer, notes and navigation. Both Practice views, 97 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Permutations and combinations · 11.3d Algebraic counting problems

- Completed the algebraic part of syllabus 11.3 and SoW 2025–27 table 17 row 5. Six examples, 30 original questions and five SVG models cover unknown pool sizes, factorial equations, adjacent ratios, integer constraints and complementary roots. The 60-minute route selects 21 questions.
- Independently checked all answers, examples and homework against permutations, pairs, factorials and binomial coefficients. Tested 63,537 SVG states and 150 Night touch settings. No prompt duplicated the 19,380 previous questions or either unit bank.
- Passed ESLint, TypeScript, 1,161 native tests, Webpack, standalone preparation and 12 Edge tests at 375 and 1280 including touch, A4 and no JavaScript. Checked board fallback, timer, notes and navigation. Both Practice views, 73 task/version mappings and 22 local table checksums matched.
- Unit 11 complete across rows 3–5. Verified directory and reader links, first timed questions, model graphics and Practice headings for seven lessons with 210 distinct prompts, 147 timed questions, 42 examples, 35 models and five readers with 367 distinct task/version mappings. Local only.

### 2026-12-26 · 0606 Series · 12.1 The binomial theorem

- Added the Series chapter and covered syllabus 12.1 and SoW 2025–27 table 19 row 3. Seven worked examples, 30 original questions and six interactive SVG models cover Pascal’s triangle, factor choices, signed multiples, powers in two variables and checks by substitution. The 60-minute route selects 21 questions.
- Enumerated bracket products independently to verify every key, example and homework answer. Checked 17,949 rendered states and 180 Night touch settings. No prompt duplicated the 19,410 prior questions or either unit bank.
- Browser checks identified an exit section mismatch. Separated the substitution section from the exit, added an example and tested retry and resume from Q28. Passed ESLint, TypeScript, 1,167 native tests, Webpack, standalone preparation and 12 Edge tests at 375 and 1280 including touch, A4 and no JavaScript. Checked board fallback, timer, notes and navigation. Both Practice views, 97 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Series · 12.2a Finding coefficients

- Covered the general term and target coefficients in syllabus 12.2 and SoW 2025–27 table 19 row 4. Six worked examples, 30 new questions, 21 timed selections and five SVG experiments cover positions, signed factors, descending and missing powers, and contributions from a linear multiplier. Constant terms with reciprocal powers follow in 12.2b.
- Independent enumeration checked every key, example and homework answer. Checked 21,369 SVG renders and 150 Night touch states. No prompt matched the 19,440 existing questions or either Series bank. A cover check found raw maths delimiters. Used the existing KaTeX renderer for opening text, plans, authored hints, feedback and homework. Verified 834 formulae and added browser regressions.
- Passed ESLint, TypeScript, 1,173 native checks, Webpack, standalone preparation and 12 Edge checks at 375 and 1280 including no JavaScript, A4, timed retry, resume and touch. Board fallback, timer and notes passed. Matched both Practice views, 124 task/version mappings and 22 local table checksums. Local only.

### 2026-12-26 · 0606 Series · 12.2b General terms and constant terms

- Completed syllabus 12.2 and SoW 2025–27 table 19 row 4. Six examples, 30 original questions, 21 timed selections and five SVG experiments cover reciprocal powers, constant terms, coefficients, missing multipliers and positive integer powers. Fraction numerators display the full multiplier.
- Enumerated products independently for all answers, examples and homework. Checked 28,314 numerical settings, 28,407 SVG renders and 9,111 further renders after refining the fractions. Tested 150 Night touch states. No prompt matched the 19,470 earlier questions or either Series bank.
- Passed TypeScript, ESLint, 1,176 native tests, Webpack, standalone preparation and 12 Edge tests at 375 and 1280 including A4, touch, reading without JavaScript and the timed route. Verified classroom board fallback, timer and notes. Both Practice views, 117 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Series · 12.3 Arithmetic and geometric progressions

- Covered syllabus 12.3 and SoW 2025–27 table 19 row 5. Six examples, 30 original questions and five interactive SVG experiments compare repeated changes, signed and fractional ratios, incomplete progressions and competing predictions. The 60-minute route selects 21 questions.
- Used exact fractions and independent enumeration to check all answers, examples and homework. No duplicate against 19,500 prior prompts or either Series bank. Tested 4,488 SVG settings. Testing at 375 pixels exposed a clipped negative decimal. Adjusted both displays, added a regression for −585.9375 and passed 270 Night touch states on the rebuilt page.
- Passed ESLint, TypeScript, 1,180 native tests, Webpack, standalone preparation and 12 Edge tests at 375 and 1280 including A4, no JavaScript and the timed route. Verified classroom board fallback, timer and notes. Both Practice views, 116 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Series · 12.4a Arithmetic terms and missing values

- Covered syllabus 12.4 and SoW 2025–27 table 19 row 6 for arithmetic terms. Six examples, 30 original questions and five SVG experiments cover gaps, signed and fractional changes, index tests, reconstruction from two terms and context limits. The 60-minute route selects 21 questions.
- Verified all keys, examples and homework with exact fractions and repeated addition. No duplicate against 19,530 earlier questions or either Series bank. Rounded the graph scale outwards to avoid revealing the requested value. Checked the updated plot with 23,811 SVG renders, 267 Night touch states and a browser regression.
- Passed ESLint, TypeScript, 1,184 native tests, Webpack, standalone preparation and 12 Edge tests at 375 and 1280 including no JavaScript, A4, touch and timed retry. Verified board fallback, timer and notes. Both Practice views, 82 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Series · 12.4b Arithmetic series and sums

- Covered finite arithmetic sums in syllabus 12.4 and SoW 2025–27 table 19 row 6. Six examples, 30 original questions and 21 timed selections in 60 minutes. Five SVG experiments pair reversed rows, switch formulas, isolate a block, test simultaneous term and sum clues and track running totals against targets.
- Verified all answers, examples and homework independently by exact addition and enumeration. Checked for duplicates against 19,560 previous questions and both Series banks. Tested 9,804 SVG renders and 387 Night touch states, including dependent constraints, non-monotone totals and limits on allowed days.
- Passed ESLint, TypeScript, 1,188 native tests, Webpack, standalone preparation and 12 Edge tests at 375 and 1280. Both lesson links on the shared reader, no JavaScript, A4, touch, retry, board fallback, timer and notes passed. Both Practice views, 82 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-26 · 0606 Series · 12.4c Geometric terms and ratios

- Covered syllabus 12.4 and SoW 2025–27 table 19 row 6 for geometric terms, including the three-term algebraic extension. Six examples and 30 original questions with 21 timed selections. Five SVG experiments explore exponents, fractional and negative multipliers, missing ratios, consecutive terms and different time origins.
- Used exact arithmetic, repeated multiplication and direct substitution to verify every answer, example and homework result. Tested 3,189 SVG renders and 360 Night touch states, including sign changes, a false zero candidate and both algebraic roots for a positive length. No duplicate against 19,590 earlier prompts or either Series bank.
- Passed ESLint, TypeScript, 1,192 native tests, Webpack, standalone preparation and 12 Edge tests at 375 and 1280. Checked no JavaScript, A4, timed retry, board fallback, timer and notes. Both Practice views, 78 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-27 · 0606 Series · 12.4d Finite geometric series

- Completed syllabus 12.4 and SoW 2025–27 table 19 row 6. Six examples, 30 original questions, 21 timed selections and five SVG experiments cover cancellation, equivalent sum formulas, target counts, all possible ratios from a second term and a total, and mixed AP and GP models.
- Checked keys, examples and homework with exact fractions and independent summation. No duplicates against 19,620 previous questions or either Series bank. Corrected an undefined axis value exposed by render testing and added two regressions. Verified 2,193 SVG renders including rebound heights and flight times, plus 360 Night touch states.
- Passed ESLint, TypeScript, 1,196 native tests, Webpack, standalone preparation and 12 Edge tests at 375 and 1280. Checked both lesson links on the GP reader, no JavaScript, A4, timed retry, board fallback, timer and notes. Both Practice views, 78 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-27 · 0606 Series · 12.5 Convergence and sums to infinity

- Completed syllabus 12.5 and SoW 2025–27 table 19 row 7. Five SVG experiments compare AP and GP totals, test strict ratio bounds, fill a disc by sectors, measure signed remainders and recover permissible ratios from a limiting sum. Six examples, 30 original questions and 21 timed selections in 60 minutes.
- Independently checked every key, example and homework calculation with exact fractions and tested all candidate roots. No duplicates among 19,650 prior prompts and both Series banks. Checked 1,896 renders and 441 Night touch states. Passed ESLint, TypeScript, 1,200 native tests, Webpack, standalone preparation, 12 Edge tests, the emulated board, timer and notes. All 68 task/version mappings and 22 local table checksums matched.
- Closed Series across nine lessons and all seven readers. Reopened 270 worked solutions and checked 1,444 rendered formulae with JavaScript off. Verified 18 timed starts, book and reader links at 375 and 1280, with 14 unchanged Practice views. Local only.

### 2026-12-27 · 0606 Circular measure · 9.1a Angles in radians

- Started Circular measure under syllabus 9.1 and SoW 2025–27 table 21 row 3. The 60-minute route selects 21 of 30 original questions, with six examples and five SVG experiments. Compare a straightened arc with a radius, drag a dial, match exact angle cards, check estimates and share a turn.
- Verified all answers, examples and homework by independent conversions and exact fractions. No question matched the 19,680 prior prompts or five Circular measure files. Checked 68,841 SVG renders and 22,382 pairs of precise and rounded readings. Added regressions for the one-radian label and rounding to two decimal places.
- Passed ESLint, TypeScript, 1,204 native tests, Webpack, standalone preparation, 12 Edge tests, 384 Night touch states and 68 positions in touch drags at 375 and 1280. Verified A4, no JavaScript, timed retry, board fallback, timer and notes. Both Practice views, 47 task/version mappings and 22 local table checksums matched. Local only.

### 2026-12-27 · 0606 Circular measure · 9.1b Arc lengths and sector perimeters

- SoW 2025–27 §9.1, table 21 row 3. Derive arc length from the fraction of a turn. Trace a sector, recover a radius or angle and count the exposed edges of a circular band. Six examples, 21 timed questions in 60 minutes, 30 original questions in full and five SVG experiments.
- The linked reader now gives each edge a single SVG title string. The four server-rendered labels match the hydrated labels in Edge, resolving the observed React 418 error. Practice and grading are unchanged.
- Checked answers, examples and homework independently. Compared with 19,710 public questions and five unit files. Passed 1,208 native tests, ESLint, TypeScript, Webpack and 12 Edge tests at 375 and 1280 px, including A4, themes, resume, timed and no-JS reading. Checked 69,465 SVG renders, 444 Night touch states, 118 drag positions and a 1366 × 768 board. Both Practice views, 57 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Circular measure · 9.1c Sector areas and inverse problems

- SoW 2025–27 §9.1, table 21 row 3. Derive area as a fraction of the disc, rearrange 4–64 wedges and relate the area to the arc. Test every quadratic root against the angular limit, including repeated roots and unattainable target areas. Six examples, 21 timed questions in 60 minutes, 30 original questions in full and five SVG models.
- Verified all keys, examples and homework independently and compared prompts against 19,740 earlier questions and five unit files. Checked 6,957 SVG renders including wedge geometry, quadratic curves and admissible intersections.
- Passed 1,213 native tests, ESLint, TypeScript, Webpack and 12 Edge tests at 375 and 1280 px. Verified themes, resume, no-JS reading, A4, all solutions, 474 Night touch states, 110 drag positions and an emulated 1366 × 768 board. Both Practice views, 56 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Circular measure · 9.1d Chords and circular segments

- SoW 2025–27 §9.1, table 21 row 3. Fold two right triangles to bisect a chord, drag its endpoints, compare boundaries and separate sectors into triangles and segments. Six examples, 21 timed questions in 60 minutes, 30 original questions in full and five SVG models.
- Rechecked the answers and homework using the cosine rule, Heron’s formula and the two parts of the disc. Compared 19,770 earlier prompts and five unit files. Checked 10,881 renders, 516 Night touch states and 120 endpoint drag positions. M now clears the upper arc for shallow chords, with a browser regression check.
- Passed 1,217 native tests, ESLint, TypeScript, Webpack and 12 Edge tests at 375 and 1280 px including themes, resume, A4, no-JS and worked answers. Checked a 1366 × 768 board. Both Practice views, 65 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Circular measure · 9.1e Compound circular areas and boundaries

- SoW 2025–27 §9.1, table 21 row 3. Compare inner and outer arcs, flip a semicircle, drill a plate, separate a tangent gap and vary a shared radius. Six examples, 21 timed questions in 60 minutes, 30 original questions in full and five SVG experiments.
- Checked solutions independently using midpoint arcs, right triangles and separate perimeters. Compared 19,800 prompts and five unit files. Checked 6,972 SVG renders, 411 Night touch states and 56 drag positions including swapped radii and reflex angles.
- Passed 1,221 native tests, ESLint, TypeScript, Webpack and 12 Edge tests at 375 and 1280 px. Checked a 1366 × 768 board, themes, timer, notes, A4, all worked answers and no-JS reading. Both Practice views, 64 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Circular measure · 9.1f Mixed circular measure problems

- SoW 2025–27 §9.1, table 21 row 3. Compare equal and unequal disc overlaps, test fixed areas, recover measurements from arcs and trace gaps and cutouts. Seven examples, 21 timed questions in 60 minutes, 30 original questions in full and six SVG experiments.
- Verified all solutions independently including a cross-section integral for overlaps. Compared against 19,830 questions and five unit files. Checked 4,719 SVG renders, 507 Night touch states and 72 drag positions. Both centre labels move clear of the arcs and common chord. Passed 1,226 native tests, ESLint, TypeScript, Webpack and 12 Edge tests, including A4, themes, resume and controls. Checked a 1366 × 768 board, 74 mappings and 22 table checksums.
- Circular measure now has six 60-minute lessons. Checked all 180 worked solutions without JavaScript, 682 formulae, 12 timed starts and book links, 12 reader links and 12 unchanged Practice views at 375 and 1280 px.

### 2026-12-27 · 0606 Coordinate geometry of the circle · 8.1a Centre, radius and the equation of a circle

- SoW 2025–27 §8.1, table 23 row 3. Introduced the chapter in the public book. Five interactive models cover a fixed distance, point tests, expansion, completing the square with scaled equations and the boundary between a circle, one point and no real points. Six examples and 30 original questions, 21 selected for 60 minutes.
- Independently checked all answers, examples and homework. Compared 19,860 prior questions and four circle files. Tested 51,681 model states, sampled 6,060 SVG renders and checked 244 Night states and 41 touch-drag positions. The drag check resets previous edits before testing a known radius.
- Passed 1,230 native tests, ESLint, TypeScript, Webpack and 12 Edge tests at 375 and 1280 px including full solutions without JavaScript, A4, bookmarks, themes and timed entry. Checked the 1366 × 768 emulated board, timer and notes. Both Practice views, 47 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Coordinate geometry of the circle · 8.1b Finding a circle from geometric conditions

- SoW 2025–27 §8.1, table 23 row 3. Use a point and a centre, opposite ends of a diameter, constraints on a centre, a fixed radius or three points to determine a circle. Five SVG experiments include coincident ends, two possible centres and collinear triples. Six demonstrations and 30 original questions, 21 in 60 minutes.
- Checked the answers and homework independently by distance tests, enumeration and a separate three-point construction. Tested all 7,668 model renders, 145 Night states and 26 touch-drag positions. Compared against 19,890 previous prompts and four circle bank files.
- Passed ESLint, TypeScript, 1,234 native tests, Webpack and 12 Edge tests at 375 and 1280 px, including A4, no-JS worked solutions, themes and timed entry. Also checked the 1366 × 768 emulated board, notes and timer. Both Practice views, 47 mappings and 22 table checksums matched.

### 2026-12-27 · 0606 Coordinate geometry of the circle · 8.2 A straight line and a circle

- SoW 2025–27 §8.2, table 23 row 4. Find both coordinates, classify tangency and non-intersection, measure chords and determine when a moving line cuts the circle twice. Five SVG experiments include a line that can be dragged and a second graph linking crossings to roots of a quadratic. Six demonstrations, 30 original questions and 21 selected for 60 minutes.
- Independently verified the answers, examples and homework using perpendicular projections. Compared against 19,920 prior questions and four circle files. Checked all 17,310 model renders, 261 Night states across six starting questions and 68 touch-drag positions.
- Passed 1,238 native tests, ESLint, TypeScript, Webpack and 12 Edge tests at 375 and 1280 px covering themes, timed entry, A4 and reading without JavaScript. Checked a 1366 × 768 emulated board including notes and timer. Both Practice views, 34 mappings and 22 table checksums matched.

### 2026-12-27 · 0606 Coordinate geometry of the circle · 8.3 Tangents to a circle

- SoW 2025–27 §8.3, table 23 row 5. Construct tangent equations without calculus. Rotate a radius, test a line, compare parallel tangents, recover the perpendicular foot and draw tangents from a moving point. Six worked examples and 30 original questions, 21 in the 60-minute route.
- Independently verified contacts, gradients, all answers and homework. Compared 19,950 prior prompts and four circle files. Checked all 9,723 model renders and 169 Night states. The drag harness initially carried an edited radius into a later trial. Verified reset after the touch gesture ended and checked 35 drag positions both separately and after edits.
- Passed 1,242 native tests, TypeScript, ESLint, Webpack and 12 Edge tests at 375 and 1280 px. Verified the 1366 × 768 emulated board, timer, notes, themes, A4 and all solutions without JavaScript. Both Practice views, 29 mappings and 22 table checksums matched.

### 2026-12-27 · 0606 Coordinate geometry of the circle · 8.4 Two circles and their common chord

- SoW 2025–27 §8.4, table 23 row 6. Five interactive models cover both contact limits, concentric and coincident circles, scaled equations, the common chord and exact intersections. Six demonstrations, 30 original questions and 21 selected for the hour.
- Independently checked all answers and homework by substitution and exact discriminants. Compared 19,980 earlier prompts and four bank files. Checked 2,778 SVG renders, 124 Night states, 42 touch-drag positions and the 1366 × 768 emulated board. Passed 1,246 native tests, ESLint, TypeScript, Webpack and 12 Edge tests. Both Practice views, 44 mappings and 22 local table checksums matched.
- Chapter 8 covers all four objectives across five 60-minute lessons. Rechecked all 150 worked solutions without JavaScript and 970 formulae, ten book links and timed starts at 375 and 1280 px, ten reader links and eight unchanged Practice views.

### 2026-12-27 · 0606 Trigonometry · 10.1a The unit circle and exact values

- SoW 2025–27 §10.1, table 26 row 3. Explore signed rotations, construct special triangles, reflect points in both axes, select exact directions and check six ratios on a ray. Six worked examples, 30 original questions and 21 in the hour.
- Independently checked all answers, examples and homework. Compared 20,010 earlier questions and four trigonometry files. Verified 2,568 model renders, 20,808 turn and drag combinations, 432 Night states and 113 touch positions.
- Passed 1,250 native tests, TypeScript, ESLint, Webpack and 12 Edge tests at 375 and 1280 px. Checked the emulated classroom board, themes, A4, KaTeX, timer and all solutions without JavaScript. Both Practice views, 86 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Trigonometry · 10.1b Reciprocal trigonometric functions

- SoW 2025–27 §10.1, table 26 row 3. Explore reciprocal pairs, intersect the two tangent lines, choose inverse keys, match a radian dial and recover signed directions. Six worked examples and 30 original questions, with 21 on the 60-minute route.
- Checked every answer and written precision independently using Cartesian coordinates, signed projections and atan2. Verified 40 neighbouring wrong answers, 26,928 SVG states, 311 Night states and 41 touch positions. Compared 20,040 previous questions and four trigonometry files.
- Passed 1,255 native tests, TypeScript, ESLint, Webpack and 12 Edge tests including full solutions with JavaScript disabled. Checked the emulated board, timer, notes, themes, A4 and both screen sizes. Two Practice views, 89 mappings and 22 local checksums matched.

### 2026-12-27 · 0606 Trigonometry · 10.2 Amplitude and period

- SoW 2025–27 §10.2, table 26 row 4. Test a proposed repeat with linked markers, measure a half-height, compare input scales in two units, inspect tangent branches and overlay each wave on its original. Six examples, 30 original questions and 21 in the hour.
- Independently checked answers, examples and homework using extrema, direct substitution and searches for the first repeat. Compared 20,070 prompts and four trigonometry files. Checked 2,568 SVG renders, 122 Night states and 31 drag positions.
- Passed 1,259 native tests, ESLint, TypeScript, Webpack and 12 Edge tests. Verified 375 and 1280 px, the emulated classroom board, notes, timer, themes, A4 and all solutions without JavaScript. Two Practice views, 68 mappings and 22 table checksums matched.

### 2026-12-27 · 0606 Trigonometry · 10.3a Sketching sine and cosine graphs

- SoW 2025–27 §10.3, table 26 row 5. Plot five landmarks, translate a wave, scale inputs using all five specified fractional denominators, restrict a closed interval and reconstruct a rule. Six worked examples, 30 original questions and 21 in the hour.
- Checked answers, examples and homework by independent sampling and substitution. Compared 20,100 prior questions and four trigonometry files. Verified all 17,496 model renders, 2,506 radian labels, 150 Night states and 37 drag positions.
- Passed 1,263 native tests, ESLint, TypeScript, Webpack and 12 Edge tests. Checked the 375 and 1280 px layouts, emulated classroom board, themes, A4 and all worked solutions without JavaScript. Both Practice views, 118 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Trigonometry · 10.3b Sketching tangent graphs

- SoW 2025–27 §10.3, table 26 row 5. Locate vertical asymptotes, construct a branch, change one transformation, trim the window and read a horizontal cut. Six worked examples and 30 original questions, with 21 selected for the hour.
- Independently checked every answer, example and home task using sine and cosine. Compared 20,130 previous questions and four bank files. Verified 10,776 SVG renders and 21,120 asymptote labels. Fixed a duplicate axis tick on the single-branch view and rechecked all 72 mobile intersection windows.
- Passed 1,266 native tests, TypeScript, ESLint, Webpack and 12 Edge tests. Checked 163 Night states, 37 drag positions, 375 and 1280 px, classroom controls, themes, A4 and all worked solutions without JavaScript. Both Practice views, 80 mappings and 22 local checksums matched.

### 2026-12-27 · 0606 Trigonometry · 10.4 Using trigonometric identities

- SoW 2025–27 §10.4, table 26 row 6. Use a quadrant to recover signs, divide the unit-circle identity safely, rewrite in one ratio and preserve zero factors when solving. Six worked examples and 30 original questions with 21 selected for the hour.
- Independently checked all answers, examples and home tasks. Compared 20,160 earlier questions and four bank files. Verified 2,946 SVG renders, 165 Night states and 79 touch positions. Corrected the touch test to expect 210° after reflecting 150° in the horizontal axis.
- Passed 1,270 native tests, TypeScript, ESLint, Webpack and 12 Edge tests including 375 and 1280 px, themes, A4 and solutions without JavaScript. Checked the classroom controls. Both Practice views, 89 mappings and 22 local checksums matched.

### 2026-12-27 · 0606 Trigonometry · 10.5a Trigonometric equations on an interval

- SoW 2025–27 §10.5, table 26 row 7. Compare all six functions on signed and half-open intervals, handle zero cotangent and transform the bounds before solving. Six examples and 30 original questions with 21 selected for 60 minutes.
- Checked each solution, example and home task by direct evaluation and bisection. Compared 20,190 questions and four bank files. Verified 3,384 SVG renders. Clarified the equivalent plot and the rounding labels, then rebuilt and checked them in Edge.
- Passed 1,274 native tests, TypeScript, ESLint, Webpack and 12 Edge tests at 375 and 1280 px including themes, A4, saved position and reading without JavaScript. Checked 115 Night states, 39 drag positions, five keyboard controls and the classroom display. Both Practice views, 96 mappings and 22 checksums matched.

### 2026-12-27 · 0606 Trigonometry · 10.5b Quadratic and mixed trigonometric equations

- SoW 2025–27 §10.5, table 26 row 7. Compare ratio roots with legal angles, turn a reciprocal square into a quadratic, mark forbidden inputs and solve a shifted combination of sine and cosine. Six examples and 30 original questions with 21 in the hour.
- Checked every solution, example and home task in the original equations. Compared 20,220 earlier prompts and four bank files. Verified all 33,672 renders. A mobile sweep exposed overlapping vertical labels. Adjusted tick intervals and distinguished filled and open contacts, then rechecked 690 Night states and 115 touch positions.
- Passed 1,278 native tests, TypeScript, ESLint, Webpack and 12 Edge tests at 375 and 1280 px including themes, saved position, A4 and worked solutions without JavaScript. Checked classroom controls. Both Practice views, 127 mappings and 22 local checksums matched.

### 2026-12-27 · 0606 Trigonometry · 10.6 Proving trigonometric identities

- SoW 2025–27 §10.6, table 26 row 8. Compare counterexamples with proof, build a left-to-right argument, combine fractions and preserve domain restrictions. Twenty interactive examples use statement and reason columns. Six worked examples and 30 original questions with 21 in the hour. Learners write the proof and check a requested step or value.
- Checked all answers and 34 symbolic equalities using the unit-circle equation. Compared 20,250 previous prompts and four bank files. Verified all 9,600 model renders, 439 Night states, 125 touch positions and keyboard navigation through the proof table at 375 and 1280 px.
- Passed 1,282 native tests, TypeScript, ESLint, Webpack and 12 Edge tests including saved position, themes, A4 and solutions without JavaScript. Checked classroom controls. Both Practice views, 93 mappings and 22 local checksums matched.

### 2026-12-27 · 0606 Functions · 1.1 Mappings and functions

- Opened Functions twelfth in the book. SoW 2025–27 §1.1, table 28 row 3. Link an editable mapping to its plotted pairs, scan relations, reverse arrows and swap the order of function machines with input restrictions. Six worked examples and 30 original questions, 21 in 60 minutes.
- Checked the answers, examples and home tasks. Compared 20,280 earlier prompts and two Functions bank files. Verified 32,118 SVG renders and 5,000 arrow assignments. Tested 121 Night states and 29 touch positions with an isolated page for each drag sequence.
- Passed 1,287 native tests, TypeScript, ESLint, Webpack and 12 Edge tests at 375 and 1280 px covering the book, themes, saved position, A4 and worked solutions without JavaScript. Checked classroom controls. Both Practice views, 90 mappings and 22 local checksums matched.

### 2026-12-27 · 0606 Functions · 1.2 Domain and range

- SoW 2025–27 §1.2, table 28 row 4. Project graphs onto input and output strips, move a square root, test unreachable heights, check a vertex and compare a semicircle with a square-root divisor. Six examples and 30 original questions with 21 in the hour.
- Verified all answers, examples and home tasks symbolically. The interval solver dropped a shared endpoint on a symmetric parabola. Checking each branch and substituting the included endpoint confirmed the correct closed upper bound in Q19. Compared 20,310 prompts and two bank files. Verified 18,258 SVG renders.
- Passed 1,291 native tests, TypeScript, ESLint, Webpack and 12 Edge tests covering 375 and 1280 px, themes, A4 and all solutions without JavaScript. Checked 148 Night states, 47 drag positions and classroom controls. Both Practice views, 50 mappings and 22 local checksums matched.

### 2026-12-27 · 0606 Functions · 1.3 Function notation

- SoW 2025–27 §1.3, table 28 row 5. Substitute numbers and expressions, trace a table, find input values and distinguish an iterate, a squared output, an inverse and a reciprocal. A signed coefficient plot accompanies a semantic expansion table. Six examples and 30 original questions with 21 in the hour.
- Independently verified all answers, examples and home tasks. Compared 20,340 earlier prompts and two bank files. Checked 3,312 renders, 112 Night states, 38 drag positions, keyboard operation and column totals. Both lessons linked from the same reader open on their own timed routes.
- Passed 1,295 native tests, TypeScript, ESLint, Webpack and 12 Edge tests including themes, A4, saved position and reading without JavaScript at 375 and 1280 px. Checked classroom controls. Both Practice views, 90 mappings and 22 local checksums matched.

### 2026-12-27 · 0606 Functions · 1.4a Linear and quadratic modulus graphs

- SoW 2025–27 §1.4, table 28 row 6. Fold signed heights, locate V arms and parabola peaks, distinguish simple and repeated zeros and recover equations from a marked height. Five interactive models, six worked examples and 30 original questions with 21 in the hour.
- Independently checked all answers, examples and three further tasks. Compared 20,370 previous public prompts and two bank files. Verified 5,337 SVG states, 115 Night states and 15 drag positions.
- Passed 1,298 native tests, TypeScript, ESLint, Webpack and 12 Edge tests at 375 and 1280 px including no-JS reading, themes, A4 and saved position. Checked board controls. Two Practice views, 61 mappings and 22 local checksums matched.

### 2026-12-27 · 0606 Functions · 1.4b Cubic and trigonometric modulus graphs

- SoW 2025–27 §1.4, table 28 row 6. Distinguish simple, double and triple roots, measure folded sine and cosine periods, investigate vertical shifts and match equations to marked graphs. Five models, six worked examples and 30 original questions with 21 in the hour.
- Verified all answers, examples and three further tasks independently, then compared 20,400 earlier prompts and two bank files. Checked 16,056 diagram states and 1,230 labels. Fixed the single-turn drag scale identified on mobile. Verified all 25 angles, 155 Night states, 20 drag positions and both timed links in the shared reader.
- Passed 1,302 native tests, TypeScript, ESLint, Webpack and 12 Edge tests at 375 and 1280 px including no-JS reading, themes, A4 and saved position. Checked the emulated board. Both Practice views, 61 mappings and 22 local checksums matched.

### 2026-12-27 · 0606 Functions · 1.5 When an inverse exists

- SoW 2025–27 §1.5, table 28 row 7. Explain failed reversals with pairs of inputs, bubble diagrams and horizontal lines. Investigate singletons, monotone intervals and trigonometric restrictions. Five models, six worked examples and 30 original questions with 21 in the hour.
- Independently verified all answers, examples and three further tasks. Compared 20,430 previous prompts and two bank files. Checked all 1,593 diagram states, 99 Night states and 19 drag positions.
- Passed 1,307 native tests, TypeScript, ESLint, Webpack and 12 Edge tests including 375 and 1280 px, A4, no-JS reading and theme persistence. Verified emulated board controls. Both Practice views, 60 mappings and 22 local checksums matched.

### 2026-12-27 · 0606 Functions · 1.6a Linear and reciprocal inverses

- SoW 2025–27 §1.6, table 28 row 8. Reverse signed operations, rearrange fractions with two variable terms, exchange excluded values and test both compositions. Five interactive models, six examples and 30 original questions with 21 in the hour.
- Checked all answers, examples and three further tasks independently with rational arithmetic. Compared 20,460 earlier prompts and two bank files. Verified 29,565 diagram states, 163 Night states and 25 drag positions.
- Passed 1,310 native tests, TypeScript, ESLint, Webpack and 12 Edge tests including 375 and 1280 px, no-JS reading, A4, theme and bookmark persistence. Emulated board passed. Both Practice views, 66 mappings and 22 local checksums matched.

### 2026-12-27 · 0606 Functions · 1.6b Inverses on restricted domains

- SoW 2025–27 §1.6, table 28 row 8. Complete the square, choose a root, exchange open and closed endpoints and test a proposed inverse away from the vertex. Five models, six examples and 30 original questions with 21 in the hour.
- Independently verified 30 keys, six examples and three additional tasks. Compared 20,490 earlier prompts and two bank files. Checked all 49,302 diagrams, 153 Night states, 19 drag positions and both timed links from the shared reader.
- Passed 1,313 native tests, TypeScript, ESLint, Webpack and 12 Edge tests including 375 and 1280 px, A4, no-JS reading, saved position and themes. Emulated board passed. Both Practice views, 60 mappings and 22 local checksums matched.

### 2026-12-27 · 0606 Functions · 1.7 Composite functions and their domains

- SoW 2025–27 §1.7, table 28 row 9. Compare orders, substitute a complete bracket, keep both domain conditions and determine when two linear rules commute. Five models, six worked examples and 30 original questions with 21 in the hour.
- Checked 30 answers, six examples and three further tasks independently. Compared 20,520 earlier prompts and two bank files. Verified all 61,236 diagram states, 152 Night states and 25 drag positions.
- Passed 1,317 native tests, TypeScript, ESLint, Webpack and 12 Edge tests including 375 and 1280 px, A4, no-JS reading, themes and saved position. Verified board controls. Two Practice views, 62 mappings and 22 local checksums matched.

### 2026-12-27 · 0606 Functions · 1.8 Inverse graphs and fixed points

- SoW 2025–27 §1.8, table 28 row 10. Place reflected points, swap segment endpoints and sketch restricted quadratic and trigonometric graphs on equal scales. Distinguish fixed points from shared points. Five models, six worked examples and 30 questions with 21 in the hour.
- Checked all answers, examples and further tasks independently. Compared 20,550 earlier prompts and two bank files. Verified all 23,751 diagram states, 198 Night states and 17 touch drag positions.
- Passed 1,322 native tests, TypeScript, ESLint, Webpack and 12 Edge tests including A4, themes, saved position and no-JS reading at 375 and 1280 px. Board controls passed. Both Practice views, 46 mappings and 22 local checksums matched.

### 2026-12-27 · 0606 Functions · 1.X Challenging functions

- Extra 60-minute lesson after SoW 2025–27 §§1.1–1.8, table 28. Combine disconnected domains, powers of squares, logarithms, trigonometric branches and cycles of rational functions. Five models, six worked examples and 30 original questions. The hour selects 15 to allow time for proofs and both identity checks.
- Independently checked all keys, examples and three further tasks. Compared 20,580 earlier prompts and two banks. Checked 375 activity keys, 6,828 diagrams, mobile Night mode, 43 touch drag positions and both timed links in the shared reader.
- Passed 1,328 native tests, TypeScript, ESLint, Webpack and 12 Edge checks including 375 and 1280 px, themes, touch, board, A4 and reading without JavaScript. Both Practice views, 62 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Vectors in two dimensions · 13.1 Vector notation and journeys

- SoW 2025–27 table 30 row 3. Practise printed and handwritten vector notation through real journeys, Cartesian components, translations and a target with two simultaneous conditions. Added shared SVG arrows, a plane and touch controls. Six examples and 21 of 30 questions in 60 minutes.
- Checked 30 answers and three further tasks independently, compared 20,610 prior questions and three Vectors files. Rendered 5,271 sampled states. Checked 201 Night states and 74 touch drag positions.
- TypeScript, ESLint, Webpack, 1,332 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 58 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Vectors in two dimensions · 13.2 Position and unit vectors

- SoW 2025–27 table 30 row 4. Five experiments link the choice of origin to distance, similar triangles and a magnified unit circle. Scale a direction and test missing components including the zero exception. Six worked examples and 21 of 30 questions in 60 minutes.
- Independently checked 30 keys, examples and three further tasks, compared 20,640 previous questions and three bank files. Checked 385 model keys, 4,720 sampled SVG states, 200 Night states and 97 touch drag positions.
- TypeScript, ESLint, Webpack, 1,336 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 42 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Vectors in two dimensions · 13.3a Adding and scaling vectors

- SoW 2025–27 table 30 row 5. Compare distance with displacement. Move arrows head to tail, join tips for subtraction, apply a signed scalar and tune two multipliers to reach a target. Six examples and 21 of 30 questions in 60 minutes.
- Independent checks covered all keys, examples and three further tasks. Compared 20,670 earlier questions and three bank files. Checked 390 model keys, 5,525 sampled diagrams, 193 Night states and 66 touch drag positions. Confirmed both timed links from the shared reader.
- TypeScript, ESLint, Webpack, 1,341 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 58 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Vectors in two dimensions · 13.3b Dividing a line segment

- SoW 2025–27 table 30 row 5. Apply scalar multiples to midpoint motion, ratios, missing endpoints, extensions and a proof with two sides of a triangle. Six examples and 21 of 30 questions in 60 minutes.
- Independently checked all keys, examples and three further tasks. Compared 20,700 earlier prompts and three bank files. Checked 395 model keys, 6,500 sampled diagrams, 261 Night states and 61 touch drag positions.
- TypeScript, ESLint, Webpack, 1,345 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 66 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Vectors in two dimensions · 13.3c Parallel lines and intersections

- SoW 2025–27 table 30 row 5. Use scalar multiples and addition to prove collinearity and find intersections. Five models cover vertical and zero steps, separate parameters and the limits of rays and segments. Six examples and 21 of 30 questions in 60 minutes.
- Checked all keys, examples and three further tasks by exact and symbolic calculation. Compared 20,730 previous questions and three bank files. Checked 400 model keys, 5,260 sampled diagrams, 176 Night states and 73 touch drag positions.
- TypeScript, ESLint, Webpack, 1,349 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 70 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Vectors in two dimensions · 13.4a Resolving velocity and bearings

- SoW 2025–27 table 30 row 6. Turn a compass, compare reference axes, resolve velocities and recover speed, bearing and position. Six examples and 21 of 30 questions in 60 minutes. The test helper checks leading zeros and trailing decimal places in their respective formats.
- Verified all keys, examples and three further tasks independently. Compared 20,760 earlier questions and three bank files. Checked 405 model keys, 3,748 SVG states, 253 Night states and 131 touch drag positions.
- TypeScript, ESLint, Webpack, 1,353 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 110 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Vectors in two dimensions · 13.4b Combining velocities and tracking motion

- SoW 2025–27 table 30 row 6. Combine velocities, recover a missing contribution and investigate drift and crossing time. Seven pairs of tracks share a clock to test the difference between a crossing and a meeting. Six examples and 21 of 30 questions in 60 minutes.
- Checked all keys, examples, three further tasks and seven motion scenarios. Compared 20,790 earlier questions and three bank files. Verified 410 model keys, 5,798 sampled diagrams, 220 Night states, 83 touch drag positions and both timed links from the shared reader.
- TypeScript, ESLint, Webpack, 1,358 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 110 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.1 From chords to a derived function

- SoW 2025–27 table 32 row 3 and [0606 syllabus, page 19](https://www.cambridgeinternational.org/Images/662470-2025-2027-syllabus.pdf#page=19). Move the second point on a chord from either side, plot local gradients, change polynomial coefficients and test a cubic. The 60-minute route uses 21 of 30 questions and six examples.
- Independently checked all answers, examples and three further tasks. Compared 20,820 earlier questions and 11 bank files. Checked 415 model keys, 3,442 sampled diagrams, 133 Night states and 63 drag positions. Separated the lower axis labels and repeated the browser checks after rebuilding.
- TypeScript, ESLint, Webpack, 1,361 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 161 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.2 Reading derivative notation

- SoW 2025–27 table 32 row 4, syllabus page 19. Follow signed increments and shrinking ratios, switch between prime and differential notation, measure a slope on the gradient graph and contrast a second derivative with a square. Six examples and 21 of 30 questions in 60 minutes. A separate extension explains cancellation before taking the limit.
- Independently verified all answers, six examples and three further tasks. Compared 20,850 previous questions and 11 bank files. Checked 420 model keys, 6,993 rendered states, 145 Night states, 70 touch positions and 148 KaTeX expressions at 390 px. All 60 working steps opened in no-script mode.
- TypeScript, ESLint, Webpack, 1,364 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 105 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.3a Powers, roots and reciprocals

- SoW 2025–27 table 32 row 5, syllabus page 19. Move coefficients and powers, inspect signed gradient contributions, explore real roots and reciprocal branches, and recover unknown multipliers. Six examples and 21 of 30 questions in 60 minutes. Both timed links remain available in the shared gradient reader.
- Checked all answers, examples and three independent tasks including singular inputs, signs of odd roots and zero multipliers. Compared 20,880 earlier prompts and 11 bank files. Verified 425 model keys, 5,205 sampled diagrams, 271 Night states, 105 drag positions and 143 KaTeX expressions at 390 px.
- TypeScript, ESLint, Webpack, 1,367 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 161 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.3b The chain rule for powers

- SoW 2025–27 table 32 row 5, syllabus page 19. Combine two local rates, follow a curved inner function and test domains for roots and reciprocals. The comparison experiment exposes a missing chain factor even when a single test input conceals the error. Six examples and 21 of 30 questions in 60 minutes.
- Checked 30 answers, six examples, three further tasks, exact polynomial products, approximate slopes and boundary cases. Compared 20,910 earlier prompts and 11 bank files. Verified 430 model keys, 4,965 sampled diagrams, 215 Night states, 91 drag positions and 139 KaTeX expressions at 390 px.
- TypeScript, ESLint, Webpack, 1,370 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 153 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.3c Differentiating trigonometric functions

- SoW 2025–27 table 32 row 5, syllabus page 19. Shrink chords from either side, follow cosine slopes, locate tangent gaps and test shifted angles and sums. Six examples and 21 of 30 questions in 60 minutes.
- Checked 30 answers, six examples, three further tasks, 22 direct gradient readings and both excluded inputs. Compared 20,940 earlier questions and 11 bank files. Verified 435 model keys, 3,082 sampled diagrams, 242 Night states, 175 drag positions and 108 KaTeX expressions at 390 px.
- TypeScript, ESLint, Webpack, 1,373 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 157 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.3d Differentiating exponential functions

- SoW 2025–27 table 32 row 5, syllabus page 19. Compare two chords with the tangent to the natural exponential. Test a lift at fixed scale, linear and curved exponents, and sums. The 60-minute route uses six examples and 21 of 30 questions.
- Verified 30 answers, six examples, three further tasks, 20 starting gradients and four recovered curves. Compared 20,970 earlier prompts and 11 bank files. Verified 440 model keys, 3,851 sampled diagrams, 260 Night states, 119 drag positions and 123 KaTeX expressions at 390 px.
- TypeScript, ESLint, Webpack, 1,376 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 152 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.3e Differentiating logarithmic functions

- SoW 2025–27 table 32 row 5, syllabus page 19. Compare chords, test inside and outside factors, shade excluded intervals for linear and curved arguments, and balance logarithmic and linear rates. Six examples and 21 of 30 questions in 60 minutes.
- Verified 30 answers, six examples, three further tasks, 17 starting gradients and four invalid inputs. Compared 21,000 earlier questions and 11 bank files. Checked 445 model keys including distinct 6.1b and 14.3e graphs in Edge, 3,231 sampled diagrams, 220 Night states, 98 drag positions and 134 KaTeX expressions at 390 px.
- TypeScript, ESLint, Webpack, 1,379 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 136 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.4a The product rule

- SoW 2025–27 table 32 row 6, syllabus page 19. Shrink the extra corner of a growing rectangle, match values with rates and compare signed contributions on algebraic, trigonometric, exponential and logarithmic curves. The 60 minutes include six examples and 21 of 30 questions.
- Verified 30 answers, six examples, three further tasks, 17 starting gradients, 1,350 area states and 8,019 sets of factor readings. Compared 21,030 earlier questions and 11 bank files. Checked 450 distinct keys, 2,822 sampled diagrams, 183 Night states, 64 drag positions and 134 KaTeX expressions at 390 px.
- TypeScript, ESLint, Webpack, 1,382 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 137 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.4b The quotient rule

- SoW 2025–27 table 32 row 6, syllabus page 19. Recover the subtraction order from a product, compare linear fractions, check cancelled factors at open circles and test ratios involving waves, exponentials and logarithms. Six examples and 21 of 30 questions in 60 minutes.
- Verified 30 answers, six examples, three further tasks, 18 starting gradients, 6,561 sets of readings and 8,190 linear fraction settings. Compared 21,060 earlier questions and 11 bank files. Checked 455 model keys, 3,101 sampled diagrams, 222 Night states, 88 drag positions and 144 KaTeX expressions at 390 px.
- TypeScript, ESLint, Webpack, 1,385 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 153 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.5 Gradients, tangents and normals

- SoW 2025–27 table 32 row 7, syllabus page 19. Move and zoom on equal scales, construct perpendicular lines, test vertical normals and recover unknown contacts from slopes and intercepts. Six examples and 21 of 30 questions in 60 minutes.
- Verified 30 answers, six examples, three further tasks, 19 contact readings, seven vertical cases and seven target matches. Compared 21,090 earlier questions and 11 bank files. Checked 461 distinct model keys, 5,076 sampled diagrams, 257 Night states, 89 drag positions and 172 KaTeX expressions at 390 px.
- TypeScript, ESLint, Webpack, 1,388 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 177 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.6 Finding stationary points

- SoW 2025–27 table 32 row 8, syllabus page 19. Follow a zero gradient to the corresponding point on a second plot. Cycle through every valid root, test a cancelled factor and enforce the open radian interval. Six examples and 21 of 30 questions in 60 minutes.
- Verified 30 answers, six examples and three further tasks. Cross-checked 25 answers against the interactive roots and heights. Compared 21,120 earlier questions and 11 bank files. Checked 466 model keys, 2,207 sampled diagrams, 239 Night states, 127 drag positions and 141 KaTeX expressions at 390 px.
- TypeScript, ESLint, Webpack, 1,391 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 154 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.7a Connected rates of change

- SoW 2025–27 table 32 row 9, syllabus page 19. Connect signed rates, work backwards through zero factors, change plane measurements, rotate a cube, sphere, cylinder and cone, and slide a 5 m ladder. Six examples and 21 of 30 questions in 60 minutes.
- Verified 30 answers and their model settings, six examples, three further tasks and 384 projected 3D positions. Compared 21,150 earlier questions and 11 bank files. Checked 471 model keys, 3,971 sampled diagrams, 411 Night states, 85 drag positions and 139 KaTeX expressions at 390 px.
- TypeScript, ESLint, Webpack, 1,394 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 138 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.7b Small increments and approximations

- SoW 2025–27 table 32 row 9, syllabus page 19. Predict signed changes and nearby values, magnify the tangent error, convert degrees to radians and compare percentage changes with percentage errors. Six examples and 21 of 30 questions in 60 minutes.
- Verified 30 answers and starting positions, six examples, three further tasks and all 2,646 diagram states. Compared 21,180 earlier prompts and 11 bank files. Checked 476 model keys, 338 Night states, 126 drag positions and 107 KaTeX expressions at 390 px.
- TypeScript, ESLint, Webpack, 1,397 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 153 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.8 Practical optimisation

- SoW 2025–27 table 32 row 10, syllabus page 19. Optimise fencing, trim and production under constraints. Fold a net, rotate the open tray and change the dimensions of a sealed can with constant volume. Six examples and 21 of 30 questions in 60 minutes.
- Verified 30 answers and model settings, six examples, three further tasks and all 9,816 SVG states including 3D rotations and flat nets. Compared 21,210 earlier prompts and 11 bank files. Checked 481 model keys, 231 Night states, 66 drag positions and 130 KaTeX expressions at 390 px.
- TypeScript, ESLint, Webpack, 1,400 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 165 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.9 First and second derivative tests

- SoW 2025–27 table 32 row 11, syllabus page 19. Compare gradient sign tables with second derivative tests, including flat extrema, exponential products, logarithms and waves. Six examples and 21 of 30 questions in 60 minutes.
- Verified 30 answers and model settings, six examples and three further tasks. Checked 27 stationary points, 1,374 plot states, 486 model keys, 154 Night states, 59 drag positions and 133 KaTeX expressions at 390 px. Compared 21,240 earlier prompts and 11 bank files.
- TypeScript, ESLint, Webpack, 1,403 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 175 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.10 Integration as reverse differentiation

- SoW 2025–27 table 32 row 12, syllabus page 19. Undo a power multiplier, move through a family, fit a point, compare heights and recover two constants from a gradient and a height. Six examples and 21 of 30 questions in 60 minutes.
- Verified 30 answers and starting positions, six examples and three further tasks with independent symbolic checks. Compared 21,270 earlier prompts and 11 bank files. Checked all 8,790 SVG states, 491 model keys, 180 Night states, 75 drag positions and 193 KaTeX expressions at 390 px.
- TypeScript, ESLint, Webpack, 1,406 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 164 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.11a Integrating sums of powers

- SoW 2025–27 table 32 row 13, syllabus page 19. Explore the new exponent, separate terms, negative and fractional powers and simplification with excluded inputs. Open circles mark the missing values after cancellation. Six examples and 21 of 30 questions in 60 minutes.
- Verified 30 answers and starting positions, six examples and three further tasks with independent symbolic checks. Compared 21,300 earlier prompts and 11 bank files. Checked all 8,118 SVG states, 496 model keys, 264 Night states, 47 drag positions and 183 KaTeX expressions at 390 px.
- TypeScript, ESLint, Webpack, 1,409 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 120 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.11b Logarithmic integrals

- SoW 2025–27 table 32 rows 13–14, syllabus pages 19–20. Integrate reciprocals of linear expressions, compare independent branches, test interval boundaries, fit points and combine rules. Six examples and 21 of 30 questions in 60 minutes.
- Verified 30 answers and starting positions, six examples and three further tasks independently. Compared 21,330 earlier prompts and 11 bank files. Checked all 13,713 SVG states, 501 distinct model keys, 304 Night states, 91 drag positions and 182 KaTeX expressions at 390 px. Retested both the 14.3e and 14.11b logarithm models at both widths.
- TypeScript, ESLint, Webpack, 1,412 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 136 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.12a Powers of a linear expression

- SoW 2025–27 table 32 row 14, syllabus p. 20. Reverse both multipliers for rational powers, handle zero slopes and the logarithm exception, test real domains and fit a point. Six examples and 21 of 30 questions in 60 minutes.
- Verified 30 answers and starting positions, six examples and three further tasks independently. Compared 21,360 earlier prompts and 11 bank files. Checked 6,720 further numerical derivatives, 3,156 SVG states, 506 model keys, 169 Night states, 67 drag positions and 196 KaTeX expressions at 390 px.
- TypeScript, ESLint, Webpack, 1,416 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 144 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.12b Trigonometric integrals

- SoW 2025–27 table 32 row 14, syllabus p. 20. Trace sine, cosine and secant squared integrals in radians, test phase shifts and tangent breaks, match a two-term gradient and fit exact heights. Six examples and 21 of 30 questions in 60 minutes.
- Independently verified 30 keys and starting positions, six examples and three further tasks. Compared 21,390 earlier prompts and 11 bank files. Checked all 8,784 SVG states, 511 model keys, 225 Night states, 97 drag positions and 208 KaTeX expressions at 390 px.
- TypeScript, ESLint, Webpack, 1,420 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 136 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.12c Exponential integrals

- SoW 2025–27 table 32 row 14, syllabus p. 20. Integrate linear exponentials, overlay derivatives, fit points with logarithmic inputs, compare successive signed changes and combine a polynomial with an exponential. Six examples and 21 of 30 questions in 60 minutes.
- Verified 30 answers, initial models, six examples and three further tasks independently. Compared 21,420 earlier prompts and 11 bank files. Checked 2,874 SVG states, 516 model keys, 155 Night states, 61 drag positions and 207 KaTeX expressions at 390 px.
- TypeScript, ESLint, Webpack, 1,424 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 128 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.12d Mixed integrals

- SoW 2025–27 table 32 row 14, syllabus p. 20. Combine power, reciprocal, exponential and radian rules on common intervals. Test a false match at zero, transfer an arbitrary constant and fit exact heights. Six examples and 21 of 30 questions in 60 minutes.
- Checked all 30 keys and seeds, six examples and three independent tasks. Compared 21,450 earlier prompts and 11 bank files. Verified 3,102 SVG states, 521 activity keys, 152 Night states, 49 rail positions and 193 KaTeX expressions at 390 px.
- TypeScript, ESLint, Webpack, 1,428 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 140 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.13a Definite integrals

- SoW 2025–27 table 32 row 15, syllabus p. 20. Matched both rectangle diagrams for the square curve from 0 to 4. Refine 1–16 strips, compare left, right and midpoint sums, subtract whole bounds, reverse and split signed paths and test for poles. Six examples and 21 of 30 questions in 60 minutes.
- Verified 30 answers and seeds, six examples and three further tasks independently. Compared 21,480 previous prompts and 11 bank files. Checked all 2,988 SVG states, 526 activity keys, 147 Night states, 48 drag positions and 128 KaTeX expressions at 390 px.
- TypeScript, ESLint, Webpack, 1,433 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 124 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.13b Recognising antiderivatives

- SoW 2025–27 table 32 row 15, syllabus p. 20. Verify supplied functions, match a scalar, isolate a product term, test pointwise agreement and evaluate exact bounds on continuous intervals. Six examples and 21 of 30 questions in 60 minutes.
- Independently checked 30 answers and seeds, six examples and three further tasks. Compared 21,510 earlier prompts and 11 bank files. Checked all 1,881 SVG states, 531 activity keys, 165 Night states, 49 drag positions and 159 KaTeX expressions at 390 px.
- TypeScript, ESLint, Webpack, 1,438 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 112 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.13c Area between a curve and the axis

- SoW 2025–27 table 32 row 15, syllabus p. 20. Move a boundary, classify axis contacts, reflect negative parts of polynomial and radian curves and compare running signed and geometric totals. Six examples and 21 of 30 questions in 60 minutes.
- Verified 30 answers and starting positions, six examples and three further tasks independently. Compared 21,540 earlier prompts and 11 bank files. Checked all 1,620 SVG states, 536 model keys, 138 Night states, 45 drag positions and 149 KaTeX expressions at 390 px.
- TypeScript, ESLint, Webpack, 1,441 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 156 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.13d Area between curves

- SoW 2025–27 table 32 row 15, syllabus p. 20. Slide a vertical strip, compare a line and a curve or two curves, straighten one boundary and reverse the subtraction. Identify contact points and add two enclosed regions. Six examples and 21 of 30 questions in 60 minutes.
- Checked 30 keys and starting pairs, six examples and three extra tasks independently. Compared 21,570 earlier prompts and 11 bank files. Checked all 4,680 SVG states, 541 model keys, 205 Night states, 65 drag positions and 198 KaTeX expressions at 390 px.
- TypeScript, ESLint, Webpack, 1,444 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 200 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.14a Displacement, velocity and acceleration

- SoW 2025–27 table 32 row 16, syllabus p. 20. Trace a particle in half-second steps, compare chords and tangents and switch between three graphs. Test direction, instantaneous rates, speeding up, pauses and reversals for constant and variable acceleration. Six examples and 21 of 30 questions in 60 minutes.
- Independently verified all 30 keys and starting positions, six examples and three extra tasks. Compared 21,600 prior prompts and 11 bank files. Checked all 3,510 SVG states, 546 model keys, 200 Night states, 65 drag positions and 120 KaTeX expressions at 390 px.
- TypeScript, ESLint, Webpack, 1,447 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 154 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.14b Recovering motion by integration

- SoW 2025–27 table 32 row 16, syllabus p. 20. Recover two constants from velocity and position readings. Compare changes with endpoint readings, reverse limits and adjust the two starting conditions independently on linked graphs. Six examples and 21 of 30 questions in 60 minutes.
- Independently checked the 30 keys and starting readings, six examples and three extra tasks. Compared 21,630 prior prompts and 11 bank files. Checked all 7,020 SVG states, 551 model keys, 180 Night states, 65 drag positions and 176 KaTeX expressions at 390 px.
- TypeScript, ESLint, Webpack, 1,450 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 138 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.14c Total distance and reversals

- SoW 2025–27 table 32 row 16, syllabus p. 20. Trace each leg of a journey, test a possible reversal, reflect velocity to find speed, compare signed change with total distance and calculate the two average rates. Six examples and 21 of 30 questions in 60 minutes.
- Independently checked the 30 keys and initial journeys, six examples and three extra tasks. Compared 21,660 prior prompts and 11 bank files. Checked all 3,510 SVG states, 556 model keys, 169 Night states, 65 drag positions and 117 KaTeX expressions at 390 px.
- TypeScript, ESLint, Webpack, 1,453 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 130 mappings and 22 local table checksums matched.

### 2026-12-27 · 0606 Calculus · 14.15 Sketching motion graphs

- SoW 2025–27 table 32 rows 16–17, syllabus p. 20. Sketch displacement, distance, velocity, speed and acceleration on a common clock. Draw or enter points, compare a sketch with the exact curve, and test gradients and areas across 30 journeys. Six examples and 21 of 30 questions in 60 minutes.
- Verified 30 keys, all 150 charts, six examples and three further tasks independently. Compared 21,690 prior prompts and 11 bank files. Checked 5,850 SVG states, 561 model keys, 211 Night states, 65 clock drag positions and 121 KaTeX expressions at 390 px.
- Edge dropped the next tap after a rapid stroke. Disabled native swipe handling inside the drawing surface and verified immediate comparison, point entry, undo, clearing and graph changes. TypeScript, ESLint, Webpack, 1,456 native tests and 12 Edge checks passed, including 375 and 1280 px, board, themes, A4 and no-JS reading. Both Practice views, 102 mappings and 22 local table checksums matched.
- Calculus review covered all 15 objectives in rows 3–17 across 30 one-hour lessons, 900 unique prompts, 180 examples and 151 model keys. Checked all 30 shows, 60 contents links and 60 return links in the two layouts. All 29 original readers across the four packages matched 58 Practice snapshots and 4,200 existing mappings. No private presentation references in the lesson text. The public 0606 book now contains 118 lessons locally.

### 2026-12-27 · 9709 P1 Quadratics · 1.2 Completing the square and sketching

- Extended the existing P1 public book under `#9709.p1/1` with `/lessons/9709/p1/completing-the-square-and-sketching`. Kept both original 9709 introductions and their presentation links. The new reader shortcut uses `orig_quadratics_completing_square` without changing Practice or the underlying package.
- Pure Mathematics 1 SoW table 3 row 2 and 9709 (2026–27) §1.1. The pilot handles the opening review. This 60-minute route selects 21 of 30 new questions across six examples. Learners locate a line of symmetry, correct a non-monic square, connect three forms to a sketch, cut it at a chosen level and restrict its domain.
- Independently checked 30 answers, six examples and three follow-up tasks. Compared 21,720 earlier prompts and four P1 files. Tested 566 activity keys, all 1,209 SVG states, 128 mobile Night states, 67 drag stops and 180 no-script formulae at 390 px. Verified the original pilot from both widths and ran two 0606 regression checks with the shared browser helper.
- TypeScript, ESLint, Webpack, 1,458 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 105 mappings and 22 local table checksums matched.

### 2026-12-27 · 9709 P1 Quadratics · 1.3 Discriminant and repeated roots

- Extended `#9709.p1/1` and the `orig_quadratics_roots` reader with `/lessons/9709/p1/discriminant-and-repeated-roots`. The earlier pilot and Practice remain available at their existing anchors.
- Pure Mathematics 1 SoW table 3 row 3 and 9709 §1.1. Six examples and 30 questions with two-step solutions, 21 on the 60-minute route. Learners connect the radical to root counts, test must/may/cannot claims, justify parameter intervals and recover tangent points. Open rings mark where the equation stops being quadratic.
- Checked 30 answers, six examples and three further tasks independently. Tested 29 families, including ten tangencies, three linear cases, one contradiction and one identity. Compared 21,750 prior prompts and four P1 files. Checked all 2,958 SVG states, 571 activity keys, 154 Night states, 85 drag stops and 185 KaTeX expressions in touch reading.
- TypeScript, ESLint, Webpack, 1,460 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 90 mappings and 22 local table checksums matched.

### 2026-12-27 · 9709 P1 Quadratics · 1.4 Quadratic equations and inequalities

- Added `/lessons/9709/p1/quadratic-equations-and-inequalities` to `#9709.p1/1` and `orig_quadratics_inequalities`. The original pilot and reader Practice remain in place.
- Pure Mathematics 1 SoW table 3 row 4 and 9709 §1.1. Six worked examples, 30 original questions and a 21-question hour. Learners compare factors, squares and the formula, test signs on a linked graph and number line, keep exact surd bounds, inspect double roots and filter an integer window.
- Independently verified all answers, examples and three follow-up tasks. Direct substitution tested 32 curves across five relations and all boundaries. Compared 21,780 prior prompts and four P1 files. Checked 576 activity keys, 12,480 SVG states, 162 mobile Night states, 65 drag stops and 168 no-script KaTeX expressions at 390 px.
- TypeScript, ESLint, Webpack, 1,463 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 96 mappings and 22 local table checksums matched.

### 2026-12-27 · 9709 P1 Quadratics · 1.5 Linear and quadratic simultaneous equations

- Linked `/lessons/9709/p1/linear-and-quadratic-simultaneous-equations` from the P1 contents and `orig_quadratics_simultaneous`. The existing introduction, reader, A4 sheet and Practice retain their routes.
- Pure Mathematics 1 SoW table 3 row 5 and 9709 §1.1. Six examples, 30 original questions and 21 on the 60-minute route. Five experiments link the intersections in the original plane to the zeros after substitution. Learners recover matched pairs, choose x or y for elimination, handle circles and xy terms, and test when a line is tangent.
- Independently verified all answers, examples and three further tasks. Tested both equations at every plotted solution across 30 systems. Compared 21,810 prior prompts and four P1 files. Checked 581 activity keys, 2,340 SVG states, 135 Night states, 65 drag stops and 244 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,466 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 96 mappings and 22 local table checksums matched.

### 2026-12-27 · 9709 P1 Quadratics · 1.6 Quadratics in disguise

- Added `/lessons/9709/p1/quadratics-in-disguise` to the P1 book and `orig_quadratics_factorisation`, alongside the existing roots introduction and its presentation. Five interactive level graphs show why a quadratic root in a new variable may give zero, one or several inputs.
- Pure Mathematics 1 SoW table 3 row 6 and 9709 §1.1. Six worked examples and 30 questions, with 21 on the timed route. Substitutions cover squares, principal square roots, nested quadratics, trigonometric functions over a specified interval and a reciprocal expression.
- Chapter check across rows 2–6 in both directions. The original 60-minute pilot remains alongside five new lessons, 150 unique questions, 30 examples and 25 activities. Verified each new show and 10 book links, 10 reader links, 10 Practice snapshots and 485 mappings across all five readers.
- Verified all answers, examples and three follow-up tasks independently. Checked trigonometric branches by inversion and direct substitution. Compared 21,840 earlier prompts and four P1 files. Checked 586 activity keys, 1,518 SVG states, 147 Night states, 87 drag positions and 191 no-script KaTeX expressions. Corrected the slider endpoint labels to use actual levels and rechecked all five scales.
- TypeScript, ESLint, Webpack, 1,468 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 98 mappings and 22 local table checksums matched.

### 2026-12-27 · 9709 S1 The normal distribution · 8.2 Normal tables and sketches

- Added `/lessons/9709/s1/normal-tables-and-sketches` to the S1 book and `orig_9709_s1_norm_normal_areas`. Both the original 8.1 reader and its presentation remain available. Verified both directions and both display widths.
- Probability & Statistics 1 SoW table 6 rows 2–3 and 9709 §5.5. Six examples and 30 original questions, with 21 in the hour. Five experiments connect a working cumulative table to reflections, measurements, moving strips and unequal tails. Calculations use the four-place values supplied.
- Checked all keys, examples and three further tasks independently. Confirmed the table by numerical integration. Compared 21,870 earlier prompts and five S1 files. Checked 591 activity keys, 12,138 SVG states, 292 Night states, 165 drag positions and 136 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,471 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-27 · 9709 S1 The normal distribution · 8.3 Inverse normal and unknown parameters

- Added `/lessons/9709/s1/inverse-normal-and-unknown-parameters` to the S1 book and `orig_9709_s1_norm_inverse_normal`. Verified the new reader link, all three S1 entries and the original presentation at both widths.
- Probability & Statistics 1 SoW table 6 row 3 and 9709 §5.5. Six worked examples and 30 original questions, with 21 in the hour. Six experiments connect inverse areas and original units to fitting a mean, a positive spread and two simultaneous percentile constraints. Included a median with non-unique spread and a reversed pair with no valid fit.
- Verified all answers, examples and three follow-up tasks independently with normal quantiles and exact arithmetic. Checked the inverse in both tails by direct integration. Compared 21,900 earlier prompts and five S1 files. Checked 597 activity keys, 1,788 SVG states, 184 Night states, 122 drag positions and 150 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,474 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-27 · 9709 S1 The normal distribution · 8.4 Normal areas in probability models

- Added `/lessons/9709/s1/normal-areas-in-probability-models` to the S1 book and `orig_9709_s1_norm_normal_models`. Verified the new link, all four entries and the original pilot at both widths.
- Probability & Statistics 1 SoW table 6 row 3 and 9709 §5.5, drawing on tables 4 and 5 rows 3–4. Six examples and 30 original questions, with 21 in the hour. Five experiments illustrate conditional tails and strips, two weighted routes, independent readings and exact binomial counts. Included impossible overlaps and a copied reading that violates independence.
- Checked answers, examples and three further tasks with independent normal areas and exact arithmetic. Verified the binomial bars by enumerating every trial sequence. Compared 21,930 earlier prompts and five S1 files. Checked 602 activity keys, 11,331 SVG states, 261 Night states, 185 drag positions and 134 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,477 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-27 · 9709 S1 The normal distribution · 8.5 Normal approximation to the binomial

- Added `/lessons/9709/s1/normal-approximation-to-the-binomial` and a link from `orig_9709_s1_norm_binomial_approximation`. Verified all five S1 book entries and the original 8.1 introduction and presentation at both widths.
- Probability & Statistics 1 SoW table 6 row 4 and 9709 §5.5. Six examples and 30 original questions, with 21 in the hour. Five experiments overlay exact binomial bars and a normal curve. They test both strict conditions, include or exclude tail endpoints, move the ends of a strip and compare one count with a continuous point.
- Independently checked all keys, examples and three follow-up tasks. Verified both sides of the threshold at 5, each event's bars and moments, binomial sums by recurrence and normal probabilities by integration. Compared 21,960 earlier prompts and five S1 files. Checked 607 activity keys, 7,911 SVG states, 192 Night states, 98 drag positions and 151 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,480 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-27 · 9709 S1 The normal distribution · 8.6 Mixed inverse questions and decisions

- Added `/lessons/9709/s1/mixed-inverse-questions-and-decisions` and its `orig_9709_s1_norm_mixed_inverse` link. Six experiments investigate batch and conditional inverses, integer limits, shared and fresh sources, the first qualifying sample size and corrected count boundaries.
- Probability & Statistics 1 SoW table 6 rows 3–4 and 9709 §5.5. Six examples and 30 questions, with 21 selected for 60 minutes. Included an exact binomial calculation that changes the decision at a risk limit.
- Checked the complete S1 normal distribution unit in both directions. Rows 2–4 are covered by the retained introduction and five new lessons. Verified 150 unique questions, 105 timed picks, 30 examples, 27 activities, five reader routes, five new shows, ten book links, ten reader links, ten Practice views and 275 mappings.
- Confirmed all keys, examples and three independent tasks by forward probability calculations and neighbouring integer checks. Compared 21,990 earlier prompts and five S1 files. Checked 613 activity keys, 3,777 SVG states, 187 Night states, 106 drag positions and 120 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,483 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-27 · 9709 P1 Functions · 2.1 Functions, domain and range

- Added Functions as the second chapter of the P1 book. Linked `/lessons/9709/p1/functions-domain-and-range` and `orig_functions_inverse`. Verified both chapter directions and the original Quadratics pilot at both display widths.
- Pure Mathematics 1 SoW table 4 row 2 and 9709 §1.2. Six worked examples and 30 original questions, with 21 on the timed route. Six experiments trace forward and reverse arrows, evaluate rules, combine domain checks, explore ranges with open ends and swap a pair of functions.
- Checked all answers, examples and three follow-up tasks independently. Verified arrow multiplicities, interval inclusion and both orders of composition. Compared 22,020 earlier prompts and four Functions files. Checked 619 activity keys, 801 SVG states, 119 Night states, 54 drag positions and 129 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,485 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 66 mappings and 22 local table checksums matched.

### 2026-12-27 · 9709 P1 Functions · 2.2 Composite functions and their domains

- Linked `/lessons/9709/p1/composite-functions-and-their-domains` and `orig_functions_composite` through both P1 chapters. Checked the original Quadratics pilot at both widths.
- Pure Mathematics 1 SoW table 4 row 3 and 9709 §1.2. Six worked examples and 30 original questions, 21 timed. Five models trace substitution order, test whether all outputs fit, restrict the input set, follow ranges through a square and retain a missing input after cancellation.
- Independently checked all answers, six examples and three follow-up tasks. Compared 22,050 earlier prompts and four Functions files. Checked 624 activity keys, 2,448 SVG states, 115 Night states, 43 drag positions and 195 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,487 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 69 mappings and 22 local table checksums matched.

### 2026-12-27 · 9709 P1 Functions · 2.3 Restricted domains and inverse branches

- Linked `/lessons/9709/p1/restricted-domains-and-inverse-branches` and `orig_functions_restricted_inverse` through the P1 book. Both chapters and the original Quadratics pilot remain reachable.
- Pure Mathematics 1 SoW table 4 row 4 and 9709 §1.2. Six worked examples and 30 original questions, 21 timed. Seven experiments test horizontal cuts, undo operations, restrict upward and downward parabolas, transfer interval ends, reverse a reciprocal and check the round trip.
- Verified all answers, six examples and three follow-up tasks independently. Fixed the Q28 exit boundary and exact decimal display, with regression tests. Compared 22,080 prompts and four Functions files. Checked 631 activity keys, 3,573 SVG states, 180 Night states, 84 drag positions and 194 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,489 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 66 mappings and 22 local table checksums matched.

### 2026-12-27 · 9709 P1 Functions · 2.4 Graphs of functions and inverses

- Linked `/lessons/9709/p1/graphs-of-functions-and-inverses` and `orig_functions_inverse_graphs` through the P1 book. Both chapters and the original Quadratics pilot remain reachable.
- Pure Mathematics 1 SoW table 4 row 5 and 9709 §1.2. Six worked examples and 30 original questions, 21 timed. Five equal-scale experiments label y = x and reflect points, lines, selected branches, open ends and reciprocal asymptotes. Includes a shared point that moves under reflection.
- Verified all answers, examples and three follow-up tasks independently. Compared 22,110 prompts and four Functions files. Checked 636 activity keys, 2,151 SVG states, 111 Night states, 37 drag positions and 183 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,491 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 63 mappings and 22 local table checksums matched.

### 2026-12-27 · 9709 P1 Functions · 2.5 Translations, reflections and stretches

- Linked `/lessons/9709/p1/translations-reflections-and-stretches` and `orig_functions_transformations` through the P1 book. The original Quadratics pilot remains reachable at both display widths.
- Pure Mathematics 1 SoW table 4 row 6 and 9709 §1.2. Six worked examples and 30 original questions, 21 timed. Seven experiments move a parabola, reflect a broken line and a half-open interval, compare scale factors and order, combine changes and measure sine and cosine waves.
- Verified all answers, examples and three follow-up tasks independently. Compared 22,140 prompts and four Functions files. Checked 643 activity keys, 1,533 SVG states, 125 Night states, 34 drag positions and 162 no-script KaTeX expressions. 9709 P1 Functions completed. SoW table 4 rows 2–6, 300 minutes, 30 examples, 150 unique questions, 105 timed picks and 30 models. Both 375 and 1280 px book and reader links, five shows, ten unchanged Practice views, 333 mappings and 22 local table checksums verified. Next unit from the queue is 9709 P1 §1.3 Coordinate geometry.
- TypeScript, ESLint, Webpack, 1,493 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 69 mappings and 22 local table checksums matched.

### 2026-12-27 · 9709 P1 Coordinate geometry · 3.1 Straight-line equations, intercepts and intersections

- Added Coordinate geometry as chapter 3 of the P1 book. Linked `/lessons/9709/p1/straight-line-equations-intercepts-and-intersections` and `orig_coordinate_geometry_straight_lines`. Verified chapter changes and the original Quadratics pilot at both widths.
- Pure Mathematics 1 SoW table 5 rows 2–3 and 9709 §1.3. Six worked examples and 30 original questions, 21 timed. Five experiments join points, rotate a line, compare equation forms, locate axis intercepts and distinguish zero, one and infinitely many common points.
- Independently verified all answers, examples and three follow-up tasks, including exact fractions and vertical lines. Compared 22,170 prompts and four Coordinate geometry files. Checked 648 activity keys, 5,421 SVG states, 139 Night states, 49 drag positions and 167 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,495 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 67 mappings and 22 local table checksums matched.

### 2026-12-27 · 9709 P1 Coordinate geometry · 3.2 Distances, midpoints and diameter geometry

- Linked `/lessons/9709/p1/distances-midpoints-and-diameter-geometry` to `orig_coordinate_geometry_distance_midpoint` in the P1 book. Checked the new lesson link and the existing Quadratics pilot at both widths.
- Pure Mathematics 1 SoW table 5 row 3 and 9709 §1.3. Six worked examples and 30 original questions, 21 timed. Six experiments compare signed changes with lengths, locate and reverse a midpoint, vary a fixed distance, test equidistance and draw the right angle on a diameter.
- Independently verified all answers, examples and three follow-up tasks, including surds and both roots. Compared 22,200 prompts and four Coordinate geometry files. Checked 654 activity keys, 8,343 SVG states, 186 Night states, 63 drag positions and 185 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,497 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 67 mappings and 22 local table checksums matched.

### 2026-12-27 · 9709 P1 Coordinate geometry · 3.3 Parallel, perpendicular and exceptional lines

- Linked `/lessons/9709/p1/parallel-perpendicular-and-exceptional-lines` to `orig_coordinate_geometry_parallel_perpendicular` in the P1 book. Checked navigation to the existing Quadratics pilot at both widths.
- Pure Mathematics 1 SoW table 5 row 3 and 9709 §1.3. Six worked examples and 30 original questions, 21 timed. Five experiments on intercepts and coincidence, quarter turns, lines through a point, the exceptional axes and perpendicular bisectors. Includes a proof by rotation and a Pythagoras check.
- Checked 30 keys, six worked examples and three follow-up tasks independently. Compared 22,230 existing prompts and four Coordinate geometry files. Verified 659 activity keys, all 5,124 SVG states, 129 Night states, 45 drag positions and 201 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,499 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 65 mappings and 22 local table checksums matched.

### 2026-12-27 · 9709 P1 Coordinate geometry · 3.4 Circle equations, centres and tangents

- Linked `/lessons/9709/p1/circle-equations-centres-and-tangents` to `orig_coordinate_geometry_circles`. Checked the P1 book, direct starts and the existing Quadratics pilot at both widths.
- Pure Mathematics 1 SoW table 5 rows 4–5 and 9709 §1.3. Seven worked examples and 30 original questions, 21 timed. Six experiments on translations, diameter symmetry, expansion, completing squares, the perpendicular bisector of a chord and the tangent at a point. Includes a single point and an empty real set.
- Independently checked the 30 answers, seven examples and three follow-up tasks. Compared 22,260 existing prompts and four Coordinate geometry files. Verified 665 activity keys, all 8,973 SVG states, 187 Night states, 78 drag positions and 185 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,501 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 71 mappings and 22 local table checksums matched.

### 2026-12-27 · 9709 P1 Coordinate geometry · 3.5 Line–circle intersections, chords and tangency

- Linked `/lessons/9709/p1/line-circle-intersections-chords-and-tangency` to `orig_coordinate_geometry_line_circle`. Checked the P1 book, direct starts and the original Quadratics pilot at both widths.
- Pure Mathematics 1 SoW table 5 row 5 and 9709 §1.3. Seven worked examples and 30 original questions, 21 timed. Six experiments compare horizontal and vertical slices, substitution, the discriminant, chord symmetry, a sliding tangent and right angles on a diameter. Exact intersections include surds.
- Independently verified 30 answers, seven examples and three follow-up tasks. Compared 22,290 prompts and four Coordinate geometry files. Checked 671 activity keys, all 5,544 SVG states, 183 Night states, 96 drag positions and 199 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,503 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 68 mappings and 22 local table checksums matched.

### 2026-12-27 · 9709 P1 Coordinate geometry · 3.6 Graph intersections and parameters

- Linked `/lessons/9709/p1/graph-intersections-and-parameters` to `orig_coordinate_geometry_straight_lines` alongside 3.1. Checked direct starts and the original Quadratics pilot at both widths.
- Pure Mathematics 1 SoW table 5 row 6 and 9709 §1.3. Six worked examples and 30 original questions, 21 timed. Five experiments relate a signed gap to common points, shift and pivot a line, construct a secant or tangent from prescribed roots and count only the points on an allowed segment.
- Chapter check across 3.1–3.6 covers all five SoW rows, 360 minutes, 180 questions, 126 timed picks, 38 examples and 33 models. Tested both entry points for each lesson at 375 and 1280 px, six shows and ten Practice views. The five readers retained all 338 mapping rows.
- Independently verified all answers, examples and three follow-up tasks. Compared 22,320 existing prompts and four Coordinate geometry files. Checked 676 activity keys, all 2,046 SVG states, [Night] Night states, [drag] drag positions and [formula] no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,505 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 67 mappings and 22 local table checksums matched.

### 2026-12-27 · 9709 P1 Circular measure · 4.1 Radians, degrees and complete rotations

- Opened Circular measure in the P1 book and linked `/lessons/9709/p1/radians-degrees-and-complete-rotations` to `orig_circular_measure_radians`. Checked the directory, direct starts and the original Quadratics pilot at both widths.
- Pure Mathematics 1 SoW table 6 row 2 and 9709 §1.4. Six worked examples and 30 original questions, 21 timed. Five experiments bend and unroll radius lengths, divide a turn into equal steps, convert exact angles, compare units and trace signed rotations through several turns.
- Independently verified all answers, examples and three follow-up tasks. Compared 22,350 prompts and four Circular measure files. Checked 681 activity keys, all 4,767 SVG states, 193 Night states, 117 drag positions and 138 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,507 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 67 mappings and 22 local table checksums matched.

### 2026-12-27 · 9709 P1 Circular measure · 4.2 Arc length, sector perimeter and rolling distance

- Linked `/lessons/9709/p1/arc-length-sector-perimeter-and-rolling-distance` to `orig_circular_measure_arc_length`. Checked navigation, direct starts and the original Quadratics pilot at both widths.
- Pure Mathematics 1 SoW table 6 row 3 and 9709 §1.4. Seven worked examples and 30 original questions, 21 timed. Six experiments straighten a tape, read a fraction of a circumference, match arc lengths, walk a sector, swap complementary arcs and track a wheel rolling without slipping.
- Independently checked all 30 answers, seven worked examples and three follow-up tasks. Compared 22,380 prompts and four Circular measure files. Verified 687 activity keys, all 22,557 SVG states, 267 Night states, 95 drag positions and 111 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,509 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 68 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Circular measure · 4.3 Sector area and reconstruction

- Linked `/lessons/9709/p1/sector-area-and-reconstruction` to `orig_circular_measure_sector_area` in the P1 book. Checked direct starts and navigation to the original Quadratics pilot at both widths.
- Pure Mathematics 1 SoW table 6 row 3 and 9709 §1.4. Six worked examples and 30 original questions, 21 timed. Five experiments show disc fractions, similar sectors, inscribed triangles, a target area and equal-perimeter designs. The area graph excludes impossible sector angles.
- Independently checked all 30 answers, six examples and three follow-up tasks. Compared 22,410 prompts and four Circular measure files. Verified 692 activity keys, all 8,904 SVG states, 194 Night states, 90 drag positions and 106 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,511 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 67 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Circular measure · 4.4 Chords, triangles and circular segments

- Linked `/lessons/9709/p1/chords-triangles-and-circular-segments` to `orig_circular_measure_segments` in the public P1 book. Checked direct starts and navigation to the original Quadratics pilot.
- Pure Mathematics 1 SoW table 6 row 3 and 9709 §1.4. Six examples and 30 original questions, 21 timed. Bisect a chord, reject impossible lengths, compare supplementary angles, separate the triangle and slide a cut across a disc to check areas and boundaries.
- Independently checked 30 answers, six examples and three follow-up problems. Compared 22,440 prompts and four Circular measure files. Verified 697 activity keys, all 6,765 SVG states, 187 Night states, 75 drag positions and 101 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,513 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 66 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Circular measure · 4.5 Composite boundaries, overlaps and modelling

- Linked `/lessons/9709/p1/composite-boundaries-overlaps-and-modelling` to `orig_circular_measure_composite_sectors` and checked the five public P1 starts, reader links and original pilot.
- Pure Mathematics 1 SoW table 6 row 3 and 9709 §1.4. Six examples and 30 new problems including 21 timed. Separate internal joins, close a curved strip, compare a lens with a union, vary the two offsets of a shared chord and trace a taut loop around round posts.
- Independently checked 30 keys, six examples and three follow-up problems. Compared 22,470 prompts and four Circular measure files. Verified 702 activity keys, all 10,218 SVG states, 187 Night states, 90 drag positions and 121 no-script KaTeX expressions.
- Circular measure review across rows 2–3 and five readers covered 300 minutes, 31 examples, 150 unique questions, 105 timed picks and 26 interactive models. Matched ten Practice views, 331 mapping rows and 22 checksums on the isolated adapter.
- TypeScript, ESLint, Webpack, 1,515 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 63 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Trigonometry · 5.1 Exact ratios, quadrants and principal inverse values

- Opened Trigonometry in the P1 book and linked `/lessons/9709/p1/exact-ratios-quadrants-and-principal-inverse-values` to `orig_trigonometry_ratios`. Checked direct starts, the reader and navigation to the original Quadratics pilot.
- Pure Mathematics 1 SoW table 7 rows 3–4 and 9709 §1.5. Six worked examples and 30 new questions, 21 timed. Five experiments derive ratios from two triangles, project marked turns, normalise signed points, compare inverse ranges and trace the angle returned by a composition.
- Independently checked 30 answers, six examples and three follow-up problems. Compared 22,500 prompts and four Trigonometry files. Verified 707 activity keys, all 3,822 SVG states, 156 Night states, 85 drag positions and 149 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,517 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 69 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Trigonometry · 5.2 Trigonometric graphs, periods and transformations

- Linked `/lessons/9709/p1/trigonometric-graphs-periods-and-transformations` to `orig_trigonometry_graphs`. Verified the two Trigonometry entries and navigation back to the original Quadratics pilot.
- Pure Mathematics 1 SoW table 7 row 2 and 9709 §1.5. Seven examples and 30 original questions, 21 timed. Six experiments turn signed projections into a curve, alter the midline, measure periods, track shifts, test discontinuities and model a daily water level.
- Independently checked 30 answers, seven examples and three follow-up tasks. Compared 22,530 prompts and four Trigonometry files. Verified 713 unique activity keys including the earlier graph translation, all 3,195 SVG states, 177 Night states, 103 drag positions and 143 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,519 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 73 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Trigonometry · 5.3 Identities, algebra and valid domains

- Linked `/lessons/9709/p1/identities-algebra-and-valid-domains` to `orig_trigonometry_identities`. Checked the Trigonometry book, the reader and navigation to the original Quadratics pilot.
- Pure Mathematics 1 SoW table 7 row 5 and 9709 §1.5. Six worked examples and 30 original questions, 21 timed. Five experiments compare squares, explain division by a projection, restore seven sets of excluded inputs, combine fractions and challenge numerical claims.
- Independently checked 30 answers, six examples and three follow-up tasks. Compared 22,560 prompts and four Trigonometry files. Verified 718 unique activity keys, all 3,450 SVG states, 188 Night states, 125 drag positions and 145 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,521 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 65 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Trigonometry · 5.4 All solutions on a stated interval

- Linked `/lessons/9709/p1/all-solutions-on-a-stated-interval` to `orig_trigonometry_equations`. Checked the book, both widths of the reader and navigation to the original Quadratics pilot.
- Pure Mathematics 1 SoW table 7 row 6 and 9709 §1.5. Seven worked examples and 30 new questions, 21 timed. Six experiments count level crossings, change endpoint conditions, separate tangent branches, stretch and reverse intervals and recover missing zero factors.
- Independently checked 30 answers, seven examples and three follow-up tasks. Compared 22,590 prompts and four Trigonometry files. Verified 724 unique activity keys, all 2,448 SVG states, 148 Night states, 72 drag positions and 129 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,523 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 71 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Trigonometry · 5.5 Trigonometric quadratics and complete angle sets

- Linked `/lessons/9709/p1/trigonometric-quadratics-and-complete-angle-sets` to `orig_trigonometry_quadratic_equations`. Checked both widths of the book, reader and original Quadratics pilot.
- Pure Mathematics 1 SoW table 7 rows 5–6 and 9709 §1.5. Six worked examples and 30 original questions, 21 timed. Five experiments test admissible roots, both signs, substitution by an identity, scaled angles and exclusions from the original equation.
- Independently checked 30 keys, six examples and three follow-up tasks. Compared 22,620 prompts and four Trigonometry files. Verified 729 unique activity keys, all 1,635 SVG states, 112 Night states, 49 drag positions and 178 no-script KaTeX expressions.
- Trigonometry review covered table 7 rows 2–6, five 60-minute lessons, 150 questions, 105 timed picks, 32 worked examples and 27 experiments. Checked all five starts, ten book and reader links at both widths, ten Practice snapshots and 349 mappings.
- TypeScript, ESLint, Webpack, 1,525 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 71 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Series · 6.1 Arithmetic progressions, terms, sums and integer indices

- Opened the Series chapter with `/lessons/9709/p1/arithmetic-progressions-terms-sums-and-integer-indices` and `orig_series_arithmetic`. Verified book and reader starts at both widths and navigation to the retained Quadratics pilot.
- Pure Mathematics 1 SoW table 8 rows 3–4 and 9709 §1.6. Six worked examples and 30 original questions, 21 timed. Learners move through terms, pivot a line through two observations, reverse a second set of bars, subtract running totals and compare strict and inclusive thresholds.
- Checked every answer, six examples and three follow-up tasks by independent summation. Compared 22,650 prompts and eight Series files. Verified 734 distinct activity keys, all 7,152 SVG states, 166 Night states, 80 drag positions and 159 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,527 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 67 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Series · 6.2 Geometric progressions, finite sums and convergence

- Connected `/lessons/9709/p1/geometric-progressions-finite-sums-and-convergence` to `orig_series_geometric`. Checked both widths of the Series book and reader and retained navigation to the Quadratics pilot.
- Pure Mathematics 1 SoW table 8 rows 3–5 and 9709 §1.6. Six worked examples and 30 original questions, 21 timed. Five experiments switch between terms and totals, compare possible ratio signs, cancel matching powers, test convergence and measure a signed remainder.
- Independently verified all 30 answers, six worked examples and three further tasks. Compared 22,680 prompts and eight Series files. Verified 739 distinct activity keys, all 3,840 SVG states, 132 Night states, 50 drag positions and 185 no-script KaTeX expressions. Tested all 78 convergence settings at n = 10 on mobile.
- TypeScript, ESLint, Webpack, 1,529 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 64 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Series · 6.3 Arithmetic conditions, parameters and linked progressions

- Linked `/lessons/9709/p1/arithmetic-conditions-parameters-and-linked-progressions` to `orig_series_trig_arithmetic`. Verified the Series book, both reader widths and the original Quadratics pilot.
- Pure Mathematics 1 SoW table 8 row 4 and 9709 §1.6. Six worked examples and 30 new questions, 21 timed. Five experiments check every gap, filter parameter roots, compare exact angle conditions and link two APs by term position or sum length.
- Independently verified 30 keys, six examples and three further tasks. Compared 22,710 other prompts and eight Series files. Checked 744 distinct activity keys, all 3,375 SVG states, 150 Night states, 78 drag positions and 155 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,531 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 62 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Series · 6.4 Geometric conditions, signs and valid domains

- Linked `/lessons/9709/p1/geometric-conditions-signs-and-valid-domains` to `orig_series_trig_geometric`. Checked both widths of the Series book and reader and the original Quadratics pilot.
- Pure Mathematics 1 SoW table 8 rows 4–5 and 9709 §1.6. Six worked examples and 30 original questions, 21 timed. Five experiments test the actual multiplier, filter parameter roots, explore angles, retain denominator exclusions and compare the limits for both signs.
- Verified every answer, six examples and three further tasks independently. Compared 22,740 prompts and eight Series files. Checked 749 distinct activity keys, all 3,123 SVG states, 155 Night states, 83 drag positions and 170 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,533 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 69 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Series · 6.5 Series models, timing, accumulation and linked progressions

- Linked `/lessons/9709/p1/series-models-timing-accumulation-and-linked-progressions` to `orig_series_applications`. Checked the Series book, both reader widths and the original Quadratics pilot.
- Pure Mathematics 1 SoW table 8 rows 3–5 and 9709 §1.6. Six worked examples and 30 original problems, 21 timed. Five experiments compare forecasts and contracts, move deposits along a timeline, trace the height of a bouncing ball and adjust an AP term to obtain a GP.
- Independently verified all 30 answers, six worked examples and three further tasks. Compared 22,770 other prompts and eight Series files. Checked 754 distinct activity keys, all 1,635 SVG states including flight endpoints, 113 Night states, 47 drag positions and 121 no-script KaTeX expressions.
- The five progressions readers cover 300 minutes, 150 questions, 105 timed picks, 30 worked examples and 25 models. Verified all five starts, ten Practice snapshots and 325 mappings. The Series chapter continues with binomial expansions.
- TypeScript, ESLint, Webpack, 1,535 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 63 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Series · 6.6 Finite binomial expansions, signs and substitutions

- Added `/lessons/9709/p1/finite-binomial-expansions-signs-and-substitutions` in Series and linked `orig_binomial_expansion_expansion`. Verified both reader widths, the Series book and the original Quadratics pilot.
- Pure Mathematics 1 SoW table 8 row 2 and 9709 §1.6. Six worked examples and 30 original questions, 21 timed. Five experiments count bracket selections, track signs and degrees, collect every contribution after substitution and test a proposed row against its original bracket.
- Independently checked all 30 answers, six examples and three follow-up tasks by enumeration and polynomial multiplication. Compared 22,800 prompts and eight Series files. Verified 759 distinct activity keys, 1,458 SVG states, 110 Night states, 39 drag positions and 193 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,537 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 65 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Series · 6.7 The general term, index bounds and Laurent powers

- Added `/lessons/9709/p1/the-general-term-index-bounds-and-laurent-powers` in Series and linked `orig_binomial_expansion_general_term`. Verified both reader widths, the Series contents and the original Quadratics pilot.
- Pure Mathematics 1 SoW table 8 row 2 and 9709 §1.6. Six worked examples and 30 original questions, 21 timed. Five experiments connect term numbers to indices, reveal power gaps, balance a constant, track signed powers and reject excluded inputs.
- Independently checked all 30 answers, six examples and three follow-up tasks by multiplying Laurent polynomials. Compared 22,830 prompts and eight Series files. Verified 764 distinct activity keys, 2,601 SVG states, 136 Night states, 65 drag positions and 202 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,539 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 69 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Series · 6.8 Coefficients in products, missing powers and parity

- Added `/lessons/9709/p1/coefficients-in-products-missing-powers-and-parity` in Series and linked `orig_binomial_expansion_products`. Checked book and reader access at both widths, the original pilot and the final Finish control.
- Pure Mathematics 1 SoW table 8 row 2 and 9709 §1.6. Six worked examples and 30 original questions, 21 timed. Five experiments show adjacent contributions, product diagonals, sparse powers, even and odd terms, and the expansion depth needed for a reciprocal shift.
- Checked 30 answers, six examples and three follow-up tasks independently by polynomial arithmetic. Compared 22,860 prompts and eight Series files. Verified 769 distinct activity keys, 2,538 SVG states, 121 Night states, 47 drag positions and 174 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,541 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 66 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Series · 6.9 Unknown constants, exponents and complete cases

- Added `/lessons/9709/p1/unknown-constants-exponents-and-complete-cases` in Series and linked `orig_binomial_expansion_parameters`. Verified reader links, the Series contents at both widths and the original pilot.
- Pure Mathematics 1 SoW table 8 row 2 and 9709 §1.6. Six worked examples and 30 original questions, 21 timed. Five experiments check a signed coefficient, opposite roots, zero in an equality or ratio, positive integer powers and linked parameter pairs.
- Symbolically verified all 30 keys, six examples and three follow-up tasks. Compared 22,890 prompts and eight Series files. Verified 774 distinct activity keys, 2,943 SVG states, 125 Night states, 48 drag positions and 224 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,543 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 64 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Series · 6.10 Approximations, remainders and coupled coefficient models

- Added `/lessons/9709/p1/approximations-remainders-and-coupled-coefficient-models` in Series and linked `orig_binomial_expansion_approximations`. Checked all ten Series starts, book and reader links, 20 Practice snapshots, 653 mappings and the original Quadratics pilot.
- Pure Mathematics 1 SoW table 8 row 2 and 9709 §1.6. Six worked examples and 30 original questions, 21 timed. Five experiments match the input, move a polynomial cut, bound a signed remainder, test rounding and trace attainable ranges with open and closed endpoints.
- Verified 30 keys, six examples and three follow-up tasks with exact fractions, decimal rounding and symbolic ranges. Compared 22,920 prompts and eight Series files. Verified 779 distinct activity keys, 14,292 SVG states, 200 Night states, 89 drag positions and 183 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,545 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 64 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Differentiation · 7.1 Derivatives, rational powers and the chain rule

- Opened Differentiation in the P1 contents. Added `/lessons/9709/p1/derivatives-rational-powers-and-the-chain-rule` linked to `orig_differentiation_derivatives` and checked the Quadratics pilot.
- Pure Mathematics 1 SoW table 9 rows 2–3 and 9709 §1.7. Six worked examples and 30 original questions, 21 timed. Five experiments move chords towards a tangent, trace the gradient of a derivative graph, test rational powers, restore a missing inner factor and compare the domains of functions and derivatives.
- Independently checked 30 answers, six examples and three follow-up tasks with exact differences, limits and symbolic derivatives. Compared 22,950 prompts and four Differentiation files. Verified 784 activity keys, 1,980 SVG states, 121 Night states, 49 drag positions and 208 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,547 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 84 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Differentiation · 7.2 Tangents, normals and prescribed gradients

- Added `/lessons/9709/p1/tangents-normals-and-prescribed-gradients` and linked `orig_differentiation_tangents_normals`. Checked both book widths, reader entry and the original pilot.
- Pure Mathematics 1 SoW table 9 row 4 and 9709 §1.7. Six worked examples and 30 original questions, 21 timed. Five experiments check contact and offset, rotate a normal on equal scales, solve for prescribed gradients, pass a tangent through a fixed point and recover a curve from two simultaneous conditions.
- Verified all 30 keys, six examples and three follow-up tasks independently with symbolic contact equations. Compared 22,980 prompts and four Differentiation files. Verified 789 activity keys, 6,894 SVG states, 148 Night states, 47 drag positions and 227 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,549 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 67 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Differentiation · 7.3 Derivative signs, stationary points and ranges

- Added `/lessons/9709/p1/derivative-signs-stationary-points-and-ranges` and linked `orig_differentiation_curve_behaviour`. Checked book navigation at both widths, reader and the roots pilot.
- Pure Mathematics 1 SoW table 9 rows 4–5 and §1.7. Six worked examples and 30 original questions, 21 timed. Five experiments compare graphs with their derivatives, locate stationary points, test signs either side of flat points, split a domain at a gap and trace attainable heights through open and closed endpoints.
- Verified 30 keys, six examples and three independent tasks, including symbolic factorisation and interval checks where different inputs give the same endpoint value. Compared 23,010 prompts and four bank files. Verified 794 activity keys, 8,568 SVG states, 176 Night states, 85 drag positions and 191 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,551 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 69 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Differentiation · 7.4 Connected rates, units and small-change estimates

- Added `/lessons/9709/p1/connected-rates-units-and-small-change-estimates` and linked `orig_differentiation_rates`. Checked both book widths, reader links and the roots pilot.
- Pure Mathematics 1 SoW table 9 row 4 and §1.7. Six worked examples and 30 original questions, 21 timed. Five experiments balance gains and losses, track moving boundaries, reverse a chain through a zero slope, resolve motion on a circular path and compare a tangent estimate with a true change.
- Checked 30 keys, six examples and three independent tasks with signed rates, exact fractions and symbolic derivatives. Compared 23,040 prompts and four bank files. Verified 799 activity keys, 6,570 SVG states, 151 Night states, 47 drag positions and 147 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,553 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 69 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Differentiation · 7.5 Optimisation, transformations and linked conditions

- Added `/lessons/9709/p1/optimisation-transformations-and-linked-conditions` and linked `orig_differentiation_optimisation`. Checked all five Differentiation starts and ten book and reader links. All ten Practice snapshots, 354 mappings and 22 checksums matched.
- Pure Mathematics 1 SoW table 9 rows 4–5 and §1.7. Six worked examples and 30 original questions, 21 timed. Five experiments share a fencing budget, test excluded bounds, balance costs, transform two turning points and fit a cubic to a height and a gradient.
- Independently checked 30 keys, six examples and three follow-up tasks using exact ranges, symbolic derivatives and linked constraints. Compared 23,070 prompts and four bank files. Verified 804 activity keys, 6,309 SVG states, 153 Night states, 68 drag positions and 227 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,555 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 65 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Integration · 8.1 Power integration, definite integrals and improper endpoints

- Opened Integration in the 9709 P1 book with `/lessons/9709/p1/power-integration-definite-integrals-and-improper-endpoints`, linked to `orig_integration_power_integrals`. Checked both book widths, reader entry and roots pilot.
- Pure 1 SoW table 10 rows 2 and 4 and syllabus §1.8. Six worked examples, 30 original questions and 21 timed picks. Five experiments translate an antiderivative, reverse powers and inner factors, move directed bounds and compare partial integrals at finite cutoffs.
- Independently verified all 30 keys, six examples and three follow-up tasks by differentiation, exact integrals and limits. Compared 23,100 prompts and four bank files. Verified 809 activity keys, 7,746 SVG states, 158 Night states, 58 drag positions and 172 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,557 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 76 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Integration · 8.2 Recovering a curve from its gradient

- Added `/lessons/9709/p1/recovering-a-curve-from-its-gradient` for `orig_integration_curve_equations`. Checked both book widths, reader entry and the roots pilot.
- Pure 1 SoW table 10 rows 2–3 and §1.8. Six worked examples, 30 original questions and 21 timed picks. Five experiments fit a vertical shift, respect disconnected domains, transfer a height, recover tangent and normal conditions and fit a gradient parameter.
- Checked all 30 keys, six examples and three independent tasks using exact curves and line equations. Compared 23,130 prompts and four Integration files. Verified 814 activity keys, 14,445 SVG states, 195 Night states, 81 drag positions and 244 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,559 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 67 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Integration · 8.3 Signed integrals and geometric areas

- Added `/lessons/9709/p1/signed-integrals-and-geometric-areas` and linked `orig_integration_areas`. Checked reader entry, book navigation at both widths and the roots pilot.
- Pure 1 SoW table 10 rows 4–5 and §1.8. Six worked examples, 30 original questions and 21 timed picks. Five experiments refine rectangular sums, compare signed totals with areas, translate two boundaries, track crossings and accumulate horizontal strips.
- Checked 30 keys, six examples and three follow-ups with exact integration split at all relevant roots. Compared 23,160 prompts and four Integration files. Verified 819 activity keys, 3,918 SVG states, 145 Night states, 68 drag positions and 178 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,561 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 70 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Integration · 8.4 Volumes of revolution about either coordinate axis

- Added `/lessons/9709/p1/volumes-of-revolution-about-either-coordinate-axis` and linked `orig_integration_volumes`. Verified the book and reader at both widths and retained the roots pilot.
- Pure 1 SoW table 10 row 5 and §1.8. Six worked examples, 30 original questions and 21 timed picks. Five experiments with 26 profiles, rotatable 3D solids and perpendicular section views cover both axes, crossing strips, hollow cores and moving end planes.
- Verified 30 keys, six examples and three follow-ups with exact disc and washer integrals. Checked 12 camera orientations and section areas by independent quadrature. Compared 23,190 prompts and four bank files. Verified 824 activity keys, 36,504 SVG states, 196 Night states, 95 touch positions including 30 rotations and 199 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,563 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 65 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P1 Integration · 8.5 Constants, parameters and repeated integration

- Added `/lessons/9709/p1/constants-parameters-and-repeated-integration` and linked `orig_integration_accumulation`. Checked all five Integration starts, reader and book links at both widths, ten Practice snapshots, 341 mappings and 22 checksums. All eight P1 chapters now link 46 hour lessons with 1,380 distinct prompts and the retained roots pilot.
- Pure 1 SoW table 10 rows 2–4 and §1.8. Six examples, 30 original questions and 21 timed picks. Five experiments separate two constants, fit a stationary point or two levels, test a parameter that can cancel and track gains and losses.
- Verified 30 keys, six examples and three independent tasks using symbolic integration, simultaneous conditions and sign intervals. Compared 23,220 prompts and four bank files. Verified 829 activity keys, 18,486 SVG states, 210 Night states, 65 drag positions and 195 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,565 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 63 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Representation of data · 1.1 Data types, stem-and-leaf diagrams and quartiles

- Added `/lessons/9709/s1/data-types-stem-and-leaf-diagrams-and-quartiles` and linked `orig_9709_s1_rep_stem_reading`. The S1 book now opens with Representation of data. The library test follows both retained pilots by their presentation anchors.
- Probability & Statistics 1 SoW table 2 rows 2–4 and §5.1. Six examples, 30 original questions and 21 timed picks. Five experiments compare codes, counts and clocks, read and split leaves, track quartile ranks and move a single reading.
- Verified 30 keys, six examples and three independent tasks by ordering, decoding and checking medians of halves. Compared 23,250 earlier prompts and 15 S1 files. Verified 834 activity keys, 2,484 SVG states, 164 Night states, 84 drag positions and 65 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,567 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 54 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Representation of data · 1.2 Back-to-back diagrams, comparisons and missing values

- Added `/lessons/9709/s1/back-to-back-diagrams-comparisons-and-missing-values` and linked `orig_9709_s1_rep_stem_comparison`. Ordered leaves grow outwards from a shared stem. A common time axis distinguishes a shift in median from a change in spread.
- Probability & Statistics 1 SoW table 2 rows 2–4 and 6, §5.1. Six examples, 30 original questions and 21 timed picks. Five labs cover mirrored reading and insertion, comparison, missing digits and a mixed extension on pooled descriptive statistics.
- Verified 30 keys, six examples and three independent tasks by restoring the samples, checking all admissible digits and recomputing totals and deviations. Compared 23,280 earlier prompts and 15 S1 files. Verified 839 activity keys, 1,539 SVG states, 108 Night states, 43 drag positions and 60 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,569 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 54 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Representation of data · 1.3 Histograms, class boundaries and grouped estimates

- Added `/lessons/9709/s1/histograms-class-boundaries-and-grouped-estimates` and linked `orig_9709_s1_rep_histograms`. Dragging a boundary changes the densities of adjacent classes. Shaded fractions and moving observations distinguish estimates from exact counts.
- Probability & Statistics 1 SoW table 2 rows 2–4 and 6, §5.1. Six examples, 30 original questions and 21 timed picks. Five labs test rounding boundaries, fixed area, printed scales, partial bars and grouped means and standard deviations.
- Verified 30 keys, six examples and three independent tasks through rounding intervals, area calculations and recomputed moments. Compared 23,310 earlier prompts and 15 S1 files. Preserved the existing normal area model and verified 844 distinct activity keys, 3,114 SVG states, 143 Night states, 72 drag positions and 65 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,571 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 56 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Representation of data · 1.4 Cumulative frequency graphs, quartiles and percentiles

- Added `/lessons/9709/s1/cumulative-frequency-graphs-quartiles-and-percentiles` and linked `orig_9709_s1_rep_cumulative`. A running-count table supports the cumulative graph. The moving guides work in both directions.
- Probability & Statistics 1 SoW table 2 rows 3–5 and §5.1. Six examples, 30 original questions and 21 timed picks. Five experiments explore a plateau, complementary counts, percentile inversion, two adjustable cuts and the effect of transferring observations between classes.
- Verified 30 keys, six examples and three independent tasks using exact fractions, interpolation and independent cumulative sums. Compared 23,340 earlier prompts and 15 S1 files. Verified 849 activity keys, 8,379 SVG states, 203 Night states, 77 drag positions and 96 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,573 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Representation of data · 1.5 Box-and-whisker plots, outliers and interpretation

- Added `/lessons/9709/s1/box-and-whisker-plots-outliers-and-interpretation` and linked `orig_9709_s1_rep_boxplots`. Audited all five Representation of data starts, ten book links, ten reader links, ten Practice views, 272 mappings and 22 checksums. The chapter has 150 unique questions, 105 timed picks, 30 examples and 25 models.
- Probability & Statistics 1 SoW table 2 rows 2–4 and §5.1. Six examples, 30 original questions and 21 timed picks. Five experiments show five-number summaries, strict fences, full and modified whiskers, comparisons on a single scale and hidden changes to the mean.
- Verified 30 keys, six examples and three independent tasks by sorting, computing half medians, checking strict inequalities and constructing counterexamples. Compared 23,370 earlier prompts and 15 S1 files. Verified 854 activity keys, 2,763 SVG states, 153 Night states, 90 drag positions and 48 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,575 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 53 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Measures of central tendency · 2.1 Mean, median, mode and choosing a centre

- Added `/lessons/9709/s1/mean-median-mode-and-choosing-a-centre` and linked `orig_9709_s1_ct_centre_raw`. The S1 book now includes Measures of central tendency between the first chapter and the retained normal distribution chapter.
- Probability & Statistics 1 SoW table 2 rows 4 and 6 and §5.1. Six examples, 30 original questions and 21 timed picks. Five experiments balance distances about a mean, order values, handle ties, compare modal densities and change one extreme.
- Verified 30 keys, six examples and three independent tasks using exact totals, ordered positions, frequency counts and class widths. Compared 23,400 earlier prompts and 15 S1 files. Verified 859 activity keys, 4,086 SVG states, 170 Night states, 100 drag positions and 39 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,577 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 53 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Measures of central tendency · 2.2 Coded data, scale changes and unknown observations

- Added `/lessons/9709/s1/coded-data-scale-changes-and-unknown-observations` and linked `orig_9709_s1_ct_coding`. Learners decode each transformation and test whether the observations satisfy both conditions.
- Probability & Statistics 1 SoW table 2 rows 4 and 6 and §5.1. Six examples, 30 original questions and 21 timed picks. Five experiments restore an origin and positive scale, reverse rank order, compare two coded totals and reconstruct a pair.
- Verified 30 keys, six examples and three independent tasks using exact arithmetic, scale factors and independent enumeration of ordered pairs. Compared 23,430 earlier prompts and 15 S1 files. Verified 864 activity keys, 2,916 SVG states, 134 Night states, 51 drag positions and 109 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,579 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 54 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Measures of central tendency · 2.3 Frequency tables, grouped estimates and median interpolation

- Added `/lessons/9709/s1/frequency-tables-grouped-estimates-and-median-interpolation` and linked `orig_9709_s1_ct_frequency`. Exact frequency rows and interval data have separate readings. Expand the guide to inspect the weighted and running totals.
- Probability & Statistics 1 SoW table 2 rows 3–6 and §5.1. Six examples, 30 original questions and 21 timed picks. Five experiments cover row contributions, central ranks, midpoint estimates, an unknown frequency and grouped median interpolation.
- Verified 30 keys, six examples and three independent tasks from expanded samples, exact weighted sums and independently inverted cumulative segments. Compared 23,460 earlier prompts and 15 S1 files. Verified 869 activity keys, 1,971 SVG states, 120 Night states, 56 drag positions and 69 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,581 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 54 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Measures of central tendency · 2.4 Weighted means and combined moments

- Added `/lessons/9709/s1/weighted-means-and-combined-moments` and linked `orig_9709_s1_ct_combining`. Balance two sample sizes and recover the two moment totals on a common scale.
- Probability & Statistics 1 SoW table 2 rows 4 and 6 and §5.1. Six examples, 30 original questions and 21 timed picks. Five experiments cover a weighted centre, an integer size target, reconstructed totals, two sources of variance and a change of origin.
- Verified 30 keys, six examples and three independent tasks from reconstructed data, independent variance decompositions and exact rational totals. Compared 23,490 earlier prompts and 15 S1 files. Verified 874 activity keys, 2,259 SVG states, 127 Night states, 61 drag positions and 89 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,583 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 54 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Measures of central tendency · 2.5 Corrected records, missing observations and reverse problems

- Added `/lessons/9709/s1/corrected-records-missing-observations-and-reverse-problems` and linked `orig_9709_s1_ct_changes`. Correct a single entry, restore a missing pair and trace the effect of one additional observation on the population variance. Chapter 2 now has five readers, 300 minutes, 150 original questions, 105 timed picks, 30 examples and 25 models. Verified ten book links, ten reader links, five shows, ten Practice views, 270 mappings and 22 table checksums.
- Probability & Statistics 1 SoW table 2 rows 4 and 6 and §5.1. Six examples, 30 original questions and 21 timed picks. Five experiments cover replacements, insertions and deletions, signed missing values, linked pairs and quadratic variance limits.
- Verified 30 keys, six examples and three independent tasks from exact moments, independent enumeration of pairs and checks on open and closed boundaries. Compared 23,520 earlier prompts and 15 S1 files. Verified 879 activity keys, 11,997 SVG states, 199 Night states, 93 drag positions and 94 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,585 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Measures of variation · 3.1 Range, quartiles and raw-data variance

- Added `/lessons/9709/s1/range-quartiles-and-raw-data-variance` and linked `orig_9709_s1_var_raw_moments`. Opened chapter 3 Measures of variation in the public S1 book. State the quartile convention explicitly and omit only the middle position in an odd list. The comparison plot uses a single scale so its second group label stays clear on mobile.
- Probability & Statistics 1 SoW table 2 rows 4 and 6 and §5.1. Six examples, 30 original questions and 21 timed picks. Five experiments cover equal means, the two spans, ordered halves, squared deviations and the least square-total.
- Verified 30 keys, six examples and three independent tasks using exact rational raw moments, ordered halves, direct distances and checks of the two nearest integer references. Compared 23,550 earlier prompts and 15 S1 files. Verified 884 activity keys, 1,602 SVG states, 134 Night states, 75 drag positions and 54 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,587 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 54 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Measures of variation · 3.2 Coded totals, origins and scale changes

- Added `/lessons/9709/s1/coded-totals-origins-and-scale-changes` and linked `orig_9709_s1_var_coded_totals`. Use one signed transformation for decoding a sample, comparing the two origins and testing both directions of calibration.
- Probability & Statistics 1 SoW table 2 rows 4 and 6 and §5.1. Six examples, 30 original questions and 21 timed picks. Five experiments show the coded mean correction, negative scales, the change of origin, the mixed term and two affine calibrations.
- Verified 30 keys, six examples and three independent tasks using independent raw samples, rational totals, squared distances and both calibration signs. Compared 23,580 earlier prompts and 15 S1 files. Verified 889 activity keys, 999 SVG states, 105 Night states, 49 drag positions and 123 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,589 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 54 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Measures of variation · 3.3 Reverse moments, feasible summaries and all valid branches

- Added `/lessons/9709/s1/reverse-moments-feasible-summaries-and-all-valid-branches` and linked `orig_9709_s1_var_reconstruction`. Recover both possible counts and signs and explain when a candidate is impossible. Construct a list that attains a feasible real square-sum.
- Probability & Statistics 1 SoW table 2 rows 4 and 6 and §5.1. Six examples, 30 original questions and 21 timed picks. Five models test the bound, signed means, integer counts, unknown origins and a constructive proof of feasibility.
- Verified 30 keys, six examples and three independent tasks by exact count and sign searches, independent origin checks and explicit real samples. Compared 23,610 earlier prompts and 15 S1 files. Verified 894 activity keys, 4,806 SVG states, 190 Night states, 124 drag positions and 74 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,591 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 54 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Measures of variation · 3.4 Changed records and pooled variation

- Added `/lessons/9709/s1/changed-records-and-pooled-variation` and linked `orig_9709_s1_var_changes_combining`. Compare the variance before and after edits, reassemble a pooled sample, and test two ways of changing an observation while preserving a statistic.
- Probability & Statistics 1 SoW table 2 rows 4 and 6 and §5.1. Six examples, 30 original questions and 21 timed picks. Five experiments track sequential updates, decoded batches, a missing group, equal-SD additions and symmetric changes subject to an SD bound.
- Verified 30 keys, six examples and three independent tasks from exact raw-data reconstructions, residuals, independent additions and direct tests on the bound. Compared 23,640 earlier prompts and 15 S1 files. Verified 899 activity keys, 2,025 SVG states, 139 Night states, 77 drag positions and 84 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,593 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 57 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Measures of variation · 3.5 Frequency models, percentiles and multi-step spread problems

- Added `/lessons/9709/s1/frequency-models-percentiles-and-multi-step-spread-problems` and linked `orig_9709_s1_var_frequency_synthesis`. Link exact frequencies and histogram areas to moments, recover a cutoff from either tail, and reconstruct missing values with multiplicities. The §5.1 review covered all 15 readers in chapters 1–3, 450 questions, 315 timed picks, 90 examples and 75 experiments. Checked 15 shows, 30 book links, 30 reader links, 30 Practice views and 816 mappings.
- Probability & Statistics 1 SoW table 2 rows 4–6 and §5.1. Six examples, 30 original questions and 21 timed picks. Five experiments vary a central count, change histogram areas, trace cumulative counts, move values within classes and recover two repeated observations.
- Verified 30 keys, six examples and three independent tasks from expanded lists, inverse cumulative checks and enumeration of missing pairs. Compared 23,670 earlier prompts and 15 S1 files. Verified 904 activity keys, 1,917 SVG states, 135 Night states, 73 drag positions and 73 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,595 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Permutations and combinations · 5.1 Distinct objects, factorials and position restrictions

- Added `/lessons/9709/s1/distinct-objects-factorials-and-position-restrictions` and linked `orig_9709_s1_count_distinct_arrangements`. Open chapter 4. Count disjoint cases and ordered samples before applying restrictions on digit strings and linear arrangements.
- Probability & Statistics 1 SoW table 3 rows 2 and 3 and §5.2. Six examples, 30 original questions and 21 timed picks. Five experiments explore two routes, ordered places, end-digit pairs, separation and relative order with or without a block.
- Verified 30 keys, six examples and three independent tasks by enumerating tickets, digits, rows and all orders of the named people. Compared 23,700 earlier prompts and 20 S1 files. Verified 909 activity keys, 1,722 SVG states, 104 Night states, 33 drag positions and 58 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,597 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Permutations and combinations · 5.2 Repeated symbols, blocks and gap methods

- Added `/lessons/9709/s1/repeated-symbols-blocks-and-gap-methods` and linked `orig_9709_s1_count_repeated_objects`. Count visible arrangements of repeated symbols. Distinguish a pair from a triple, then check overlapping conditions that share a person.
- Probability & Statistics 1 SoW table 3 rows 2 and 3 and §5.2. Six examples, 30 original questions and 21 timed picks. Five experiments show fixed ends, a four-cell event table, permitted gaps, runs of identical counters and directed neighbours.
- Verified 30 keys, six examples and three independent tasks by direct generation of visible rows, positions of counters and overlapping pair events. Compared 23,730 earlier prompts and 20 S1 files. Verified 914 activity keys, 1,188 SVG states, 95 Night states, 26 drag positions and 66 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,599 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Permutations and combinations · 5.3 Combinations, composition and named-member restrictions

- Added `/lessons/9709/s1/combinations-composition-and-named-member-restrictions` and linked `orig_9709_s1_count_selections`. Separate unordered teams from appointments, solve composition and membership constraints and diagnose a variable overcount.
- Probability & Statistics 1 SoW table 3 rows 2 and 3 and §5.2. Six examples, 30 original questions and 21 timed picks. Five experiments assign posts, choose a fixed composition, shade a range of cases, isolate named members and display possible marked starting pairs.
- Verified 30 keys, six examples and three independent tasks by enumerating teams, office holders, compositions, named subsets and marked pairs. Compared 23,760 earlier prompts and 20 S1 files. Verified 919 activity keys, 1,332 SVG states, 100 Night states, 32 drag positions and 67 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,601 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Permutations and combinations · 5.4 Labelled groups, unnamed divisions and rows of seats

- Added `/lessons/9709/s1/labelled-groups-unnamed-divisions-and-rows-of-seats` and linked `orig_9709_s1_count_allocations`. Allocate labelled and unlabelled groups, remove only genuine symmetry and compare seat restrictions across separate rows.
- Probability & Statistics 1 SoW table 3 rows 2 and 3 and §5.2. Six examples, 30 original questions and 21 timed picks. Five experiments show reserves, interchangeable groups, a fixed member, numbered seats and vacancy patterns including row boundaries.
- Verified 30 keys, six examples and three independent tasks by enumerating labelled assignments, partitions, memberships, seat pairs and vacancy sets. Compared 23,790 earlier prompts and 20 S1 files. Verified 924 activity keys, 630 SVG states, 85 Night states, 23 drag positions and 65 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,603 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Permutations and combinations · 5.5 Mixed constructions and conditional counting probabilities

- Added `/lessons/9709/s1/mixed-constructions-and-conditional-counting-probabilities` and linked `orig_9709_s1_count_mixed_counting`. Match physical and visible sample spaces, count valid orders by cases and condition on overlapping events or complete pairs. Aligned the five Counting entries and test names to S1 book chapter 5 using the reader positions and Stage 12C chapter records. Chapter 4 is Probability. All existing URL paths, reader references and activity identifiers are unchanged.
- Probability & Statistics 1 SoW table 3 rows 2–3 and §5.2, with probability applications from table 4 rows 2 and 4. Six examples, 30 original questions and 21 timed picks. Five experiments test named programmes, physical tile weights, conditional adjacency, paired selections and a marked pair within a restricted group. The full chapter review covered 150 questions, 105 timed picks, 30 examples and 25 models. All 40 Edge tests passed after chapter alignment, with 10 Practice views, 275 mappings and 22 table checksums unchanged.
- Verified 30 keys, six examples and three independent tasks by direct enumeration of ordered programmes, physical tile subsets, rows and selections with marked pairs. Compared 23,820 earlier prompts and 20 S1 files. Verified 929 activity keys, 1,032 SVG states, 92 Night states, 25 drag positions and 79 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,605 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Probability · 4.1 Sample spaces, complements and event relations

- Added `/lessons/9709/s1/sample-spaces-complements-and-event-relations` and linked `orig_9709_s1_prob_sample_spaces`. Open Probability in its S1 reader position before Counting. Construct ordered outcomes, compare data with a die model, test two event relations and weigh independent spins.
- Probability & Statistics 1 SoW table 4 rows 2–4 and §5.3. Six examples, 30 original questions and 21 timed picks. Five experiments cover a dice grid, reproducible batches of 120 to 600 rolls on fair and biased dice, event regions, independence and spinner weights.
- Verified 30 keys, six examples and three independent tasks by enumeration of pairs, set operations, exact probability arithmetic and independent reproduction of the roll counts. Compared 23,850 earlier prompts and 25 S1 files. Verified 934 activity keys, 1,884 SVG states, 114 Night states, 37 drag positions and 77 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,607 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Probability · 4.2 Independent trials, sequences and stopping rules

- Added `/lessons/9709/s1/independent-trials-sequences-and-stopping-rules` and linked `orig_9709_s1_prob_finite_sequences`. Compare one ordered result with a union and use the actual stopping time of a trial.
- Probability & Statistics 1 SoW table 4 rows 3–4 and §5.3. Six examples, 30 original questions and 21 timed picks. Five models vary strings, three rates, terminal match paths, key strategies and conditional signals.
- Verified 30 keys, six examples and three independent tasks by independent enumeration, conditional counts and a complete three-round expansion. Compared 23,880 earlier prompts and 25 S1 files. Verified 939 activity keys, 1,827 SVG states, 105 Night states, 24 drag positions and 119 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,609 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Probability · 4.3 Two-way tables, conditioning and independence

- Added `/lessons/9709/s1/two-way-tables-conditioning-and-independence` and linked `orig_9709_s1_prob_tables_conditioning`. Read and reverse conditional probabilities, restore missing counts and prove independence with exact rates.
- Probability & Statistics 1 SoW table 4 rows 3–4 and §5.3. Six examples, 30 original questions and 21 timed picks. Five experiments connect margin changes, conditioning groups, proportions, the common intersection and unknown frequencies to semantic tables.
- Verified 30 keys, six examples and three independent tasks with set counts, ratio identities, cross-products and reconstruction of all four cells. Compared 23,910 earlier prompts and 25 S1 files. Verified 944 activity keys, 3,063 SVG states, 130 Night states, 58 drag positions and 118 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,611 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Probability · 4.4 Trees, total probability and reverse conditioning

- Added `/lessons/9709/s1/trees-total-probability-and-reverse-conditioning` and linked `orig_9709_s1_prob_tree_mixtures`. Calculate the probability of an observation across sources, reverse the condition and distinguish shared and independent source choices.
- Probability & Statistics 1 SoW table 4 rows 3–4 and §5.3. Six examples, 30 original questions and 21 timed picks. Five experiments use a weighted tree, a hundred-square grid, a mixture graph, paired trials and a stopped retry.
- Verified 30 keys, six examples and three independent tasks using equal-unit grids and independent enumeration of shared, redrawn and stopped paths. Compared 23,940 earlier prompts and 25 S1 files. Verified 949 activity keys, 5,211 SVG states, 128 Night states, 32 drag positions and 156 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,613 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Probability · 4.5 Without replacement, transfers and changing contents

- Added `/lessons/9709/s1/without-replacement-transfers-and-changing-contents` and linked `orig_9709_s1_prob_changing_samples`. Track the actual stock through returns, count colour orders and stop on the second red.
- Probability & Statistics 1 SoW table 4 rows 3–4 and §5.3. Six examples, 30 original questions and 21 timed picks. Five models cover ordered draws, unordered triples, returning an individual token, selective replacement and stopping positions.
- Verified 30 keys, six examples and three independent tasks by enumerating labelled objects, colour orders, transfer identities and every red-position set. Compared 23,970 earlier prompts and 25 S1 files. Verified 954 activity keys, 2,118 SVG states, 107 Night states, 27 drag positions and 78 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,615 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Discrete random variables · 6.1 Discrete variables, tables and unknown probabilities

- Added `/lessons/9709/s1/discrete-variables-tables-and-unknown-probabilities` and linked `orig_9709_s1_dist_tables_parameters`. Read a discrete distribution, check entry bounds and total mass, and recover missing probabilities from the first two moments.
- Probability & Statistics 1 SoW table 5 rows 2 and §5.4. Six examples, 30 original questions and 21 timed picks. Five models group scores, test candidate probabilities, move a weighted mean, match the SoW mean and variance cards and reconstruct tables.
- Verified 30 keys, six examples and three independent tasks with ticket counts, exact rational sums, squared deviations and reconstructed probabilities. Compared 24,000 earlier prompts and 35 S1 files. Verified 959 activity keys, 2,214 SVG states, 112 Night states, 39 drag positions and 126 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,617 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Discrete random variables · 6.2 Distributions from finite experiments

- Added `/lessons/9709/s1/distributions-from-finite-experiments` and linked `orig_9709_s1_dist_finite_experiments`. Derive a probability distribution from weighted elementary outcomes and distinguish the result from the grid of choices.
- Probability & Statistics 1 SoW table 5 rows 2 and §5.4. Six examples, 30 original questions and 21 timed picks. Five experiments aggregate sums, folded differences, extreme scores, repeated-label products and unequal trial counts.
- Verified 30 keys, six examples and three independent tasks using rectangular and square grids, independent paths and weighted squared deviations. Compared 24,030 earlier prompts and 35 S1 files. Verified 964 activity keys, 1,500 SVG states, 105 Night states, 38 drag positions and 98 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,619 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Discrete random variables · 6.3 Sampling without replacement and stopping positions

- Added `/lessons/9709/s1/sampling-without-replacement-and-stopping-positions` and linked `orig_9709_s1_dist_without_replacement`. Determine the possible values in a sample, separate card labels from physical identity and recalculate moments after conditioning.
- Probability & Statistics 1 SoW table 5 rows 2 and §5.4. Six examples, 30 original questions and 21 timed picks. Five experiments build feasible subsets, score card pairs and place first, last and restricted stops.
- Verified 30 keys, six examples and three independent tasks with independent physical-subset enumeration, position sets and exact conditional moments. Compared 24,060 earlier prompts and 35 S1 files. Verified 969 activity keys, 999 SVG states, 97 Night states, 35 drag positions and 77 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,621 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Discrete random variables · 6.4 Conditional models and finite-stage experiments

- Added `/lessons/9709/s1/conditional-models-and-finite-stage-experiments` and linked `orig_9709_s1_dist_conditional_processes`. Condition a discrete distribution on a source, a sample result or a signal, then recompute the moments.
- Probability & Statistics 1 SoW table 5 rows 2 and §5.4. Six examples, 30 original questions and 21 timed picks. Five experiments combine source tables, retain transfer paths, restrict scores, reweight signal observations and assign terminal rewards.
- Verified 30 keys, six examples and three independent tasks by enumerating labelled objects, conditional weights, retained observations and terminal payoffs. Compared 24,090 earlier prompts and 35 S1 files. Verified 974 activity keys, 1,344 SVG states, 96 Night states, 21 drag positions and 113 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,623 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Discrete random variables · 6.5 Inverse problems, rewards and decisions

- Added `/lessons/9709/s1/inverse-problems-rewards-and-decisions` and linked `orig_9709_s1_dist_inverse_applications`. Recover a missing score and use exact moments, event probabilities and a stated decision rule to compare games.
- Probability & Statistics 1 SoW table 5 rows 2 and §5.4. Six examples, 30 original questions and 21 timed picks. Five models solve a score equation, transform a table, price a fair game, compare rewards and move a mean threshold.
- Verified 30 keys, six examples and three independent tasks by rebuilding transformed tables and checking weighted gains, losses, exact threshold events and squared deviations. Compared 24,120 earlier prompts and 35 S1 files. Verified 979 activity keys, 2,076 SVG states, 117 Night states, 46 drag positions and 108 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,625 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Discrete random variables · 7.1 Binomial models and event probabilities

- Added `/lessons/9709/s1/binomial-models-and-event-probabilities` and linked `orig_9709_s1_bg_binomial_models`. Choose a fixed-trial model, count paths and compute exact point, tail and interval probabilities.
- Probability & Statistics 1 SoW table 5 rows 3 and §5.4. Six examples, 30 original questions and 21 timed picks. Five models compare redraws, rotate successful positions, simulate a six-row Binostat and select tails or intervals.
- Verified 30 keys, six examples and three independent tasks by generating distributions one trial at a time and independently enumerating paths and endpoint sets. Compared 24,150 earlier prompts and 35 S1 files. Verified 984 activity keys, 1,176 SVG states, 95 Night states, 27 drag positions and 97 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,627 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Discrete random variables · 7.2 Parameters, moments and integer thresholds

- Added `/lessons/9709/s1/parameters-moments-and-integer-thresholds` and linked `orig_9709_s1_bg_inverse_binomial`. Distinguish standard deviation and variance, recover both parameters and justify integer cutoffs by testing neighbours.
- Probability & Statistics 1 SoW table 5 rows 3–4 and §5.4. Six examples, 30 original questions and 21 timed picks. Five models vary moments, identify invalid inputs, reflect variance roots and check trial and count boundaries.
- Verified 30 keys, six examples and three independent tasks by recomputing moments, enumerating feasible branch pairs and checking the exact neighbouring binomial probabilities. Compared 24,180 earlier prompts and 35 S1 files. Verified 989 activity keys, 2,139 SVG states, 123 Night states, 55 drag positions and 122 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,629 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Discrete random variables · 7.3 Conditional and multi-stage binomial models

- Added `/lessons/9709/s1/conditional-and-multi-stage-binomial-models` and linked `orig_9709_s1_bg_mixed_binomial`. Combine independent groups, update the chance of a shared source and rebuild a conditional count table.
- Probability & Statistics 1 SoW table 5 rows 3–4 and §5.4. Six examples, 30 original questions and 21 timed picks. Five models highlight joint routes and allocations, compare machine rules, qualify batches and recalculate moments after a report.
- Verified 30 keys, six examples and three independent tasks by enumerating full joint tables, posterior routes, nested binomial events and retained weights. Compared 24,210 earlier prompts and 35 S1 files. Verified 994 activity keys, 603 SVG states, 83 Night states, 24 drag positions and 118 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,631 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Discrete random variables · 7.4 First success and geometric models

- Added `/lessons/9709/s1/first-success-and-geometric-models` and linked `orig_9709_s1_bg_geometric`. Use the trial-one convention for geometric variables, compare waiting events and distinguish a fresh wait from a capped one.
- Probability & Statistics 1 SoW table 5 rows 3–4 and §5.4. Six examples, 30 original questions and 21 timed picks. Five models trace a first success, select a tail, restart a clock, test a probability ratio and combine terminal outcomes.
- Verified 30 keys, six examples and three independent tasks by enumerating complete strings and their first successes, checking restarts and weighting the capped distributions. Compared 24,240 earlier prompts and 35 S1 files. Verified 999 activity keys, 1,392 SVG states, 101 Night states, 31 drag positions and 100 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,633 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 S1 Discrete random variables · 7.5 Repeated successes and mixed stopping rules

- Added `/lessons/9709/s1/repeated-successes-and-mixed-stopping-rules` and linked `orig_9709_s1_bg_success_sequences`. Fix the last success, compare independent waiting times and count only the terminal histories of competing events.
- Probability & Statistics 1 SoW table 5 rows 3–4 and §5.4. Six examples, 30 original questions and 21 timed picks. Five models locate a repeated success, pin two positions, compare finish times, remove or return marks and filter a race.
- Verified 30 keys, six examples and three independent tasks by enumerating success positions, joint clock weights, finite subsets and complete race histories. Compared 24,270 earlier prompts and 35 S1 files. Verified 1004 activity keys, 855 SVG states, 91 Night states, 29 drag positions and 93 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,635 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 55 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Algebra · 1.1 Modulus and its graph

- Added `/lessons/9709/p3/modulus-and-its-graph` and linked `orig_9709_p3_alg_modulus_graphs`. Added the P3 volume and search with a direct 60-minute start, retaining both P1 and S1 pilots. Sketch a folded line, determine each ray and reconstruct the graph from a level.
- Pure Mathematics 3 SoW table 2, row 2 and §3.1. Six examples, 30 original questions and 21 timed picks. Five models measure distances, fold negative heights, switch branches, move the range boundary and sweep a level line.
- Verified 30 keys, six examples and three independent tasks by sampling linear pieces, recovering intercepts, checking symmetric pairs and calculating exact areas. Compared 24,300 earlier prompts and eight P3 Algebra files. Verified 1009 activity keys, 3,441 SVG states, 128 Night states, 46 drag positions and 149 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,637 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 17 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Algebra · 1.2 Modulus equations

- Added `/lessons/9709/p3/modulus-equations` and linked `orig_9709_p3_alg_modulus_equations`. Solve for both signs, identify repeated inputs and test a signed line before accepting a root.
- Pure Mathematics 3 SoW table 2, row 2 and §3.1. Six examples, 30 original questions and 21 timed picks. Five models sweep levels, isolate a modulus, match two moduli, flag rejected candidates and highlight overlapping rays.
- Verified 30 keys, six examples and three independent tasks by testing both branches against the original equation on an exact rational grid and checking domain restrictions separately. Compared 24,330 earlier prompts and eight P3 Algebra files. Verified 1014 activity keys, 2,835 SVG states, 120 Night states, 38 drag positions and 161 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,639 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 18 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Algebra · 1.3 Modulus inequalities

- Added `/lessons/9709/p3/modulus-inequalities` and linked `orig_9709_p3_alg_modulus_inequalities`. Solve upper and lower distance bounds with open and closed endpoints, including zero and negative bounds.
- Pure Mathematics 3 SoW table 2, row 2 and §3.1. Six examples, 30 original questions and 21 timed picks. Five models explore central intervals, two rays, negative multipliers, two moduli and signed targets.
- Verified 30 keys, six examples and three independent tasks using independent interval checks and integer arithmetic for all model boundaries. Compared 24,360 earlier prompts and eight P3 Algebra files. Verified 1019 activity keys, 3,168 SVG states, 131 Night states, 55 drag positions and 156 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,641 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 17 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Algebra · 1.4 Polynomial division

- Added `/lessons/9709/p3/polynomial-division` and linked `orig_9709_p3_alg_polynomial_division`. Move from numerical division to inspection, a coefficient table and long division of cubics and quartics.
- Pure Mathematics 3 SoW table 2, row 3 and §3.1. Six examples, 30 original questions and 21 timed picks. Five models test the identity, clear columns for three divisor types and transfer a multiple out of a proposed remainder.
- Verified 30 keys, six examples and three independent tasks by independent rational polynomial division, expansion and checks at nine inputs in every trial. Compared 24,390 earlier prompts and eight P3 Algebra files. Verified 1024 activity keys, 3,165 SVG states, 127 Night states, 51 drag positions and 224 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,643 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 18 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Algebra · 1.5 Factor and remainder theorems

- Added `/lessons/9709/p3/factor-remainder` and linked `orig_9709_p3_alg_factor_remainder`. Prove the remainder and factor tests, including fractional inputs, paired conditions and distinct real roots.
- Pure Mathematics 3 SoW table 2, row 4 and §3.1. Six examples, 30 original questions and 21 timed picks. Five models track running totals, exact fractions, vertical shifts, two simultaneous constraints and repeated roots.
- Verified 30 keys, six examples and three independent tasks by exact polynomial division, simultaneous equations and independent root and multiplicity checks. Compared 24,420 earlier prompts and eight P3 Algebra files. Verified 1029 activity keys, 4,506 SVG states, 136 Night states, 51 drag positions and 213 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,645 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 20 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Algebra · 1.6 Partial fractions

- Added `/lessons/9709/p3/partial-fractions` and linked `orig_9709_p3_alg_partial_fractions`. Separate a possible whole part and use cleared identities for distinct linear factors, a repeated factor and a real irreducible quadratic.
- Pure Mathematics 3 SoW table 2, row 5 and §3.1. Six examples, 30 original questions and 21 timed picks. Five coefficient tables show how changing each numerator affects the combined expression. The questions also check the original exclusions.
- Verified 30 keys, six examples and three independent tasks by exact recombination at rational inputs and a unique match in each of fifteen model challenges. Compared 24,450 earlier prompts and eight P3 Algebra files. Verified 1034 activity keys, 4,725 SVG states, 115 Night states, 25 drag positions and 241 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,647 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 32 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Algebra · 1.7 Fractional binomial expansion

- Added `/lessons/9709/p3/fractional-binomial` and linked `orig_9709_p3_alg_fractional_binomial`. Use the first four binomial terms for rational powers and the strict validity interval after a change of variable.
- Pure Mathematics 3 SoW table 2, row 6 and §3.1. Six examples, 30 original questions and 21 timed picks. Five models compare exponents, trace signed substitutions and outside factors, test endpoints and show approximation errors.
- Verified 30 keys, six examples and three independent tasks using independent rational recurrences, strict interval checks and direct evaluation. Compared 24,480 earlier prompts and eight P3 Algebra files. Verified 1039 activity keys, 3,336 SVG states, 123 Night states, 50 drag positions and 177 no-script KaTeX expressions.
- Algebra review covered all seven Pure 3 readers, 210 prompts, 147 timed picks, 42 worked examples and 35 models. All 14 reader and Practice views and 147 local mappings matched. Both earlier pilots remain in place.
- TypeScript, ESLint, Webpack, 1,649 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 25 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Logarithms · 2.1 Logarithms and their laws

- Added `/lessons/9709/p3/logarithm-laws` and linked `orig_9709_p3_log_definitions_laws`. Open the second chapter with exact indices, reciprocal bases, same-base laws and original domain restrictions.
- Pure Mathematics 3 SoW table 3, row 2 and §3.2. Six examples, 30 original questions and 21 timed picks. Five models explore powers, fractional steps, adding or subtracting indices, the power law and extra inputs after combining.
- Verified 30 keys, six examples and three independent tasks by reversing each index, direct product checks and independent interval sampling. Compared 24,510 earlier prompts and four P3 Logarithms files. Verified 1044 activity keys, 2,043 SVG states, 114 Night states, 43 drag positions and 134 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,651 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 18 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Logarithms · 2.2 Logarithmic equations

- Added `/lessons/9709/p3/logarithmic-equations` and linked `orig_9709_p3_log_logarithmic_equations`. Isolate a logarithm, combine equal-base terms and solve for a log variable before returning to the original input.
- Pure Mathematics 3 SoW table 3, row 2 and §3.2. Six examples, 30 original questions and 21 timed picks. Five polynomial plots distinguish rejected candidates, repeated roots, domain-restricted identities and multiple positive inputs.
- Verified 30 keys, six examples and three independent tasks by checking exact powers, quadratic roots and all candidates in the original logarithmic equations. Compared 24,540 earlier prompts and four P3 Logarithms files. Verified 1049 activity keys, 3,396 SVG states, 136 Night states, 59 drag positions and 169 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,653 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 18 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Logarithms · 2.3 Exponential equations and inequalities

- Added `/lessons/9709/p3/exponential-equations` and linked `orig_9709_p3_log_exponential_equations`. Solve exponential equations with one or two variable indices and check strict or inclusive integer thresholds.
- Pure Mathematics 3 SoW table 3, row 4 and §3.2. Six examples, 30 original questions and 21 timed picks. Five models compare common-base indices and log heights, including growth, decay and negative coefficients.
- Verified 30 keys, six examples and three independent tasks by numerical bisection, direct power comparisons, precision checks and neighbouring integers. Compared 24,570 earlier prompts and four P3 Logarithms files. Verified 1054 activity keys, 5,850 SVG states, 150 Night states, 65 drag positions and 132 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,655 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 18 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Logarithms · 2.4 Natural logarithms and exponentials

- Added `/lessons/9709/p3/natural-logs` and linked `orig_9709_p3_log_natural_logs`. Reflect the exponential and natural logarithm, vary the sign of k and interpret continuous rates and threshold times.
- Pure Mathematics 3 SoW table 3, rows 3–4 and §3.2. Six examples, 30 original questions and 21 timed picks. Five graphs track inverse points, growth and decay, original log domains, exponential inequalities and doubling or halving.
- Verified 30 keys, six examples and three independent tasks through direct inverse checks, bisection and comparisons on both sides of each boundary. Compared 24,600 earlier prompts and four P3 Logarithms files. Verified 1059 activity keys, 3,573 SVG states, 127 Night states, 55 drag positions and 122 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,657 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 18 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Logarithms · 2.5 Linearising power and exponential models

- Added `/lessons/9709/p3/linearisation` and linked `orig_9709_p3_log_linearisation`. Choose the right axes and recover a law from experimental data on both original and transformed scales.
- Pure Mathematics 3 SoW table 3, row 5 and §3.2. Six examples, 30 original questions and 21 timed picks. Five models compare a curve with its chord, reconstruct powers, measure growth factors and continuous rates and relabel the same data pair.
- Verified 30 keys, six examples and three independent tasks by recovering fitted relationships on the original scales, comparing ratios and solving for thresholds. Compared 24,630 earlier prompts and four P3 Logarithms files. Verified 1064 activity keys, 2,988 SVG states, 129 Night states, 47 drag positions and 198 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,659 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 18 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Trigonometry · 3.1 Reciprocal trigonometric functions

- Added `/lessons/9709/p3/reciprocal-functions` and linked `orig_9709_p3_trig_reciprocal_functions`. Compare all six trigonometric graphs, distinguish zero from an excluded input and use both reciprocal square identities.
- Pure Mathematics 3 SoW table 4, rows 2–3 and §3.3. Six examples, 30 original questions and 21 timed picks. Five models link the unit circle to three pairs of curves from −360° to 720° and compare the squared identities.
- Verified 30 keys, six examples and three independent tasks using signed ratios, direct period tests, interval enumeration and numerical checks on each side of poles. Compared 24,660 earlier prompts and four P3 Trigonometry files. Verified 1069 activity keys, 2,475 SVG states, 181 Night states, 125 drag positions and 129 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,661 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 29 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Trigonometry · 3.2 Compound angle formulae

- Added `/lessons/9709/p3/compound-angles` and linked `orig_9709_p3_trig_compound_angles`. Derive a rotation formula, follow the signs in all six expansions and solve on shifted intervals without dropping valid angles.
- Pure Mathematics 3 SoW table 4, row 3 and §3.3. Six examples, 30 original questions and 21 timed picks. Five models rotate a radius, add signed sine and cosine terms, compare slope with rise and run and translate a wave.
- Verified 30 keys, six examples and three independent tasks by independent angle reconstruction, surd coefficient checks and interval enumeration. Compared 24,690 earlier prompts and four P3 Trigonometry files. Verified 1074 activity keys, 6,300 SVG states, 202 Night states, 125 drag positions and 169 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,663 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 29 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Trigonometry · 3.3 Double angle formulae

- Added `/lessons/9709/p3/double-angles` and linked `orig_9709_p3_trig_double_angles`. Derive double angle identities, choose one ratio and preserve valid roots when factorising or restricting the domain.
- Pure Mathematics 3 SoW table 4, row 3 and §3.3. Six examples, 30 original questions and 21 timed picks. Five models compare doubled directions, signed square differences, tangent graphs, quadratic root ranges and intersection factors.
- Verified 30 keys, six examples and three independent tasks using direct angles, interval enumeration, domain exclusions and independent inverse calculations. Compared 24,720 earlier prompts and four P3 Trigonometry files. Verified 1079 activity keys, 1,905 SVG states, 172 Night states, 121 drag positions and 135 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,665 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 29 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Trigonometry · 3.4 The R form

- Added `/lessons/9709/p3/r-form` and linked `orig_9709_p3_trig_r_form`. Match phases from signed coefficients, compare full and restricted ranges and count level crossings on a stated interval.
- Pure Mathematics 3 SoW table 4, row 3 and §3.3. Six examples, 30 original questions and 21 timed picks. Five models project coefficient pairs, switch between equivalent shifted waves, test interval endpoints and classify target levels.
- Verified 30 keys, six examples and three independent tasks by independent optimisation, bisection, angle reconstruction and evaluation on the original curves. Compared 24,750 earlier prompts and four P3 Trigonometry files. Verified 1084 activity keys, 15,000 SVG states, 215 Night states, 125 drag positions and 173 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,667 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 29 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Trigonometry · 3.5 Further trigonometric equations and identities

- Added `/lessons/9709/p3/trig-equations` and linked `orig_9709_p3_trig_equations`. Prove identities on a common domain and solve equations with reciprocal terms, altered bounds, cancellations and sign checks.
- Pure Mathematics 3 SoW table 4, row 3 and §3.3. Six examples, 30 original questions and 21 timed picks. Five models show identical curves with holes, screen forbidden roots, substitute tangent, vary argument limits and check the signs after squaring.
- Verified 30 keys, six examples and three independent tasks by direct evaluation and independent enumeration of all admissible angle branches and exact tangent roots. Compared 24,780 earlier prompts and four P3 Trigonometry files. Verified 1089 activity keys, 2,880 SVG states, 179 Night states, 119 drag positions and 124 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,669 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 29 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Differentiation · 4.1 Elementary derivatives and the chain rule

- Added `/lessons/9709/p3/elementary-derivatives` and linked `orig_9709_p3_diff_chain`. Trace signed inner rates for exponentials, logarithms, sine, cosine, tangent and inverse tangent, with the original domains and radian inputs.
- Pure Mathematics 3 SoW table 5, row 2 and §3.4. Six examples, 30 original questions and 21 timed picks. Five interactive models compare chords and tangents, log boundaries, wave derivatives, inverse tangent and nested rates.
- Verified 30 keys, six examples and three independent tasks with independent SymPy differentiation, exact substitutions and numerical centred slopes in each model. Compared 24,810 earlier prompts and six P3 Differentiation files. Verified 1094 activity keys, 1,974 SVG states, 131 Night states, 69 drag positions and 150 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,671 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 26 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Differentiation · 4.2 Product and quotient rules

- Added `/lessons/9709/p3/product-quotient` and linked `orig_9709_p3_diff_product_quotient`. Use a growing rectangle to derive both rules, then apply them to signed rates, composite factors, excluded points and stationary inputs.
- Pure Mathematics 3 SoW table 5, row 3 and §3.4. Six examples, 30 original questions and 21 timed picks. Five models show an area change, two product contributions, ordered quotient terms, removable gaps and composite rates.
- Verified 30 keys, six examples and three independent tasks with SymPy gradients, limits, stationary values, domain checks and centred differences. Compared 24,840 earlier prompts and six P3 Differentiation files. Verified 1099 activity keys, 1,110 SVG states, 109 Night states, 52 drag positions and 144 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,673 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 18 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Differentiation · 4.3 Implicit differentiation

- Added `/lessons/9709/p3/implicit` and linked `orig_9709_p3_diff_implicit`. Collect the terms of an implicit derivative, test points on different branches and classify tangent and normal directions.
- Pure Mathematics 3 SoW table 5, row 4 and §3.4. Six examples, 30 original questions and 21 timed picks. Five models trace circle branches, reciprocal products, mixed quadratic curves, exponential relations and parabolas with interchangeable axes.
- Verified 30 keys, six examples and three independent tasks by symbolic implicit differentiation, exact point membership and independent tangent direction checks. Compared 24,870 earlier prompts and six P3 Differentiation files. Verified 1104 activity keys, 1,278 SVG states, 145 Night states, 94 drag positions and 184 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,675 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 18 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Differentiation · 4.4 Parametric differentiation

- Added `/lessons/9709/p3/parametric` and linked `orig_9709_p3_diff_parametric`. Compare crossing paths at shared times, follow signed parameter rates and recover both tangents at a repeated point.
- Pure Mathematics 3 SoW table 5, row 4 and §3.4. Six examples, 30 original questions and 21 timed picks. Five models show two timed paths, reversed motion, exponential coordinates, an ellipse and separate visits to a loop crossing.
- Verified 30 keys, six examples and three independent tasks with exact symbolic rates, simultaneous coordinate tests, interval checks and numerical velocity checks. Compared 24,900 earlier prompts and six P3 Differentiation files. Verified 1109 activity keys, 852 SVG states, 121 Night states, 71 drag positions and 174 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,677 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 18 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Differentiation · 4.5 Tangents, normals and curve problems

- Added `/lessons/9709/p3/tangents-normals` and linked `orig_9709_p3_diff_applications`. Students fit a line to a curve, test its direction and interpret stationary points.
- Pure Mathematics 3 SoW table 5, row 4 and §3.4. Six examples, 30 original questions and 21 timed picks. Five models explore explicit tangents, implicit normals, matching a line, derivative signs and parameter direction.
- Verified 30 keys, six examples and three independent tasks by symbolic differentiation, slope constraints, independent contact equations and two-sided sign tests. Compared 24,930 earlier prompts and six P3 Differentiation files. Verified 1114 activity keys, 2,079 SVG states, 141 Night states, 77 drag positions and 179 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,679 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 18 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Integration · 5.1 Standard integrals and linear arguments

- Added `/lessons/9709/p3/standard-integrals` and linked `orig_9709_p3_int_standard`. Students reverse a signed linear rate and evaluate a definite integral on a continuous branch.
- Pure Mathematics 3 SoW table 6, row 2 and §3.5. Six examples, 30 original questions and 21 timed picks. Five models compare signed accumulation with primitive slopes for exponentials, linear reciprocals, waves, squared secants and reciprocal quadratics.
- Verified 30 keys, six examples and three independent tasks by differentiation, independent exact integration, endpoint and pole checks, with numeric strip sums for the models. Compared 24,960 earlier prompts and six P3 Integration files. Verified 1119 activity keys, 1,020 SVG states, 135 Night states, 85 drag positions and 157 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,681 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 22 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Integration · 5.2 Trigonometric integrals and logarithmic derivatives

- Added `/lessons/9709/p3/trig-log-integrals` and linked `orig_9709_p3_int_trig_log`. Students reduce trigonometric powers and products, compare the entire numerator with a derivative and test the interval before applying bounds.
- Pure Mathematics 3 SoW table 6, rows 3 and 5 and §3.5. Six examples, 30 original questions and 21 timed picks. Five models connect square identities, equal-angle products, logarithmic changes, tangent and the branch between two poles.
- Verified 30 keys, six examples and three independent tasks by exact integration and differentiation, trigonometric identities, interval exclusions and quadrature for the diagrams. Compared 24,990 earlier prompts and six P3 Integration files. Verified 1124 activity keys, 1,020 SVG states, 135 Night states, 85 drag positions and 156 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,683 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 24 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Integration · 5.3 Integration using partial fractions

- Added `/lessons/9709/p3/integrate-fractions` and linked `orig_9709_p3_int_partial_fractions`. Students match numerator forms, handle linear rates and repeated powers and check the poles before combining endpoint logarithms.
- Pure Mathematics 3 SoW table 6, row 4 and §3.5. Six examples, 30 original questions and 21 timed picks. Five models explore pairs of logarithms, scaled factors, repeated powers, quadratic numerators and equal-degree division.
- Verified 30 keys, six examples and three independent tasks by solving polynomial identities, differentiating primitives and comparing exact bounds and numerical strip sums. Compared 25,020 earlier prompts and six P3 Integration files. Verified 1129 activity keys, 1,020 SVG states, 135 Night states, 85 drag positions and 177 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,685 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice views, 24 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Integration · 5.4 Integration by substitution

- Added `/lessons/9709/p3/substitution` and linked `orig_9709_p3_int_substitution`. Students replace the full differential, remove leftover variables and test decreasing bounds by switching between two graphs of the signed integral.
- P3 SoW table 6, row 7 and §3.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by symbolic differentiation, transformed polynomial coefficients, exact bounds and numerical quadrature. Compared 25,050 earlier prompts and 6 P3 bank files. Checked 1,134 activity keys, 540 SVG states, 95 Night settings, 45 touch positions and 179 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,687 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 23 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Integration · 5.5 Integration by parts and choosing a method

- Added `/lessons/9709/p3/integration-by-parts` and linked `orig_9709_p3_int_parts`. Students shift the primitive in five signed bar experiments, match changes in both parts and compare repeated reduction with simpler methods.
- P3 SoW table 6, row 6 and §3.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by differentiating primitives, evaluating symbolic integrals and independently sampling both signed terms. Compared 25,080 earlier prompts and 6 P3 bank files. Checked 1,139 activity keys, 540 SVG states, 95 Night settings, 45 touch positions and 176 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,689 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 24 mappings and 22 local table checksums matched.

### 2026-12-28 · 9709 P3 Numerical solution of equations · 6.1 Graphs and sign-change brackets

- Added `/lessons/9709/p3/sign-change-brackets` and linked `orig_9709_p3_num_bracketing`. Sliding intervals reveal the signs on either side of a zero. Students compare two graphs, test neighbouring tenths, distinguish endpoint roots and use a derivative to justify uniqueness.
- P3 SoW table 7, row 2 and §3.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using exact sign tables, root counts and interval minima of derivatives. Compared 25,110 earlier prompts and 4 P3 bank files. Checked 1,144 activity keys, 444 SVG states, 87 Night settings, 37 touch positions and 133 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,691 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 17 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 P3 Numerical solution of equations · 6.2 Limits of the sign-change test

- Added `/lessons/9709/p3/sign-change-limits` and linked `orig_9709_p3_num_sign_limits`. Students vary an interval around a touch, a pole, several crossings, a missing point and a stationary zero. Each graph distinguishes exact endpoints from interior roots.
- P3 SoW table 7, row 2 and §3.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with symbolic factorisation, one-sided limits, multiplicities and an independent grid of excluded inputs and zeros. Compared 25,140 earlier prompts and 4 P3 bank files. Checked 1,149 activity keys, 540 SVG states, 95 Night settings, 45 touch positions and 113 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,693 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 18 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 P3 Numerical solution of equations · 6.3 Rounding bounds and a root’s accuracy

- Added `/lessons/9709/p3/root-accuracy` and linked `orig_9709_p3_num_accuracy`. Students adjust rounding intervals on a number line, test both boundary signs and compare unequal spacings across a power of ten. Precision checks retain significant trailing zeros.
- P3 SoW table 7, rows 2 and 4 and §3.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with exact boundary substitutions, independent root calculations and rounding at the stated precision. Compared 25,170 earlier prompts and 4 P3 bank files. Checked 1,154 activity keys, 540 SVG states, 95 Night settings, 45 touch positions and 119 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,695 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 18 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 P3 Numerical solution of equations · 6.4 Fixed-point formulae and iteration

- Added `/lessons/9709/p3/fixed-point-iteration` and linked `orig_9709_p3_num_iteration`. Five sequence plots follow the input, output and residual. Students compare two starting values, reverse the update and diagnose an incorrect rounded logarithmic limit.
- P3 SoW table 7, rows 3–4 and §3.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by exact feedback, high-precision iteration, domain checks and interval substitution. Compared 25,200 earlier prompts and 4 P3 bank files. Checked 1,159 activity keys, 660 SVG states, 105 Night settings, 55 touch positions and 166 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,697 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 20 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 P3 Numerical solution of equations · 6.5 Iteration diagrams and convergence

- Added `/lessons/9709/p3/iteration-diagrams` and linked `orig_9709_p3_num_convergence`. Students trace vertical and horizontal moves, compare signed gaps and test a two-value cycle against an averaging rule with the same positive fixed point.
- P3 SoW table 7, rows 3–4 and §3.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using exact recurrences, independent gap laws and boundary signs. Compared 25,230 earlier prompts and 4 P3 bank files. Checked 1,164 activity keys, 420 SVG states, 85 Night settings, 35 touch positions and 135 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,699 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 17 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 P3 Vectors · 7.1 Components, displacements and unit vectors

- Added `/lessons/9709/p3/vector-components` and linked `orig_9709_p3_vec_components`. Five 3D diagrams let students move endpoints, follow axis steps, swap diagonals and check the unit vector and midpoint. Adjusted initial views after inspecting the projected arrows.
- P3 SoW table 8, rows 2–4 and §3.7. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using exact vector arithmetic, lengths, reversals and translations, with label checks on all 260 orientations and input combinations. Compared 25,260 earlier prompts and 4 P3 bank files. Checked 1,169 activity keys, 780 SVG states, 115 Night settings, 65 touch positions and 149 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,701 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 21 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 P3 Vectors · 7.2 Vector equations of straight lines

- Added `/lessons/9709/p3/vector-lines` and linked `orig_9709_p3_vec_line_equations`. Students step along a line, swap endpoints, check every coordinate, change the parameter and restrict a journey to a segment. A shared point is identified in the caption so its label stays legible.
- P3 SoW table 8, row 5 and §3.7. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with exact substitution, independent point and parameter calculations and label checks on 910 combinations. Compared 25,290 earlier prompts and 4 P3 bank files. Checked 1,174 activity keys, 2,730 SVG states, 140 Night settings, 65 touch positions and 188 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,703 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 16 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 P3 Vectors · 7.3 Scalar products, angles and perpendicularity

- Added `/lessons/9709/p3/scalar-products` and linked `orig_9709_p3_vec_scalar_product`. Students rotate angle sectors, reverse and rescale vectors, raise one line away from another and locate the projected point. The calculation explains why the apparent angle can change with the camera.
- P3 SoW table 8, row 7 and §3.7. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using exact dot products, independent cosine-rule checks, projections and 260 diagram layouts. Compared 25,320 earlier prompts and 4 P3 bank files. Checked 1,179 activity keys, 780 SVG states, 115 Night settings, 65 touch positions and 161 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,705 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 16 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 P3 Vectors · 7.4 Parallel, intersecting and skew lines

- Added `/lessons/9709/p3/line-relationships` and linked `orig_9709_p3_vec_line_relationships`. Students rotate two lines and a cuboid, move a starting point, reverse and scale a direction, and compare two heights before deciding whether lines meet.
- P3 SoW table 8, row 6 and §3.7. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by solving all coordinate systems independently, checking scalar multiples and coplanarity and inspecting 260 diagram layouts. Compared 25,350 earlier prompts and 4 P3 bank files. Checked 1,184 activity keys, 780 SVG states, 115 Night settings, 65 touch positions and 295 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,707 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 16 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 P3 Vectors · 7.5 Foot of a perpendicular and point-to-line distance

- Added `/lessons/9709/p3/perpendicular-foot` and linked `orig_9709_p3_vec_perpendicular_foot`. Students move a trial point, reverse a step, minimise a squared distance and test endpoint constraints. A rotatable cuboid changes to a tetrahedron with the same three defining points.
- P3 SoW table 8, row 7 and §3.7. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by independently minimising squared distances and checking normality, solid geometry and 364 diagram layouts. Compared 25,380 earlier prompts and 4 P3 bank files. Checked 1,189 activity keys, 1,092 SVG states, 119 Night settings, 65 touch positions and 208 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,709 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 21 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 P3 Differential equations · 8.1 Forming a differential equation

- Added `/lessons/9709/p3/forming-rate-equations` and linked `orig_9709_p3_de_forming`. Students identify a signed rate, compare proportional and inverse laws through observations, and locate a balance between steady input and loss.
- P3 SoW table 9, row 2 and §3.8. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using exact ratios, sign and unit checks, simultaneous equations, the chain rule and 180 chart layouts. Compared 25,410 earlier prompts and 5 P3 bank files. Checked 1,194 activity keys, 540 SVG states, 95 Night settings, 45 touch positions and 127 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,711 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 16 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 P3 Differential equations · 8.2 General solutions by integration

- Added `/lessons/9709/p3/integrating-a-rate` and linked `orig_9709_p3_de_general`. Students slide solution curves, compare tangents, check exponential and trigonometric multipliers and see the constant cancel between endpoints.
- P3 SoW table 9, row 3 and §3.8. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using differentiation on each admissible branch, definite integrals, independent numerical slopes and 450 diagram layouts. Compared 25,440 earlier prompts and 5 P3 bank files. Checked 1,199 activity keys, 1,350 SVG states, 110 Night settings, 45 touch positions and 186 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,713 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 16 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 P3 Differential equations · 8.3 Separating variables

- Added `/lessons/9709/p3/separating-variables` and linked `orig_9709_p3_de_separation`. Students change branches, fit log relations, split two linear factors, recover a horizontal solution and compare rates on either side of a zero.
- P3 SoW table 9, row 3 and §3.8. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by implicit differentiation, explicit substitution, factored identities, signed interval tests and 198 diagram layouts. Compared 25,470 earlier prompts and 5 P3 bank files. Checked 1,204 activity keys, 594 SVG states, 96 Night settings, 45 touch positions and 166 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,715 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 22 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 P3 Differential equations · 8.4 Initial conditions and particular solutions

- Added `/lessons/9709/p3/initial-conditions` and linked `orig_9709_p3_de_particular`. Students fit the marked point, choose signed and shifted branches, trace an interval through the point, and compare candidate gradients away from it.
- P3 SoW table 9, row 4 and §3.8. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by substituting the point, differentiating the selected curve, locating excluded values and testing 180 diagram layouts. Compared 25,500 earlier prompts and 5 P3 bank files. Checked 1,209 activity keys, 540 SVG states, 95 Night settings, 45 touch positions and 216 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,717 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 19 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 P3 Differential equations · 8.5 Interpreting solutions in context

- Added `/lessons/9709/p3/interpreting-models` and linked `orig_9709_p3_de_interpretation`. Students compare limiting levels and threshold times, read signed rates, test the final value of an empty tank and distinguish a forecast from a physically impossible reading.
- P3 SoW table 9, row 5 and §3.8. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using limits, exact logarithmic solutions, one-sided derivatives, time-unit conversions and 180 diagram layouts. Compared 25,530 earlier prompts and 5 P3 bank files. Checked 1,214 activity keys, 540 SVG states, 95 Night settings, 45 touch positions and 99 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,719 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 21 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 P3 Complex numbers · 9.1 Cartesian form, conjugates and division

- Added `/lessons/9709/p3/complex-cartesian` and linked `orig_9709_p3_cx_cartesian`. Students move points on an Argand grid, expand products, reflect conjugates and rationalise complex denominators. A shared plane and Cartesian operations support these investigations.
- P3 SoW table 10, rows 2, 3 and 7 and §3.9. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by exact complex arithmetic, independent length and direction checks, inverse products and 140 Argand layouts. Compared 25,560 earlier prompts and 4 P3 bank files. Checked 1,219 activity keys, 420 SVG states, 85 Night settings, 35 touch positions and 142 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,721 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 19 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 P3 Complex numbers · 9.2 Complex roots, real polynomials and exact square roots

- Added `/lessons/9709/p3/complex-roots` and linked `orig_9709_p3_cx_roots`. Students break a conjugate pair, build a real quadratic factor, locate a remaining root and use both signs of an exact square root.
- P3 SoW table 10, rows 4 and 6 and §3.9. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by exact polynomial factorisation, substitution, root multiplicities, sign tests and 140 Argand layouts. Compared 25,590 earlier prompts and 4 P3 bank files. Checked 1,224 activity keys, 420 SVG states, 85 Night settings, 35 touch positions and 159 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,723 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 19 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 P3 Complex numbers · 9.3 Modulus, argument and Argand geometry

- Added `/lessons/9709/p3/modulus-and-argument` and linked `orig_9709_p3_cx_modulus_argument`. Students move an Argand point, switch angular intervals without moving the point, rebuild Cartesian coordinates and reverse a displacement.
- P3 SoW table 10, rows 2, 4 and 7 and §3.9. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by exact modulus and angle calculations, Cartesian reconstruction, interval endpoints, zero displacements and 196 Argand layouts. Compared 25,620 earlier prompts and 4 P3 bank files. Checked 1,229 activity keys, 588 SVG states, 99 Night settings, 49 touch positions and 152 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,725 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 15 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 P3 Complex numbers · 9.4 Polar and exponential calculations

- Added `/lessons/9709/p3/polar-calculations` and linked `orig_9709_p3_cx_polar`. Students project a radius, compare the turns for multiplication and division, reduce angles including negative three pi, and choose opposite square roots.
- P3 SoW table 10, rows 5–7 and §3.9. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using independent Cartesian products and division, exact trigonometric projections, reconstruction of both roots and 260 Argand layouts. Compared 25,650 earlier prompts and 4 P3 bank files. Checked 1,234 activity keys, 780 SVG states, 115 Night settings, 65 touch positions and 171 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,727 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 19 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 P3 Complex numbers · 9.5 Argand loci and regions

- Added `/lessons/9709/p3/argand-loci` and linked `orig_9709_p3_cx_loci`. Students move a point on an Argand diagram, test circle and disc boundaries, compare distances, reject the backward half of a ray and check both conditions on a half-disc.
- P3 SoW table 10, row 8 and §3.9. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with independent squared distances, exact intersections, signed ray angles, enumeration of lattice points and 172 diagram layouts. Compared 25,680 earlier prompts and 4 P3 bank files. Checked 1,239 activity keys, 516 SVG states, 93 Night settings, 43 touch positions and 146 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,729 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 18 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 M1 Forces and equilibrium · 1.1 Force diagrams, models and Newton's third law

- Added `/lessons/9709/m1/force-diagrams` and linked `orig_9709_m1_forces_force_models`. Added Mechanics to the interactive book and verified search and the reader link at both widths. Students tilt a plane, change from tension to compression and isolate one magnet to distinguish a third-law pair from equilibrium.
- M1 SoW table 2, rows 2, 4–6 and 8 and §4.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with SI conversions, signed equilibrium equations, reaction pairs, contact components and 180 diagram layouts. Compared 25,710 earlier prompts and 5 M1 bank files. Checked 1,244 activity keys, 540 SVG states, 95 Night settings, 45 touch positions and 55 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,731 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 35 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 M1 Forces and equilibrium · 1.2 Resolving forces and finding resultants

- Added `/lessons/9709/m1/components-and-resultants` and linked `orig_9709_m1_forces_resolving_forces`. Students change the reference axis, assign component signs, construct a resultant head to tail and test cancellation with a balancing force.
- M1 SoW table 2, rows 3 and 4 and §4.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using signed projections, the cosine rule, inverse direction checks, final precision and 192 diagram layouts. Compared 25,740 earlier prompts and 5 M1 bank files. Checked 1,249 activity keys, 576 SVG states, 98 Night settings, 48 touch positions and 90 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,733 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 50 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 M1 Forces and equilibrium · 1.3 Smooth equilibrium, inclines and tension

- Added `/lessons/9709/m1/smooth-equilibrium` and linked `orig_9709_m1_forces_smooth_equilibrium`. Students compare parallel, horizontal and oblique pulls on a ramp, test loss of contact on a table and balance a junction with two tensions.
- M1 SoW table 2, rows 2–6 and §4.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using separate balances on fixed horizontal and vertical axes, limiting reactions, exact knot equations and 180 diagram layouts. Compared 25,770 earlier prompts and 5 M1 bank files. Checked 1,254 activity keys, 540 SVG states, 95 Night settings, 45 touch positions and 105 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,735 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 40 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 M1 Forces and equilibrium · 1.4 Rough equilibrium and limiting friction

- Added `/lessons/9709/m1/rough-equilibrium` and linked `orig_9709_m1_forces_rough_equilibrium`. Students test a signed friction demand, compare lifting and pressing, reverse the friction on a slope and reconstruct the full contact force.
- M1 SoW table 2, rows 4, 5 and 7 and §4.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using force balances, limiting thresholds, numerical counterexamples for coefficient bounds, contact triangles and 204 diagram layouts. Compared 25,800 earlier prompts and 5 M1 bank files. Checked 1,259 activity keys, 612 SVG states, 101 Night settings, 51 touch positions and 92 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,737 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 70 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 M1 Forces and equilibrium · 1.5 Limiting cases and ranges of equilibrium

- Added `/lessons/9709/m1/equilibrium-ranges` and linked `orig_9709_m1_forces_equilibrium_ranges`. Students compare permissible values with signed friction, test limiting angles and examine bounded and unbounded force intervals under three loading directions.
- M1 SoW table 2, rows 4, 5 and 7 and §4.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with independent linear inequality solutions, endpoint and adjacent-value tests, contact restrictions and 228 diagram layouts. Compared 25,830 earlier prompts and 5 M1 bank files. Checked 1,264 activity keys, 684 SVG states, 107 Night settings, 57 touch positions and 140 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,739 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 35 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 M1 Kinematics of motion in a straight line · 2.1 Distance, displacement and position–time graphs

- Added `/lessons/9709/m1/position-time-graphs` and linked `orig_9709_m1_kin_motion`. Students run and pause a motion clock, change the origin and positive direction, compare averages and test a horizontal tangent with and without reversal.
- M1 SoW table 3, rows 2 and 3 and §4.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using exact leg lengths, slopes, integration of speed, independent fine time steps and 180 diagram layouts. Compared 25,860 earlier prompts and 4 M1 bank files. Checked 1,269 activity keys, 540 SVG states, 95 Night settings, 45 touch positions and 90 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,741 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 32 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 M1 Kinematics of motion in a straight line · 2.2 Velocity–time graphs

- Added `/lessons/9709/m1/velocity-time-graphs` and linked `orig_9709_m1_kin_velocity_graphs`. Students trace velocities and shaded areas and draw a separate staged graph from instructions. The checker identifies the first misplaced reading without changing Practice.
- M1 SoW table 3, rows 2 and 3 and §4.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by integrating signed velocity and speed separately, checking zero crossings, all 3,125 graph sketches and 180 label layouts. Compared 25,890 earlier prompts and 4 M1 bank files. Checked 1,274 activity keys, 540 SVG states, 95 Night settings, 45 touch positions and 91 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,743 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 19 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 M1 Kinematics of motion in a straight line · 2.3 Constant acceleration and vertical motion

- Added `/lessons/9709/m1/constant-acceleration` and linked `orig_9709_m1_kin_constant`. Students compare initial and accelerated motion, test braking distances and animate a vertical launch on either axis. A second flight model isolates physically admissible roots.
- M1 SoW table 3, rows 2 and 5 and §4.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by integrating signed velocities, solving independently for turn and impact times and checking velocity signs along each branch. Compared 25,920 earlier prompts and 4 M1 bank files. Checked 1,279 activity keys, 780 SVG states, 115 Night settings, 65 touch positions and 111 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,745 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 34 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 M1 Kinematics of motion in a straight line · 2.4 Variable acceleration

- Added `/lessons/9709/m1/variable-acceleration` and linked `orig_9709_m1_kin_variable`. Students compare horizontal tangents with reversals, integrate acceleration, vary two constants independently and split a journey into legs.
- M1 SoW table 3, rows 2–4 and §4.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with symbolic derivatives, independent definite integrals and Simpson integration of the polynomial models. Compared 25,950 earlier prompts and 4 M1 bank files. Checked 1,284 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 140 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,747 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 92 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 M1 Kinematics of motion in a straight line · 2.5 Piecewise motion and two particles

- Added `/lessons/9709/m1/piecewise-motion` and linked `orig_9709_m1_kin_piecewise`. Students carry velocity through joins, vary the braking point and compare positions and velocities with a shared clock. The delayed start and repeated meetings test candidate times.
- M1 SoW table 3, rows 2, 3 and 5 and §4.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by integrating velocity on each stage, solving for signed separations and checking stage domains and endpoint velocities. Compared 25,980 earlier prompts and 4 M1 bank files. Checked 1,289 activity keys, 972 SVG states, 131 Night settings, 81 touch positions and 113 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,749 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 45 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 M1 Momentum · 3.1 Signed linear momentum

- Added `/lessons/9709/m1/signed-momentum` and linked `orig_9709_m1_mom_signed`. Students reverse an axis without changing motion, weigh 250 g blocks, hold momentum fixed and balance two signed arrows on a common scale.
- M1 SoW table 4, row 2 and §4.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks from signed products and independent inverse equations, with mass conversions, physical arrow direction and every balance setting checked. Compared 26,010 earlier prompts and 4 M1 bank files. Checked 1,294 activity keys, 780 SVG states, 115 Night settings, 65 touch positions and 83 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,751 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 30 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 M1 Momentum · 3.2 Direct collisions and missing velocities

- Added `/lessons/9709/m1/direct-collisions` and linked `orig_9709_m1_mom_direct`. A touch timeline shows the two carts, their velocities and momentum totals on both sides of contact. Students solve for a missing velocity, an unknown mass or two velocities linked by a speed relation.
- M1 SoW table 4, rows 2 and 3 and §4.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with independent symbolic momentum equations, approach and separation checks, kinetic energy bounds and full-frame track geometry. Compared 26,040 earlier prompts and 4 M1 bank files. Checked 1,299 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 101 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,753 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 32 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 M1 Momentum · 3.3 Coalescence and common velocity

- Added `/lessons/9709/m1/coalescence` and linked `orig_9709_m1_mom_coalescence`. Students balance opposite momenta, reconstruct unknown data and see how changing the masses moves the common velocity along the interval. The coupled carts stay in contact after impact.
- M1 SoW table 4, rows 2 and 3 and §4.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by solving the momentum equation with a single outgoing velocity, checking all contact distances, velocity bounds and mass fractions. Compared 26,070 earlier prompts and 4 M1 bank files. Checked 1,304 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 71 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,755 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 23 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 M1 Momentum · 3.4 Approach, separation and compatible collision data

- Added `/lessons/9709/m1/collision-data` and linked `orig_9709_m1_mom_compatibility`. Students adjust signed velocity arrows, compare incoming and reported totals and test whether the gap opens. They use the opening rate to determine two velocities and locate a strict bound.
- M1 SoW table 4, rows 2 and 3 and §4.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using independent gap functions, simultaneous equations and boundary checks including zero and reversed inequalities on a signed axis. Compared 26,100 earlier prompts and 4 M1 bank files. Checked 1,309 activity keys, 780 SVG states, 115 Night settings, 65 touch positions and 111 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,757 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 31 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 M1 Momentum · 3.5 Successive impacts on one line

- Added `/lessons/9709/m1/successive-impacts` and linked `orig_9709_m1_mom_successive`. The three-cart animation preserves pairwise state, follows a coupled pair, and stops at any further contact. Students test each transfer, measure the intervening gaps and audit the spectator.
- M1 SoW table 4, rows 2 and 3 and §4.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with separate momentum equations, gap functions and 3,220 positions across the animated trajectories. Compared 26,130 earlier prompts and 4 M1 bank files. Checked 1,314 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 61 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,759 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 33 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 M1 Newton’s laws of motion · 4.1 Resultant force and acceleration

- Added `/lessons/9709/m1/resultant-acceleration` and linked `orig_9709_m1_dyn_resultant`. Students distinguish weight from horizontal force, reverse the positive axis, test a requested acceleration against passive resistance and plot the motion up to rest.
- M1 SoW table 5, rows 2 and 3 and §4.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with independent signed force equations, symbolic integration of velocity and tests across all possible and impossible resistance settings. Compared 26,160 earlier prompts and 5 M1 bank files. Checked 1,319 activity keys, 780 SVG states, 115 Night settings, 65 touch positions and 83 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,761 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 35 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 M1 Newton’s laws of motion · 4.2 Vertical motion and lift forces

- Added `/lessons/9709/m1/vertical-lift-forces` and linked `orig_9709_m1_dyn_vertical`. Students distinguish travel from acceleration, invert a scale reading, separate the floor and load after contact loss and trace a three-stage lift journey on a fixed height scale.
- M1 SoW table 5, rows 2–4 and §4.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using independent vertical force equations, relative displacements and signed areas through all stages of the lift trip. Compared 26,190 earlier prompts and 5 M1 bank files. Checked 1,324 activity keys, 780 SVG states, 115 Night settings, 65 touch positions and 109 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,763 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 33 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 M1 Newton’s laws of motion · 4.3 Dynamics on a rough inclined plane

- Added `/lessons/9709/m1/rough-incline` and linked `orig_9709_m1_dyn_incline`. Students resolve weight, compare uphill and downhill sliding, change the normal component of an applied force, and test both loss of contact and the friction limit at a turn.
- M1 SoW table 5, rows 2–4 and §4.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks via signed plane equations, independently reconstructed Cartesian resultants, reaction constraints and separate kinematic stages. Compared 26,220 earlier prompts and 5 M1 bank files. Checked 1,329 activity keys, 780 SVG states, 115 Night settings, 65 touch positions and 147 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,765 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 56 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 M1 Newton’s laws of motion · 4.4 Connected particles in a straight line

- Added `/lessons/9709/m1/straight-line-connections` and linked `orig_9709_m1_dyn_connections`. Students compare external and connecting forces, change the relative braking and test whether a rope stays taut or a rigid bar transmits thrust.
- M1 SoW table 5, rows 2 and 5 and §4.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by solving both vehicle equations independently and retesting the free accelerations. Compared 26,250 earlier prompts and 5 M1 bank files. Checked 1,334 activity keys, 780 SVG states, 115 Night settings, 65 touch positions and 76 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,767 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 43 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 M1 Newton’s laws of motion · 4.5 Pulley models and changes of constraint

- Added `/lessons/9709/m1/pulley-models` and linked `orig_9709_m1_dyn_pulleys`. Students compare two hanging masses, table and incline constraints, then replay a landing and measure the free rise of the continuing mass.
- M1 SoW table 5, rows 2–5 and §4.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with independent simultaneous equations, friction limits and piecewise motion up to the apex. Compared 26,280 earlier prompts and 5 M1 bank files. Checked 1,339 activity keys, 780 SVG states, 115 Night settings, 65 touch positions and 75 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,769 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 64 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 M1 Energy, work and power · 5.1 Work done by constant forces

- Added `/lessons/9709/m1/work-by-constant-forces` and linked `orig_9709_m1_energy_work_done`. Students rotate a force, reach a target work, retrace a rough route, reverse a slope and compare work by several forces.
- M1 SoW table 6, row 2 and §4.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using exact projections, separate leg sums and independent vertical displacements. Compared 26,310 earlier prompts and 4 M1 bank files. Checked 1,344 activity keys, 780 SVG states, 115 Night settings, 65 touch positions and 62 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,771 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 42 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 M1 Energy, work and power · 5.2 Kinetic and gravitational potential energy

- Added `/lessons/9709/m1/kinetic-and-potential-energy` and linked `orig_9709_m1_energy_kinetic_potential_energy`. Students reverse velocity, recover speeds and move the reference level. Signed energy bars retain a common scale for the three displayed quantities.
- M1 SoW table 6, row 3 and §4.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with exact kinetic and gravitational energies and a second comparison using a shifted height origin. Compared 26,340 earlier prompts and 4 M1 bank files. Checked 1,349 activity keys, 780 SVG states, 115 Night settings, 65 touch positions and 71 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,773 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 42 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 M1 Energy, work and power · 5.3 Work–energy principle and conservation

- Added `/lessons/9709/m1/work-energy-principle` and linked `orig_9709_m1_energy_energy_principle`. Students compare smooth tracks, investigate the highest reachable point and balance driving work, resistance and gravity. The display stops at the physical turning point.
- M1 SoW table 6, rows 2–4 and §4.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with independent force equations, exact endpoint balances and a precision check on the required speed. Compared 26,370 earlier prompts and 4 M1 bank files. Checked 1,354 activity keys, 780 SVG states, 115 Night settings, 65 touch positions and 73 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,775 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 33 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 M1 Energy, work and power · 5.4 Energy across stages and connected particles

- Added `/lessons/9709/m1/energy-in-stages` and linked `orig_9709_m1_energy_energy_in_stages`. Students locate a stop, count friction losses on a return and separate a box’s retained kinetic energy from the energy lost when its load lands.
- M1 SoW table 6, rows 3–4 and §4.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by solving the stages independently with force equations, signed work and exact stopping distances. Compared 26,400 earlier prompts and 4 M1 bank files. Checked 1,359 activity keys, 780 SVG states, 115 Night settings, 65 touch positions and 65 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,777 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 11 mappings and 22 local table checksums matched.

### 2026-12-29 · 9709 M1 Energy, work and power · 5.5 Average power, driving force and acceleration

- Added `/lessons/9709/m1/power-and-driving-force` and linked `orig_9709_m1_energy_power`. Students vary the timing of a lift, follow a force–speed curve, find the transition from driving to braking and check the rate of kinetic energy change on a hill.
- M1 SoW table 6, rows 5–6 and §4.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks through force and energy-rate equations, exact time conversions and differentiation of the constant-power model. Compared 26,430 earlier prompts and 4 M1 bank files. Checked 1,364 activity keys, 780 SVG states, 115 Night settings, 65 touch positions and 70 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,779 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 37 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FP1 Vectors · 6.1 Vector fundamentals and scalar product

- Added `/lessons/9231/fp1/vector-fundamentals` and linked `fp1_vectors_fundamentals`. Students distinguish positions and displacements, test changing parameters for perpendicularity and reverse an axis to compare a signed component with its projected vector. Added the FP1 book and course-specific reader links. Rechecked 320 pairs of links across all four 9709 books, including the pilot lessons.
- FP1 SoW table 8, row 4 and §1.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by reconstructing columns, angles and projections with exact vector arithmetic. Compared 26,460 earlier prompts and 5 FP1 bank files. Checked 1,369 activity keys, 2,730 SVG states, 140 Night settings, 65 touch positions and 132 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,781 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FP1 Vectors · 6.2 Vector product and geometrical applications

- Added `/lessons/9231/fp1/vector-product` and linked `fp1_vectors_products`. Students can reverse the order, select a unit normal from either side and collapse or shear a parallelogram. The checks cover the basis orientation, both dot products and the magnitude identity.
- FP1 SoW table 8, rows 3–4 and §1.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using independent symbolic cross products and exact areas. Compared 26,490 earlier prompts and 5 FP1 bank files. Checked 1,374 activity keys, 2,730 SVG states, 140 Night settings, 65 touch positions and 116 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,783 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 22 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FP1 Vectors · 6.3 Lines in three dimensions

- Added `/lessons/9231/fp1/lines-in-space` and linked `fp1_vectors_lines`. Students construct a line, test membership and compare an apparent crossing with a genuine meeting. A rotatable model links each parameter to its own point. Improved the starting camera angles after visual review and repeated the affected checks.
- FP1 SoW table 8, row 4 and §1.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with exact simultaneous equations, proportionality tests and substitutions in all three coordinates. Compared 26,520 earlier prompts and 5 FP1 bank files. Checked 1,379 activity keys, 2,730 SVG states, 140 Night settings, 65 touch positions and 181 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,785 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 37 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FP1 Vectors · 6.4 Equations of planes

- Added `/lessons/9231/fp1/equations-of-planes` and linked `fp1_vectors_planes`. Learners choose two independent coordinates, compare the effects of changing a point or a normal, and explore what happens when three points become collinear. Six additional touch regressions passed for the previous vector models after adding a second numerical control.
- FP1 SoW table 8, row 2 and §1.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by solving the plane constraints symbolically and substituting the points and directions. Compared 26,550 earlier prompts and 5 FP1 bank files. Checked 1,384 activity keys, 4,368 SVG states, 146 Night settings, 65 touch positions and 165 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,787 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 32 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FP1 Vectors · 6.5 Intersections of lines and planes

- Added `/lessons/9231/fp1/line-plane-intersections` and linked `fp1_vectors_intersections`. Students move between contained and disjoint lines, find a unique crossing and test an entire intersection line against both plane equations. A variable coefficient exposes the exceptional cases before division.
- FP1 SoW table 8, rows 2 and 4 and §1.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with simultaneous equations, exact substitutions and both plane normals. Compared 26,580 earlier prompts and 5 FP1 bank files. Checked 1,389 activity keys, 2,730 SVG states, 140 Night settings, 65 touch positions and 168 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,789 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 10 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FP1 Vectors · 6.6 Angles between lines and planes

- Added `/lessons/9231/fp1/angles-in-space` and linked `fp1_vectors_angles`. Students trace a projected direction, compare inclination with the angle to a normal and solve for both signs of a component. The model checks compare the actual endpoints of each 3D arc with the required angle.
- FP1 SoW table 8, row 4 and §1.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks through dot products, projections, trigonometric identities and explicit degree rounding. Compared 26,610 earlier prompts and 5 FP1 bank files. Checked 1,394 activity keys, 2,730 SVG states, 140 Night settings, 65 touch positions and 134 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,791 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FP1 Vectors · 6.7 Perpendicular distances and projections

- Added `/lessons/9231/fp1/distances-and-projections` and linked `fp1_vectors_distances`. Students move a point to minimise a length, vary a parallelogram base, intersect a normal with a plane and shift a mirror. The exercises distinguish a signed component from a distance and check a midpoint as well as perpendicularity.
- FP1 SoW table 8, row 4 and §1.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using independent projection, area and midpoint calculations. Compared 26,640 earlier prompts and 5 FP1 bank files. Checked 1,399 activity keys, 2,730 SVG states, 140 Night settings, 65 touch positions and 148 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,793 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 32 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FP1 Vectors · 6.8 Shortest distance between skew lines

- Added `/lessons/9231/fp1/skew-line-distance` and linked `fp1_vectors_skew`. Students test an apparent crossing, project a join onto a common normal and move its two endpoints independently. The parallel case uses a point-to-line distance and identifies coincidence explicitly.
- FP1 SoW table 8, row 4 and §1.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by solving perpendicularity to both lines and comparing with exact scalar projections. Compared 26,670 earlier prompts and 5 FP1 bank files. Checked 1,404 activity keys, 3,549 SVG states, 143 Night settings, 65 touch positions and 136 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,795 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FP1 Vectors · 6.9 The common perpendicular

- Added `/lessons/9231/fp1/common-perpendicular` and linked `fp1_vectors_common_perpendicular`. Both lines have defined points, directions and independent parameters. Students can move each point by thirds, verify both perpendicularity conditions and extend the shortest join into a full line through both feet.
- FP1 SoW table 8, row 4 and §1.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by solving the two dot product equations and checking each foot, line equation and exact distance. Compared 26,700 earlier prompts and 5 FP1 bank files. Checked 1,409 activity keys, 5,187 SVG states, 149 Night settings, 65 touch positions and 179 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,797 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FP1 Vectors · 6.10 Mixed examination problems

- Added `/lessons/9231/fp1/mixed-vector-problems` and linked `fp1_vectors_parameters`. Students decide whether a projected point lies inside a panel, test three planes, fit a brace and handle a direction that becomes parallel. The ten Vectors lessons now cover SoW table 8 rows 2–4.
- FP1 SoW table 8, rows 2–4 and §1.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks through symbolic plane equations, angle and area ratios, nearest pairs and exact intersections. Compared 26,730 earlier prompts and 5 FP1 bank files. Checked 1,414 activity keys, 3,549 SVG states, 143 Night settings, 65 touch positions and 173 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,799 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 31 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Continuous random variables · 1.1 Continuous random variables and probability density

- Added `/lessons/9231/fs/probability-density` and linked `stats_crv_density`. Opened Further Probability & Statistics in the public lesson directory with search and a link from the existing statistics reader. Students vary a peak, expose negative density and shade retained regions in five interactive graphs.
- FS SoW table 3, row 2 and §4.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by symbolic integration, including support boundaries, sign tests, competing denominators and independent trials. Compared 26,760 earlier prompts and 5 FS bank files. Checked 1,419 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 148 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,801 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 34 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Continuous random variables · 1.2 Piecewise probability density functions

- Added `/lessons/9231/fs/piecewise-density` and linked `stats_crv_piecewise_pdf`. Students reassign a join, normalise a triangle and plateau, move a peak, trace a gap and restrict a two-sided density. Exercises distinguish a conditional event from independent observations.
- FS SoW table 3, row 2 and §4.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by separate branch integrals, exact continuity equations and independent product calculations. Compared 26,790 earlier prompts and 5 FS bank files. Checked 1,424 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 218 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,803 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Continuous random variables · 1.3 Cumulative distribution functions

- Added `/lessons/9231/fs/cumulative-distribution` and linked `stats_crv_cdf`. Students switch between a shaded probability and its CDF, carry an earlier area across a join, compare a tangent with its ordinate and distinguish a plateau from a forbidden jump.
- FS SoW table 3, rows 2 and 4 and §4.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by symbolic integration, differentiation, one-sided limits, boundary matching and probability differences. Compared 26,820 earlier prompts and 5 FS bank files. Checked 1,429 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 192 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,805 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 42 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Continuous random variables · 1.4 Median, quartiles, percentiles and mode

- Added `/lessons/9231/fs/percentiles-and-mode` and linked `stats_crv_quantiles`. Students invert cumulative levels, change a join, set an upper-tail limit, test both rounding boundaries and compare three centres of a moving triangular density. Widened the last tick gap in the magnified graph after the mobile check and reran its focused tests, build and browser checks.
- FS SoW table 3, row 4 and §4.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by exact inversion, monotone brackets, integration and centroid comparisons. Compared 26,850 earlier prompts and 5 FS bank files. Checked 1,434 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 139 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,807 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Continuous random variables · 1.5 Expectations and variances of functions

- Added `/lessons/9231/fs/expectations-and-variances` and linked `stats_crv_moments`. Students accumulate moments, minimise squared prediction error, reverse a signed scale and integrate across jumps. A root display, reciprocal and payment model check the full output rule.
- FS SoW table 3, row 3 and §4.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by symbolic moment integrals, minimisation, signed weights and independent variance calculations. Compared 26,880 earlier prompts and 5 FS bank files. Checked 1,439 activity keys, 294 SVG states, 89 Night settings, 49 touch positions and 173 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,809 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 39 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Continuous random variables · 1.6 Continuous distributions on infinite intervals

- Added `/lessons/9231/fs/infinite-intervals` and linked `stats_crv_infinite`. Students distinguish a visible tail from its omitted part, check convergence after weighting and move through a finite block into an infinite tail. A two-sided model compares separate limits and reflected probabilities.
- FS SoW table 3, rows 2–4 and §4.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by symbolic improper integration, explicit one-sided limits and numerical quadrature with analytic remainders. Compared 26,910 earlier prompts and 5 FS bank files. Checked 1,444 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 178 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,811 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Continuous random variables · 1.7 Increasing transformations

- Added `/lessons/9231/fs/increasing-transformations` and linked `stats_crv_monotone`. Students map endpoints, invert a cut and match a cumulative level to a shaded output area. The labs connect linear, cubic, square-root and logarithmic scales with the original variable.
- FS SoW table 3, rows 4–5 and §4.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by substituting inverse cuts, differentiating complete CDF branches and integrating the resulting densities. Compared 26,940 earlier prompts and 5 FS bank files. Checked 1,449 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 177 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,813 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 47 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Continuous random variables · 1.8 Decreasing transformations

- Added `/lessons/9231/fs/decreasing-transformations` and linked `stats_crv_decreasing`. Students preserve a high-input tail as a low-output event, check both signs in a new PDF, reverse quartiles and distinguish a positive score from its limiting value at zero.
- FS SoW table 3, rows 4–5 and §4.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by mapping support endpoints, integrating reversed events, differentiating complement rules and checking quantile locations. Compared 26,970 earlier prompts and 5 FS bank files. Checked 1,454 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 168 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,815 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Continuous random variables · 1.9 Transformations of piecewise distributions

- Added `/lessons/9231/fs/piecewise-transformations` and linked `stats_crv_piecewise`. Students transport a breakpoint, reflect a gap and compare both inverse branches of a square or absolute value. A movable interval stops at the shorter end of the support and reveals the change in the output CDF.
- FS SoW table 3, rows 4–5 and §4.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by direct interval intersections, separate branch integration, continuity and differentiation checks. Compared 27,000 earlier prompts and 5 FS bank files. Checked 1,459 activity keys, 294 SVG states, 89 Night settings, 49 touch positions and 196 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,817 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 37 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Continuous random variables · 1.10 Mixed examination problems

- Added `/lessons/9231/fs/mixed-continuous-variables` and linked `stats_crv_mixed`. A calibration problem links a PDF, an allowance and a tariff. Other investigations map a long delay to a reliability score and clip a squared-error event at an asymmetric boundary.
- FS SoW table 3, rows 2–5 and §4.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by exact piecewise integrals, survival limits, inverse events and independent payment and bonus moment checks. Compared 27,030 earlier prompts and 5 FS bank files. Checked 1,464 activity keys, 342 SVG states, 97 Night settings, 57 touch positions and 208 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,819 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Inference using normal and t-distributions · 2.1 Sampling distributions and unbiased estimators

- Added `/lessons/9231/fs/sampling-distributions` and linked `stats_inference_sampling`. The first inference hour revisits the prior knowledge required by the SoW. Students move a reading, enumerate ordered samples, plot the exact binary sample-mean law and compare normal sampling tails. Practice and the separate 9709 queue are unchanged.
- FS SoW table 4, rows 2 and 5 and §4.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by ordered-sample enumeration, exact variance identities, high-precision normal probabilities and comparison with numerical quadrature. Compared 27,060 earlier prompts and 4 FS bank files. Checked 1,469 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 80 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,821 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Inference using normal and t-distributions · 2.2 Hypothesis testing and critical regions

- Added `/lessons/9231/fs/critical-regions` and linked `stats_inference_hypotheses`. Students choose an alternative, standardise a sample result and compare critical regions with observed p-values in three directions. The touch check follows the initial two-sided setting before switching to the upper test.
- FS SoW table 4, rows 2 and 4 and §4.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by high-precision normal probabilities, inverse quantiles and direct area integration. Compared 27,090 earlier prompts and 4 FS bank files. Checked 1,474 activity keys, 297 SVG states, 86 Night settings, 45 touch positions and 73 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,823 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Inference using normal and t-distributions · 2.3 Student’s t-distribution and one-sample tests

- Added `/lessons/9231/fs/one-sample-t-tests` and linked `stats_inference_one_sample`. Students compare the normal and Student tails, locate cumulative table columns, estimate uncertainty from five readings and test for a fall or a change in a mean.
- FS SoW table 4, row 2 and §4.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using exact sample calculations, independent incomplete-beta tail probabilities and numerical quadrature. Compared 27,120 earlier prompts and 4 FS bank files. Checked 1,479 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 59 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,826 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 21 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Inference using normal and t-distributions · 2.4 Pooled estimates of population variance

- Added `/lessons/9231/fs/pooled-variance` and linked `stats_inference_pooling`. Students move one group without changing its internal spread, compare degrees of freedom, undo two reporting conventions and recover a missing variance or group size.
- FS SoW table 4, row 3 and §4.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using exact deviations, independent sample totals and symbolic inversion. Compared 27,150 earlier prompts and 4 FS bank files. Checked 1,484 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 65 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,829 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Inference using normal and t-distributions · 2.5 Independent two-sample t-tests

- Added `/lessons/9231/fs/independent-t-tests` and linked `stats_inference_pooled`. Students keep the claim fixed when reversing a contrast, explore how allocating twelve observations changes precision, and use a pooled t reference to assess differences against several targets.
- FS SoW table 4, rows 3 and 4 and §4.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using exact pooled estimates, variance propagation and independent incomplete-beta probabilities. Compared 27,180 earlier prompts and 4 FS bank files. Checked 1,489 activity keys, 324 SVG states, 87 Night settings, 45 touch positions and 51 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,831 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 24 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Inference using normal and t-distributions · 2.6 Paired t-tests

- Added `/lessons/9231/fs/paired-t-tests` and linked `stats_inference_paired`. Students inspect linked observations, deliberately break the matching to see which statistics change, then reflect a directional test and assess a practical improvement target.
- FS SoW table 4, row 4 and §4.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using paired raw data, product identities, exact variance estimates and independent Student tail calculations with the supplied rounded areas. Compared 27,210 earlier prompts and 4 FS bank files. Checked 1,494 activity keys, 297 SVG states, 86 Night settings, 45 touch positions and 44 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,833 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 25 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Inference using normal and t-distributions · 2.7 Normal tests for differences in means

- Added `/lessons/9231/fs/normal-tests-for-mean-differences` and linked `stats_inference_normal`. Students allocate a fixed number of observations between two populations, test a signed margin and identify which significance levels reject using the planned tail.
- FS SoW table 4, row 4 and §4.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks through variance identities, enumeration of allocations, high-precision normal tails and independent quadrature. Compared 27,240 earlier prompts and 4 FS bank files. Checked 1,499 activity keys, 297 SVG states, 86 Night settings, 45 touch positions and 51 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,835 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 24 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Inference using normal and t-distributions · 2.8 Confidence intervals for one mean

- Added `/lessons/9231/fs/confidence-intervals-for-one-mean` and linked `stats_inference_intervals`. Students reconstruct small-sample t intervals, compare multipliers with controlled changes of size and spread, then count coverage across nine illustrative samples using a fixed population mean.
- FS SoW table 4, row 5 and §4.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using sample totals, quantile checks, central areas and a separate count of intervals covering the mean. Compared 27,270 earlier prompts and 4 FS bank files. Checked 1,504 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 43 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,837 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 32 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Inference using normal and t-distributions · 2.9 Confidence intervals for differences in means

- Added `/lessons/9231/fs/confidence-intervals-for-differences` and linked `stats_inference_differences`. Students reflect interval endpoints, compare independent and matched designs, and assess both a zero gap and a practical improvement of 1.5 units.
- FS SoW table 4, row 7 and §4.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using independent calculations for pooled, normal and paired standard errors, quantiles and checks of reflected limits. Compared 27,300 earlier prompts and 4 FS bank files. Checked 1,509 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 38 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,839 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 25 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Inference using normal and t-distributions · 2.10 Further confidence interval problems

- Added `/lessons/9231/fs/further-interval-problems` and linked `stats_inference_interval_problems`. Students work backwards from displayed limits, replace a multiplier, check the preceding integer in a sample-size calculation and match proposed gaps to two-sided tests.
- FS SoW table 4, rows 5 and 7 and §4.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by reversing exact interval calculations, checking minimum integers and evaluating independent t and normal quantiles. Compared 27,330 earlier prompts and 4 FS bank files. Checked 1,514 activity keys, 297 SVG states, 86 Night settings, 45 touch positions and 41 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,841 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Inference using normal and t-distributions · 2.11 Choosing and evaluating statistical tests

- Added `/lessons/9231/fs/choosing-statistical-tests` and linked `stats_inference_choose_test`. Students compare known and estimated spread, measure the effect of discarding pairing, check both sample sizes and calculate the actual size of a rule that chooses a direction after seeing the sign.
- FS SoW table 4, row 4 and §4.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by reconstructing paired and independent estimates from raw data, integrating rejection regions and checking the planned alternatives. Compared 27,360 earlier prompts and 4 FS bank files. Checked 1,519 activity keys, 297 SVG states, 86 Night settings, 45 touch positions and 26 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,843 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 10 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Inference using normal and t-distributions · 2.12 Mixed examination problems

- Added `/lessons/9231/fs/mixed-inference-problems` and linked `stats_inference_mixed`. Six linked investigations cover small samples, independent batches, repeated measurements, calibration offsets, large surveys and recovery of a missing report. Students distinguish a directional claim from a two-sided comparison.
- FS SoW table 4, rows 2–5 and 7 and §4.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks through exact variance reconstructions, joint summaries, independent t and normal probabilities and reverse interval calculations. Compared 27,390 earlier prompts and 4 FS bank files. Checked 1,524 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 38 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,845 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS χ² tests · 3.1 Introduction to chi-squared tests

- Added `/lessons/9231/fs/introduction-to-chi-squared-tests` and linked `stats_chi2_introduction`. Students compare paired bars, check each contribution in a semantic table and move a statistic through an upper rejection region. Checked eight table views at two widths including Night.
- FS SoW table 5, row 2 and §4.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using exact frequency identities and independent gamma probabilities for all 30 tabulated critical values. Compared 27,420 earlier prompts and 5 FS bank files. Checked 1,529 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 38 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,848 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS χ² tests · 3.2 Combining categories and degrees of freedom

- Added `/lessons/9231/fs/combining-categories` and linked `stats_chi2_pooling`. Students join neighbouring scores and compare the statistic before and after a merge. They vary the number of fitted parameters and detect when no reference row is available.
- FS SoW table 5, row 2 and §4.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with exact fractions, an independent sum of squared counts over expectations and upper-tail probabilities. Compared 27,450 earlier prompts and 5 FS bank files. Checked 1,534 activity keys, 324 SVG states, 87 Night settings, 45 touch positions and 34 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,851 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS χ² tests · 3.3 Goodness of fit for specified discrete distributions

- Added `/lessons/9231/fs/specified-discrete-models` and linked `stats_chi2_specified`. Learners change a stated probability, trace the first success, retain unobserved tail events and join both ends of a four-bit experiment.
- FS SoW table 5, row 2 and §4.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with exact probability masses, complements, rational arithmetic and independent gamma tails. Compared 27,480 earlier prompts and 5 FS bank files. Checked 1,539 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 46 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,854 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 24 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS χ² tests · 3.4 Goodness of fit with estimated parameters

- Added `/lessons/9231/fs/estimated-discrete-models` and linked `stats_chi2_estimated`. Students reconstruct hidden trial counts, fit three families and see why identical expected frequencies can lead to different reference rows. A two-trial model also demonstrates when no test is available.
- FS SoW table 5, row 2 and §4.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with weighted totals, exact binomial and geometric masses, Poisson complements and independent tail checks. Compared 27,510 earlier prompts and 5 FS bank files. Checked 1,544 activity keys, 297 SVG states, 86 Night settings, 45 touch positions and 51 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,856 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 21 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS χ² tests · 3.5 Goodness of fit for continuous distributions

- Added `/lessons/9231/fs/continuous-goodness-of-fit` and linked `stats_chi2_continuous`. Learners compare shaded bands, an unbounded waiting time and two proposed shapes on one support. They identify an impossible observation and repair a small tail without dropping data.
- FS SoW table 5, row 2 and §4.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by symbolic integration, exact cumulative probabilities and independent chi-squared tail comparisons. Compared 27,540 earlier prompts and 5 FS bank files. Checked 1,549 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 55 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,858 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 19 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS χ² tests · 3.6 Testing normal distribution models

- Added `/lessons/9231/fs/normal-goodness-of-fit` and linked `stats_chi2_normal`. Five experiments show the effect of the measurement convention, symmetry, the source of the parameters and the treatment of empty tails on a normal model test.
- FS SoW table 5, row 2 and §4.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using exact summaries, high-precision normal probabilities, numerical quadrature and upper-tail comparisons. Compared 27,570 earlier prompts and 5 FS bank files. Checked 1,554 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 40 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,861 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS χ² tests · 3.7 Contingency tables and independence

- Added `/lessons/9231/fs/contingency-tables` and linked `stats_chi2_contingency`. Students transfer counts while preserving both margins, exchange the variables and assess evidence for association at two levels. The table displays paired observed and expected counts with row and column headers.
- FS SoW table 5, row 4 and §4.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks from independent margin products, exact Pearson sums and numerical upper tails. Compared 27,600 earlier prompts and 5 FS bank files. Checked 1,559 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 43 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,864 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 31 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS χ² tests · 3.8 Combining rows and columns

- Added `/lessons/9231/fs/combining-rows-and-columns` and linked `stats_chi2_merging`. Students combine age rows and rating columns, repair a household table in two stages and compare identical statistics with different reference rows.
- FS SoW table 5, row 4 and §4.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using full row and column sums, independent expectation tables, exact fractions and upper tails. Compared 27,630 earlier prompts and 5 FS bank files. Checked 1,564 activity keys, 297 SVG states, 86 Night settings, 45 touch positions and 43 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,866 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS χ² tests · 3.9 Interpretation and reverse problems

- Added `/lessons/9231/fs/interpretation-and-reverse-problems` and linked `stats_chi2_interpretation`. Students compare conditional failure rates, scale fresh samples, locate both possible counts and bracket the right-tail probability from its critical values.
- FS SoW table 5, rows 2 and 4 and §4.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks from exact marginal proportions, symbolic quadratic identities, every feasible table entry and independent upper-tail calculations. Compared 27,660 earlier prompts and 5 FS bank files. Checked 1,569 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 56 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,868 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS χ² tests · 3.10 Mixed examination problems

- Added `/lessons/9231/fs/mixed-chi-squared-tests` and linked `stats_chi2_mixed`. Students choose which signal claim to test, fit waiting times and measurement models, combine dispatch delays and reverse a sample-size comparison. Practice and interaction checks passed on the unchanged build after a cold navigation timeout.
- FS SoW table 5, rows 2 and 4 and §4.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using exact probabilities, normal integrals, margin products, polynomial identities and independent tail areas. Compared 27,690 earlier prompts and 5 FS bank files. Checked 1,574 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 48 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,870 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Non-parametric tests · 4.1 Understanding non-parametric tests

- Added `/lessons/9231/fs/understanding-non-parametric-tests` and linked `stats_nonparam_introduction`. Students move extremes, compare signs with signed ranks, reverse matched changes and exchange pooled group labels. The experiments preserve the difference between a median change and a change of medians.
- FS SoW table 6, rows 2, 3 and 5 and §4.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by ordering original values, recomputing all paired differences and independently counting ranks. Compared 27,720 earlier prompts and 4 FS bank files. Checked 1,579 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 11 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,873 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Non-parametric tests · 4.2 Single-sample sign tests

- Added `/lessons/9231/fs/single-sample-sign-tests` and linked `stats_nonparam_sign`. Students switch between a point probability, an inclusive tail and a symmetric two-sided test. The size experiment checks the next pair of bars. Night checks cover the widened labels through fourteen signs.
- FS SoW table 6, row 3 and §4.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by enumerating sign patterns, taking exact binomial sums and checking both critical boundaries. Compared 27,750 earlier prompts and 4 FS bank files. Checked 1,584 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 44 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,876 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 16 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Non-parametric tests · 4.3 Paired sign tests and normal approximations

- Added `/lessons/9231/fs/paired-sign-tests` and linked `stats_nonparam_paired_sign`. Students preserve eight pairs, evaluate exact tails and compare corrected and uncorrected decisions. Reversing the paired differences and the alternative mirrors the normal area.
- FS SoW table 6, rows 3 and 5 and §4.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks from the original paired rows, exact binomial sums, normal probabilities and integer rejection bounds. Compared 27,780 earlier prompts and 4 FS bank files. Checked 1,589 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 37 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,878 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Non-parametric tests · 4.4 Single-sample Wilcoxon signed-rank tests

- Added `/lessons/9231/fs/single-sample-signed-rank-tests` and linked `stats_nonparam_signed`. Students order deviations, restore their signs and compare directional and two-sided tests. The lab enumerates rank totals and explains how an unchanged sign count can hide a change in evidence.
- FS SoW table 6, row 3 and §4.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by enumerating independent signs, ranking the original data and checking the attained test size. Compared 27,810 earlier prompts and 4 FS bank files. Checked 1,594 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 28 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,881 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 23 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Non-parametric tests · 4.5 Wilcoxon matched-pairs signed-rank tests

- Added `/lessons/9231/fs/matched-pairs-signed-rank-tests` and linked `stats_nonparam_paired`. Students retain the original rows, reverse subtraction and the claim together and verify that a shared delay cancels. A stricter significance level changes the threshold while the exact probability stays fixed.
- FS SoW table 6, row 5 and §4.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using the original paired measurements, subset enumeration and exact cutoffs at two levels. Compared 27,840 earlier prompts and 4 FS bank files. Checked 1,599 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 27 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,883 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 26 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Non-parametric tests · 4.6 Normal approximations for signed-rank tests

- Added `/lessons/9231/fs/signed-rank-normal-approximation` and linked `stats_nonparam_signed_normal`. Students build the mean and variance from individual ranks, mirror a paired saving and test a higher median at a boundary where a half-step changes the decision.
- FS SoW table 6, rows 3 and 5 and §4.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by summing rank contributions and evaluating high-precision normal probabilities and integer rejection regions. Compared 27,870 earlier prompts and 4 FS bank files. Checked 1,604 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 45 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,886 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Non-parametric tests · 4.7 Wilcoxon rank-sum tests

- Added `/lessons/9231/fs/wilcoxon-rank-sum-tests` and linked `stats_nonparam_rank_sum`. Students track each label, reverse the ranks of the smaller group and compare a one-tail decision with the two-tail result for the same sum. The equal-size comparison keeps the original prediction when switching groups.
- FS SoW table 6, row 5 and §4.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by independently enumerating position subsets and checking table cutoffs and directional reversals. Compared 27,900 earlier prompts and 4 FS bank files. Checked 1,609 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 34 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,889 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 22 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Non-parametric tests · 4.8 Normal approximations for rank-sum tests

- Added `/lessons/9231/fs/normal-rank-sum-tests` and linked `stats_nonparam_rank_normal`. Students move a block of pooled positions, compare neighbouring integer probabilities and follow a claim about the larger group through a reflected lower tail. The rank plot uses four-unit ticks after the Night layout check.
- FS SoW table 6, row 5 and §4.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by calculating the finite-population variance, integrating both tails and locating integer cutoffs. Compared 27,930 earlier prompts and 4 FS bank files. Checked 1,614 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 40 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,892 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Non-parametric tests · 4.9 Comparing and evaluating statistical tests

- Added `/lessons/9231/fs/comparing-statistical-tests` and linked `stats_nonparam_comparison`. Students investigate discordant exact decisions, changes in paired precision, order effects and selection bias. The order model lets them balance a practice effect and see why a larger sample cannot repair the wrong population mix.
- FS SoW table 6, rows 2, 3 and 5 and §4.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks from the signs and rank subsets, corrected sample variance, order averages and expected district weights. Compared 27,960 earlier prompts and 4 FS bank files. Checked 1,619 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 22 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,894 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Non-parametric tests · 4.10 Mixed examination problems

- Added `/lessons/9231/fs/non-parametric-mixed-problems` and linked `stats_nonparam_mixed`. Students distinguish paired effects from independent groups, check exact tails and make continuity-corrected decisions for 25 pairs and two samples of sizes 12 and 36.
- FS SoW table 6, rows 2, 3 and 5 and §4.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by enumerating the three small reference laws and independently deriving the standard scores and probabilities. Compared 27,990 earlier prompts and 4 FS bank files. Checked 1,624 activity keys, 264 SVG states, 84 Night settings, 44 touch positions and 30 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,896 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Probability generating functions · 5.1 Introduction to probability generating functions

- Added `/lessons/9231/fs/probability-generating-functions` and linked `stats_pgf_construct`. Students turn envelope counts into coefficients, test a negative candidate, trace a moved term and reconstruct a law from its parity. The coefficient chart and the function plot include tables in Check values.
- FS SoW table 7, row 2 and §4.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with exact polynomial derivatives, symbolic constraints and independent parity checks. Compared 28,020 earlier prompts and 5 FS bank files. Checked 1,629 activity keys, 258 SVG states, 83 Night settings, 43 touch positions and 83 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,898 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 79 mappings and 22 local table checksums matched.

### 2026-12-29 · 9231 FS Probability generating functions · 5.2 PGFs of standard distributions

- Added `/lessons/9231/fs/standard-distribution-pgfs` and linked `stats_pgf_standard`. Students shift uniform labels, pair binomial successes with failures, change the geometric convention and compare Poisson and binomial PGFs at a common mean.
- FS SoW table 7, row 2 and §4.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by symbolic expansions, limits and independently summing coefficient probabilities. Compared 28,050 earlier prompts and 5 FS bank files. Checked 1,634 activity keys, 234 SVG states, 79 Night settings, 39 touch positions and 83 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,900 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 29 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FS Probability generating functions · 5.3 Recovering probabilities from PGFs

- Added `/lessons/9231/fs/probabilities-from-pgfs` and linked `stats_pgf_coefficients`. Students collect powers after a shift, expand a repeated factor, combine polynomial and exponential terms, separate simple fractions and switch between two parity supports.
- FS SoW table 7, row 2 and §4.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with exact derivatives at zero, partial fractions and direct tail calculations. Compared 28,080 earlier prompts and 5 FS bank files. Checked 1,639 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 107 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,902 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 29 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FS Probability generating functions · 5.4 Expected value, variance and unknown parameters

- Added `/lessons/9231/fs/pgf-mean-and-variance` and linked `stats_pgf_moments`. Students inspect differentiated terms and a waiting-time tangent, compare equal means, reconstruct a three-point count and reject a negative probability.
- FS SoW table 7, rows 2 and 3 and §4.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by symbolic differentiation, direct weighted deviations and independent inverse equations. Compared 28,110 earlier prompts and 5 FS bank files. Checked 1,644 activity keys, 240 SVG states, 80 Night settings, 40 touch positions and 101 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,904 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 63 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FS Probability generating functions · 5.5 Sums of independent random variables

- Added `/lessons/9231/fs/independent-sums` and linked `stats_pgf_sums`. Students test repeated records, trace the pairs behind a convolution, examine binomial and Poisson sums and cancel the first of two independent waiting times.
- FS SoW table 7, row 4 and §4.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using symbolic products, individual coefficients, exact tails and a dependent joint distribution. Compared 28,140 earlier prompts and 5 FS bank files. Checked 1,649 activity keys, 246 SVG states, 81 Night settings, 41 touch positions and 88 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,906 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 67 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FS Probability generating functions · 5.6 Transformations and linear combinations

- Added `/lessons/9231/fs/pgf-transformations` and linked `stats_pgf_transform`. Students move and reflect a score, compare a doubled outcome with independent draws, list routes to a target and move a signed difference onto non-negative powers.
- FS SoW table 7, rows 2 and 4 and §4.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks through symbolic substitutions, Laurent coefficients and direct squared deviations. Compared 28,170 earlier prompts and 5 FS bank files. Checked 1,654 activity keys, 228 SVG states, 78 Night settings, 38 touch positions and 110 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,908 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 63 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FS Probability generating functions · 5.7 Repeated independent observations

- Added `/lessons/9231/fs/repeated-observations` and linked `stats_pgf_copies`. Students locate support gaps, group compositions of a total, fix a final success and reconstruct one draw from the first two coefficients of a cube.
- FS SoW table 7, rows 2, 3 and 4 and §4.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using exact polynomial powers, ordered arrangements, waiting time coefficients and inverse equations. Compared 28,200 earlier prompts and 5 FS bank files. Checked 1,659 activity keys, 234 SVG states, 79 Night settings, 39 touch positions and 73 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,910 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 55 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FS Probability generating functions · 5.8 Unfamiliar distributions and exam modelling

- Added `/lessons/9231/fs/pgf-modelling` and linked `stats_pgf_modelling`. Students write a restart equation, distinguish a cap from a condition, choose between mixture and sum and check a two-scan deadline with the exact distribution.
- FS SoW table 7, rows 2, 3 and 4 and §4.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using restart equations, conditional series, symbolic derivatives and cumulative probabilities. Compared 28,230 earlier prompts and 5 FS bank files. Checked 1,664 activity keys, 234 SVG states, 79 Night settings, 39 touch positions and 102 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,912 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 27 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Proof by induction · 7.1 The principle of mathematical induction

- Added `/lessons/9231/fp1/induction-principle` and linked `fp1_induction_principle`. Students follow a proof from different bases, complete a tiled square, diagnose a repeated addend, test a conjecture that fails and check coverage with a step of two.
- FP1 SoW table 3, row 2 and §1.7. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with symbolic induction steps, explicit boundary checks and enumeration of both progressions. Compared 28,260 earlier prompts and 5 FP1 bank files. Checked 1,669 activity keys, 258 SVG states, 83 Night settings, 43 touch positions and 110 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,914 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Proof by induction · 7.2 Induction for summations

- Added `/lessons/9231/fp1/induction-sums` and linked `fp1_induction_sums`. Students contrast the old and new term, test a missing constant at the base and carry a factor, factorial or denominator through the induction step.
- FP1 SoW table 3, row 2 and §1.7. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with symbolic differences and direct sums of the original summands at successive indices. Compared 28,290 earlier prompts and 5 FP1 bank files. Checked 1,674 activity keys, 228 SVG states, 78 Night settings, 38 touch positions and 123 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,916 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 38 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Proof by induction · 7.3 Induction for divisibility

- Added `/lessons/9231/fp1/induction-divisibility` and linked `fp1_induction_divisibility`. Students inspect successive remainders, repair a polynomial step, eliminate either exponential factor and test a false base with a correct increment.
- FP1 SoW table 3, row 2 and §1.7. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with symbolic factorisation, independent evaluation of both subtractions and direct checks of integer quotients. Compared 28,320 earlier prompts and 5 FP1 bank files. Checked 1,679 activity keys, 246 SVG states, 81 Night settings, 41 touch positions and 115 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,918 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 34 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Proof by induction · 7.4 Induction for recurrence relations

- Added `/lessons/9231/fp1/induction-recurrences` and linked `fp1_induction_recurrences`. Students use a fixed point, follow a signed deviation, clear a rational denominator and test what changes when a second initial value changes.
- FP1 SoW table 3, row 2 and §1.7. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with symbolic transitions, both initial conditions and direct sequence generation. Compared 28,350 earlier prompts and 5 FP1 bank files. Checked 1,684 activity keys, 252 SVG states, 82 Night settings, 42 touch positions and 124 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,920 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 43 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Proof by induction · 7.5 Bounds and monotonicity of sequences

- Added `/lessons/9231/fp1/induction-bounds` and linked `fp1_induction_bounds`. Students vary the initial side of a fixed point, check rational gaps, explore bounded oscillation and separate an inductive estimate from the actual exponential value.
- FP1 SoW table 3, row 2 and §1.7. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with exact iteration, symbolic factorisation and interval checks for strict signs. Compared 28,380 earlier prompts and 5 FP1 bank files. Checked 1,689 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 108 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,922 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Proof by induction · 7.6 Induction for matrix powers

- Added `/lessons/9231/fp1/induction-matrix-powers` and linked `fp1_induction_matrices`. Five interactive products highlight the row, column and result. Learners prove powers for two triangular patterns and a scalar multiple, then investigate when changing the order changes the answer.
- FP1 SoW table 3, row 2 and §1.7. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using independent symbolic matrix identities, base cases and exact products. Compared 28,410 earlier prompts and 5 FP1 bank files. Checked 1,694 activity keys, 240 SVG states, 80 Night settings, 40 touch positions and 117 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,924 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 34 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Proof by induction · 7.7 Induction for higher derivatives

- Added `/lessons/9231/fp1/induction-derivatives` and linked `fp1_induction_derivatives`. Learners separate a chain factor from a factorial, turn a trigonometric phase wheel and diagnose a missing product term. The final investigation matches each index change to its derivative order.
- FP1 SoW table 3, row 2 and §1.7. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by symbolic differentiation of the identities and independent substitution at specific orders. Compared 28,440 earlier prompts and 5 FP1 bank files. Checked 1,699 activity keys, 252 SVG states, 82 Night settings, 42 touch positions and 118 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,926 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 34 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Proof by induction · 7.8 Conjectures and mixed examination problems

- Added `/lessons/9231/fp1/induction-mixed` and linked `fp1_induction_mixed`. A false polynomial correction survives the first three checks. Five experiments ask students to find the failure, preserve a remainder, explain a matrix sign, update polynomial coefficients and infer monotonicity from a proven bound.
- FP1 SoW table 3, row 2 and §1.7. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with finite differences, modular arithmetic, symbolic matrix products, derivatives and rational interval checks. Compared 28,470 earlier prompts and 5 FP1 bank files. Checked 1,704 activity keys, 258 SVG states, 83 Night settings, 43 touch positions and 134 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,928 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Summation of series · 3.1 Standard summation formulae

- Added `/lessons/9231/fp1/standard-summation-formulae` and linked `fp1_series_power_sums`. Students identify a running index, add signed contributions after expanding a cubic, and recover a coefficient from a total. Removing an outer layer from a square shows why its area is a sum of cubes.
- FP1 SoW table 4, row 2 and §1.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with symbolic summation, direct finite addition and exact coefficient recovery. Compared 28,500 earlier prompts and 4 FP1 bank files. Checked 1,709 activity keys, 246 SVG states, 81 Night settings, 41 touch positions and 93 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,930 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 22 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Summation of series · 3.2 Recognising patterns in series

- Added `/lessons/9231/fp1/summation-patterns` and linked `fp1_series_patterns`. Interactive rows preserve the original signs while pairing cubes and grouping squares. Comparing removed entries with reversed signs explains when to subtract one or two copies of a subsequence.
- FP1 SoW table 4, row 2 and §1.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by expanding polynomial terms and independently adding every signed group and its omitted entries. Compared 28,530 earlier prompts and 4 FP1 bank files. Checked 1,714 activity keys, 204 SVG states, 74 Night settings, 34 touch positions and 86 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,932 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 8 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Summation of series · 3.3 Summations with different limits

- Added `/lessons/9231/fp1/summation-limits` and linked `fp1_series_finite_sums`. Moving an endpoint reveals which terms are removed. Students compare two prefixes with a direct total and test a proposed change of index against every original term.
- FP1 SoW table 4, row 2 and §1.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by independent summation across fixed and moving endpoints, including equal limits, negative indices and a translated index. Compared 28,560 earlier prompts and 4 FP1 bank files. Checked 1,719 activity keys, 234 SVG states, 79 Night settings, 39 touch positions and 116 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,934 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 30 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Summation of series · 3.4 Method of differences

- Added `/lessons/9231/fp1/method-of-differences` and linked `fp1_series_differences`. Aligned fraction rows show cancellations across shifts of one, two and three. Learners test a missing scale factor and distinguish the index shift from the difference between denominators.
- FP1 SoW table 4, row 3 and §1.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with symbolic partial fractions, exact finite differences and direct addition at every short range. Compared 28,590 earlier prompts and 4 FP1 bank files. Checked 1,724 activity keys, 192 SVG states, 72 Night settings, 32 touch positions and 97 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,936 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 48 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Summation of series · 3.5 More advanced method of differences

- Added `/lessons/9231/fp1/advanced-method-of-differences` and linked `fp1_series_advanced_differences`. Five experiments align products with shared factors, add signed numerators by denominator and expose a conjugate difference. Students derive the partial fractions and use the surviving terms to check each finite sum.
- FP1 SoW table 4, row 3 and §1.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by recombination of rational identities, exact summation of boundary terms and radical simplification. Compared 28,620 earlier prompts and 4 FP1 bank files. Checked 1,729 activity keys, 180 SVG states, 70 Night settings, 30 touch positions and 103 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,938 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 8 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Summation of series · 3.6 Convergence and remainders

- Added `/lessons/9231/fp1/series-convergence` and linked `fp1_series_convergence`. Students contrast shrinking terms with growing totals and split an exact tail into two parts. A sign switch separates overshoot from absolute error, and an equality switch tests minimality at a strict threshold.
- FP1 SoW table 4, row 4 and §1.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using exact symbolic limits, direct sums, signed remainders and independent least-index searches. Compared 28,650 earlier prompts and 4 FP1 bank files. Checked 1,734 activity keys, 264 SVG states, 84 Night settings, 44 touch positions and 104 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,940 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 37 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Summation of series · 3.7 Mixed examination problems

- Added `/lessons/9231/fp1/summation-mixed` and linked `fp1_series_mixed`. Students reuse a proved sum, recover an unknown numerator from an infinite series and justify an error threshold after changing the starting index. A mobile regression checks all twelve labels on the densest range chart.
- FP1 SoW table 4, rows 2–4 and §1.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using polynomial identities, exact prefix differences, symbolic limits and a direct search for the first qualifying index. Compared 28,680 earlier prompts and 4 FP1 bank files. Checked 1,739 activity keys, 288 SVG states, 88 Night settings, 48 touch positions and 103 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,942 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 9 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Roots of polynomial equations · 1.1 Quadratic equations

- Added `/lessons/9231/fp1/quadratic-roots` and linked `fp1_roots_coefficients`. A movable graph identifies distinct and repeated roots, while four further experiments isolate normalisation, midpoint, ratio and complex conjugacy. Learners reconstruct equations and solve for unknown coefficients.
- FP1 SoW table 5, row 2 and §1.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with exact polynomial expansion, independent roots, discriminants and parameter elimination. Compared 28,710 earlier prompts and 4 FP1 bank files. Checked 1,744 activity keys, 240 SVG states, 80 Night settings, 40 touch positions and 108 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,944 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 53 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Roots of polynomial equations · 1.2 Cubic and quartic equations

- Added `/lessons/9231/fp1/cubic-quartic-roots` and linked `fp1_roots_cubic_quartic`. The six pair selections and four triple selections can be inspected even when two root values coincide. Graphs connect the comparison of coefficients to missing powers and roots of higher multiplicity.
- FP1 SoW table 5, row 2 and §1.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with direct polynomial expansion, all combinations of roots and derivative tests for multiplicity. Compared 28,740 earlier prompts and 4 FP1 bank files. Checked 1,749 activity keys, 228 SVG states, 78 Night settings, 38 touch positions and 91 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,946 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 8 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Roots of polynomial equations · 1.3 Symmetric functions of roots

- Added `/lessons/9231/fp1/symmetric-functions` and linked `fp1_roots_symmetric_sums`. The six permutations test symmetry, bars isolate the mixed contributions in squares and cubes, and a grid distinguishes the six ordered ratios from its three diagonal entries. The reciprocal model checks for a zero denominator.
- FP1 SoW table 5, row 2 and §1.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by exact expansion, independent evaluation on the roots and enumeration of all ordered ratios. Compared 28,770 earlier prompts and 4 FP1 bank files. Checked 1,754 activity keys, 276 SVG states, 86 Night settings, 46 touch positions and 100 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,948 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 65 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Roots of polynomial equations · 1.4 Power sums and recurrence relations

- Added `/lessons/9231/fp1/power-sums-recurrences` and linked `fp1_roots_power_sums`. Students choose a multiplier, count the constant at each root, follow even and odd subsequences, check negative powers and handle non-monic equations.
- FP1 SoW table 5, row 2 and §1.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by evaluating powers of the exact roots with multiplicity and substituting them back into each recurrence. Compared 28,800 earlier prompts and 4 FP1 bank files. Checked 1,759 activity keys, 204 SVG states, 74 Night settings, 34 touch positions and 127 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,950 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 8 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Roots of polynomial equations · 1.5 Linear transformations of roots

- Added `/lessons/9231/fp1/linear-root-transformations` and linked `fp1_roots_transformations`. Students track individual images, diagnose a reversed translation, scale coefficients, centre a cubic and test the order of two operations. The new arrow diagram orders the output values and retains each input position.
- FP1 SoW table 5, row 3 and §1.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by exact polynomial substitution and independent root, sum and product checks. Compared 28,830 earlier prompts and 4 FP1 bank files. Checked 1,764 activity keys, 204 SVG states, 74 Night settings, 34 touch positions and 118 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,953 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 126 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Roots of polynomial equations · 1.6 Reciprocal and fractional transformations

- Added `/lessons/9231/fp1/reciprocal-fractional-roots` and linked `fp1_roots_fractional_transformations`. Students reverse full coefficient lists, follow shifted reciprocals, detect constant fractions, explain degree loss and check the inverse restriction.
- FP1 SoW table 5, row 3 and §1.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by symbolic denominator clearing, factorisation and direct substitution at every excluded value. Compared 28,860 earlier prompts and 4 FP1 bank files. Checked 1,769 activity keys, 204 SVG states, 74 Night settings, 34 touch positions and 129 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,956 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 8 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Roots of polynomial equations · 1.7 Squares and cubes of roots

- Added `/lessons/9231/fp1/squares-cubes-roots` and linked `fp1_roots_powers_transformations`. Students follow both copies of a repeated image, compare even and odd parts, inspect double intercepts and verify higher powers by two routes.
- FP1 SoW table 5, rows 2 and 3 and §1.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by exact elimination, reflected products and power-sum recurrences. Compared 28,890 earlier prompts and 4 FP1 bank files. Checked 1,774 activity keys, 174 SVG states, 69 Night settings, 29 touch positions and 106 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,959 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 8 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Roots of polynomial equations · 1.8 Mixed examination problems

- Added `/lessons/9231/fp1/mixed-polynomial-roots` and linked `fp1_roots_mixed`. Students recover a cubic from a progression, omit one root to form pairs, evaluate shifted reciprocal sums and test composite maps and parameter restrictions.
- FP1 SoW table 5, rows 2 and 3 and §1.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by independent factorisation, derivative ratios, resultants and coefficient comparisons. Compared 28,920 earlier prompts and 4 FP1 bank files. Checked 1,779 activity keys, 198 SVG states, 73 Night settings, 33 touch positions and 125 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,962 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 76 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Rational functions and graphs · 2.1 Introduction to rational functions

- Added `/lessons/9231/fp1/rational-functions-introduction` and linked `fp1_rational_introduction`. A shared scaled plot draws each branch separately. Students test original exclusions, move a common factor, track marked intercepts and compare values on opposite sides of a pole.
- FP1 SoW table 6, row 2 and §1.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by solving for permitted real zeros, factoring before cancellation and comparing exact one-sided limits. Compared 28,950 earlier prompts and 6 FP1 bank files. Checked 1,784 activity keys, 210 SVG states, 75 Night settings, 35 touch positions and 93 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,965 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Rational functions and graphs · 2.2 Polynomial division and asymptotes

- Added `/lessons/9231/fp1/rational-division-asymptotes` and linked `fp1_rational_division`. Students reconstruct a numerator, test when a curve can cross its horizontal asymptote and compare signed distances on the two ends. Graph tests keep both branches in view as the remainder changes.
- FP1 SoW table 6, row 2 and §1.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by reconstructing numerators and verifying both limiting differences and the signs on each interval. Compared 28,980 earlier prompts and 6 FP1 bank files. Checked 1,789 activity keys, 204 SVG states, 74 Night settings, 34 touch positions and 117 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,967 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Rational functions and graphs · 2.3 Curves with linear denominators

- Added `/lessons/9231/fp1/curves-linear-denominators` and linked `fp1_rational_asymptotes`. Students position a tangent, identify local extrema on separate branches, prove a strict gradient bound and test when translating a curve produces tangency to the axis.
- FP1 SoW table 6, row 2 and §1.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by symbolic differentiation, exact sign and intercept checks and numerical tangents at every permitted probe. Compared 29,010 earlier prompts and 6 FP1 bank files. Checked 1,794 activity keys, 228 SVG states, 78 Night settings, 38 touch positions and 90 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,969 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 46 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Rational functions and graphs · 2.4 Curves with quadratic denominators

- Added `/lessons/9231/fp1/curves-quadratic-denominators` and linked `fp1_rational_quadratic`. Students merge poles, test a central turn against a crossing, cancel a repeated factor, move smooth extrema and distinguish a true crossing from an excluded input.
- FP1 SoW table 6, row 2 and §1.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by exact discriminants, quotient-rule derivatives, two-sided limits and classifications of each stationary point. Compared 29,040 earlier prompts and 6 FP1 bank files. Checked 1,799 activity keys, 186 SVG states, 71 Night settings, 31 touch positions and 84 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,971 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Rational functions and graphs · 2.5 Finding the range of a function

- Added `/lessons/9231/fp1/rational-function-range` and linked `fp1_rational_ranges`. Students move horizontal lines through contact points, solve the exceptional linear case, reject excluded inputs and compare attained endpoints with limiting levels. A shared solver retains each original denominator restriction.
- FP1 SoW table 6, row 2 and §1.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by independent discriminant calculations, direct level solving, exact limits and stationary values. Compared 29,070 earlier prompts and 6 FP1 bank files. Checked 1,804 activity keys, 246 SVG states, 81 Night settings, 41 touch positions and 78 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,974 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 36 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Rational functions and graphs · 2.6 Using graphs to solve equations and inequalities

- Added `/lessons/9231/fp1/rational-graph-solving` and linked `fp1_rational_graph_solving`. Students intersect a moving line and identify the intervals that satisfy an inequality. Open and closed endpoints on the new number line separate strict inequalities, isolated solutions and holes.
- FP1 SoW table 6, rows 2 and 3 and §1.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by exact equation solving, symbolic inequalities and direct substitution across the interval bands. Compared 29,100 earlier prompts and 6 FP1 bank files. Checked 1,809 activity keys, 246 SVG states, 81 Night settings, 41 touch positions and 119 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,976 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Rational functions and graphs · 2.7 Reciprocal graphs

- Added `/lessons/9231/fp1/rational-reciprocal-graphs` and linked `fp1_rational_relationships`. Students transfer points to the reciprocal and check shared heights, directions at poles, open circles, changes of slope and a sloping asymptote.
- FP1 SoW table 6, row 3 and §1.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by solving both fixed-height equations, differentiating and calculating limits on each side. Compared 29,130 earlier prompts and 6 FP1 bank files. Checked 1,814 activity keys, 294 SVG states, 89 Night settings, 49 touch positions and 119 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,978 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 50 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Rational functions and graphs · 2.8 Modulus graphs

- Added `/lessons/9231/fp1/rational-modulus-graphs` and linked `fp1_rational_modulus`. Students switch where the modulus acts and compare zeros, corners, turning points and asymptotes. A cancelled factor reveals how two exclusions can come from one missing point.
- FP1 SoW table 6, row 3 and §1.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by testing both piecewise definitions, taking one-sided derivatives and solving both signs with the domain restored. Compared 29,160 earlier prompts and 6 FP1 bank files. Checked 1,819 activity keys, 282 SVG states, 87 Night settings, 47 touch positions and 98 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,980 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 46 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Rational functions and graphs · 2.9 Curves of the form y²=f(x)

- Added `/lessons/9231/fp1/rational-squared-curves` and linked `fp1_rational_squared`. Students inspect vertical lines, follow both roots to a shared endpoint, identify one-sided poles and put back two missing heights at a cancelled input.
- FP1 SoW table 6, row 3 and §1.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by solving the real sign conditions, finding each slice and checking the branch derivatives and one-sided limits. Compared 29,190 earlier prompts and 6 FP1 bank files. Checked 1,824 activity keys, 282 SVG states, 87 Night settings, 47 touch positions and 107 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,982 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Rational functions and graphs · 2.10 Mixed examination problems

- Added `/lessons/9231/fp1/rational-mixed-problems` and linked `fp1_rational_parameters`. Students recover a curve from its intercept and asymptote, move a level through a tangency and compare both modulus rules. A final sign chart retains the gap at a pole. After the native suite, a formula formatting correction passed five targeted tests and a fresh build and browser run.
- FP1 SoW table 6, rows 2 and 3 and §1.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by polynomial division, discriminants, one-sided sign checks and substitution into the original domains. Compared 29,220 earlier prompts and 6 FP1 bank files. Checked 1,829 activity keys, 204 SVG states, 74 Night settings, 34 touch positions and 116 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,984 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 52 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Polar coordinates · 5.1 The polar coordinate system

- Added `/lessons/9231/fp1/polar-coordinate-system` and linked `fp1_polar_coordinates`. An equal-scale polar grid lets students rotate a radius through the quadrants, inspect projections, switch angle intervals and compare opposite rays. At zero radius the directional arrow disappears.
- FP1 SoW table 7, row 2 and §1.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by exact trigonometric projection, independent quadrant checks, rotations and distances. Compared 29,250 earlier prompts and 5 FP1 bank files. Checked 1,834 activity keys, 450 SVG states, 115 Night settings, 75 touch positions and 120 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,987 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 46 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Polar coordinates · 5.2 Polar and Cartesian equations

- Added `/lessons/9231/fp1/polar-cartesian-equations` and linked `fp1_polar_equations`. Students switch projections, recover a circle from its moving radius and check both branches of two hyperbolas. A restricted arc shows which Cartesian points to omit.
- FP1 SoW table 7, row 2 and §1.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by exact substitution, square completion, double-angle identities and endpoint checks. Compared 29,280 earlier prompts and 5 FP1 bank files. Checked 1,839 activity keys, 288 SVG states, 88 Night settings, 48 touch positions and 147 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,989 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 8 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Polar coordinates · 5.3 Sketching polar curves

- Added `/lessons/9231/fp1/sketching-polar-curves` and linked `fp1_polar_sketches`. A growing spiral distinguishes open and closed endpoints. Students mirror a ray, restrict a curve to non-negative radii and follow an unbounded branch towards a fixed height.
- FP1 SoW table 7, row 3 and §1.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by exact ray tables, interval and derivative checks, symmetry tests and Cartesian limits. Compared 29,310 earlier prompts and 5 FP1 bank files. Checked 1,844 activity keys, 348 SVG states, 98 Night settings, 58 touch positions and 139 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,991 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 46 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Polar coordinates · 5.4 Circles, cardioids and petals

- Added `/lessons/9231/fp1/polar-circles-cardioids-petals` and linked `fp1_polar_families`. Moving a diameter distinguishes two circles of equal size. Students change a constant across the cusp threshold and compare the positive sectors of a sine curve with the extra petals from an absolute value.
- FP1 SoW table 7, row 3 and §1.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by completing squares, rotating and reflecting exact points, checking zeros and counting positive trigonometric intervals. Compared 29,340 earlier prompts and 5 FP1 bank files. Checked 1,849 activity keys, 240 SVG states, 80 Night settings, 40 touch positions and 116 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,993 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Polar coordinates · 5.5 Distances and tangents

- Added `/lessons/9231/fp1/polar-distances-tangents` and linked `fp1_polar_extrema`. Students compare signed height with distance, check a boundary maximum, follow a limiting chord at a cusp and move a tangent and normal. The petal experiment marks three distinct extremal directions.
- FP1 SoW table 7, row 3 and §1.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by differentiating both Cartesian components and testing endpoints, critical angles and limiting chords. Compared 29,370 earlier prompts and 5 FP1 bank files. Checked 1,854 activity keys, 294 SVG states, 89 Night settings, 49 touch positions and 141 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,995 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 50 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Polar coordinates · 5.6 Intersections of polar curves

- Added `/lessons/9231/fp1/polar-intersections` and linked `fp1_polar_intersections`. Students align two angular intervals and check the pole separately. A moving secant and an expanding circle distinguish contacts from crossings.
- FP1 SoW table 7, row 3 and §1.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by solving admissible radial equations, checking the pole separately and verifying chords in Cartesian form. Compared 29,400 earlier prompts and 5 FP1 bank files. Checked 1,859 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 139 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,997 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 50 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Polar coordinates · 5.7 Area of a polar sector

- Added `/lessons/9231/fp1/polar-sector-area` and linked `fp1_polar_areas`. Students refine an estimate on a spiral, check a disc, select non-negative petal intervals and reflect a cardioid. The shaded polygons are checked against independent numerical integrals.
- FP1 SoW table 7, row 4 and §1.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by integrating the squared radii and checking the sector limits and midpoint shortfalls. Compared 29,430 earlier prompts and 5 FP1 bank files. Checked 1,864 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 132 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 1,999 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 48 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Polar coordinates · 5.8 Areas between polar curves

- Added `/lessons/9231/fp1/polar-between-curves` and linked `fp1_polar_between`. Interactive shading follows a ring, crescent, lens, circular segment and two cardioids. The union and overlap share a boundary switch. Each SVG was compared with numerical integration on 2,400 rays.
- FP1 SoW table 7, rows 3 and 4 and §1.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by solving for crossings, splitting the radial integrals and checking the lens and straight cut as circular segments. Compared 29,460 earlier prompts and 5 FP1 bank files. Checked 1,869 activity keys, 264 SVG states, 84 Night settings, 44 touch positions and 152 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,001 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Polar coordinates · 5.9 Advanced area problems

- Added `/lessons/9231/fp1/polar-area-conditions` and linked `fp1_polar_advanced_areas`. Students move a bisecting ray, recover a positive scale and evaluate areas by parts, substitution and partial fractions. The drawings track the transformed limits and compare exact targets.
- FP1 SoW table 7, row 4 and §1.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by solving the area equations on their domains, verifying primitives and evaluating the transformed definite integrals. Compared 29,490 earlier prompts and 5 FP1 bank files. Checked 1,874 activity keys, 252 SVG states, 82 Night settings, 42 touch positions and 162 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,003 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Polar coordinates · 5.10 Mixed examination problems

- Added `/lessons/9231/fp1/polar-mixed-problems` and linked `fp1_polar_mixed`. Five multi-part investigations connect an oblique circle, competing extrema, a double loop, an ellipse and two strips with matching radial widths. Each retains the original domain through the change of coordinates.
- FP1 SoW table 7, rows 2, 3 and 4 and §1.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using Cartesian checks, polar derivatives and signed integrals with restricted angular bounds. Compared 29,520 earlier prompts and 5 FP1 bank files. Checked 1,879 activity keys, 210 SVG states, 75 Night settings, 35 touch positions and 138 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,005 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Matrices · 4.1 Matrix operations

- Added `/lessons/9231/fp1/matrix-operations` and linked `fp1_matrices_operations`. A responsive matrix display highlights matching entries and the row and column of each product. Students compare orders, switch signs, reverse factors and test short cycles with up to three rows and columns.
- FP1 SoW table 9, row 2 and §1.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with direct rectangular products, equality checks and independent matrix powers. Compared 29,550 earlier prompts and 5 FP1 bank files. Checked 1,884 activity keys, 174 SVG states, 69 Night settings, 29 touch positions and 168 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,008 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 47 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Matrices · 4.2 Determinants and singularity

- Added `/lessons/9231/fp1/determinants-singularity` and linked `fp1_matrices_determinants`. Students delete rows and columns, transpose an array, choose a short expansion and track how row changes affect a determinant. Two parameter families contrast real singular values with a positive minimum.
- FP1 SoW table 9, row 3 and §1.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by comparing signed expansions with direct determinants and solving the resulting parameter equations. Compared 29,580 earlier prompts and 5 FP1 bank files. Checked 1,889 activity keys, 216 SVG states, 76 Night settings, 36 touch positions and 100 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,011 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 44 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Matrices · 4.3 Inverse matrices

- Added `/lessons/9231/fp1/inverse-matrices` and linked `fp1_matrices_inverses`. Students transpose cofactors, test a singular parameter and step through both halves of a row reduction. Deliberate sign and row-operation errors can be toggled to see precisely where a product fails.
- FP1 SoW table 9, row 3 and §1.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks through exact inverse products in both orders, symbolic parameter solves and a complete row reduction. Compared 29,610 earlier prompts and 5 FP1 bank files. Checked 1,894 activity keys, 234 SVG states, 79 Night settings, 39 touch positions and 140 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,014 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 51 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Matrices · 4.4 Matrix algebra and equations

- Added `/lessons/9231/fp1/matrix-equations` and linked `fp1_matrices_equations`. Students swap multiplication sides, check inverse products, recover a target by substitution and construct a counterexample to cancelling a singular factor.
- FP1 SoW table 9, rows 2 and 3 and §1.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using both multiplication orders, independent substitutions and polynomial reductions. Compared 29,640 earlier prompts and 5 FP1 bank files. Checked 1,899 activity keys, 180 SVG states, 70 Night settings, 30 touch positions and 167 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,016 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Matrices · 4.5 Rotations and reflections

- Added `/lessons/9231/fp1/rotations-reflections` and linked `fp1_matrices_plane_maps`. Five equal-scale plane models track original squares, image circles and the corresponding triangle. Students turn a mirror line, distinguish directed angles and identify which maps reverse orientation.
- FP1 SoW table 9, row 4 and §1.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using independent rotation matrices, projections on mirror directions, perpendicular bisectors and signed triangle areas. Compared 29,670 earlier prompts and 5 FP1 bank files. Checked 1,904 activity keys, 210 SVG states, 75 Night settings, 35 touch positions and 135 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,018 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 53 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Matrices · 4.6 Enlargements, stretches and shears

- Added `/lessons/9231/fp1/stretches-shears` and linked `fp1_matrices_stretches_shears`. Students vary the scale or shear and compare displacements, fixed axes, signed determinants and triangle areas. A zero determinant shows the transition to a collapsed image.
- FP1 SoW table 9, row 4 and §1.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using unit images, displacement ratios, determinants and both signs of area equations. Compared 29,700 earlier prompts and 5 FP1 bank files. Checked 1,909 activity keys, 222 SVG states, 77 Night settings, 37 touch positions and 105 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,020 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Matrices · 4.7 Combined and inverse transformations

- Added `/lessons/9231/fp1/combined-inverse-transformations` and linked `fp1_matrices_composition`. Students reverse successive actions, turn two mirrors, distinguish independent data from dependent data and recover vertices and areas from a given image.
- FP1 SoW table 9, rows 3 and 4 and §1.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by applying the component maps separately and checking both basis reconstruction and inverse area factors. Compared 29,730 earlier prompts and 5 FP1 bank files. Checked 1,914 activity keys, 162 SVG states, 67 Night settings, 27 touch positions and 146 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,022 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 7 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Matrices · 4.8 Invariant points

- Added `/lessons/9231/fp1/invariant-points` and linked `fp1_matrices_fixed_points`. Students test both coordinate changes, compare dependent and independent equations and use two probe points to recover the fixed lines at exceptional parameter values.
- FP1 SoW table 9, row 5 and §1.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by solving both fixed-point equations and independently checking ranks, determinants and line images. Compared 29,760 earlier prompts and 5 FP1 bank files. Checked 1,919 activity keys, 198 SVG states, 73 Night settings, 33 touch positions and 127 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,024 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 7 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Matrices · 4.9 Invariant lines

- Added `/lessons/9231/fp1/invariant-lines` and linked `fp1_matrices_invariants`. Students follow a point and a direction, include vertical lines, reject point images and check which intercepts survive. The diagram clips both infinite lines and removes the image line on collapse.
- FP1 SoW table 9, row 5 and §1.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by solving direction and offset equations, checking image coverage and independently computing the transformed points. Compared 29,790 earlier prompts and 5 FP1 bank files. Checked 1,924 activity keys, 150 SVG states, 65 Night settings, 25 touch positions and 155 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,026 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 56 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP1 Matrices · 4.10 Mixed examination problems

- Added `/lessons/9231/fp1/matrix-mixed-problems` and linked `fp1_matrices_mixed`. Five investigations trace a rectangular product, construct an inverse from a polynomial, exchange a shear and reflection, identify collapse and fit an invariant family.
- FP1 SoW table 9, rows 2–5 and §1.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using symbolic products, concrete order-three witnesses, transformed directions and both signed area equations. Compared 29,820 earlier prompts and 5 FP1 bank files. Checked 1,929 activity keys, 150 SVG states, 65 Night settings, 25 touch positions and 153 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,028 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 8 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP2 Hyperbolic functions · 1.1 Exponential definitions and exact values

- Added `/lessons/9231/fp2/exponential-definitions` and linked `fp2_hyperbolic_exponential`. Linked the FP2 book and its search result at both viewport sizes. Five graphs connect a reciprocal exponential pair to all six functions, exclusions at zero and the ratio giving a squared exponential.
- FP2 SoW table 3, row 2 and §2.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using independent exponential rewrites, exact rational arithmetic and positive-root checks. Compared 29,850 earlier prompts and 5 FP2 bank files. Checked 1,934 activity keys, 246 SVG states, 81 Night settings, 41 touch positions and 127 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,030 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 38 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP2 Hyperbolic functions · 1.2 Graphs, symmetry and transformations

- Added `/lessons/9231/fp2/hyperbolic-graphs` and linked `fp2_hyperbolic_graphs`. The six curves expose opposite inputs, open and closed range boundaries, folds, reflected extrema and actual points of intersection at a moving level.
- FP2 SoW table 3, row 2 and §2.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using one-sided limits, stationary points and counts of positive exponential roots. Compared 29,880 earlier prompts and 5 FP2 bank files. Checked 1,939 activity keys, 228 SVG states, 78 Night settings, 38 touch positions and 108 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,032 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 38 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP2 Hyperbolic functions · 1.3 Fundamental identities and Osborne’s rule

- Added `/lessons/9231/fp2/hyperbolic-identities` and linked `fp2_hyperbolic_identities`. Five experiments compare sums and differences, preserve a missing input, select a point on the right-hand hyperbola and distinguish an identity from a single numerical match.
- FP2 SoW table 3, row 3 and §2.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by exact exponential substitution, both signed branches, positive-root counts and symbolic identity checks. Compared 29,910 earlier prompts and 5 FP2 bank files. Checked 1,944 activity keys, 246 SVG states, 81 Night settings, 41 touch positions and 133 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,034 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 42 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP2 Hyperbolic functions · 1.4 Addition, double-angle and related identities

- Added `/lessons/9231/fp2/hyperbolic-addition` and linked `fp2_hyperbolic_addition`. Five experiments compare addition with subtraction, track the denominator of the tanh quotient and reconstruct double and triple arguments from the original function.
- FP2 SoW table 3, row 3 and §2.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using symbolic exponential expansions, cleared rational identities, exact logarithmic inputs and signed root checks. Compared 29,940 earlier prompts and 5 FP2 bank files. Checked 1,949 activity keys, 198 SVG states, 73 Night settings, 33 touch positions and 138 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,036 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP2 Hyperbolic functions · 1.5 Solving hyperbolic equations

- Added `/lessons/9231/fp2/hyperbolic-equations` and linked `fp2_hyperbolic_equations`. Five linked experiments separate positive polynomial roots from inadmissible candidates and show how tangent levels, repeated factors, open endpoints and reciprocal exclusions affect the number of arguments.
- FP2 SoW table 3, rows 2 and 3 and §2.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with independent positive exponential roots, substitution into each original expression and domain checks. Compared 29,970 earlier prompts and 5 FP2 bank files. Checked 1,954 activity keys, 186 SVG states, 71 Night settings, 31 touch positions and 157 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,038 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP2 Hyperbolic functions · 1.6 Inverse functions and principal branches

- Added `/lessons/9231/fp2/inverse-hyperbolic-functions` and linked `fp2_hyperbolic_inverse`. A square grid exchanges every sampled coordinate pair, with gaps kept between branches. Students compare six inverse domains, undo input scalings and test the absolute value returned by inverse cosh.
- FP2 SoW table 3, rows 2 and 4 and §2.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using forward evaluations, principal inverse domains, signed composition checks and exact boundary solutions. Compared 30,000 earlier prompts and 5 FP2 bank files. Checked 1,959 activity keys, 294 SVG states, 89 Night settings, 49 touch positions and 121 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,040 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 42 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP2 Hyperbolic functions · 1.7 Deriving logarithmic forms

- Added `/lessons/9231/fp2/inverse-hyperbolic-logarithms` and linked `fp2_hyperbolic_logarithms`. Five investigations test the sign of exponential roots, select a principal logarithm, expose the half factor for inverse tanh and verify a proposed output before reversing it.
- FP2 SoW table 3, row 4 and §2.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by symbolic rationalisation, forward substitution and checks of both branches and boundary signs. Compared 30,030 earlier prompts and 5 FP2 bank files. Checked 1,964 activity keys, 222 SVG states, 77 Night settings, 37 touch positions and 139 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,042 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 34 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP2 Hyperbolic functions · 1.8 Inverse identities and mixed examination problems

- Added `/lessons/9231/fp2/hyperbolic-mixed-problems` and linked `fp2_hyperbolic_mixed`. Students test inverse addition, a lost sign and a restricted rational expression. Graphs compare actual intersections with the surviving exponential roots and the levels of a folded graph.
- FP2 SoW table 3, rows 2–4 and §2.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with exponential products, principal signs, distinct folded roots and positive intersections. Compared 30,060 earlier prompts and 5 FP2 bank files. Checked 1,969 activity keys, 216 SVG states, 76 Night settings, 36 touch positions and 143 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,044 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 42 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP2 Differentiation · 3.1 Implicit differentiation and product rules

- Added `/lessons/9231/fp2/implicit-differentiation` and linked `fp2_differentiation_implicit`. A shared square grid displays the curve, contact point and tangent, plus an optional normal. Students check the chain and product factors, opposing branches and vertical exceptions.
- FP2 SoW table 4, row 3 and §2.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using exact implicit differentiation at verified points, original locus residuals and directional differences at every setting. Compared 30,090 earlier prompts and 4 FP2 bank files. Checked 1,974 activity keys, 192 SVG states, 72 Night settings, 32 touch positions and 179 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,046 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 58 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP2 Differentiation · 3.2 Second derivatives of implicit functions

- Added `/lessons/9231/fp2/implicit-second-derivatives` and linked `fp2_differentiation_geometry`. Students compare the tangent and a local quadratic, test both branches, isolate repeated product terms and distinguish two flat stationary points using neighbouring derivative signs.
- FP2 SoW table 4, row 3 and §2.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by exact implicit derivatives, symbolic reductions using the original relations and checks of the plotted quadratic coefficients. Compared 30,120 earlier prompts and 4 FP2 bank files. Checked 1,979 activity keys, 180 SVG states, 70 Night settings, 30 touch positions and 192 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,048 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 44 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP2 Differentiation · 3.3 Parametric differentiation and stationary points

- Added `/lessons/9231/fp2/parametric-differentiation` and linked `fp2_differentiation_parametric`. Students control the parameter and compare derivatives, vertical tangents and stationary points on five paths, including stops with two zero rates.
- FP2 SoW table 4, row 3 and §2.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by differentiating parametric and eliminated equations independently. Compared 30,150 earlier prompts and 4 FP2 bank files. Checked 1,984 activity keys, 192 SVG states, 72 Night settings, 32 touch positions and 173 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,050 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 50 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP2 Differentiation · 3.4 Differentiating hyperbolic functions

- Added `/lessons/9231/fp2/hyperbolic-derivatives` and linked `fp2_differentiation_functions`. Five moving tangents compare the exponential pair, ratios, reciprocal branches, chain factors and the position of a minimum. Two finite differences let students check the slope independently.
- FP2 SoW table 4, row 2 and §2.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with exponential definitions, identity checks and exact stationary values. Compared 30,180 earlier prompts and 4 FP2 bank files. Checked 1,989 activity keys, 240 SVG states, 80 Night settings, 40 touch positions and 156 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,052 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 36 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP2 Differentiation · 3.5 Differentiating inverse functions

- Added `/lessons/9231/fp2/inverse-derivatives` and linked `fp2_differentiation_inverse_functions`. Students trace inverse functions through vertical endpoints, distinguish open boundaries from finite endpoints and test chain factors and cancellation.
- FP2 SoW table 4, row 2 and §2.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using principal ranges, independent differentiation and reciprocal tangent identities. Compared 30,210 earlier prompts and 4 FP2 bank files. Checked 1,994 activity keys, 240 SVG states, 80 Night settings, 40 touch positions and 158 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,054 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP2 Differentiation · 3.6 Deriving Maclaurin series

- Added `/lessons/9231/fp2/maclaurin-derivation` and linked `fp2_differentiation_maclaurin`. Five overlays show a local polynomial against its function. Exact factorial tables distinguish a power limit from a term count, and probes compare errors on either side of zero.
- FP2 SoW table 4, row 4 and §2.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by successive differentiation and independent series expansion. Compared 30,240 earlier prompts and 4 FP2 bank files. Checked 1,999 activity keys, 306 SVG states, 91 Night settings, 51 touch positions and 136 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,056 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 56 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP2 Differentiation · 3.7 Using and manipulating standard expansions

- Added `/lessons/9231/fp2/standard-expansions` and linked `fp2_differentiation_standard_expansions`. Students compare a substitution, a cancelling product, a quotient, a derivative and an integral with the corresponding function. Replaced a duplicate prompt with a scaled geometric derivative and retested it.
- FP2 SoW table 4, row 4 and §2.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by expanding independently and checking the integral against quadrature. Compared 30,270 earlier prompts and 4 FP2 bank files. Checked 2,004 activity keys, 282 SVG states, 87 Night settings, 47 touch positions and 146 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,058 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP2 Differentiation · 3.8 Maclaurin series by successive implicit differentiation

- Added `/lessons/9231/fp2/implicit-series` and linked `fp2_differentiation_implicit_series`. Five graph comparisons expose surviving product terms, alternative branches and a case in which the fifth-degree polynomial is less accurate. A numerical root check verifies the implicit cubic.
- FP2 SoW table 4, row 4 and §2.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by repeated implicit differentiation, exact coefficients and substitution. Compared 30,300 earlier prompts and 4 FP2 bank files. Checked 2,009 activity keys, 282 SVG states, 87 Night settings, 47 touch positions and 170 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,060 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-30 · Public lessons release packaging

- The release through FP2 3.9 adds 318 lessons to the previous 472. The initial Hostinger build generated all 793 static pages, then hit the file quota during the production dependency install.
- The packaging step now reuses generated standalone files through hard links, copies files on unsupported filesystems and materializes traced symbolic links. The locked production install and artifact audit still run. Three packaging tests and ESLint passed. The local staging check matched all 10,039 generated files under the standalone Next output by size and SHA-256.
- The full local staging check matched all 26,609 files. Hostinger reused 26,523 files and audited 50,162 packaged files before its separate version copy reached the account limit. After a successful package audit, the disposable Arena Linux builder now drops its root build directories before that copy. The production entry point uses the self-contained dist. Four packaging tests passed, including checks against local, deployed, redirected and incomplete paths.

### 2026-12-30 · 9231 FP2 Differentiation · 3.9 Mixed examination problems

- Added `/lessons/9231/fp2/differentiation-mixed` and linked `fp2_differentiation_mixed`. Five linked problem sets connect implicit and parametric derivatives, hyperbolic elimination, inverse functions and Maclaurin coefficients. Students compare tangent and quadratic approximations.
- FP2 SoW table 4, rows 2–4 and §2.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by independent implicit and parametric differentiation, derivative identities and local expansions. Compared 30,330 earlier prompts and 4 FP2 bank files. Checked 2,014 activity keys, 234 SVG states, 79 Night settings, 39 touch positions and 176 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,062 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 50 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP2 Integration · 4.1 Integrating hyperbolic functions

- Added `/lessons/9231/fp2/hyperbolic-integration` and linked `fp2_integration_hyperbolic`. A shared integral plot shades contributions on either side of the axis. Five experiments link changes of limits to chain factors, logarithms, reciprocal derivatives and double angles.
- FP2 SoW table 6, row 2 and §2.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by differentiating primitives, evaluating exact endpoints and comparing with numerical quadrature. Compared 30,360 earlier prompts and 5 FP2 bank files. Checked 2,019 activity keys, 180 SVG states, 70 Night settings, 30 touch positions and 127 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,064 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP2 Integration · 4.2 Trigonometric and hyperbolic substitutions

- Added `/lessons/9231/fp2/radical-substitutions` and linked `fp2_integration_techniques`. Five overlays transform the integrand, both limits, axes and endpoint table together. The measured areas agree for the circle, sum of squares, difference of squares, shifted quadratic and circular segment.
- FP2 SoW table 6, row 2 and §2.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks through transformed limits, branch checks and independent quadrature in both variables. Compared 30,390 earlier prompts and 5 FP2 bank files. Checked 2,024 activity keys, 150 SVG states, 65 Night settings, 25 touch positions and 176 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,066 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 34 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP2 Integration · 4.3 Integration of inverse functions and mixed techniques

- Added `/lessons/9231/fp2/integrating-inverses` and linked `fp2_integration_inverse`. Five experiments compare complementary angles, hyperbolic branches, logarithmic corrections, returning integrals and an equivalent rational integral.
- FP2 SoW table 6, rows 2 and 5 and §2.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with independent symbolic differentiation, endpoint identities and midpoint quadrature. Compared 30,420 earlier prompts and 5 FP2 bank files. Checked 2,029 activity keys, 150 SVG states, 65 Night settings, 25 touch positions and 166 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,068 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP2 Integration · 4.4 Introduction to reduction formulae

- Added `/lessons/9231/fp2/reduction-formulae` and linked `fp2_integration_reduction`. Five integral families retain both endpoint products and let students compare each target with its predecessor. The table follows parity when the index drops by two.
- FP2 SoW table 6, row 3 and §2.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by direct symbolic integration and numerical checks of all intermediate indices. Compared 30,450 earlier prompts and 5 FP2 bank files. Checked 2,034 activity keys, 174 SVG states, 69 Night settings, 29 touch positions and 154 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,070 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 78 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP2 Integration · 4.5 Trigonometric and hyperbolic reduction formulae

- Added `/lessons/9231/fp2/trigonometric-reductions` and linked `fp2_integration_trigonometric`. Five indexed areas show how shortening the interval changes the endpoint product and why the two hyperbolic families use opposite signs. Students compare even and odd starting values.
- FP2 SoW table 6, row 3 and §2.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by symbolic integration, endpoint substitution and numerical integration of every intermediate index. Compared 30,480 earlier prompts and 5 FP2 bank files. Checked 2,039 activity keys, 210 SVG states, 75 Night settings, 35 touch positions and 145 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,072 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 52 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP2 Integration · 4.6 Further reduction formulae

- Added `/lessons/9231/fp2/further-reductions` and linked `fp2_integration_further_reductions`. Students compare five families using the secant product hint, two passes by parts and shifted negative powers. Each table starts at the base case selected by its target.
- FP2 SoW table 6, row 3 and §2.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using symbolic integration, direct expansion, product derivatives and numerical quadrature. Compared 30,510 earlier prompts and 5 FP2 bank files. Checked 2,044 activity keys, 186 SVG states, 71 Night settings, 31 touch positions and 142 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,074 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-30 · 9231 FP2 Integration · 4.7 Cartesian arc length

- Added `/lessons/9231/fp2/cartesian-arc-length` and linked `fp2_integration_arcs`. Five equal-scale graphs compare chord sums and exact lengths for lines, fractional powers, hyperbolic profiles, parabolas and circular arcs. Each table doubles the partition twice.
- FP2 SoW table 6, row 5 and §2.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using symbolic length factors and independent dense polygonal approximations. Compared 30,540 earlier prompts and 5 FP2 bank files. Checked 2,049 activity keys, 240 SVG states, 80 Night settings, 40 touch positions and 172 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,076 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 60 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Integration · 4.8 Parametric and polar arc length

- Added `/lessons/9231/fp2/parametric-and-polar-arc-length` and linked `fp2_integration_parametric_polar`. Five chord experiments compare two clocks on a quarter circle, a rolling wheel, an astroid, a spiral and a cardioid.
- FP2 SoW table 6, row 5 and §2.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using differentiated coordinates, signed intervals, exact integrals and independent polygonal estimates. Compared 30,570 earlier prompts and 5 FP2 bank files. Checked 2,054 activity keys, 240 SVG states, 80 Night settings, 40 touch positions and 164 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,078 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Integration · 4.9 Surfaces of revolution

- Added `/lessons/9231/fp2/surfaces-of-revolution` and linked `fp2_integration_surfaces`. Added five rotatable 3D models with movable bands on a cone or frustum, paraboloid, spherical zone, cycloid shell and torus.
- FP2 SoW table 6, row 5 and §2.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by independent symbolic integration and a mesh of 16,000 frusta per profile. Compared 30,600 earlier prompts and 5 FP2 bank files. Checked 2,059 activity keys, 2,730 SVG states, 140 Night settings, 65 touch positions and 174 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,080 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 68 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Integration · 4.10 Rectangle estimates and bounds for sums

- Added `/lessons/9231/fp2/rectangle-estimates-and-bounds-for-sums` and linked `fp2_integration_rectangles`. Five SVG investigations compare rising and falling graphs, unit shifts, harmonic sums and shrinking error bounds. Shared rectangle plots expose sampled endpoints and refined bounds.
- FP2 SoW table 6, row 4 and §2.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with symbolic integral comparisons and independent endpoint, midpoint and rounding checks. Compared 30,630 earlier prompts and 5 FP2 bank files. Checked 2,064 activity keys, 360 SVG states, 100 Night settings, 60 touch positions and 123 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,082 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Integration · 4.11 Limits of sums and convergence

- Added `/lessons/9231/fp2/limits-of-sums-and-convergence` and linked `fp2_integration_limits`. Students vary the grid on fixed intervals, follow moving reciprocal blocks and prove conclusions about partial sums and tails.
- FP2 SoW table 6, row 4 and §2.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by checking the scaled identities, continuity, integrals, strict thresholds and independent midpoint estimates. Compared 30,660 earlier prompts and 5 FP2 bank files. Checked 2,069 activity keys, 360 SVG states, 100 Night settings, 60 touch positions and 139 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,084 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 62 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Integration · 4.12 Mixed examination problems

- Added `/lessons/9231/fp2/integration-mixed-examination-problems` and linked `fp2_integration_mixed`. Five investigations link substitution, a recurrence, a hanging chain, its rotating 3D shell and a squeeze argument. Seven additional Edge tests for 4.9 passed after sharing the surface viewer.
- FP2 SoW table 6, rows 2–5 and §2.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by symbolic integration, parameter checks and independent numerical quadrature. Compared 30,690 earlier prompts and 5 FP2 bank files. Checked 2,074 activity keys, 786 SVG states, 100 Night settings, 53 touch positions and 184 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,086 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Complex numbers · 5.1 De Moivre's theorem

- Added `/lessons/9231/fp2/de-moivres-theorem` and linked `fp2_complex_powers`. Five Argand diagrams connect argument choice, multiplication and division, the induction step, reciprocals and cyclic powers.
- FP2 SoW table 7, rows 2–3 and §2.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with rectangular multiplication, angle addition identities, exact principal arguments and direct period checks. Compared 30,720 earlier prompts and 5 FP2 bank files. Checked 2,079 activity keys, 312 SVG states, 92 Night settings, 52 touch positions and 153 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,088 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 34 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Complex numbers · 5.2 Complex roots and rational powers

- Added `/lessons/9231/fp2/complex-roots-and-rational-powers` and linked `fp2_complex_roots`. Five Argand investigations cover root polygons, repeated indices, coprime powers, a reciprocal triangle and competing principal choices.
- FP2 SoW table 7, row 4 and §2.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by substitution in the defining equations, checking distinct vertices and reducing principal arguments both exactly and numerically. Compared 30,750 earlier prompts and 5 FP2 bank files. Checked 2,084 activity keys, 180 SVG states, 70 Night settings, 30 touch positions and 143 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,090 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 11 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Complex numbers · 5.3 Multiple-angle identities

- Added `/lessons/9231/fp2/multiple-angle-identities` and linked `fp2_complex_angles`. Five Argand experiments compare signed binomial terms with projected coordinates, keep quadrant signs and check where ratios exist.
- FP2 SoW table 7, row 4 and §2.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using binomial coefficients, polynomial remainders on the unit circle and independent repeated multiplication. Compared 30,780 earlier prompts and 5 FP2 bank files. Checked 2,089 activity keys, 324 SVG states, 94 Night settings, 54 touch positions and 163 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,092 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 62 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Complex numbers · 5.4 Solving polynomial equations

- Added `/lessons/9231/fp2/complex-polynomial-equations` and linked `fp2_complex_polynomials`. Five interactive root plots match angle lists to crossings, track a removed zero and compare reciprocal substitutions and squared values.
- FP2 SoW table 7, row 4 and §2.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by checking coefficients, complete root sets, excluded denominators and exact symmetric functions. Compared 30,810 earlier prompts and 5 FP2 bank files. Checked 2,094 activity keys, 96 SVG states, 56 Night settings, 16 touch positions and 146 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,094 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 10 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Complex numbers · 5.5 Powers of sine and cosine

- Added `/lessons/9231/fp2/powers-of-sine-and-cosine` and linked `fp2_complex_harmonics`. Five interactive graphs compare a power with its partial sum. Restore the highest frequency, move the probe and check each signed contribution.
- FP2 SoW table 7, row 4 and §2.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by pairing Laurent coefficients, integrating exact waves and testing the residual at 121 points per setting. Compared 30,840 earlier prompts and 5 FP2 bank files. Checked 2,099 activity keys, 390 SVG states, 105 Night settings, 65 touch positions and 129 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,096 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 50 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Complex numbers · 5.6 Roots of unity and their applications

- Added `/lessons/9231/fp2/roots-of-unity` and linked `fp2_complex_unity`. Five interactive Argand diagrams show vertex steps, return times, vector sums, conjugate pairs and real projections.
- FP2 SoW table 7, row 4 and §2.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by reducing powers modulo cyclotomic polynomials, comparing return indices and verifying each complex sum. Compared 30,870 earlier prompts and 5 FP2 bank files. Checked 2,104 activity keys, 234 SVG states, 79 Night settings, 39 touch positions and 138 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,098 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 40 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Complex numbers · 5.7 Finite complex summations

- Added `/lessons/9231/fp2/finite-complex-summations` and linked `fp2_complex_sums`. Five interactive walks track index shifts, the signed half-angle factor, odd powers, equal terms and weighted rotations.
- FP2 SoW table 7, row 4 and §2.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by comparing partial sums with exact geometric quotients, half-angle forms, direct coordinates and exceptional cases. Compared 30,900 earlier prompts and 5 FP2 bank files. Checked 2,109 activity keys, 264 SVG states, 84 Night settings, 44 touch positions and 133 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,100 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 42 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Complex numbers · 5.8 Infinite complex summations

- Added `/lessons/9231/fp2/infinite-complex-summations` and linked `fp2_complex_infinite`. Five Argand experiments compare a cycle with decay, reflect limits, remove terms, identify a ratio and measure the remainder.
- FP2 SoW table 7, row 4 and §2.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by checking convergence, exact complex limits and partial sums, parameter restrictions and strict error bounds. Compared 30,930 earlier prompts and 5 FP2 bank files. Checked 2,114 activity keys, 306 SVG states, 91 Night settings, 51 touch positions and 143 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,102 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Complex numbers · 5.9 Binomial summations

- Added `/lessons/9231/fp2/binomial-summations` and linked `fp2_complex_binomial`. Five binomial walks cover missing endpoints, the signed half-angle factor, alternating signs, parity and index weights. Separated wide axis labels on Argand plots.
- FP2 SoW table 7, row 4 and §2.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by direct coefficient summation, symbolic power expansions, conjugation and independent weighted identities. Compared 30,960 earlier prompts and 5 FP2 bank files. Checked 2,119 activity keys, 204 SVG states, 74 Night settings, 34 touch positions and 114 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,104 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Complex numbers · 5.10 Mixed examination problems

- Added `/lessons/9231/fp2/mixed-complex-problems` and linked `fp2_complex_mixed`. Five linked investigations connect cube roots, trigonometric cubics, primitive ninth roots, remainders and index-weighted sums.
- FP2 SoW table 7, rows 2–4 and §2.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by cross-checking arguments, cubic reductions, polynomial products, exact limits and binomial coefficients. Compared 30,990 earlier prompts and 5 FP2 bank files. Checked 2,124 activity keys, 144 SVG states, 64 Night settings, 24 touch positions and 147 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,106 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Matrices · 2.1 Matrix equations and systems of three equations

- Added `/lessons/9231/fp2/matrix-equations-and-systems` and linked `fp2_matrices2_systems`. Five interactive matrix boards link variable order, residuals, row operations, inverse products and changes to paired prices.
- FP2 SoW table 8, row 2 and §2.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by checking coefficient columns, row operations, exact inverses, residuals and changes to the solution. Compared 31,020 earlier prompts and 5 FP2 bank files. Checked 2,129 activity keys, 120 SVG states, 60 Night settings, 20 touch positions and 162 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,108 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 54 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Matrices · 2.2 Consistency and geometrical interpretation

- Added `/lessons/9231/fp2/consistency-and-geometry` and linked `fp2_matrices2_consistency`. Five rotatable 3D models connect row elimination with a single point, a common line, coincident planes, parallel planes and pairwise intersections without a solution.
- FP2 SoW table 8, row 2 and §2.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by checking ranks, line directions, normals and constants, and testing every plotted plane and intersection against its equations. Compared 31,050 earlier prompts and 5 FP2 bank files. Checked 2,134 activity keys, 1,950 SVG states, 130 Night settings, 65 touch positions and 131 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,110 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Matrices · 2.3 Systems with unknown parameters

- Added `/lessons/9231/fp2/systems-with-unknown-parameters` and linked `fp2_matrices2_parameters`. Five rotatable plane models show regular and singular cases, two different singular values, a repeated determinant root and solutions lost by cancellation.
- FP2 SoW table 8, row 2 and §2.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by symbolic determinants, exact solutions and substitutions, independent ranks and intersection coordinates. Compared 31,080 earlier prompts and 5 FP2 bank files. Checked 2,139 activity keys, 1,950 SVG states, 130 Night settings, 65 touch positions and 154 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,112 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Matrices · 2.4 Eigenvalues and eigenvectors of two-by-two matrices

- Added `/lessons/9231/fp2/two-by-two-eigenvectors` and linked `fp2_matrices2_eigen`. Five coordinate plots compare directions, trial roots, rescaling, zero images and an unknown entry. A component table checks each proposed eigenpair.
- FP2 SoW table 8, row 3 and §2.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using characteristic polynomials, exact matrix products, both coordinate residuals and trace and determinant identities. Compared 31,110 earlier prompts and 5 FP2 bank files. Checked 2,144 activity keys, 156 SVG states, 66 Night settings, 26 touch positions and 124 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,114 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 34 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Matrices · 2.5 Eigenvalues and eigenvectors of three-by-three matrices

- Added `/lessons/9231/fp2/three-by-three-eigenvectors` and linked `fp2_matrices2_eigen3`. Five rotatable spatial models compare vector images with predicted scales for triangular, block, companion, symmetric and singular matrices.
- FP2 SoW table 8, row 3 and §2.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by factoring characteristic polynomials, verifying all three coordinates of each eigenpair and checking trace and determinant identities. Compared 31,140 earlier prompts and 5 FP2 bank files. Checked 2,149 activity keys, 1,170 SVG states, 120 Night settings, 65 touch positions and 129 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,116 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Matrices · 2.6 Properties of eigenvalues and eigenvectors

- Added `/lessons/9231/fp2/eigenvalue-properties` and linked `fp2_matrices2_algebra`. Five matrix boards test shifts, powers, inverses, polynomial evaluation and the need for a shared eigenvector.
- FP2 SoW table 8, row 3 and §2.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using exact matrix operations, induction, singularity checks and counterexamples for a missing inverse and mismatched eigenvectors. Compared 31,170 earlier prompts and 5 FP2 bank files. Checked 2,154 activity keys, 156 SVG states, 66 Night settings, 26 touch positions and 138 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,118 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 46 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Matrices · 2.7 Diagonalisation of matrices

- Added `/lessons/9231/fp2/diagonalisation` and linked `fp2_matrices2_reconstruct`. Five interactive boards compare AQ and QD, exchange columns, test linear independence and reconstruct matrices from two or three eigenpairs.
- FP2 SoW table 8, row 4 and §2.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by solving shifted systems, comparing columns, checking determinants and reconstructing each matrix with exact inverses. Compared 31,200 earlier prompts and 5 FP2 bank files. Checked 2,159 activity keys, 96 SVG states, 56 Night settings, 16 touch positions and 136 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,120 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 36 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Matrices · 2.8 Matrix powers and applications of diagonalisation

- Added `/lessons/9231/fp2/powers-by-diagonalisation` and linked `fp2_matrices2_diagonal`. Five product boards compare diagonal and direct methods, track three scales, invert shifted powers and compare growing and bounded trajectories.
- FP2 SoW table 8, row 4 and §2.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using symbolic integer powers, inverse products, recurrence checks and exact initial-vector calculations. Compared 31,230 earlier prompts and 5 FP2 bank files. Checked 2,164 activity keys, 162 SVG states, 67 Night settings, 27 touch positions and 149 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,122 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 44 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Matrices · 2.9 Characteristic equations and the Cayley-Hamilton theorem

- Added `/lessons/9231/fp2/cayley-hamilton` and linked `fp2_matrices2_cayley`. Five matrix boards test the constant term, successive quadratic and cubic reductions, inverse divisors and products in both orders.
- FP2 SoW table 8, row 5 and §2.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using polynomial division and exact matrix products for every reduction, inverse and transformed vector. Compared 31,260 earlier prompts and 5 FP2 bank files. Checked 2,169 activity keys, 162 SVG states, 67 Night settings, 27 touch positions and 160 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,124 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 38 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Matrices · 2.10 Mixed examination problems

- Added `/lessons/9231/fp2/mixed-matrices` and linked `fp2_matrices2_mixed`. Five interactive investigations vary system constants, test matched columns, iterate a vector, validate an inverse and classify shifted systems.
- FP2 SoW table 8, rows 2–5 and §2.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by comparing augmented ranks, parameterising solution families, reconstructing powers and checking inverse formulas against direct products. Compared 31,290 earlier prompts and 5 FP2 bank files. Checked 2,174 activity keys, 162 SVG states, 67 Night settings, 27 touch positions and 152 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,126 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 46 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Differential equations · 6.1 First-order differential equations and integrating factors

- Added `/lessons/9231/fp2/integrating-factors` and linked `fp2_ode_first`. Five interactive direction fields compare solutions, their local tangents, a lost constant solution and the effect of initial conditions.
- FP2 SoW table 9, row 2 and §2.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by differentiating the proposed solutions, testing integrating factors, restoring excluded constants and checking initial data and intervals. Compared 31,320 earlier prompts and 5 FP2 bank files. Checked 2,179 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 172 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,128 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 58 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Differential equations · 6.2 Further first-order equations

- Added `/lessons/9231/fp2/further-first-order` and linked `fp2_ode_further_first`. Five direction fields connect rational, trigonometric, hyperbolic and logarithmic factors with data and boundedness at singular endpoints.
- FP2 SoW table 9, rows 2 and 5 and §2.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by differentiating product equations, applying exact point conditions and evaluating one-sided limits. Compared 31,350 earlier prompts and 5 FP2 bank files. Checked 2,184 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 181 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,130 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Differential equations · 6.3 Complementary functions and auxiliary equations

- Added `/lessons/9231/fp2/complementary-functions` and linked `fp2_ode_complementary`. Five interactive graphs compare first-order decay, distinct real rates, repeated roots, damped oscillation and the constant term from a zero root.
- FP2 SoW table 9, row 3 and §2.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by substituting all families, testing independence, comparing gradients and checking the coefficients, root cases and oscillation periods. Compared 31,380 earlier prompts and 5 FP2 bank files. Checked 2,189 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 130 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,132 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 34 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Differential equations · 6.4 Polynomial and exponential particular integrals

- Added `/lessons/9231/fp2/polynomial-exponential-particular-integrals` and linked `fp2_ode_forcing`. Five pairs of curves compare a fixed particular integral with solutions shifted by a complementary term.
- FP2 SoW table 9, row 3 and §2.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by matching polynomial and exponential coefficients, testing homogeneous additions and substituting the complete solutions and initial data. Compared 31,410 earlier prompts and 5 FP2 bank files. Checked 2,194 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 164 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,134 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 65 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Differential equations · 6.5 Trigonometric and combined particular integrals

- Added `/lessons/9231/fp2/trigonometric-particular-integrals` and linked `fp2_ode_oscillations`. Five pairs of graphs show phase, sign, frequency, superposition and a supplied product trial.
- FP2 SoW table 9, row 3 and §2.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by substitution, comparing sine and cosine terms, checking all model inputs, initial conditions and the limiting motion. Compared 31,440 earlier prompts and 5 FP2 bank files. Checked 2,199 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 197 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,136 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 57 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Differential equations · 6.6 Failure cases and modified trial functions

- Added `/lessons/9231/fp2/modified-trials` and linked `fp2_ode_overlap`. Five comparisons show the slope failure of an exponential trial, simple and double roots, resonant waves and the effect of a zero root.
- FP2 SoW table 9, row 3 and §2.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by computing the residuals of failed and modified trials, identifying maxima and checking fitted conditions. Compared 31,470 earlier prompts and 5 FP2 bank files. Checked 2,204 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 181 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,138 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Differential equations · 6.7 Initial and boundary conditions

- Added `/lessons/9231/fp2/initial-boundary-conditions` and linked `fp2_ode_conditions`. Five curve comparisons connect changes in height and slope with independent, redundant and conflicting data and an unknown forcing.
- FP2 SoW table 9, rows 3 and 5 and §2.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by differentiation, solving the data equations, testing consistency and substituting recovered parameters. Compared 31,500 earlier prompts and 5 FP2 bank files. Checked 2,209 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 207 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,140 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2026-12-31 · 9231 FP2 Differential equations · 6.8 Mathematical models and long-term behaviour

- Added `/lessons/9231/fp2/differential-equation-models` and linked `fp2_ode_models`. Five interactive comparisons explore dye balance, peak time, unstable growth, damping and a persistent periodic input.
- FP2 SoW table 9, rows 2, 3 and 5 and §2.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by dimensional checks, differential equations, derivative signs, permitted intervals and exact limits. Compared 31,530 earlier prompts and 5 FP2 bank files. Checked 2,214 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 128 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,142 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FP2 Differential equations · 6.9 Substitutions in first-order equations

- Added `/lessons/9231/fp2/first-order-substitutions` and linked `fp2_ode_substitutions`. Five slope fields compare ratio, sum, reciprocal and exponential substitutions with the resulting solutions.
- FP2 SoW table 9, rows 4 and 5 and §2.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by applying the original rates, testing solutions lost through division and locating the real intervals through each initial point. Compared 31,560 earlier prompts and 5 FP2 bank files. Checked 2,219 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 190 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,144 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 46 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FP2 Differential equations · 6.10 Changing the dependent variable

- Added `/lessons/9231/fp2/change-dependent-variable` and linked `fp2_ode_dependent`. Five experiments compare product, exponential, square, square-root and logarithmic changes for second-order equations.
- FP2 SoW table 9, rows 4 and 5 and §2.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by differentiating twice, checking transformed data, verifying the original residuals and justifying branch selection. Compared 31,590 earlier prompts and 5 FP2 bank files. Checked 2,224 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 191 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,146 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FP2 Differential equations · 6.11 Changing the independent variable

- Added `/lessons/9231/fp2/change-independent-variable` and linked `fp2_ode_independent`. Five comparisons link slopes and curvature in logarithmic, reciprocal and square-root coordinates to solutions in the original variable.
- FP2 SoW table 9, rows 4 and 5 and §2.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by differentiating the recovered functions twice, independently translating the slope data and checking the variable-coefficient equations. Compared 31,620 earlier prompts and 5 FP2 bank files. Checked 2,229 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 205 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,148 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FP2 Differential equations · 6.12 Mixed examination problems

- Added `/lessons/9231/fp2/mixed-differential-equations` and linked `fp2_ode_mixed`. Five linked problems test the choice of method, sign restrictions, rescaled slopes and the difference between a stationary reading and a peak.
- FP2 SoW table 9, rows 2–5 and §2.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by direct substitution, integrating factors, fitting full solutions, testing inverse branches and comparing extrema with interval endpoints. Compared 31,650 earlier prompts and 5 FP2 bank files. Checked 2,234 activity keys, 270 SVG states, 85 Night settings, 45 touch positions and 199 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,150 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 6 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Momentum · 6.1 Momentum, Restitution and Direct Impacts

- Added `/lessons/9231/fm/restitution-and-direct-impacts` and linked `fm_momentum_direct`. Registered the Further Mechanics book and mapped its existing mechanics readers. Five animated impact tracks compare approach, separation, rebound, impulse and kinetic energy.
- FM SoW table 3, rows 2 and 3 and §3.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by solving the signed momentum and restitution equations independently and checking contact, opposite impulses and energy loss over every frame. Compared 31,680 earlier prompts and 4 FM bank files. Checked 2,239 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 127 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,152 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 32 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Momentum · 6.2 Unknown Parameters and Energy Loss

- Added `/lessons/9231/fm/impact-parameters-energy-loss` and linked `fm_momentum_inverse`. Five animated experiments test unknown masses and speeds, the sign of the exit velocity, the square law for energy loss and its upper bound.
- FM SoW table 3, rows 2 and 3 and §3.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by solving inverse collision data, checking restitution and velocity ordering, comparing both system totals and deriving physical parameter bounds. Compared 31,710 earlier prompts and 4 FM bank files. Checked 2,244 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 107 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,154 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 34 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Momentum · 6.3 Direct and Oblique Impacts with Fixed Surfaces

- Added `/lessons/9231/fm/impacts-fixed-surfaces` and linked `fm_momentum_surfaces`. Five interactive collision models trace signed motion before and after contact in plan and 3D. Both screen widths passed 30 additional projection checks.
- FM SoW table 3, rows 2 and 3 and §3.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by independently resolving the two axes, comparing angle references, impulses and energy changes and testing the wall constraint. Compared 31,740 earlier prompts and 4 FM bank files. Checked 2,249 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 82 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,156 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 40 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Momentum · 6.4 Oblique Impacts of Two Smooth Spheres

- Added `/lessons/9231/fm/oblique-sphere-impacts` and linked `fm_momentum_spheres`. Five animated plan and 3D views compare normal approach, momentum, equal masses, direction and separation. Verified 30 extra 3D frames.
- FM SoW table 3, rows 2 and 3 and §3.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by solving for normal velocities, checking tangential motion, vector momentum, impulses and both energy totals. Compared 31,770 earlier prompts and 4 FM bank files. Checked 2,254 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 113 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,158 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 47 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Momentum · 6.5 Advanced Oblique Impact Problems

- Added `/lessons/9231/fm/advanced-oblique-impacts` and linked `fm_momentum_oblique`. Five plan and 3D experiments vary tangent speed, restitution and mass to test right-angle turns, energy fractions and reversal. Verified 30 additional projection frames.
- FM SoW table 3, rows 2 and 3 and §3.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by solving the angle and energy equations, bounding the possible ratios and checking signed directions for every admissible root. Compared 31,800 earlier prompts and 4 FM bank files. Checked 2,259 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 141 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,160 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 37 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Momentum · 6.6 Successive Impacts in One Dimension

- Added `/lessons/9231/fm/successive-impacts` and linked `fm_momentum_successive`. Five step-by-step position and time experiments handle competing events, wall returns, finite radii and the limiting coefficient. Tested 3,220 trajectory samples for order and clearances.
- FM SoW table 3, rows 2 and 3 and §3.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by solving the free-motion intervals, updating signed velocities and positions and checking strict rebound thresholds. Compared 31,830 earlier prompts and 4 FM bank files. Checked 2,264 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 95 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,162 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 52 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Momentum · 6.7 Multiple Surfaces and Repeated Rebounds

- Added `/lessons/9231/fm/multiple-surfaces-and-rebounds` and linked `fm_momentum_walls`. Three animated plan views test perpendicular, parallel and inclined walls. Two vertical bounce experiments synchronise the motion and height graph with an energy table.
- FM SoW table 3, rows 2 and 3 and §3.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by solving the local projection equations and verifying complete flight durations, bounce energy, height ratios and geometric sums. Compared 31,860 earlier prompts and 4 FM bank files. Checked 2,269 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 122 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,164 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 19 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Momentum · 6.8 Combined Mechanics and Exam Modelling

- Added `/lessons/9231/fm/combined-mechanics` and linked `fm_momentum_combined`. Five animated experiments pass signed velocities to projectiles, a spring, an inside loop and a resistance law. Tested 3,220 trajectory samples including marginal contact.
- FM SoW table 3, rows 2 and 3 and §3.6. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by independently checking launch velocities, flight times, energy transfers, loss of contact and the resistance differential equation. Compared 31,890 earlier prompts and 4 FM bank files. Checked 2,274 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 99 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,166 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 24 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Equilibrium of a rigid body · 2.1 Moments and equilibrium conditions

- Added `/lessons/9231/fm/moments-and-equilibrium` and linked `fm_equilibrium_moments`. Five adjustable force diagrams compare the perpendicular arm, component moments, couples, changes of pivot and both balance conditions.
- FM SoW table 4, rows 2, 5 and 6 and §3.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with independent moment sums, distances to lines of action, shifted pivots, equilibrium equations and hinge forces. Compared 31,920 earlier prompts and 5 FM bank files. Checked 2,279 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 86 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,168 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 43 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Equilibrium of a rigid body · 2.2 Beams, hinges and support reactions

- Added `/lessons/9231/fm/beams-hinges-and-reactions` and linked `fm_equilibrium_beams`. Five force diagrams link moving loads and sensor readings to support forces, cable direction, hinge angle and contact limits. Rechecked all 340 layouts after adjusting labels.
- FM SoW table 4, rows 2, 3, 5 and 6 and §3.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by solving cable and reaction equations about independent pivots, testing the physical inequalities and recovering unknown positions. Compared 31,950 earlier prompts and 5 FM bank files. Checked 2,284 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 78 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,170 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 30 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Equilibrium of a rigid body · 2.3 Centres of mass of rods and wires

- Added `/lessons/9231/fm/centres-of-mass-of-rods-and-wires` and linked `fm_equilibrium_wires`. Five adjustable diagrams compare signed mass moments, linear density, wire frames, arc and chord geometry, and an adjustable clip. The diagrams mark each component centre and the combined centre.
- FM SoW table 4, rows 3, 4 and 5 and §3.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by finding the first moments about G and independently integrating the curved wire contributions. Compared 31,980 earlier prompts and 5 FM bank files. Checked 2,289 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 131 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,172 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 27 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Equilibrium of a rigid body · 2.4 Centres of mass of composite laminas

- Added `/lessons/9231/fm/centres-of-mass-of-composite-laminas` and linked `fm_equilibrium_laminas`. Five diagrams examine triangles, L sections, paired holes, circular sectors and material interfaces. Removed an unused import in 2.2 and rechecked its five focused tests, strict lint and 12 Edge checks.
- FM SoW table 4, rows 3, 4 and 5 and §3.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using disjoint and subtractive models, polygon area moments, integrated sector positions, and both roots of an inverse design. Compared 32,010 earlier prompts and 5 FM bank files. Checked 2,294 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 118 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,174 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 52 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Equilibrium of a rigid body · 2.5 Centres of mass of composite solids

- Added `/lessons/9231/fm/centres-of-mass-of-composite-solids` and linked `fm_equilibrium_solids`. Five tilt-controlled 3D models compare shells, domes, joined solids, cavities and frustums with their true axial sections. Checked 40 views and 30 stepped touch drags. With an instantaneous synthetic fling Edge omitted the next click. All 10 section switches passed after continuous touch movement.
- FM SoW table 4, rows 3, 4 and 5 and §3.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by integrating solid and surface first moments and verifying inversion, signed cavities and frustum geometry. Compared 32,040 earlier prompts and 5 FM bank files. Checked 2,299 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 89 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,176 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 48 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Equilibrium of a rigid body · 2.6 Suspension of rigid bodies

- Added `/lessons/9231/fm/suspension-of-rigid-bodies` and linked `fm_equilibrium_suspension`. Five investigations compare original and suspended shapes, including a rotatable cylinder and a true side view. Checked 28 additional orientations, using centred controls for the touch tests.
- FM SoW table 4, rows 2, 3, 4, 5 and 6 and §3.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks from weight moments, rigid distances, vertex and area means, complete pin intervals and complementary angles. Compared 32,070 earlier prompts and 5 FM bank files. Checked 2,304 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 85 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,178 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 29 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Equilibrium of a rigid body · 2.7 Contact forces and limiting friction

- Added `/lessons/9231/fm/contact-forces-and-limiting-friction` and linked `fm_equilibrium_contacts`. Five investigations show the force required for rest against separate friction limits, including a loaded ladder and two rough contacts.
- FM SoW table 4, rows 2, 3, 5 and 6 and §3.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by resolving forces, taking moments about the foot and intersecting unilateral inequalities. Compared 32,100 earlier prompts and 5 FM bank files. Checked 2,309 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 73 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,180 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 53 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Equilibrium of a rigid body · 2.8 Sliding, toppling and stability

- Added `/lessons/9231/fm/sliding-toppling-and-stability` and linked `fm_equilibrium_toppling`. Five interactive cross-sections trace the support point and compare competing thresholds for signed pushes, variable gradients, corner forces and base widths.
- FM SoW table 4, rows 2, 3, 5 and 6 and §3.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks with force and moment equations about both edges, explicit support intervals, friction bounds and simultaneous limits. Compared 32,130 earlier prompts and 5 FM bank files. Checked 2,314 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 68 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,182 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 33 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Equilibrium of a rigid body · 2.9 Advanced equilibrium and exam modelling

- Added `/lessons/9231/fm/advanced-equilibrium-and-exam-modelling` and linked `fm_equilibrium_modelling`. Five single-body models combine cut-outs, suspension, unequal densities, pin and cable components, overhangs and narrow ledges. Small reaction arrows stay visible outside the contact rings.
- FM SoW table 4, rows 2–6 and §3.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by repartitioning the plate and solving independent force, moment and contact conditions. Compared 32,160 earlier prompts and 5 FM bank files. Checked 2,319 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 78 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,184 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 25 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Circular motion · 3.1 Angular speed and radial acceleration

- Added `/lessons/9231/fm/angular-speed-and-radial-acceleration` and linked `fm_circular_angular`. Five moving diagrams compare arc and chord, timed revolutions, two wheel radii, velocity with acceleration and actual force requirements. Checked vectors at 257 instants per configuration.
- FM SoW table 5, rows 2 and 3 and §3.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by differentiating the circle parametrisation and checking rate conversions, signed vectors and inward resultants. Compared 32,190 earlier prompts and 6 FM bank files. Checked 2,324 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 55 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,186 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 21 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Circular motion · 3.2 Horizontal circles and friction

- Added `/lessons/9231/fm/horizontal-circles-and-friction` and linked `fm_circular_horizontal`. Five rotatable models compare a disc, two independent particles, radial tension, a hanging mass and the inner wall of a drum. Checked plan, side and oblique views.
- FM SoW table 5, rows 2–4 and §3.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks from the force components of each particle, friction reversal and the intersection of non-negative speed intervals. Compared 32,220 earlier prompts and 6 FM bank files. Checked 2,329 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 92 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,188 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 62 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Circular motion · 3.3 Conical pendulums and smooth surfaces

- Added `/lessons/9231/fm/conical-pendulums-and-smooth-surfaces` and linked `fm_circular_conical`. Five moving 3D models show a pendulum, a spherical bowl and a cone, with a following axial section and switchable force components.
- FM SoW table 5, rows 2–4 and §3.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using independent axial equations, contact perpendiculars, period inversion and non-zero orbit checks. Compared 32,250 earlier prompts and 6 FM bank files. Checked 2,334 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 84 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,190 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 74 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Circular motion · 3.4 Banked roads and limiting speeds

- Added `/lessons/9231/fm/banked-roads-and-limiting-speeds` and linked `fm_circular_banked`. Five investigations pair signed force sections with a rotatable 3D bank and test the smooth design point, reversal, rest and missing upper bounds.
- FM SoW table 5, rows 2–4 and §3.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by solving the vertical and radial equations independently, then testing both friction inequalities and endpoint conversions. Compared 32,280 earlier prompts and 6 FM bank files. Checked 2,339 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 85 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,192 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 24 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Circular motion · 3.5 Multiple strings and elastic constraints

- Added `/lessons/9231/fm/multiple-strings-and-elastic-constraints` and linked `fm_circular_connected`. Five rotatable rigs show sign changes in the lower tension, inverse gauge calculations and actual stretched lengths. The elastic applications also use SoW table 7, rows 2–3 and §3.4.
- FM SoW table 5, rows 2–4 and §3.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using independent force equations for each string, Hooke’s law, vertical support and strict length and tension bounds. Compared 32,310 earlier prompts and 6 FM bank files. Checked 2,344 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 100 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,194 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 24 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Circular motion · 3.6 Vertical circles: energy and signed radial forces

- Added `/lessons/9231/fm/vertical-circles-energy-and-signed-radial-forces` and linked `fm_circular_vertical`. Five animated investigations use energy-based flight times, elevated starts and switchable force arrows. Checked the non-uniform traversal at 129 instants per configuration.
- FM SoW table 5, rows 2, 3 and 6 and §3.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using energy differences, inward resolution, inverse readings and the signs of string, rod and wire forces. Compared 32,340 earlier prompts and 6 FM bank files. Checked 2,349 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 91 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,196 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 68 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Circular motion · 3.7 Complete circles, turning points and slackness

- Added `/lessons/9231/fm/complete-circles-turning-points-and-slackness` and linked `fm_circular_events`. Five animated investigations compare motion with graphs of the speed and force tests. The limiting rod trial approaches the crest analytically. Turning speeds and isolated force zeros are exact at the endpoints.
- FM SoW table 5, rows 3 and 6 and §3.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by comparing accessible roots in order, testing both sides of a zero and checking the limiting travel time. Compared 32,370 earlier prompts and 6 FM bank files. Checked 2,354 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 93 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,198 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 24 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Circular motion · 3.8 Loss of contact and joined circular tracks

- Added `/lessons/9231/fm/loss-of-contact-and-joined-circular-tracks` and linked `fm_circular_contact`. Five diagrams compare the natural release point with a rim and follow the change from a valley into a crest, including an empty interval of feasible speeds.
- FM SoW table 5, rows 3 and 6 and §3.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by changing the radial sign at the join, matching heights and speeds, and intersecting strict energy and contact conditions. Compared 32,400 earlier prompts and 6 FM bank files. Checked 2,359 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 92 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,200 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 58 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Circular motion · 3.9 Circular motion and subsequent flight

- Added `/lessons/9231/fm/circular-motion-and-subsequent-flight` and linked `fm_circular_stages`. Five moving diagrams connect circular arcs to projectile paths. Compare a cut string with natural slackening, an open guide with a short cap and a dome with a full free trajectory.
- FM SoW table 5, rows 3 and 6 and §3.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using tangent dot products, energy, slack distance factorisation and the first admissible time. Compared 32,430 earlier prompts and 6 FM bank files. Checked 2,364 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 104 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,202 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 78 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Circular motion · 3.10 Advanced mechanics and exam modelling

- Added `/lessons/9231/fm/advanced-circular-motion-and-exam-modelling` and linked `fm_circular_modelling`. Five interactive models switch from an orbit to a tension plot. They connect a horizontal force sensor, a smooth peg catch, paired gauges and two impact experiments.
- FM SoW table 5, rows 2–4 and 6 and §3.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using the two radial equations, the impulse and restitution balances and independent bounds on the allowed radius. Compared 32,460 earlier prompts and 6 FM bank files. Checked 2,369 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 84 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,204 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 20 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Motion of a projectile · 1.1 Projectile motion and components

- Added `/lessons/9231/fm/projectile-motion-and-components` and linked `fm_projectiles_components`. Five time-controlled launches show constant horizontal velocity, descending shots, the effect of the reference height and the difference between speed and velocity.
- FM SoW table 6, rows 2–3 and §3.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by differentiating position, evaluating signed components, solving for the physical interval and checking heights at gates. Compared 32,490 earlier prompts and 5 FM bank files. Checked 2,374 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 82 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,206 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 47 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Motion of a projectile · 1.2 Time of flight, range and maximum height

- Added `/lessons/9231/fm/time-of-flight-range-and-maximum-height` and linked `fm_projectiles_flight_events`. Five trajectories link apex times, actual landing heights, complementary directions and repeated sensor events. Guides switch on and off independently of the time control.
- FM SoW table 6, row 3 and §3.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by solving the vertical quadratics, comparing both velocity components and maximising the range at fixed speed. Compared 32,520 earlier prompts and 5 FM bank files. Checked 2,379 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 103 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,208 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 34 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Motion of a projectile · 1.3 Cartesian equation of a trajectory

- Added `/lessons/9231/fm/cartesian-equation-of-a-trajectory` and linked `fm_projectiles_trajectories`. Five Cartesian views isolate the gravitational drop, reveal the effect of angle, change the reference height, recover velocity and reflect a position across the vertex.
- FM SoW table 6, rows 3–4 and §3.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by eliminating time, solving coefficient systems, checking physical roots and proving the reflected-height identity. Compared 32,550 earlier prompts and 5 FM bank files. Checked 2,384 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 128 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,210 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 49 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Motion of a projectile · 1.4 Unknown angles and initial speed

- Added `/lessons/9231/fm/unknown-angles-and-initial-speed` and linked `fm_projectiles_inverse`. Five experiments superimpose the alternative arcs to a single marker, test a signed direction and recover an unknown launch from its angle or its arrival time.
- FM SoW table 6, row 4 and §3.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using the tangent quadratic, signed angle restrictions, horizontal and vertical substitution and independent recovery from two observations. Compared 32,580 earlier prompts and 5 FM bank files. Checked 2,389 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 134 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,212 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 37 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Motion of a projectile · 1.5 Velocity and direction of motion

- Added `/lessons/9231/fm/velocity-and-direction-of-motion` and linked `fm_projectiles_direction`. Five moving diagrams compare a tangent and chord, test parallel and perpendicular directions and illustrate recovery of both launch components.
- FM SoW table 6, rows 3–4 and §3.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by differentiating each path, checking component products, solving for the observation times and reconstructing the cameras’ launch data. Compared 32,610 earlier prompts and 5 FM bank files. Checked 2,394 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 143 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,214 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 37 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Motion of a projectile · 1.6 Targets, obstacles and inclined planes

- Added `/lessons/9231/fm/targets-obstacles-and-inclined-planes` and linked `fm_projectiles_constraints`. Five interactive trials distinguish a clear path, a limiting contact, a wide roof and a landing on an incline. A switch compares the actual flight with the prediction ignoring contact.
- FM SoW table 6, rows 3–4 and §3.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by matching the time and trajectory equations, testing both ends of the roof, and verifying the admissible speed and angle intervals. Compared 32,640 earlier prompts and 5 FM bank files. Checked 2,399 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 119 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,216 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 37 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Motion of a projectile · 1.7 Multiple projectiles and rebounds

- Added `/lessons/9231/fm/multiple-projectiles-and-rebounds` and linked `fm_projectiles_stages`. Two simultaneous-flight experiments compare both coordinates at equal x. Three two-stage diagrams transfer impact velocities across smooth floors, walls and inclines.
- FM SoW table 6, rows 2–3 and §3.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using global and local clocks, momentum along each surface, restitution normal to it and independent second-contact equations. Compared 32,670 earlier prompts and 5 FM bank files. Checked 2,404 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 118 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,218 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 45 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Motion of a projectile · 1.8 Combined mechanics and exam modelling

- Added `/lessons/9231/fm/combined-mechanics-and-exam-modelling` and linked `fm_projectiles_combined`. Five experiments trace release from a ramp, an arc and a slack string, launch by impact and a chute followed by a bounce.
- FM SoW table 6, rows 2–4 and §3.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by factoring the squared distance from the peg, solving simultaneous impact equations and checking event times and clearances. Compared 32,700 earlier prompts and 5 FM bank files. Checked 2,409 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 99 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,220 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 31 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Hooke’s law · 4.1 Elastic strings, springs and Hooke’s law

- Added `/lessons/9231/fm/elastic-strings-springs-and-hookes-law` and linked `fm_hooke_models`. Five ruler and load experiments compare slackness, tension, thrust, cut lengths and calibration. The SVG link tracks changes in separation.
- FM SoW table 7, row 2 and §3.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by recovering the spring parameters from paired readings and checking force direction, proportional extension and units. Compared 32,730 earlier prompts and 4 FM bank files. Checked 2,414 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 59 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,222 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 54 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Hooke’s law · 4.2 Equilibrium and changes of load

- Added `/lessons/9231/fm/equilibrium-and-changes-of-load` and linked `fm_hooke_loads`. Five adjustable loads include an inverse calibration, compression stop, assisted incline and old-position release. The force diagram tracks the signed resultant.
- FM SoW table 7, rows 2–3 and §3.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by resolving forces in two coordinate systems, reconstructing both spring parameters and testing positivity and release acceleration. Compared 32,760 earlier prompts and 4 FM bank files. Checked 2,419 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 56 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,224 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 24 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Hooke’s law · 4.3 Multiple elastic elements and geometry

- Added `/lessons/9231/fm/multiple-elastic-elements-and-geometry` and linked `fm_hooke_systems`. Five experiments reconnect springs and move junctions between horizontal, vertical, symmetric and unequal supports.
- FM SoW table 7, rows 2–3 and §3.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by checking piecewise extensions and independently adding vector forces for loaded joints and midpoint ties. Compared 32,790 earlier prompts and 4 FM bank files. Checked 2,424 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 72 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,226 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 64 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Hooke’s law · 4.4 Elastic potential energy and work

- Added `/lessons/9231/fm/elastic-potential-energy-and-work` and linked `fm_hooke_energy`. Five linked force and potential plots test contractions, zero crossings, opposed cords and gravity. Shading follows changes in the selected interval.
- FM SoW table 7, rows 2–3 and §3.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by integrating signed force areas, imposing zero energy for loose strings and solving the potential equation at a turning point. Compared 32,820 earlier prompts and 4 FM bank files. Checked 2,429 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 57 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,228 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 53 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Hooke’s law · 4.5 Motion, maximum speed and turning points

- Added `/lessons/9231/fm/motion-maximum-speed-and-turning-points` and linked `fm_hooke_speed`. Five animated journeys link signed motion to a squared-speed graph for a first descent, an offset release, an initial launch, an inclined track and a compressed spring.
- FM SoW table 7, rows 2–3 and §3.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by integrating the forces and checking the order of the vertex, the first reachable root and the change of acceleration. Compared 32,850 earlier prompts and 4 FM bank files. Checked 2,434 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 59 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,230 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 25 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Hooke’s law · 4.6 Elastic motion with friction

- Added `/lessons/9231/fm/elastic-motion-with-friction` and linked `fm_hooke_friction`. Five rough tracks compare static and sliding contact, a stop under tension, slack travel, descent and uphill reversal.
- FM SoW table 7, rows 2–3 and §3.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by integrating friction against path length on each active branch, testing the natural-length boundary and rechecking static feasibility at rest. Compared 32,880 earlier prompts and 4 FM bank files. Checked 2,439 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 53 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,232 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 26 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Hooke’s law · 4.7 Slack strings and multistage motion

- Added `/lessons/9231/fm/slack-strings-and-multistage-motion` and linked `fm_hooke_stages`. Five guided journeys trace free fall, upward slackening, two unobstructed anchor crossings and a transfer between opposing cords. Each boundary has a velocity and force reading.
- FM SoW table 7, rows 2–3 and §3.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by matching energies and speeds on each side of a change in constraint and comparing the first turning root with the available track. Compared 32,910 earlier prompts and 4 FM bank files. Checked 2,444 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 49 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,234 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 52 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Hooke’s law · 4.8 Elastic circular motion

- Added `/lessons/9231/fm/elastic-circular-motion` and linked `fm_hooke_circular`. Five rotatable spatial models link conical geometry, prescribed angular speed, two disc conditions and a hanging mass. An axial section follows the bead.
- FM SoW table 7, rows 2–3 and §3.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by resolving vertical and radial forces, including signed static friction and the full length of a cord through a smooth hole. Compared 32,940 earlier prompts and 4 FM bank files. Checked 2,449 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 61 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,236 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 22 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Hooke’s law · 4.9 Advanced mechanics and exam modelling

- Added `/lessons/9231/fm/advanced-elasticity-and-exam-modelling` and linked `fm_hooke_exam`. Five switchable energy plots cover inverse calibration, opposing sensor readings, a rough incline, a labelled §3.6 capture and a floor clearance.
- FM SoW table 7, rows 2–3 and §3.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by reconstructing both turning positions, comparing energy balances before and after impact, and testing the residual kinetic energy at the barrier. Compared 32,970 earlier prompts and 4 FM bank files. Checked 2,454 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 61 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,238 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 18 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Linear motion under a variable force · 5.1 Modelling Variable Acceleration

- Added `/lessons/9231/fm/modelling-variable-acceleration` and linked `fm_variable_time`. Five time experiments share an animated particle and switchable position, velocity and force graphs. Shaded areas report displacement and impulse.
- FM SoW table 8, row 2 and §3.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by differentiating and integrating the motion laws, splitting travel at true reversals and checking momentum and signed branches. Compared 33,000 earlier prompts and 4 FM bank files. Checked 2,459 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 90 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,240 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 46 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Linear motion under a variable force · 5.2 Time-dependent Forces

- Added `/lessons/9231/fm/time-dependent-forces` and linked `fm_variable_timeforces`. Five measured drives compare a polynomial, exponential, trigonometric cycle, rational tails and a delayed pulse. Position and force views link to signed area checks.
- FM SoW table 8, row 2 and §3.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by integrating each law twice with its own starting conditions, checking impulse by quadrature and separating the first reversal from maximum velocity. Compared 33,030 earlier prompts and 4 FM bank files. Checked 2,464 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 125 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,242 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 30 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Linear motion under a variable force · 5.3 Position-dependent Forces

- Added `/lessons/9231/fm/position-dependent-forces` and linked `fm_variable_position`. Five force and energy graphs mark inaccessible positions, including the region beyond a second algebraic root. The restoring model distinguishes outward and returning velocities.
- FM SoW table 8, row 2 and §3.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by integrating force in space, testing signs and limits on each interval and recovering the derivative of squared speed. Compared 33,060 earlier prompts and 4 FM bank files. Checked 2,469 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 85 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,244 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 58 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Linear motion under a variable force · 5.4 Linear Resistance and Stopping

- Added `/lessons/9231/fm/linear-resistance-and-stopping` and linked `fm_variable_resistance`. Five time experiments trace coasting, approaches from both sides of steady velocity, a vertical launch, a friction brake and a switched drive.
- FM SoW table 8, row 2 and §3.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by substituting into the differential equation, checking both sides of the switch and integrating the braking distance up to the first zero. Compared 33,090 earlier prompts and 4 FM bank files. Checked 2,474 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 111 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,246 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 50 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Linear motion under a variable force · 5.5 Quadratic Resistance and Nonlinear Models

- Added `/lessons/9231/fm/quadratic-resistance-and-nonlinear-models` and linked `fm_variable_nonlinear`. Five live models explore reciprocal coasting, approach from above or below, vertical launch, speed after a drop and braking to rest.
- FM SoW table 8, row 2 and §3.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by integrating each branch, testing the force sign on reversal and recovering speed at the launch height. Compared 33,120 earlier prompts and 4 FM bank files. Checked 2,479 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 107 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,248 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 45 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Linear motion under a variable force · 5.6 Terminal Speed, Limiting Distance and Power

- Added `/lessons/9231/fm/terminal-speed-limiting-distance-and-power` and linked `fm_variable_limits`. Five interactive investigations compare initial gaps, linear and square-root drag, free acceleration and motor power against linear or fixed resistance.
- FM SoW table 8, row 2 and §3.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using time and distance integrals, sign-preserving gaps and independent work and energy balances. Compared 33,150 earlier prompts and 4 FM bank files. Checked 2,484 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 90 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,250 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 65 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Linear motion under a variable force · 5.7 Inverse Problems and Motion Analysis

- Added `/lessons/9231/fm/inverse-problems-and-motion-analysis` and linked `fm_variable_inverse`. Five motion investigations link velocity and position sensors to unknown forces, finite observation windows, turning thresholds and a limiting position.
- FM SoW table 8, row 2 and §3.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks by solving independent sensor equations, comparing all speed candidates and evaluating signed integrals and limiting gaps. Compared 33,180 earlier prompts and 4 FM bank files. Checked 2,489 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 103 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,252 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 22 mappings and 22 local table checksums matched.

### 2027-01-01 · 9231 FM Linear motion under a variable force · 5.8 Multistage Motion and Exam Modelling

- Added `/lessons/9231/fm/multistage-motion-and-exam-modelling` and linked `fm_variable_multistage`. Five investigations follow competing triggers, lift and flight, power cutoff, two drag laws and braking. Force plots show both one-sided forces at the same instant. Six earlier motion plots passed additional Edge touch checks.
- FM SoW table 8, row 2 and §3.5. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 answer keys, six examples and three independent tasks using first admissible roots, matching of both state variables, work, impulse and exact stopping distances. Compared 33,210 earlier prompts and 4 FM bank files. Checked 2,494 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 96 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,254 native tests and 12 Edge checks passed, including 375 and 1280 px, touch, board, themes, A4 and no-JS reading. Both Practice snapshots, 24 mappings and 22 local table checksums matched.

### 2027-01-01 · 9709 Probability & Statistics 2 · public lesson queue

- Moved the five Paper 6 units after 9231 FM 5.8. Mapped 31 planned hours to all 21 objective rows in tables 2–6 of the local Statistics 2 scheme and checked the [2026–27 syllabus](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=37).
- Start with Poisson probabilities and count events. Retain 886 existing local book entries. The local snapshot has no S2 course or matching content package. Use stand-alone reading and presentation pages without database writes or new Practice dependencies. P2 remains deferred.

### 2027-01-01 · 9709 S2 The Poisson distribution · 1.1 Poisson probabilities and count events

- Added `/lessons/9709/s2/poisson-probabilities-and-count-events` with a stand-alone reader and revision sheet. The public S2 book starts with event matching, a time window, point probabilities, adjacent terms and a probability-card experiment. Static notes link to each interactive exercise without any database course dependency.
- 9709 S2 table 2, row 2 · §6.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 keys, six examples and three independent tasks by direct factorial evaluation, time scaling and independent checks of tied modes and adjacent ratios. Compared 33,240 earlier prompts and 8 S1 bank files. Checked 2,499 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 82 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,256 native tests and 12 Edge checks passed, including 375 and 1280 px, board, themes, A4 and no-JS reading. Preserved the 886 earlier entries, S1 and standalone Practice views, 38,703 mappings and 22 local table checksums.

### 2027-01-01 · 9709 S2 The Poisson distribution · 1.2 Tails and intervals for Poisson counts

- Added `/lessons/9709/s2/poisson-tails-and-intervals` with a stand-alone reader and revision sheet. Five adjustable diagrams show exact cutoffs, complementary tails, a sliding band, disjoint outer tails and rescaled conditional weights.
- 9709 S2 table 2, row 2 · §6.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 keys, six examples and three independent tasks by enumerating the included integers, evaluating independent factorial sums and checking every conditional denominator. Compared 33,270 earlier prompts and 8 S1 bank files. Checked 2,504 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 95 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 234 native tests and 12 Edge checks passed, including 375 and 1280 px, board, themes, A4 and no-JS reading. Preserved the 886 earlier entries, S1 and standalone Practice views, 38,703 mappings and 22 local table checksums.

### 2027-01-01 · 9709 S2 The Poisson distribution · 1.3 Mean, variance and an unknown rate

- Added `/lessons/9709/s2/poisson-mean-variance-and-rate` with a stand-alone reader and revision sheet. A parameter graph relates the spread, consecutive and separated probability ratios, empty windows and non-unique fits to trial means.
- 9709 S2 table 2, rows 2, 3 · §6.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 keys, six examples and three independent tasks by solving ratio equations, evaluating logarithms and checking turning points and brackets on both branches. Compared 33,300 earlier prompts and 8 S1 bank files. Checked 2,509 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 67 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 236 native tests and 12 Edge checks passed, including 375 and 1280 px, board, themes, A4 and no-JS reading. Preserved the 886 earlier entries, S1 and standalone Practice views, 38,703 mappings and 22 local table checksums.

### 2027-01-01 · 9709 S2 The Poisson distribution · 1.4 Modelling events over time and space

- Added `/lessons/9709/s2/modelling-poisson-events` with a stand-alone reader and revision sheet. Five experiments compare simulated single and paired streams, observation time, surface area, joint silence and repeated windows. After the browser run, tightened two slider labels and rechecked all 34 values, 340 layouts, lint and five targeted tests.
- 9709 S2 table 2, row 4 · §6.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 keys, six examples and three independent tasks by calculating union lengths, conditioning on shared windows and independently verifying the binomial model for empty intervals. Compared 33,330 earlier prompts and 8 S1 bank files. Checked 2,514 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 50 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 238 native tests and 12 Edge checks passed, including 375 and 1280 px, board, themes, A4 and no-JS reading. Preserved the 886 earlier entries, S1 and standalone Practice views, 38,703 mappings and 22 local table checksums.

### 2027-01-01 · Queue 9709 Pure Mathematics 2 after Statistics 2

- Mapped the six P2 units and 18 SoW rows to 28 lesson slots. Identified 27 existing P3 sections for comparison and a separate trapezium rule lesson.
- Verified all candidate section numbers against the local book. The first 70 queued units and separate reviews are unchanged. S2 continues in the current shift.

### 2027-01-01 · 9709 S2 The Poisson distribution · 1.5 Approximating binomial counts by Poisson

- Added `/lessons/9709/s2/binomial-to-poisson` with a stand-alone reader and revision sheet. Five labs screen trial designs, compare individual masses and tails, reverse frequent successes and explore convergence with fixed mean.
- 9709 S2 table 2, row 5 · §6.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 keys, six examples and three independent tasks by independent binomial convolution, Poisson sums and comparison of exact and approximate decisions. Compared 33,360 earlier prompts and 8 S1 bank files. Checked 2,519 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 81 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 240 native tests and 12 Edge checks passed, including 375 and 1280 px, board, themes, A4 and no-JS reading. Preserved the 886 earlier entries, S1 and standalone Practice views, 38,703 mappings and 22 local table checksums.

### 2027-01-01 · 9709 S2 The Poisson distribution · 1.6 Normal approximation to Poisson counts

- Added `/lessons/9709/s2/poisson-to-normal` with a stand-alone reader and revision sheet. Five normal overlays compare count shapes, inclusive and strict tails, intervals, one-unit strips and neighbouring trigger values.
- 9709 S2 table 2, row 6 · §6.1. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 keys, six examples and three independent tasks by integrating the normal density independently and checking quantiles, neighbouring cut-offs and Poisson tails. Compared 33,390 earlier prompts and 8 S1 bank files. Checked 2,524 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 78 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,266 native tests and 12 Edge checks passed, including 375 and 1280 px, board, themes, A4 and no-JS reading. Preserved the 886 earlier entries, S1 and standalone Practice views, 38,703 mappings and 22 local table checksums.

### 2027-01-01 · 9709 S2 Linear combinations of random variables · 2.1 Shifting and scaling a random variable

- Added `/lessons/9709/s2/shifting-and-scaling` with a stand-alone reader and revision sheet. Five labs track paired outcomes under translation, reflection and inversion, graph variance against SD and design a scale.
- 9709 S2 table 3, row 2 · §6.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 keys, six examples and three independent tasks by exact two-point distributions, weighted second moments, inverse rules, a collapsed scale and composed transforms. Compared 33,420 earlier prompts and 8 S1 bank files. Checked 2,529 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 86 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,268 native tests and 12 Edge checks passed, including 375 and 1280 px, board, themes, A4 and no-JS reading. Preserved the 886 earlier entries, S1 and standalone Practice views, 38,703 mappings and 22 local table checksums.

### 2027-01-01 · 9709 S2 Linear combinations of random variables · 2.2 Sums, differences and independent copies

- Added `/lessons/9709/s2/sums-and-differences` with a stand-alone reader and revision sheet. Five experiments change a joint distribution, compare contributions, sums and averages, and collect shared inputs. After the browser checks, clarified two term-count captions and rechecked all 340 layouts, lint and five targeted tests.
- 9709 S2 table 3, row 2 · §6.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 keys, six examples and three independent tasks by enumerating independent and paired outcomes and checking second moments, shared errors and the minimum variance weight. Compared 33,450 earlier prompts and 8 S1 bank files. Checked 2,534 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 95 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 246 native tests and 12 Edge checks passed, including 375 and 1280 px, board, themes, A4 and no-JS reading. Preserved the 886 earlier entries, S1 and standalone Practice views, 38,703 mappings and 22 local table checksums.

### 2027-01-01 · 9709 S2 Linear combinations of random variables · 2.3 Combining normal variables

- Added `/lessons/9709/s2/combining-normal-variables` with a stand-alone reader and revision sheet. Five shaded-curve experiments cover reflections, weighted totals, differences, batch size and inverse areas with a reusable normal plot.
- 9709 S2 table 3, row 2 · §6.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 keys, six examples and three independent tasks using independent quantiles, numerical integration, weighted moments and adjacent integer service cut-offs. Compared 33,480 earlier prompts and 8 S1 bank files. Checked 2,539 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 85 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 248 native tests and 12 Edge checks passed, including 375 and 1280 px, board, themes, A4 and no-JS reading. Preserved the 886 earlier entries, S1 and standalone Practice views, 38,703 mappings and 22 local table checksums.

### 2027-01-01 · 9709 S2 Linear combinations of random variables · 2.4 Adding independent Poisson counts

- Added `/lessons/9709/s2/adding-poisson-counts` with a stand-alone reader and revision sheet. Five experiments contrast independent streams, unequal exposure, conditional splits, repeated counts and overlapping regions.
- 9709 S2 table 3, row 2 · §6.2. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 keys, six examples and three independent tasks by enumerating weighted and conditional splits and recovering disjoint component means and variances. Compared 33,510 earlier prompts and 8 S1 bank files. Checked 2,544 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 70 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,274 native tests and 12 Edge checks passed, including 375 and 1280 px, board, themes, A4 and no-JS reading. Preserved the 886 earlier entries, S1 and standalone Practice views, 38,703 mappings and 22 local table checksums.

### 2027-01-01 · 9709 S2 Continuous random variables · 3.1 Probability density and total area

- Added `/lessons/9709/s2/probability-density-and-total-area` with a stand-alone reader and revision sheet. Five labs adjust widths, rectangular heights, powers, signed areas and endpoints. The density plot supports interval shading and accessible tables.
- 9709 S2 table 4, row 2 · §6.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 keys, six examples and three independent tasks using exact integrals, minimum heights, endpoint constraints and numerical checks on each displayed curve. Compared 33,540 earlier prompts and 8 S1 bank files. Checked 2,549 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 108 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,276 native tests and 12 Edge checks passed, including 375 and 1280 px, board, themes, A4 and no-JS reading. Preserved the 886 earlier entries, S1 and standalone Practice views, 38,703 mappings and 22 local table checksums.

### 2027-01-01 · 9709 S2 Continuous random variables · 3.2 Probabilities over intervals

- Added `/lessons/9709/s2/density-intervals` with a stand-alone reader and revision sheet. Five experiments clip events to their support, slide fixed-width intervals, combine tails, compare available areas and repeat independent measurements.
- 9709 S2 table 4, rows 2, 3 · §6.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 keys, six examples and three independent tasks by exact integration, complementary regions, conditional ratios and exhaustive repeated-event checks. Compared 33,570 earlier prompts and 8 S1 bank files. Checked 2,554 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 144 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 254 native tests and 12 Edge checks passed, including 375 and 1280 px, board, themes, A4 and no-JS reading. Preserved the 886 earlier entries, S1 and standalone Practice views, 38,703 mappings and 22 local table checksums.

### 2027-01-02 · 9709 S2 Continuous random variables · 3.3 Medians and percentiles by area

- Added `/lessons/9709/s2/percentiles-by-area` with a stand-alone reader and revision sheet. Five models balance tails, invert lower and upper areas, link quartiles to width and bracket a percentile numerically.
- 9709 S2 table 4, row 3 · §6.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 keys, six examples and three independent tasks using exact substitution, direct quadrature, independent root finding and interval checks at rounding boundaries. Compared 33,600 earlier prompts and 8 S1 bank files. Checked 2,559 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 114 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 256 native tests and 12 Edge checks passed, including 375 and 1280 px, board, themes, A4 and no-JS reading. Preserved the 886 earlier entries, S1 and standalone Practice views, 38,703 mappings and 22 local table checksums.

### 2027-01-02 · 9709 S2 Continuous random variables · 3.4 Mean and variance from a density

- Added `/lessons/9709/s2/density-mean-and-variance` with a stand-alone reader and revision sheet. Five experiments balance a curve, weight its heights, minimise squared loss, rescale a variable and explore a signed first moment.
- 9709 S2 table 4, row 3 · §6.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 keys, six examples and three independent tasks by exact integration, independent quadrature and direct checks of centred moments. Compared 33,630 earlier prompts and 8 S1 bank files. Checked 2,564 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 143 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 258 native tests and 12 Edge checks passed, including 375 and 1280 px, board, themes, A4 and no-JS reading. Preserved the 886 earlier entries, S1 and standalone Practice views, 38,703 mappings and 22 local table checksums.

### 2027-01-02 · 9709 S2 Continuous random variables · 3.5 Densities on an infinite interval

- Added `/lessons/9709/s2/densities-on-an-infinite-interval` with a stand-alone reader and revision sheet. Adjust an upper bound, subtract two tails, locate percentiles, test a weighted integral and vary a waiting-time rate. The arrows show the part of each curve extending off the plot.
- 9709 S2 table 4, rows 2, 3 · §6.3. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 keys, six examples and three independent tasks using improper integrals, numerical quadrature, symbolic limits and independent checks of conditional probabilities. Compared 33,660 earlier prompts and 8 S1 bank files. Checked 2,569 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 148 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,284 native tests and 12 Edge checks passed, including 375 and 1280 px, board, themes, A4 and no-JS reading. Preserved the 886 earlier entries, S1 and standalone Practice views, 38,703 mappings and 22 local table checksums.

### 2027-01-02 · 9709 S2 Sampling and estimation · 4.1 Populations, samples and randomness

- Added `/lessons/9709/s2/populations-and-samples` with a stand-alone reader and revision sheet. Five interactive surveys reveal a sample, process random labels, expose incomplete lists, vary sample means and compare fixed partners with unrestricted pairs.
- 9709 S2 table 5, row 2 · §6.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 keys, six examples and three independent tasks by replaying random blocks and independently enumerating selections and possible pairs. Compared 33,690 earlier prompts and 8 S1 bank files. Checked 2,574 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 27 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 2,286 native tests and 12 Edge checks passed, including 375 and 1280 px, board, themes, A4 and no-JS reading. Preserved the 886 earlier entries, S1 and standalone Practice views, 38,703 mappings and 22 local table checksums.

### 2027-01-02 · 9709 S2 Sampling and estimation · 4.2 Sampling bias and reliability

- Added `/lessons/9709/s2/sampling-bias` with a stand-alone reader and revision sheet. Use a survey grid and an exact distribution plot to test coverage, non-response, repeated entries, regular intervals and the effect of sample size on bias.
- 9709 S2 table 5, row 3 · §6.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 keys, six examples and three independent tasks using independent response totals, all starting positions, exact repeated-sample moments and contextual reviews. Compared 33,720 earlier prompts and 8 S1 bank files. Checked 2,579 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 36 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 264 native tests and 12 Edge checks passed, including 375 and 1280 px, board, themes, A4 and no-JS reading. Preserved the 886 earlier entries, S1 and standalone Practice views, 38,703 mappings and 22 local table checksums.

### 2027-01-02 · 9709 S2 Sampling and estimation · 4.3 The distribution of a sample mean

- Added `/lessons/9709/s2/sample-means` with a stand-alone reader and revision sheet. Enumerate means, switch between sums and means, compare variances, set a precision goal and see why repeated copies give no new information.
- 9709 S2 table 5, row 4 · §6.4. Six examples, 30 original questions and 21 timed picks in 60 minutes.
- Verified 30 keys, six examples and three independent tasks by enumerating ordered samples, integrating discrete weights and testing boundary sample sizes. Compared 33,750 earlier prompts and 8 S1 bank files. Checked 2,584 activity keys, 1,020 SVG states, 135 Night settings, 85 touch positions and 61 no-script KaTeX expressions.
- TypeScript, ESLint, Webpack, 266 native tests and 12 Edge checks passed, including 375 and 1280 px, board, themes, A4 and no-JS reading. Preserved the 886 earlier entries, S1 and standalone Practice views, 38,703 mappings and 22 local table checksums.
