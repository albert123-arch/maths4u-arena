import { vennLabels } from "./igcse-answer-format";

export type SetsLab = "roster" | "subset" | "shade" | "sort" | "two" | "three";
export type VennSets = 2 | 3;
export const circles = [[128, 105, 90], [232, 105, 90], [180, 185, 90]];
export const regionPositions = {
  2: [[32, 211], [88, 117], [272, 117], [180, 117]],
  3: [[34, 250], [87, 82], [273, 82], [180, 63], [180, 243], [124, 165], [236, 165], [180, 136]],
};
export const masks = (sets: VennSets) => vennLabels[sets].map((_, i) => i);
export const membership = (n: number, sets: number[][]) => sets.reduce((mask, set, i) => mask | (set.includes(n) ? 1 << i : 0), 0);
export const setEqual = (a: number[], b: number[]) => a.length === b.length && new Set(a).size === a.length && a.every(n => b.includes(n));
export const fromTwo = (total: number, a: number, b: number, both: number) => [total - a - b + both, a - both, b - both, both];
export function fromThree(total: number, a: number, b: number, c: number, ab: number, ac: number, bc: number, all: number) {
  return [total - a - b - c + ab + ac + bc - all, a - ab - ac + all, b - ab - bc + all, ab - all,
    c - ac - bc + all, ac - all, bc - all, all];
}
export const validCounts = (counts: number[]) => counts.every(n => Number.isSafeInteger(n) && n >= 0);

const includes = (region: number, sets: number) => (region & sets) === sets;
export const expressions = {
  2: [
    { math: "A\\cup B", test: (m: number) => m !== 0, reason: "In at least one circle." },
    { math: "A\\cap B", test: (m: number) => m === 3, reason: "In both circles." },
    { math: "A'", test: (m: number) => !includes(m, 1), reason: "Outside A and inside the rectangle." },
    { math: "A\\cap B'", test: (m: number) => m === 1, reason: "A only." },
    { math: "(A\\cup B)'", test: (m: number) => m === 0, reason: "Outside both circles." },
    { math: "(A\\cap B)'", test: (m: number) => m !== 3, reason: "Everything except the intersection." },
    { math: "A'\\cup B", test: (m: number) => m !== 1, reason: "Everything except A only." },
    { math: "(A\\cap B)\\cup(A'\\cap B')", test: (m: number) => m === 0 || m === 3, reason: "The overlap and neither." },
  ],
  3: [
    { math: "A\\cap(B\\cup C)", test: (m: number) => includes(m, 1) && (m & 6) !== 0, reason: "A and at least one of the other sets." },
    { math: "A\\cap B\\cap C'", test: (m: number) => m === 3, reason: "A and B only." },
    { math: "(A\\cup B)'\\cap C", test: (m: number) => m === 4, reason: "C only." },
    { math: "(A\\cap B)'\\cap C", test: (m: number) => includes(m, 4) && m !== 7, reason: "C with the central region excluded." },
    { math: "A'\\cap(B\\cup C)", test: (m: number) => !includes(m, 1) && m !== 0, reason: "B or C outside A." },
    { math: "(A\\cup B\\cup C)'", test: (m: number) => m === 0, reason: "Outside every circle and inside the rectangle." },
    { math: "A\\cap B", test: (m: number) => includes(m, 3), reason: "Both A and B, including the centre." },
    { math: "(A\\cap C)\\cup(B\\cap C)", test: (m: number) => includes(m, 5) || includes(m, 6), reason: "AC only, BC only and the centre." },
  ],
};
