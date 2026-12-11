import { choose } from "./s1-counting-model";

export type CountingStudio = "outcomes" | "arrangements" | "digits" | "quotas" | "cases" | "reverse";
type TileCase = { name: string; prompt: string; pool: string[]; slots: number; unordered?: boolean; all?: boolean; valid: (row: string[]) => boolean };
const letters = [..."ABCDEF"], cards = letters.slice(0, 4);
const red = new Set(letters.slice(0, 3));
const digitPool = [..."0124567"];

export const tileCases: Record<"outcomes" | "arrangements" | "digits", { title: string; cases: TileCase[] }> = {
  outcomes: { title: "Build every pair and test whether order matters", cases: [
    { name: "Two different jobs", prompt: "Use different cards for the leader and recorder. Record every possible assignment.", pool: cards,
      slots: 2, all: true, valid: () => true },
    { name: "Two equal-status delegates", prompt: "Use two different cards for equal-status delegates. Record every possible selection. AB and BA represent the same selection.", pool: cards,
      slots: 2, unordered: true, all: true, valid: () => true },
  ] },
  arrangements: { title: "Build a valid restricted arrangement", cases: [
    { name: "One consecutive block", prompt: "Arrange all six people. A, B and C must stand in consecutive positions, in any order.",
      pool: letters, slots: 6, valid: row => {
        const indices = ["A", "B", "C"].map(name => row.indexOf(name));
        return Math.max(...indices) - Math.min(...indices) === 2;
      } },
    { name: "Exactly one person between A and B", prompt: "Arrange all six people so that exactly one person stands between A and B.",
      pool: letters, slots: 6, valid: row => Math.abs(row.indexOf("A") - row.indexOf("B")) === 2 },
    { name: "Alternate two colours", prompt: "Arrange the six cards so that two adjacent cards always have different colours. A, B and C are red. D, E and F are blue.",
      pool: letters, slots: 6, valid: row => row.every((card, i) => !i || red.has(card) !== red.has(row[i - 1])) },
  ] },
  digits: { title: "Build a digit sequence that obeys every rule", cases: [
    { name: "Leading zero allowed", prompt: "Build one three-character code starting with 0. Do not reuse any digit.",
      pool: digitPool, slots: 3, valid: row => row[0] === "0" },
    { name: "An even integer above 400, ending in zero", prompt: "Build a three-digit even integer strictly greater than 400 that ends in zero. Do not reuse any digit.",
      pool: digitPool, slots: 3, valid: row => Number(row.join("")) > 400 && row.at(-1) === "0" },
    { name: "An even integer above 400, ending in a nonzero digit", prompt: "Build a three-digit even integer strictly greater than 400 that ends in a nonzero even digit. Do not reuse any digit.",
      pool: digitPool, slots: 3, valid: row => Number(row.join("")) > 400 && row.at(-1) !== "0" && Number(row.at(-1)) % 2 === 0 },
  ] },
};

export function outcomeKey(model: TileCase, row: string[]) {
  return (model.unordered ? [...row].sort() : row).join("");
}

export function validTileOutcome(model: TileCase, row: string[]) {
  return row.length === model.slots && new Set(row).size === row.length && row.every(item => model.pool.includes(item)) && model.valid(row);
}

export function pairTotal(model: TileCase) {
  return model.unordered ? Number(choose(model.pool.length, 2)) : model.pool.length * (model.pool.length - 1);
}

type QuotaCase = { name: string; prompt: string; groups: number[]; total: number; limits: [number, number][]; rule?: (row: number[]) => boolean };
export const quotaCases: Record<"quotas" | "cases", { title: string; cases: QuotaCase[] }> = {
  quotas: { title: "Build an exact quota row", cases: [
    { name: "Three exact quotas", prompt: "Choose five people: two from A, one from B and two from C. Record the only valid split and its count.",
      groups: [4, 5, 3], total: 5, limits: [[2, 2], [1, 1], [2, 2]] },
    { name: "A quota above the available stock", prompt: "Choose five people, including at least three from A. If the available pools make this impossible, check the empty table.",
      groups: [2, 6], total: 5, limits: [[3, 5], [0, 5]] },
  ] },
  cases: { title: "Complete a disjoint case table", cases: [
    { name: "At most one from A", prompt: "Choose four people, with at most one from A. Add every feasible split, each with the number of different groups.",
      groups: [4, 6], total: 4, limits: [[0, 1], [0, 4]] },
    { name: "More from A than from C", prompt: "Choose five people, between one and three from A, at least one from B, and at most two from C. The number from A must exceed the number from C. Add every feasible split and count.",
      groups: [5, 4, 3], total: 5, limits: [[1, 3], [1, 4], [0, 2]], rule: row => row[0] > row[2] },
  ] },
};

export function quotaCount(model: QuotaCase, row: number[]) {
  if (row.length !== model.groups.length || row.reduce((total, n) => total + n, 0) !== model.total) return undefined;
  if (row.some((n, i) => !Number.isInteger(n) || n < model.limits[i][0] || n > model.limits[i][1] || n > model.groups[i])) return undefined;
  if (model.rule && !model.rule(row)) return undefined;
  return Number(row.reduce((total, n, i) => total * choose(model.groups[i], n), BigInt(1)));
}

export function quotaRows(model: QuotaCase) {
  const shapes = model.groups.reduce<number[][]>((rows, size) => rows.flatMap(row =>
    Array.from({ length: size + 1 }, (_, n) => [...row, n])), [[]]);
  return shapes.flatMap(row => {
    const count = quotaCount(model, row);
    return count === undefined ? [] : [{ row, count }];
  });
}
