import type { StatisticLab } from "./s1-centre-model";

export type ProbabilityLab = "outcomes" | "trials" | "condition" | "mixture" | "inventory";

export const probabilityLabs: Record<ProbabilityLab, StatisticLab> = {
  outcomes: {
    title: "Count ordered dice outcomes", context: "Two fair four-sided dice numbered 1 through 4 produce 16 equally likely pairs.",
    parameter: { label: "Target total", min: 2, max: 8, initial: 5 }, prompt: "Which totals occur in just one ordered pair?",
    calculate(total) {
      const matches = [1, 2, 3, 4].filter(first => total - first >= 1 && total - first <= 4).length;
      return [["Matching pairs", matches], ["Probability", matches / 16]];
    },
  },
  trials: {
    title: "Compare paths over three independent attempts", context: "Change the common success probability of three independent attempts.",
    parameter: { label: "Success percentage", min: 0, max: 100, initial: 25 }, prompt: "When is at least one success certain?",
    calculate(percent) {
      const p = percent / 100;
      const noSuccess = (1 - p) ** 3;
      return [["No successes", noSuccess], ["Exactly one", 3 * p * (1 - p) ** 2], ["At least one", 1 - noSuccess]];
    },
  },
  condition: {
    title: "Change the conditional denominator", context: "Among 60 people, 24 satisfy A and 18 satisfy both A and B. Change the number satisfying B.",
    parameter: { label: "People satisfying B", min: 18, max: 54, initial: 30 }, prompt: "When are both conditional probabilities equal?",
    calculate: count => [["A given B", 18 / count], ["B given A", 18 / 24]],
  },
  mixture: {
    title: "Compare the prior and reverse conditional probabilities",
    context: "Supplier A parts pass with probability 3/4. Supplier B parts pass with probability 2/3. Change the proportion supplied by A.",
    parameter: { label: "Percentage from A", min: 0, max: 100, initial: 40 }, prompt: "How does knowing that a part passes change the chance it came from A?",
    calculate(percent) {
      const prior = percent / 100;
      const aPass = .75 * prior;
      const totalPass = aPass + (2 / 3) * (1 - prior);
      return [["A and pass", aPass], ["Pass", totalPass], ["A given pass", aPass / totalPass]];
    },
  },
  inventory: {
    title: "Compare the two ways of drawing different colours", context: "A bag contains three blue counters and an adjustable number of red counters. Draw two without replacement.",
    parameter: { label: "Red counters", min: 0, max: 12, initial: 4 }, prompt: "Why do the red–blue and blue–red paths have equal probabilities?",
    calculate(red) {
      const total = red + 3;
      const path = 3 * red / (total * (total - 1));
      return [["Red then blue", path], ["Blue then red", path], ["Different colours", 2 * path]];
    },
  },
};
