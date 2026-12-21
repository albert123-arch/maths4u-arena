import { numberPilots } from "./number-lesson-index";

export const normalId = "orig_9709_s1_norm_normal_areas";
export const rootsId = "orig_quadratics_factorisation";

export const normalPilot = {
  id: normalId, packageKey: "9709-s1-normal", prefix: "area", subject: "9709 · Probability & Statistics 1",
  title: "Normal areas · Which side of the boundary?",
  outcome: "Shade a probability, explain how the mean changes it and work backwards from an area to a measurement.",
  reference: "Normal areas, notation and interpretation",
  steps: [
    ["notation", "What does the second number mean?", 0, 5],
    ["boundary", "Which side counts as a delay?", 5, 12],
    ["shift", "What if the whole distribution moves?", 12, 20],
    ["sample", "Will a sample give exactly that proportion?", 20, 25],
    ["standardise", "How does the table give the right tail?", 25, 35],
    ["apply", "How often does the mass exceed the limit?", 35, 45],
    ["between", "What falls between two limits?", 45, 55],
    ["cutoff", "Which cutoff leaves 10% above it?", 55, 60],
  ],
} as const;

export const rootsPilot = {
  id: rootsId, packageKey: "9709-p1-quadratics", prefix: "roots", subject: "9709 · Pure Mathematics 1",
  title: "Quadratics · Where did the other root go?",
  outcome: "Keep every valid root, interpret the graph and decide when to factorise or use the quadratic formula.",
  reference: "Quadratic equations and valid roots",
  steps: [
    ["product", "When can a product be zero?", 0, 5],
    ["zero", "Is it safe to divide by x?", 5, 13],
    ["graph", "How many real roots can you see?", 13, 25],
    ["pair", "Which pair gives the middle term?", 25, 30],
    ["split", "What changes when the leading coefficient is not 1?", 30, 35],
    ["apply", "Can you split the middle term yourself?", 35, 45],
    ["formula", "What if there is no integer factor pair?", 45, 55],
    ["transfer", "Which roots answer the question?", 55, 60],
  ],
} as const;

export const symmetryPilot = {
  id: "lower-0862-s7-polygons-symmetry", packageKey: "0862-s7-shape-measure",
  prefix: "fold", subject: "0862 · Stage 7",
  title: "Symmetry · Will the two halves match?",
  outcome: "Test a fold, find a mirror image on a grid and count the turns that make a shape match.",
  reference: "Regular polygons and symmetry",
  steps: [
    ["test", "Which fold works?", 0, 5],
    ["predict", "Where will the dot land?", 5, 12],
    ["move", "What moves when the mirror moves?", 12, 23],
    ["turn", "How many times does it match?", 23, 31],
    ["axes", "How do I reflect a point in an axis?", 31, 38],
    ["make", "Can you reflect a whole triangle?", 38, 49],
    ["diagonal", "Extra challenge · A sloping mirror", 49, 55],
    ["finish", "Can you find the missing mirror?", 55, 60],
  ],
} as const;

export const prismPilot = {
  id: "lower-0862-s8-solids", packageKey: "0862-s8-shape-measure",
  prefix: "layers", subject: "0862 · Stage 8",
  title: "Triangular prisms · How much fits inside?",
  outcome: "Build a box from two matching prisms. Use the area of an end and the distance between the ends to find volume.",
  reference: "3D views, area and volume",
  steps: [
    ["end", "Which triangle do I measure?", 0, 5],
    ["box", "How many prisms make a box?", 5, 13],
    ["change", "What happens when the prism gets longer?", 13, 25],
    ["rule", "Why does end area times length work?", 25, 35],
    ["slope", "Which height belongs to the triangle?", 35, 43],
    ["reverse", "Can I find the missing length?", 43, 50],
    ["compare", "Can different prisms hold the same amount?", 50, 55],
    ["finish", "Can you spot the extra factor of two?", 55, 60],
  ],
} as const;

const pilots = [normalPilot, rootsPilot, symmetryPilot, prismPilot, ...numberPilots];

export function isPilotSummary(view?: string | string[]) {
  return pilots.some(pilot => view === pilot.prefix + "-summary");
}

export function publicPilot(id: string) {
  return pilots.find(pilot => pilot.id === id);
}
