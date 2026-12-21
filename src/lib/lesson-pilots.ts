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

export function publicPilot(id: string) {
  return id === normalId ? normalPilot : id === rootsId ? rootsPilot : undefined;
}
