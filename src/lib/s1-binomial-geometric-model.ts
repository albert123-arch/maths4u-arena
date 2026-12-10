import type { StatisticLab } from "./s1-centre-model";
import { choose } from "./s1-counting-model";

export type BinomialGeometricLab = "binomial" | "inverse" | "mixed" | "geometric" | "rank";

function binomial(n: number, p: number, r: number) {
  return r < 0 || r > n ? 0 : Number(choose(n, r)) * p ** r * (1 - p) ** (n - r);
}

export const binomialGeometricLabs: Record<BinomialGeometricLab, StatisticLab> = {
  binomial: {
    title: "Build a binomial count", context: "There are ten independent trials with a common success probability. X counts successes.",
    parameter: { label: "Success percentage", min: 0, max: 100, initial: 30 }, prompt: "Where is all the probability mass when success is certain?",
    display: "distribution", calculate: percent => Array.from({ length: 11 }, (_, r) => [String(r), binomial(10, percent / 100, r)]),
  },
  inverse: {
    title: "Recover p from the mean and variance", context: "Generate mean and variance for 21 trials. Divide the variance by the mean and recover the success probability.",
    parameter: { label: "Success percentage", min: 5, max: 95, initial: 80 }, prompt: "What additional check is needed when recovering the number of trials?",
    calculate(percent) {
      const p = percent / 100;
      const mean = 21 * p;
      const variance = mean * (1 - p);
      return [["Mean", mean], ["Variance", variance], ["Recovered p", 1 - variance / mean]];
    },
  },
  mixed: {
    title: "Combine two independent success counts",
    context: "The first group has three trials with success probability 1/3. The second has four trials with an adjustable rate. Find the chance of exactly two successes overall.",
    parameter: { label: "Second group success percentage", min: 0, max: 100, initial: 80 },
    prompt: "What happens to the total probability when the second group always succeeds?",
    calculate(percent) {
      const terms = [0, 1, 2].map(r => binomial(3, 1 / 3, r) * binomial(4, percent / 100, 2 - r));
      return [["Zero in first group", terms[0]], ["One in first group", terms[1]], ["Two in first group", terms[2]],
        ["Exactly two in total", terms.reduce((sum, probability) => sum + probability, 0)]];
    },
  },
  geometric: {
    title: "Compare a geometric point and tail", context: "Each independent trial succeeds with probability 1/3. T is the trial of the first success.",
    parameter: { label: "Trial number", min: 1, max: 15, initial: 2 }, prompt: "What has happened if the first success is after the first trial?",
    calculate: trial => [["On this trial", (2 / 3) ** (trial - 1) / 3], ["After this trial", (2 / 3) ** trial],
      ["By this trial", 1 - (2 / 3) ** trial]],
  },
  rank: {
    title: "Compare when the second success occurs", context: "Each independent trial succeeds with probability 1/3. Consider the second success.",
    parameter: { label: "Deadline trial", min: 2, max: 18, initial: 7 },
    prompt: "Why do we place exactly one success among the earlier trials when the last trial is fixed?",
    calculate: trial => [["On this trial", binomial(trial - 1, 1 / 3, 1) / 3],
      ["By this trial", 1 - binomial(trial, 1 / 3, 0) - binomial(trial, 1 / 3, 1)]],
  },
};
