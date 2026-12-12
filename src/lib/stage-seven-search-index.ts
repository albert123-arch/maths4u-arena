import type { SearchTopic } from "./stage-seven-navigation";

// Only editorial labels, note anchors and reviewed first variants belong here.
// Omit the question where the notes cover more than the available practice.
type Entry = [section: string, label: string, aliases: string, question?: number];
const topics: Record<string, Entry[]> = {
  "place-value": [
    ["multiply", "Place value", "powers of ten|tenths", 1],
    ["divide", "Divide by powers of ten", "divide by 10", 2],
    ["round", "Rounding", "round|decimal places", 3],
  ],
  "signed-integers": [
    ["addition", "Signed integers", "integer|negative numbers|opposite", 1],
    ["subtraction", "Subtracting negatives", "subtraction", 2],
    ["groups", "Signed change", "temperature", 3],
  ],
  "powers-order": [
    ["order", "Order of operations", "BIDMAS|BODMAS|PEMDAS|brackets|power|powers", 1],
    ["squares", "Square root", "square|square roots", 2],
    ["cubes", "Cube root", "cube", 3],
  ],
  "factors-multiples": [
    ["factors", "Highest common factor (HCF)", "HCF|GCD|factor|common factor|greatest common divisor", 1],
    ["multiples", "Lowest common multiple (LCM)", "LCM|least common multiple|multiple", 2],
    ["tests", "Divisibility tests", "divisibility", 3],
  ],
  "algebra-basics": [
    ["letters", "Variables", "variable|algebra", 1],
    ["collect", "Collect like terms", "simplify|coefficient", 2],
    ["expand", "Expand brackets", "expand|expansion", 3],
  ],
  formulas: [
    ["word-rules", "Expressions", "expression", 1],
    ["formula", "Formula", "formulae|formulas", 2],
    ["substitution", "Substitution", "substitute", 3],
  ],
  "equations-inequalities": [
    ["one-step", "Equations", "equation|solution", 1],
    ["two-step", "Two-step equations", "two step", 2],
    ["open-interval", "Inequalities", "strict inequality|inequality", 3],
  ],
  "polygons-symmetry": [
    ["regular", "Regular polygons", "regular polygon"],
    ["mirror", "Lines of symmetry", "symmetry|line symmetry|axis of symmetry", 2],
    ["rotation", "Rotational symmetry", "order|order of rotation", 3],
  ],
  "shapes-lines": [
    ["matching", "Congruent shapes", "congruent|congruence", 1],
    ["circle", "Radius of a circle", "circle|radius", 2],
    ["circle", "Chord", "chords"],
    ["draw", "Perpendicular lines", "perpendicular"],
  ],
  area: [
    ["units", "Area units", "area|hectare", 1],
    ["triangles", "Area of a triangle", "perpendicular height|triangle", 2],
    ["combined", "Compound area", "compound shape"],
  ],
  "solids-volume": [
    ["properties", "Prisms", "prism|faces", 1],
    ["names", "Cross-section", "solids"],
    ["layers", "Volume", "cuboid", 3],
  ],
  "views-surface": [
    ["plan", "Plan view", "plan", 1],
    ["side", "Elevation", "side view", 2],
    ["net", "Surface area", "net|nets", 3],
  ],
  "angle-reasoning": [
    ["point", "Angles around a point", "angles|angle", 1],
    ["quadrilateral", "Quadrilateral angles", "quadrilateral", 2],
    ["parallel", "Angles on parallel lines", "lines|parallel lines|transversal|corresponding", 3],
    ["right-angle", "Right angles", "right angle|90 degrees", 4],
    ["right-angle", "Vertically opposite angles", "vertically opposite"],
  ],
  "fraction-links": [
    ["equivalent", "Equivalent fractions", "equivalent|fractions", 1],
    ["equivalent", "Terminating decimals", "terminating decimal"],
    ["compare", "Compare fractions", "compare decimals", 2],
    ["percentages", "Percentages", "percentage|percent|%", 3],
  ],
  "calculating-decimals": [
    ["sum", "Adding decimals", "decimals|hundredth", 1],
    ["multiply", "Multiplying decimals", "product", 2],
    ["divide", "Dividing decimals", "quotient", 3],
  ],
  "calculating-fractions": [
    ["mixed", "Mixed numbers", "mixed number|proper fraction", 1],
    ["multiply", "Multiplying fractions", "multiply fractions", 2],
    ["divide", "Dividing fractions", "reciprocal|divide fractions", 3],
  ],
  "ratio-proportion": [
    ["compare", "Ratio", "ratios", 1],
    ["unitary", "Unitary method", "direct proportion", 2],
    ["share", "Sharing in a ratio", "ratio sharing", 3],
  ],
  "probability-language": [
    ["chance", "Comparing chances", "chance", 1],
    ["scale", "Probability scale", "probability", 2],
    ["outcomes", "Outcomes", "outcome", 3],
    ["outcomes", "Mutually exclusive events", "mutually exclusive"],
  ],
  "probability-experiments": [
    ["theory", "Theoretical probability", "equally likely", 1],
    ["experiment", "Experimental probability", "trial|relative frequency", 2],
    ["repeats", "Repeated trials", "experiments", 3],
  ],
  sequences: [
    ["terms", "Sequences", "sequence|term|term-to-term rule", 1],
    ["patterns", "Patterns", "pattern", 2],
    ["nth", "Nth term", "nth", 3],
  ],
  functions: [
    ["forward", "Function machine", "function|functions|input", 1],
    ["backwards", "Inverse operation", "inverse", 2],
    ["models", "Function models", "modelling", 3],
  ],
  "straight-line-graphs": [
    ["values", "Straight line graphs", "lines|straight line|coordinate pair", 1],
    ["horizontal", "Horizontal lines", "horizontal", 2],
    ["vertical", "Vertical lines", "vertical", 3],
  ],
  "rate-graphs": [
    ["stopped", "Distance-time graph", "segment|distance time", 1],
    ["difference", "Change in distance", "distance travelled", 2],
    ["steeper", "Comparing rates", "rate|speed|gradient", 3],
  ],
  "scales-coordinates": [
    ["scale", "Map scale", "scale", 1],
    ["distance", "Coordinates", "distance", 2],
    ["translate", "Translation", "vertex", 3],
  ],
  transformations: [
    ["reflection", "Reflection", "mirror line", 1],
    ["rotation", "Rotation", "rotate|centre of rotation", 2],
    ["enlargement", "Enlargement", "similar|scale factor", 3],
  ],
  "collecting-data": [
    ["types", "Types of data", "data", 1],
    ["sample", "Sampling", "sample|population|sampling variation", 2],
    ["cycle", "Statistical investigation", "hypothesis", 3],
  ],
  "sorting-tables": [
    ["frequency", "Frequency table", "frequency", 1],
    ["two-way", "Two-way table", "two way", 2],
    ["sorting", "Venn diagram", "venn", 3],
    ["sorting", "Carroll diagram", "carroll"],
  ],
  "bars-pies": [
    ["bars", "Bar charts", "bar chart|compound bar chart", 1],
    ["shares", "Pie charts", "pie chart", 2],
    ["shares", "Waffle diagram", "waffle chart"],
    ["continuous", "Grouped data", "group boundary", 3],
  ],
  "interpreting-graphs": [
    ["line", "Line graph", "line chart", 1],
    ["scatter", "Scatter graph", "scatter plot|correlation", 2],
    ["picture", "Infographic", "pictogram", 3],
  ],
  "averages-range": [
    ["mean", "Mean", "average|averages", 1],
    ["median", "Median", "middle value", 2],
    ["mode-range", "Mode", "most frequent"],
    ["mode-range", "Range", "data range", 3],
  ],
  "explain-with-models": [
    ["trace-a-move", "Trace a move", "example", 1],
    ["count-the-whole", "Count the whole", "whole", 2],
    ["look-for-a-spare", "Pairs and leftovers", "pair"],
    ["s7-test-claim-activity", "Test a claim", "claim"],
  ],
};

export function stageSevenTopics(id: string, visible: ReadonlySet<string>): SearchTopic[] {
  return (topics[id.slice("lower-0862-s7-".length)] ?? []).map(([section, label, aliases, question]) => {
    const uid = question && id + "-P" + String(question).padStart(2, "0") + "-0";
    return { section, label, aliases, ...(uid && visible.has(uid) && { uid }) };
  });
}
