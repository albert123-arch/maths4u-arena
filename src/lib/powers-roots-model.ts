export type PowersRootsLab = "square-builder" | "cube-layers" | "root-bounds" | "power-root" | "sign-brackets" | "recall" | "method-challenge";
export type PowerMethod = [prompt: string, method: string, explanation: string];

export function rootBounds(radicand: number, index: number) {
  if (index < 2 || !Number.isInteger(index) || !Number.isFinite(radicand) || (radicand < 0 && index % 2 === 0)) return null;
  const root = Math.sign(radicand) * Math.abs(radicand) ** (1 / index);
  const integer = Math.round(root);
  if (integer ** index === radicand) return { lo: integer, hi: integer };
  const lo = Math.floor(root);
  return { lo, hi: lo + 1 };
}

export function cubeLayers(edge: number, removed: number) {
  return { layer: edge * edge, remaining: (edge - removed) * edge * edge };
}

export const recallFacts = [
  ...Array.from({ length: 15 }, (_, i) => i + 1).flatMap(n => [
    { tex: `${n}^2`, value: n ** 2 }, { tex: `\\sqrt{${n ** 2}}`, value: n },
  ]),
  ...[1, 2, 3, 4, 5, 10].flatMap(n => [
    { tex: `${n}^3`, value: n ** 3 }, { tex: `\\sqrt[3]{${n ** 3}}`, value: n },
  ]),
];
