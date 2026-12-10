import type { StatisticLab } from "./s1-centre-model";
import { choose } from "./s1-counting-model";

export type DistributionLab = "mass" | "grid" | "sample" | "reroll" | "fee";

function groupMass(outcomes: [number, number][]): [string, number][] {
  const mass = new Map<number, number>();
  for (const [value, probability] of outcomes) mass.set(value, (mass.get(value) ?? 0) + probability);
  return [...mass].sort(([left], [right]) => left - right).map(([value, probability]) => [String(value), probability]);
}

export const distributionLabs: Record<DistributionLab, StatisticLab> = {
  mass: {
    title: "Complete the probability mass", context: "X takes 0, 2 or 5. The probability of 5 is fixed at 0.2.",
    parameter: { label: "Percentage at X = 2", min: 0, max: 80, initial: 40 }, prompt: "What limits the probability at 2?",
    calculate(percent) {
      const p = percent / 100;
      const mean = 2 * p + 1;
      return [["Probability at zero", .8 - p], ["Expectation", mean], ["Variance", 4 * p + 5 - mean ** 2]];
    },
  },
  grid: {
    title: "Build the distribution of spinner sums", context: "The first spinner reads 0, 1 or the adjustable label. The second reads 1, 2 or 4. Physical sectors are equally likely.",
    parameter: { label: "Adjustable spinner label", min: 0, max: 6, initial: 4 }, prompt: "How does repeating a label change its contribution?", display: "distribution",
    calculate: label => groupMass([0, 1, label].flatMap(a => [1, 2, 4].map<[number, number]>(b => [a + b, 1 / 9]))),
  },
  sample: {
    title: "Count red counters without replacement", context: "Draw three counters from four blue counters and a variable number of red counters. X is the count of red counters drawn.",
    parameter: { label: "Available red counters", min: 0, max: 10, initial: 6 }, prompt: "When is it impossible to draw three red counters?", display: "distribution",
    calculate(red) {
      const denominator = Number(choose(red + 4, 3));
      return Array.from({ length: Math.min(3, red) + 1 }, (_, n) =>
        [String(n), Number(choose(red, n) * choose(4, 3 - n)) / denominator]);
    },
  },
  reroll: {
    title: "Combine the direct and rerolled outcomes", context: "The first spinner has equally likely scores 0, 1, 2 and 6. A zero is replaced by a second spin with scores −1, 0 and the adjustable label.",
    parameter: { label: "Second spinner label", min: 1, max: 6, initial: 4 }, prompt: "How do you combine two branches that both end at 6?", display: "distribution",
    calculate: label => groupMass([[1, .25], [2, .25], [6, .25], [-1, 1 / 12], [0, 1 / 12], [label, 1 / 12]]),
  },
  fee: {
    title: "Change the entry fee of a game", context: "Prizes of 0, 7 and 13 are paid with respective probabilities 2/3, 1/6 and 1/6. Change the fixed fee.",
    parameter: { label: "Entry fee", min: 0, max: 12, initial: 3 }, prompt: "Why does setting a fee change the expected gain and leave its variance fixed?",
    calculate: fee => [["Net expectation", 10 / 3 - fee], ["Variance", 227 / 9]],
  },
};
