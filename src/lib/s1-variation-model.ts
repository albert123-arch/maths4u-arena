import type { StatisticLab } from "./s1-centre-model";

export type VariationLab = "raw" | "transform" | "moments" | "pooled" | "grouped";

function spread(n: number, sum: number, squares: number) {
  const mean = sum / n;
  const variance = Math.max(0, squares / n - mean ** 2);
  return { mean, variance, sd: Math.sqrt(variance) };
}

export const variationLabs: Record<VariationLab, StatisticLab> = {
  raw: {
    title: "Change one raw reading", context: "Keep 2, 4, 6 and 8 fixed. Move the fifth reading and compare the mean and variance.",
    parameter: { label: "Fifth reading", min: 0, max: 24, initial: 10 }, prompt: "Which value minimises the variance?",
    calculate(value) {
      const { mean, variance, sd } = spread(5, 20 + value, 120 + value ** 2);
      return [["Mean", mean], ["Variance", variance], ["Standard deviation", sd]];
    },
  },
  transform: {
    title: "Explore a signed scale factor", context: "The initial mean is 8 and SD is 2. The new value is a times the old value, minus 7.",
    parameter: { label: "Scale factor a", min: -5, max: 5, initial: 3 }, prompt: "What happens to the mean and spread when a is zero?",
    calculate: a => [["New mean", 8 * a - 7], ["New SD", 2 * Math.abs(a)], ["New variance", 4 * a ** 2]],
  },
  moments: {
    title: "Reconstruct the squared total", context: "Keep 16 readings with mean 5. Vary their standard deviation.",
    parameter: { label: "Standard deviation", min: 0, max: 12, initial: 3 }, prompt: "What squared total would make all observations equal?",
    calculate: sd => [["Total", 80], ["Sum of squares", 16 * (sd ** 2 + 25)]],
  },
  pooled: {
    title: "See how the difference between groups affects spread",
    context: "Group A has 20 values, mean 30 and SD 4. Group B has 30 values and SD 6. Move the mean of Group B.",
    parameter: { label: "Group B mean", min: 15, max: 60, initial: 40 }, prompt: "At which Group B mean is the pooled standard deviation smallest?",
    calculate(meanB) {
      const { mean, variance, sd } = spread(50, 20 * 30 + 30 * meanB, 20 * (30 ** 2 + 4 ** 2) + 30 * (meanB ** 2 + 6 ** 2));
      return [["Pooled mean", mean], ["Pooled variance", variance], ["Pooled SD", sd]];
    },
  },
  grouped: {
    title: "Change a grouped frequency", context: "Keep frequencies 8 and 9 in 0–4 and 4–10. Change the count in 10–14.",
    parameter: { label: "Count in the last class", min: 0, max: 24, initial: 3 }, prompt: "Why do even exact midpoint calculations give estimates?",
    calculate(frequency) {
      const { mean, sd } = spread(17 + frequency, 79 + 12 * frequency, 473 + 144 * frequency);
      return [["Estimated mean", mean], ["Estimated SD", sd]];
    },
  },
};
