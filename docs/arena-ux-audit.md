# Stage 0 · Arena UX and performance audit

8 December 2026 · local checkout `0519a161` · existing production build `M6HMSkJcmtqEjr7IUeb_a` · Next.js 16.4.5. The build ID identifies the measured artifact. Its source commit was not independently attested.

**Finding.** Starting a lesson can visibly stall. At 375 px with Chrome's 4× CPU slowdown, Circular Motion recorded a 1,339 ms main-thread task during startup. Cold server startup also delayed the first Moments document. Once ready, both mechanics explorers processed all eight tested slider updates without a 50 ms task, even under slowdown. The runs reproduced startup and hint latency, but no persistent lockup.

## Routes and implementation

All URLs below are Arena paths. The measured guest lessons returned 200.

| Requested case | Profiled URL |
|---|---|
| Further Mechanics Moments | `/courses/maths4u-9231-mechanics/topics/fm_equilibrium_moments` |
| Circular Motion, angular and linear motion | `/courses/maths4u-9231-mechanics/topics/fm_circular_angular` |
| Further Pure 2 Polar Coordinates | The installed lesson is under **Further Pure 1** at `/courses/maths4u-9231-fp1/topics/fp1_polar_coordinates`. Substituting the FP2 course slug returned 404 and zero lesson roots. Use the canonical FP1 URL for comparisons. |

| Surface | Current behavior and reusable implementation |
|---|---|
| Home and return paths | `src/app/(site)/[[...page]]/page.tsx` delegates to `src/lib/public-pages.tsx`. On English home, `src/lib/home-role-routing.ts` resolves the session/view on the server and redirects in admin, teacher, student priority. Guests see `src/components/discovery-home.tsx`. Login honors a validated local return path via `src/lib/auth-navigation.ts`. Russian root has its own direction redirect. |
| Shared and role navigation | English/Russian layouts use `src/components/site-document.tsx` for language, theme, fonts, design tokens and CSS. `src/components/platform.tsx` loads `auth/me`, supplies actor, view and basket contexts, and chooses main content. `site-header.tsx` handles responsive navigation and account controls. Student dashboard/review, teacher classes/assignments/marking, and `AdminWorkspace` have distinct entry points in `src/components/{student-dashboard,teacher-dashboard,admin-dashboard}.tsx`. Header suppression on board, marking and admin pages is conditional on view mode. Keep the server permission checks when changing these layouts. |
| Course to lesson | `src/lib/public-chapters.ts` builds filtered chapter/lesson links. CourseCatalogScreen in `src/components/catalog-screen.tsx` renders chapter links, counts and breadcrumbs. It seeds the course list with server data and refreshes it via useResource on mount. `src/lib/public-learning-topic.ts` resolves the published version and fingerprint. `public-pages.tsx` handles canonical chapter redirects, revision sheets, legacy practice and visible question mappings. Reuse the existing chapter paths, current-topic picker, items and section anchors. |
| Lesson reading | `src/components/square-lesson.tsx` owns Notes, Examples, Practice, Exam-style and Review, active section, question selection and resume. `lesson-study.tsx` provides responsive contents, glossary, checkpoints, optional material and progressive worked steps. `ui.tsx` supplies MathContent, with mechanics figures handled by `mechanics-figures.tsx` and zoom by `diagram-zoom.tsx`. |
| Questions and evidence | `src/lib/square-content.ts` builds display DTOs. SquareQuestionForm restores versioned drafts and saves on change. Submit sends UID, answers, event key and version to the package check endpoint. `src/lib/square-learning.ts` checks access, runs the deterministic grader and conditionally records authenticated evidence. `src/components/square-progress.tsx` handles guest-device and account progress. Inline YourTurn checkpoints have separate checks and on-demand worked solutions in `lesson-study.tsx` and `study-checkpoint-progress.tsx`. |
| Mathematical models | `lesson-study.tsx` dispatches block kinds through dynamic imports. `equilibrium-explorer.tsx` and `circular-explorer.tsx` own local input state, compute the current model and update SVG and accessible results together. Circular calculations use `src/lib/circular-exploration-model.ts`. Polar supplied figures are included in the baseline below. No mechanics slider was exercised on Polar. |
| Classroom presentation and worksheets | `src/components/lesson-presentations.tsx` manages authorized topic links, `smart-board.tsx` provides the teacher board player, fullscreen, controls and blanking, and `src/lib/presentations.ts` supplies server operations. For worksheet-like tasks, `src/components/editors.tsx` provides WorkEditor and TopicAssignmentEditor, backed by the task basket, class selection and works endpoint. `study-revision.tsx` and `print-revision.tsx` supply a printable revision sheet. The inspected flows expose assignment creation and revision printing. A custom printable worksheet composer was not identified. |

## Browser baseline

Headless Chrome 158.0.8127.108, Windows, loopback standalone server, existing isolated curriculum QA database, guest, fresh contexts, light theme, 900 px height, default network and CPU unless specified. Playwright blocked off-origin traffic and disabled HTTP caching through routing. Viewport width alone does not emulate a phone. Each cell is one observation. Order was Moments → Circular → Polar, desktop then narrow, with one server process per series. First desktop Moments includes process cold start. These values are neither field percentiles nor production-host timings.

| Lesson, width | TTFB / DOMContentLoaded / load (ms) | Document bytes, decoded | Resource entries / RSC entries | DOM elements / KaTeX roots | Inline SVG / SVG images | Renderer task / script / layout (ms) | Practice POST (ms) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Moments, 1280 | 3565 / 3841 / 4014 | 617230 | 27 / 0 | 3805 / 118 | 4 / 1 | 612 / 115 / 255 | 141 |
| Circular, 1280 | 723 / 931 / 1068 | 405287 | 33 / 7 | 3037 / 57 | 3 / 1 | 528 / 122 / 165 | 120 |
| Polar, 1280 | 957 / 1137 / 1262 | 502831 | 37 / 8 | 3332 / 70 | 9 / 4 | 438 / 88 / 141 | 85 |
| Moments, 375 | 686 / 853 / 1027 | 617230 | 31 / 3 | 3803 / 118 | 4 / 1 | 439 / 89 / 161 | 110 |
| Circular, 375 | 739 / 953 / 1070 | 405287 | 29 / 3 | 3036 / 57 | 3 / 1 | 502 / 128 / 164 | 126 |
| Polar, 375 | 773 / 1003 / 1153 | 502831 | 32 / 3 | 3336 / 70 | 9 / 4 | 545 / 119 / 176 | 108 |

Navigation and Resource Timing, DOM selectors, CDP Performance metrics and a 50 ms Long Tasks observer were sampled after load plus 850 ms. Resource counts exclude the navigation and count completed entries at sampling time. Encoded resource bodies excluding HTML ranged from 839,330 to 862,914 bytes. Script and layout times are components of renderer work. Measured request time ends when the answer response finishes, before any subsequent paint. All six practice POSTs returned 200. No page exceptions or HTTP errors were observed on the canonical routes in this series.

## Reproduction and attribution

1. **Separate document delivery from interaction.** On a fresh standalone process, fetch only the three document URLs in order, consume the body, then repeat. A second series without a browser took 3053 / 621 / 626 ms on the first pass and 589 / 594 / 613 ms on the second. Cold Node Inspector samples included Zod parse/run (84/59 samples), module loading and GC. The registry in `src/lib/content-package-content.ts` validates packages during module initialization. Startup cost precedes browser hydration. Warm profiles had idle as their largest sampled function. These samples do not assign the entire cold penalty to schema parsing.
2. **Inspect SQL separately from HTTP.** A process-local probe counted outgoing MariaDB text-protocol SELECT packets, grouped by a hash of the full statement including its arguments. Each warm direct document read issued 12 SELECTs with 12 distinct hashes. Each touched ContentPackage three times, Lesson twice, Task twice and TaskVersion twice, alongside LessonVersion, ImportRecord and ContentRelease. The first cold document had one additional SELECT. Chapter publication, lesson visibility, immutable version resolution and question access have distinct roles. Both `publicChapters` and `topicAtPath` already use React request caching. No identical SELECT replay was observed within those warm requests. SQL time per statement and interactive-account SQL were not measured. Separately, in the topic assignment builder, both parent and child call `useResource("classes?manage=1")`. The hook fetches per mounted instance. Verify this particular duplication on an authenticated builder trace before changing it.
3. **Inspect the initial render.** `squarePublicLesson` prepares all practice prompts/field metadata before the visible UID filter and before the reader selects a question. `LessonStudy` mounts all sections/blocks, plus desktop and mobile contents and glossary. The page also mounts examples, practice and review. At default CPU the first observed React root commit was at 4160 / 1184 / 1325 ms on desktop and 1075 / 1185 / 1256 ms at 375 px. Initial windows recorded 4–7 root commits through hydration, session discovery and device state restoration. These timestamps mark observed commits. Hydration duration was not isolated. Root commits alone do not establish which descendants re-rendered.
4. **Stress startup and hints.** Repeat at 375 px with CDP `Emulation.setCPUThrottlingRate` set to 4. In Moments / Circular / Polar order, longest startup tasks were **525 / 1339 / 377 ms**. After scrolling to the first inline checkpoint and settling, click Hint. Its Event Timing durations were **128 / 112 / 104 ms**, with long tasks of **66 / 56 / 57 ms**. Event Timing is rounded and includes delay through the next paint. At default CPU the same hint clicks registered 16–40 ms. Every baseline hint and answer action triggered two full-root math overflow selector scans. The mutation observer in `square-lesson.tsx` schedules these on subtree changes and reads widths across the mounted lesson. This confirms repeated measurement work. Its exclusive contribution to latency has not been isolated.
5. **Isolate model updates and grading.** Focus the first mechanics slider, send eight ArrowRight events, verify its value changes, then fill the current practice form and submit one guest answer. Each model produced eight React root commits, zero lesson-wide overflow scans and zero API calls during those steps. At 4×, precise V8 coverage on Circular recorded eight executions of each of the two formula-rendering wrappers and 24 executions of the formula-block callback. `GravityNote` and `Formula` regenerate fixed KaTeX markup during input updates. This is confirmed avoidable work, though the slider did not freeze. Most lesson math already arrives as HTML from `src/lib/content.ts`. SVG counts include both KaTeX and diagram markup. No evidence singles out SVG painting as the cause of startup delay. Answer checks made one package check request each in the unthrottled action windows. Regular device draft writes are synchronous on input.

### What blocked the renderer

A separate 375 px, 4× run recorded Chromium timeline events during navigation through hydration. Timings below are from that run only. Child events nest inside their parent task.

| Lesson | Longest captured renderer task | Dominant nested event | Inline Next.js Flight script text |
|---|---:|---:|---:|
| Moments | 692 ms | Layout, 560 ms | 427,951 characters |
| Circular | 673 ms | EvaluateScript, 659 ms | 259,128 characters |
| Polar | 417 ms | EvaluateScript, 415 ms | 350,435 characters |

Moments spent most of the sampled stall laying out its document, which mounted 3,803 elements at this width in the baseline. Circular and Polar spent their longest tasks evaluating JavaScript. The inline Flight counts measure text in scripts containing `self.__next_f`. They establish payload size but do not identify the script responsible for the evaluation stalls. The trace did not isolate individual formula, SVG or React functions within those startup phases. Prioritize reducing initial layout on Moments and identifying the evaluated scripts on Circular and Polar before changing the models.

Local evidence files under the ignored `.local/` directory are `stage0-results.jsonl` (six guest sessions), `stage0-throttled.jsonl` (three stressed sessions), `stage0-server-results.jsonl` (six document/SQL profiles) and `stage0-trace-detail.txt` (three timeline summaries). To repeat, use the same build and isolated QA data, block external origins, start a fresh server per series, use a fresh browser context per page and preserve the stated page order. Collect initial metrics before scrolling, followed by Hint, slider when present, and guest practice submit. Keep the isolated document-only run separate from browser prefetch.

## Proposed stages · each requires separate authorization

| Stage | Smallest change to validate |
|---:|---|
| 1 | Share the learning home using the existing discovery components. Preserve explicit dashboard URLs, locale handling, login returns and view-lens semantics. Verify all four role entries. |
| 2 | Consolidate primary navigation in SiteHeader. Expose role tools through existing workspace routes. Check keyboard, mobile menu and server authorization. |
| 3 | Build book-style course and chapter navigation from publicChapters and existing chapter links. Test old URLs, topic anchors and archived visibility. |
| 4 | Simplify the lesson reading surface. Start with duplicated contents/glossary and independently mounted secondary sections. Compare DOM count, document bytes and startup traces. Preserve deep links and print. |
| 5 | Bound overflow checks to changed containers and measure section tracking on scroll. Retain focusable equation overflow and keyboard navigation. Compare Hint and answer traces at 375 px. |
| 6 | Isolate practice state and measure the cost of preparing inactive prompts. Reuse current validation, versions, draft keys and feedback. Test guest resume, student submission and teacher preview independently. |
| 7 | Reuse unchanged explorer formula markup across slider updates. Compare precise coverage and input-to-paint timings while checking SVG output and accessible results. |
| 8 | Surface existing presentation links and SmartBoard from the teacher learning interface. Verify owner permissions, blanking, fullscreen and return-to-lesson. |
| 9 | Connect task basket, topic assignment and revision printing to worksheet entry points. Agree the need for any new printable format before adding one. Check class lookup duplication and immutable task selection. |
| 10 | Repeat cold/warm profiles across the same pages and widths. Compare long tasks, SQL, prefetch and payloads, then test signed-in roles, View as student, progress, bookmarks and archive access before release consideration. |

Runtime scope was local guest lessons. Signed-in navigation, presentation and worksheet flows were inspected in source. No production trace, field INP, authenticated timing or multi-minute lockup was captured. The proposed stages change neither content nor data in this audit.
