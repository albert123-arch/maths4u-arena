# Stage 12B · 9709 Mechanics · Power

10 December 2026 · Local QA edition `9709-m1-energy-work-power@1.2.0`

| Arena lesson extended | Multiple choice | Short answer | Written | Retained package tasks |
|---|---:|---:|---:|---:|
| Average power, driving force and acceleration | 8 | 12 | 6 | 139 |

Stage 11 lists a Chapter 8 archive and no separate Power bank. This edition extends the existing Power lesson with newly authored Maths4U material. The syllabus and the local Mechanics teacher guide informed the scope. The new questions, worked steps and diagrams are independently authored. The three new modules cover the weighted average across phases, driving force and acceleration on a slope, and instantaneous energy rates and braking. The five earlier sections and their checks keep their existing anchors. [Cambridge 9709 syllabus, §4.5](https://www.cambridgeinternational.org/Images/697427-2026-2027-syllabus.pdf#page=33)

The reader, QuestionViewer and Classroom Mode are enabled for Power. The other four lessons keep their authored content, including the Chapter 8 modules and the Energy in Stages lesson. The new SVG labs model average power, engine force and steady speed, and signed energy rates. Zero speed leaves the constant-power driving force undefined. A downhill gradient that already overcomes resistance has no positive steady speed supplied by a forward-driving engine in this model.

The converter checks new IDs and normalised stems against the existing Mechanics banks. The local edition adds three worked examples, three formative checks and three prerequisite checks. Short-answer fields accept exact fractions and permitted rounding, preserve the sign of the quantity and check any units entered. Written problems carry part-by-part indicative marks and use existing paper self-study and solution access.

## Local import and preservation

The dry run from 1.1.0 proposed 26 creations and 139 skips, with zero updates, retirements, lesson changes or progress resets. The matching plan applied in the isolated QA database and the repeat plan returned `ALREADY_APPLIED` with 165 skips. All 31 before-and-after digests matched across 9,516 checked rows, including retained task versions, assignments, answers, reviews, bookmarks, archives and learning progress.

```powershell
python -X utf8 scripts/content/prepare-m1-power-stage12b.py
.\.local\node22\node.exe node_modules/tsx/dist/cli.mjs scripts/content/install-m1-forces-stage12b.mts --power
.\.local\node22\node.exe node_modules/tsx/dist/cli.mjs scripts/content/install-m1-forces-stage12b.mts --power --apply
```

## Preview

- [Power lesson](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_energy_power#arena9709m1-ch09-module-01)
- [Driving force and steady speed](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_energy_power#arena9709m1-ch09-module-02)
- [A4 revision sheet](http://127.0.0.1:3196/courses/maths4u-9709-m1/topics/orig_9709_m1_energy_power?view=revision)

## Verification

Independent calculations reproduced all twelve short-answer keys and sixteen exact values in the six written problems. Webpack, TypeScript, focused ESLint and 80 native tests passed. Edge passed five Power scenarios and five Work and Energy regression scenarios. The Power checks covered 375px and 1280px layouts, SVG scaling, weighted averages, acceleration and braking conditions, exact and rounded answers, Classroom Mode and View as student. The revision sheet printed to one A4 page with JavaScript disabled. The chapter, Power lesson and health checks returned HTTP 200 in the local preview.

## Changed files

- [Versioned Power bank](../content/original/9709-m1/energy-work-power-stage12b-power.json), [study modules](../content/original/9709-m1/power-stage12b-study.json), [authoring source](../scripts/content/prepare-m1-power-stage12b.py) and [guarded importer](../scripts/content/install-m1-forces-stage12b.mts).
- [Power explorer](../src/components/m1-power-explorer.tsx), [mechanics model](../src/lib/m1-power-model.ts), and shared lesson, Classroom Mode and answer registration.
- [Native tests](../tests/m1-power-stage12b.test.ts) and [browser tests](../tests/ux-browser/m1-power-stage12b.spec.ts).
