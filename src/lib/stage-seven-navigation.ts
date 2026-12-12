export const stageSevenSlug = "maths4u-0862-stage-7";
export const stageSevenPath = "/courses/" + stageSevenSlug;
export const symmetryLessonId = "lower-0862-s7-polygons-symmetry";

export const stageSevenConnections: Record<string, { title: string; href: string }> = {
  [symmetryLessonId]: {
    title: "7.2 · Use symmetry to reflect and rotate a shape",
    href: stageSevenPath + "/topics/lower-0862-s7-transformations#reflection",
  },
  "lower-0862-s7-ratio-proportion": {
    title: "7.1 · Use a map scale to find the real distance",
    href: stageSevenPath + "/topics/lower-0862-s7-scales-coordinates#scale",
  },
};

export type SearchTopic = { section: string; label: string; aliases: string; uid?: string };

function normalise(text: string) {
  return text.toLowerCase().replace(/[-–—\s]+/g, " ").trim();
}

export function stageSevenMatch(query: string, title: string, topics: SearchTopic[]) {
  const term = normalise(query);
  if (!term) return;
  const matches = (value: string) => term.split(" ").every(word => value.includes(word));
  const name = normalise(title);
  let partial: SearchTopic | undefined;
  for (const topic of topics) {
    const labels = [topic.label, ...topic.aliases.split("|")].map(normalise);
    if (labels.includes(term)) return { rank: 1, topic };
    if (!partial && labels.some(matches)) partial = topic;
  }
  if (name === term) return { rank: 2 };
  if (partial || matches(name)) return { rank: 3, topic: partial };
}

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

const modelVersions = ["", "1.1.2","1.1.2","1.1.4","1.3.2","1.1.2","1.1.1","1.2.1","1.1.1","1.1.1"];
export function currentStageSeven(id:string, version?: string) {
  const number = stageSevenLessonNumbers.get(id);
  return number && version === modelVersions[Number(number[0])] ? number : undefined;
}

export const symmetrySections = [
  { id: "regular", en: "Regular polygons" },
  { id: "mirror", en: "Lines of symmetry" },
  { id: "rotation", en: "Rotational symmetry" },
] as const;
