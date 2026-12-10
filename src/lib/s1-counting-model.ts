import type { StatisticLab } from "./s1-centre-model";

export type CountingLab = "slots" | "blocks" | "composition" | "groups" | "conditional";

const zero = BigInt(0);
const one = BigInt(1);
const two = BigInt(2);

function arrangements(n: number, r: number) {
  if (r < 0 || r > n) return zero;
  let count = one;
  for (let i = 0; i < r; i++) count *= BigInt(n - i);
  return count;
}

const factorial = (n: number) => arrangements(n, n);
export const choose = (n: number, r: number) => r < 0 || r > n ? zero : arrangements(n, r) / factorial(r);

export const countingLabs: Record<CountingLab, StatisticLab> = {
  slots: {
    title: "Compare selections and ordered displays", context: "Fill four numbered display positions with different posters. Change the available stock.",
    parameter: { label: "Number of available posters", min: 3, max: 12, initial: 8 }, prompt: "Where does the factor of 4! come from?",
    calculate: n => [["Selections", Number(choose(n, 4))], ["Ordered displays", Number(arrangements(n, 4))]],
  },
  blocks: {
    title: "Count the block and its internal orders", context: "Three specified people must stand together, with B between A and C. Change the number of other people.",
    parameter: { label: "People outside the block", min: 0, max: 7, initial: 3 }, prompt: "Why are there two internal orders for every position of the block?",
    calculate: n => [["Orders of the units", Number(factorial(n + 1))], ["Full arrangements", Number(two * factorial(n + 1))]],
  },
  composition: {
    title: "Count two feasible book selections", context: "Select five books with at least two novels and two textbooks. There are four textbooks. Change the stock of novels.",
    parameter: { label: "Available novels", min: 2, max: 12, initial: 6 }, prompt: "When is the three-novel case impossible?",
    calculate(n) {
      const two = choose(n, 2) * choose(4, 3);
      const three = choose(n, 3) * choose(4, 2);
      return [["Two novels", Number(two)], ["Three novels", Number(three)], ["Total selections", Number(two + three)]];
    },
  },
  groups: {
    title: "Count unnamed groups with repeated sizes", context: "Divide the people into a pair and two groups of the same size. Change the size of the other groups.",
    parameter: { label: "Size of each other group", min: 1, max: 6, initial: 3 }, prompt: "Why does the denominator change when all three groups have two people?",
    calculate(size) {
      const labelled = choose(2 + 2 * size, 2) * choose(2 * size, size);
      const symmetry = size === 2 ? BigInt(6) : two;
      return [["With group labels", Number(labelled)], ["Without labels", Number(labelled / symmetry)]];
    },
  },
  conditional: {
    title: "Restrict a counting probability", context: "Choose four people from five juniors and a varying number of seniors, given that at least three seniors are chosen.",
    parameter: { label: "Available seniors", min: 3, max: 12, initial: 7 }, prompt: "When does the condition force the selection to contain exactly three seniors?",
    calculate(n) {
      const three = choose(n, 3) * BigInt(5);
      const total = three + choose(n, 4);
      return [["Selections with three seniors", Number(three)], ["All allowed selections", Number(total)],
        ["Probability of exactly three", Number(three) / Number(total)]];
    },
  },
};
