# Stage 12G · IGCSE 0580 Chapter 38 · Statistics

The isolated edition `0580-statistics@1.1.0` integrates the owner archive `0580_Chapter38_Statistics_Codex.zip` with SHA-256 `29e8b5942b212f9928e111a0315a521eb87e848e035e87a8fee4dcd8936ca8ec`. It retains the twelve `igcse-0580-statistics-` lesson IDs. The seven shared lessons include scatter and best fit. The remaining five are Extended. The previous grouped-data notes explained the midpoint method but lacked an explicit comparison of an ungrouped table, grouped integer counts and grouped continuous measurements in one model. The edition adds that comparison and worked practice for grouped discrete counts. The existing lesson notes already tagged Extended topics, and paper navigation now uses the same scope. [Cambridge Core syllabus](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=30) · [Cambridge Extended syllabus](https://www.cambridgeinternational.org/Images/662466-2025-2027-syllabus.pdf#page=55)

| Existing lesson suffix | Short | Chart construction within Short |
| --- | ---: | ---: |
| `data-and-tables` | 20 | 0 |
| `averages-and-range` | 16 | 0 |
| `frequency-tables` | 16 | 0 |
| `bar-charts-and-pictograms` | 16 | 16 |
| `pie-charts` | 16 | 8 |
| `stem-and-leaf` | 16 | 12 |
| `scatter-diagrams` | 20 | 12 |
| `quartiles-and-spread` | 20 | 0 |
| `grouped-data` | 20 | 0 |
| `cumulative-frequency` | 16 | 12 |
| `percentiles-from-graphs` | 16 | 0 |
| `histograms` | 20 | 12 |
| **Added** | **212** | **72** |

The chapter adds 120 shared and 92 Extended practice tasks. It deduplicates normalised prompts with their chart data and compares same-givens candidates against the 360 existing records. The reviewed candidates use different datasets, units or requested outcomes. Four additional box plots run as optional exercises in the quartiles lesson. They use the same chart editor and server checker with device-local drafts. Their IDs are outside the practice bank, mastery, assignments and held-out papers.

The chart editor supports bar, dual bar, stacked bar, pictogram, pie, stem-and-leaf, scatter, cumulative frequency and histogram constructions in ordinary practice and teacher assignments. It accepts keyboard entry and pointer input on plotted charts, supports undo/reset and allows the artwork to be enlarged. The cumulative-frequency curve joins the learner’s ordered points with monotone interpolation over the supplied axes. The scatter editor lets learners place their own two endpoints. The automatic score covers the crosses, and the teacher reviews the merit of the line and the method. For other constructions, the server checks the complete chart and uses the remaining source marks as review criteria. Scalar fields check exact fractions, equivalent decimals, source rounding and graph scales. Histogram bars use the true interval widths and distinguish a zero height from an empty field.

The edition adds 24 worked examples, twelve interactive models, twelve A4 revision sheets and two staff-only tests. Each test has twelve questions worth 37 marks, including 18 shared Core marks. The package includes 40 statement and 72 protected solution figure placements. Dedicated teacher endpoint permissions also apply to its assessment illustrations and keys.

The source QA recalculated 264 records with 1,588 Python assertions, 2,467 JavaScript checks and 46 offline browser checks. The original scripts used absolute development paths. The rerun used the extracted archive, rebuilt the combined record fixture from its JSON and used Chromium Edge. The visual audit checked transformed SVG text bounds for 157 placements. The guarded local import created 212 mappings and retained all 360 prior mappings. Its 31 preservation snapshots matched across 11,047 rows. The repeat plan returned `ALREADY_APPLIED` with 572 skips.

Webpack, TypeScript, scoped ESLint, strict KaTeX and 193 native tests passed. Twenty-eight Arena Chromium scenarios passed across the chapter run and focused reruns, including mobile touch emulation, keyboard controls, chart zoom, optional and assignment drafts, progress, bookmarks, staff permissions and twelve one-page A4 sheets. Two further browser regressions checked Probability and Transformations and vectors. The chapter and health routes returned HTTP 200. The client JavaScript scan found no held-out assessment IDs or titles.

Regenerate with `python scripts/content/prepare-0580-stage12g.py <owner ZIP> --statistics`. The guarded installer flag is `--igcse-statistics`.
