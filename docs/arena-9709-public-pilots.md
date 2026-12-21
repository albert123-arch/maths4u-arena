# 9709 public lesson pilots · local QA · 21 December 2026

Both English pilots use the existing 1.1.0 lesson pages. Each has eight steps, 60 minutes of planned teaching time and an A4 handout. The earlier reference, quick revision sheet, question links and practice rules remain available. Read and Presentation share the current draft, example, prediction and lab state in the page. A reload starts a fresh teaching session. Only the original practice and progress services handle assessed work.

## Scope and authorship

| Existing topic | Scope and local scheme of work | Worked decision and independent check |
| --- | --- | --- |
| [S1 8.1 · Normal areas](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=36) · `orig_9709_s1_norm_normal_areas` | 9709 §5.5. `9709_y20-22_sw_ProbStat1_v2.docx`, table 6, rows 2–3. Normal model, standardisation, probabilities and an inverse boundary. | Distinguish variance from standard deviation. Shade the late journeys, shift the mean and compare theoretical probabilities with a seeded sample. Use a different distribution to find a packet mass tail, an interval and a journey time cutoff. |
| [P1 1.1 · Quadratics](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=19) · `orig_quadratics_factorisation` | 9709 §1.1. `9709_y20-22_sw_Pure1_v2.docx`, table 3, rows 2–4. Factorisation, quadratic formula, vertex and number of real roots. | Keep the zero root in the recorded example. Predict intersections in two algebraic forms. Check a common factor, a monic pair, grouping, exact roots, tangency and a positive length. |

The supplied schemes are older editions. Scope was cross-checked against the linked 2026–27 syllabus. The pilots cover the listed skills only. The [normal calculations](https://www.savemyexams.com/a-level/maths/cie/20/probability-and-statistics-1/revision-notes/statistical-distributions/normal-distribution/calculations/) and [quadratic methods](https://www.savemyexams.com/a-level/maths/cie/20/pure-1/revision-notes/algebra-and-functions/quadratics/solving-quadratic-equations/) notes were used for a teaching-sequence comparison. The examples and diagrams are Maths4U material.

The P1 clip uses scenes 11–14 from the local Maths4U master in `output/videos/quadratics-valid-roots/`, starting at 03:34.667 and ending before 04:52.633. The standalone clip omits the full-length progress bar and the later question that overlaps an existing exercise. The worked equation is 3x² = 12x. The fresh check uses 2x² + 18x = 0. The 78-second MP4, poster and 21 English cues load on request only. Checked the cues against the narration script, decoded audio and video, seeking, pause and resume across formats, transcript and failure path. No upload or third-party player.

## Verification against local commit c21817d8

- Matched the ordered public questions, version mappings and first worked solution for both topics for a guest, a simulated student and View as student. S1 has 55 active questions and P1 has 57. All 153 existing task links across the two lessons and checksums of 22 local tables remained unchanged. The QA database was read-only.
- Tested the course links to notes and direct Practice, hint with draft, fresh variant, wrong and right checks, draft after reload, solution and next question. Tested the new ungraded checks independently. They reject progress events. No accounts were modified.
- Passed 36 native tests and 19 Playwright scenarios including the shared cone controls, a delayed script, media failure, keyboard, touch and both one-page A4 summaries. Inspected the rendered clip and a Night theme phone layout. TypeScript, ESLint, Webpack, local health and Git whitespace checks passed.

## Headless Chrome on loopback

Times below are milliseconds, median / maximum. Each pair of widths used ten fresh browser contexts per lesson before and after the change, each followed by a repeat visit. The opening measure runs from navigation until the frame after the notes report interactivity and a heading is present. Each presentation used 30 scripted clicks measured until the frame after the step changed. No media was requested during those measurements.

| Lesson and width | First before | First after | Repeat before | Repeat after | Step after | Step p95 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| S1 · 375 | 730 / 960 | 814 / 966 | 487 / 503 | 550 / 619 | 14 / 20 | 19 |
| S1 · 1280 | 730 / 885 | 818 / 860 | 478 / 517 | 520 / 560 | 14 / 23 | 19 |
| P1 · 375 | 660 / 907 | 775 / 797 | 442 / 570 | 531 / 573 | 15 / 22 | 21 |
| P1 · 1280 | 695 / 903 | 1751 / 3795 | 445 / 501 | 511 / 532 | 16 / 30 | 24 |

Decoded lesson HTML increased from 917,948 to 965,954 bytes for S1 and from 1,195,543 to 1,265,637 bytes for P1. The slower P1 desktop starts did not recur in ten additional fresh contexts with resource timings enabled (median 777 ms, maximum 867 ms). The initial delay remains unexplained. School network speed, the actual classroom panel, real account writes and learning outcomes with pupils have not been measured.
