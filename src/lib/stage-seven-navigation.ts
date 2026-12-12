export const stageSevenSlug = "maths4u-0862-stage-7";
export const stageSevenPath = "/courses/" + stageSevenSlug;
export const symmetryLessonId = "lower-0862-s7-polygons-symmetry";

export function isStageSeven(path: string) {
  const clean = path.replace(/^\/ru\//, "/");
  return clean === stageSevenPath || clean.startsWith(stageSevenPath + "/");
}

// The published numbers belong to lesson identities, so inserting a lesson
// cannot change the number in a teacher's existing instructions.
const chapters = [
  ["number_calculation", "place-value", "signed-integers", "powers-order", "factors-multiples"],
  ["algebra", "algebra-basics", "formulas", "equations-inequalities"],
  ["shape_measure", "polygons-symmetry", "shapes-lines", "area", "solids-volume", "views-surface", "angle-reasoning"],
  ["fractions_ratio", "fraction-links", "calculating-decimals", "calculating-fractions", "ratio-proportion"],
  ["probability", "probability-language", "probability-experiments"],
  ["sequences_graphs", "sequences", "functions", "straight-line-graphs", "rate-graphs"],
  ["position_transform", "scales-coordinates", "transformations"],
  ["statistics", "collecting-data", "sorting-tables", "bars-pies", "interpreting-graphs", "averages-range"],
  ["mathematical_thinking", "explain-with-models"],
];

export const stageSevenChapterNumbers = new Map(chapters.map(([id], index) => ["lower_0862_s7_" + id, String(index + 1)]));
export const stageSevenLessonNumbers = new Map(chapters.flatMap(([, ...lessons], index) =>
  lessons.map((id, lessonIndex) => ["lower-0862-s7-" + id, `${index + 1}.${lessonIndex + 1}`])));

export const symmetrySections = [
  { id: "regular", en: "Regular polygons", ru: "Правильные многоугольники" },
  { id: "mirror", en: "Lines of symmetry", ru: "Оси симметрии" },
  { id: "rotation", en: "Rotational symmetry", ru: "Поворотная симметрия" },
] as const;
