import type { AuthoredCheck, AuthoredLesson } from "./authored-study";

const choice = (key: string, label: string, options: string[], expected: string) => ({
  key, label, type: "choice", expected,
  options: Object.fromEntries(options.map((text, i) => [String.fromCharCode(65 + i), text])),
});
const exact = (key: string, label: string, expected: string) => ({
  key, label, type: "number", expected, answer_requirement: { kind: "exact-value" as const },
});

const starts: Record<string, AuthoredCheck> = {
  mixed: {
    kind: "check", id: "s7-fraction-rope", title: "Will the pieces make another metre?",
    workspace: { kind: "fractions", figure: "rope" },
    prompt: "<p>Two ropes measure \\(7\\frac67\\) m and \\(8\\frac23\\) m. The whole metres make 15 m. Look at the two extra pieces. Predict the total before adding exactly.</p>",
    field: choice("range", "Which estimate fits?", ["Between 15 m and 16 m", "Exactly 16 m", "Between 16 m and 17 m"], "C"),
    hint: "<p>Compare each extra piece with half a metre.</p>",
    solution: "<p>Both pieces are longer than half a metre. Together they make more than one metre but less than two. Regroup one whole metre. The total lies between 16 m and 17 m.</p>",
  },
  multiply: {
    kind: "check", id: "s7-fraction-part", title: "How much of the whole?",
    workspace: { kind: "fractions", figure: "part" },
    prompt: "<p>A gardener plants \\(\\frac{8}{11}\\) of a plot. Flowers cover \\(\\frac{6}{13}\\) of the planted area. Compare the flowers with half of the <strong>planted area</strong>. Then find the exact fraction of the <strong>whole plot</strong> covered by flowers.</p>",
    fields: [
      choice("estimate", "How much of the planted area has flowers?", ["Less than half", "Exactly half", "More than half"], "A"),
      exact("plot", "Share of the whole plot", "48/143"),
    ],
    hint: "<p>Imagine splitting each planted column into 13 equal rows. Which cells have flowers?</p>",
    solution: "<p>Six rows out of thirteen are just under half. The plot has \\(11\\times13=143\\) equal cells. Flowers occupy \\(8\\times6=48\\) cells, so they cover \\(\\frac{48}{143}\\) of the whole plot.</p>",
  },
  shortcuts: {
    kind: "check", id: "s7-fraction-repair", title: "Can you cross out the 6s?",
    workspace: { kind: "fractions", figure: "cancel" },
    prompt: "<p>Lee writes \\(6(\\frac16+\\frac14)=1+\\frac14\\). Explain the mistake to a partner, then correct the calculation.</p>",
    fields: [
      choice("reason", "Which advice fixes Lee’s step?", ["Multiply only the first term by 6.", "Multiply both terms by 6.", "Add the two denominators first."], "B"),
      exact("total", "Correct value", "5/2"),
    ],
    hint: "<p>Imagine six bags. Every bag contains both parts. How many quarter portions are there?</p>",
    solution: "<p>The 6 multiplies the entire sum. Cancel common factors within a product. Crossing out the 6s here leaves five quarter portions out.</p><p>\\(6\\times\\frac16+6\\times\\frac14=1+\\frac64=\\frac52\\).</p><p>As a decimal check, six quarters make \\(6\\times0.25=1.5\\). Add 1 to get 2.5. Keep sixths as fractions to avoid rounding.</p>",
  },
  divide: {
    kind: "check", id: "s7-fraction-measure", title: "Will a full measure fit?",
    workspace: { kind: "fractions", figure: "measure" },
    prompt: "<p>You have \\(\\frac12\\) litre of paint. One full measure holds \\(\\frac7{13}\\) litre. Estimate how many measures you have. Then find the exact amount in measures, including any part of a measure.</p>",
    fields: [
      choice("estimate", "Your estimate", ["Just over one", "Just under one", "Exactly one"], "B"),
      exact("measures", "Number of measures, including the part", "13/14"),
    ],
    hint: "<p>Use the same-sized units for the paint and the measure. Try twenty-sixths of a litre.</p>",
    solution: "<p>The paint fills 13 small spaces and a full measure takes 14. Each space is \\(\\frac1{26}\\) litre. The paint fills \\(\\frac{13}{14}\\) of one measure. No complete measure fits.</p>",
  },
};

const jug: AuthoredCheck = {
  kind: "check", id: "s7-fraction-jug", title: "Juice lab · How full is the last cup?",
  workspace: { kind: "fractions", figure: "jug" },
  prompt: "<p>A jug holds \\(\\frac34\\) litre of juice. One full cup holds \\(\\frac15\\) litre. Fill as many cups as you can. Before checking, explain how you could put the juice back together to check your answer.</p>",
  fields: [
    exact("cups", "Number of completely full cups", "3"),
    exact("left", "Juice left after filling those cups (litres)", "3/20"),
    exact("share", "Fraction of the next cup you can fill", "3/4"),
  ],
  hint: "<p>Mark equal cupfuls along the jug. Compare the leftover amount first with a litre and then with one cup.</p>",
  solution: "<p>Each cup takes 4 twentieths of a litre. Three full cups use 12 of the 15 twentieths, leaving \\(\\frac3{20}\\) litre. That fills 3 of the 4 spaces in the next cup, so it is \\(\\frac34\\) full.</p><p>Check by pouring back. \\(3\\times\\frac15+\\frac3{20}=\\frac{15}{20}=\\frac34\\) litre.</p>",
};

const independent: AuthoredCheck = {
  kind: "check", id: "s7-fraction-story", title: "Choose a plan",
  workspace: { kind: "fractions", figure: "story" },
  prompt: "<p>Ari has \\(\\frac56\\) kg of clay. Each model needs \\(\\frac14\\) kg. How many complete models can Ari make? Write your calculation on paper and explain why it fits the story.</p>",
  field: exact("models", "Number of complete models", "3"),
  hint: "<p>Imagine setting aside enough clay for one model at a time.</p>",
  solution: "<p>There are 10 twelfths of a kilogram. Each model needs 3 twelfths. Three models use 9 twelfths. The last twelfth cannot make a fourth model.</p>",
};
const delayed: AuthoredCheck[] = [
  {
    kind: "check", id: "s7-fraction-reverse", title: "Find the missing length",
    workspace: { kind: "fractions", figure: "reverse" },
    prompt: "<p>Three equal sections of a banner together measure \\(\\frac9{10}\\) m. The diagram shows the entire banner. How long is the whole banner in metres?</p>",
    field: exact("length", "Whole banner (metres)", "3/2"),
    hint: "<p>Find the length of one section first.</p>",
    solution: "<p>One section measures \\(\\frac9{10}\\div3=\\frac3{10}\\) m. Five sections measure \\(5\\times\\frac3{10}=\\frac32\\) m.</p>",
  },
  {
    kind: "check", id: "s7-fraction-length", title: "At the craft table",
    workspace: { kind: "fractions", figure: "length" },
    prompt: "<p>A ribbon is 2.25 m long. Each badge needs \\(\\frac38\\) m of ribbon. How many badges can you make? Assume no ribbon is wasted.</p>",
    field: exact("badges", "Number of badges", "6"),
    hint: "<p>Express both lengths in the same kind of pieces.</p>",
    solution: "<p>\\(2.25=2\\frac14=\\frac{18}{8}\\). Each badge takes three eighths, so the ribbon makes six badges. Check in decimals. \\(6\\times0.375=2.25\\) m.</p>",
  },
];

export function withFractionRoutes(lesson: AuthoredLesson): AuthoredLesson {
  return {
    ...lesson,
    examples: lesson.examples.map((example, index) => ({
      ...example, title: ({
        0: "Two shelves", 1: "Will Sam reach 6 km?", 5: "Measuring a board",
        6: "Twelve groups with two parts each", 7: "Which step is quickest?",
      })[index] ?? example.title,
    })),
    sections: [...lesson.sections.map(section => {
      const start = starts[section.id];
      if (!start) return section;
      const practice = { mixed: "01", multiply: "06", divide: "07", shortcuts: "08" }[section.id];
      const links = practice ? [{
        title: section.id === "mixed" ? "Find the exact rope length" : "Try a fresh calculation",
        href: "?item=lower-0862-s7-calculating-fractions-P" + practice + "-0#practice",
      }] : [];
      return {
        ...section, minutes: section.id === "divide" ? 14 : 10,
        intro: section.id === "shortcuts" ? "<p>Test a pupil’s shortcut before reading the method.</p>" : "<p>Estimate first. Then use the diagrams to check your thinking.</p>",
        blocks: [
          start,
          ...section.blocks.map(block => {
            if (block.kind === "example") return { ...block, fractionModel: true as const, tryFirst: true };
            if (section.id === "multiply" && block.kind === "key") return {
              ...block, html: "<p>First identify the whole. Mark the first fraction of it, then take the second fraction of the marked part.</p>" + block.html.slice(block.html.indexOf("<ol>")),
            };
            return block;
          }),
          ...(section.id === "divide" ? [jug] : []),
        ],
        practiceLinks: [...links, ...(section.id === "multiply" ? [{ title: "Fix a shortcut", href: "#shortcuts" }] : []),
          { title: "Try a new situation", href: "#fraction-transfer" }],
      };
    }), {
      id: "fraction-transfer", label: "Try on your own", title: "Which calculation fits?", level: "core", minutes: 3,
      blocks: [independent],
    }, {
      id: "fraction-week", label: "One week later", title: "One week later", level: "extension", minutes: 5,
      intro: "<p>Try both problems without looking back at the lesson.</p>", blocks: delayed,
    }],
  };
}
