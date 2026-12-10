export type RepresentationLab = "stem" | "comparison" | "histogram" | "cumulative" | "box";

export const groupedReadings = { edges: [0, 4, 10, 20], frequencies: [8, 30, 24] };
export const histogramHeights = groupedReadings.frequencies.map((frequency, index) =>
  frequency / (groupedReadings.edges[index + 1] - groupedReadings.edges[index]));
export const cumulativePoints = groupedReadings.frequencies.reduce<number[]>((counts, frequency) =>
  [...counts, counts[counts.length - 1] + frequency], [0]);

export function readGraphValues(entries: string[]) {
  return entries.map(entry => {
    const value = entry.trim();
    const fraction = /^([+-]?\d+)\s*\/\s*(\d+)$/.exec(value);
    if (fraction) return Number(fraction[1]) / Number(fraction[2]);
    return /^\+?(?:\d+(?:\.\d*)?|\.\d+)$/.test(value) ? Number(value) : NaN;
  });
}

export function graphValuesMatch(actual: number[], expected: number[]) {
  return actual.length === expected.length && actual.every((value, i) =>
    Number.isFinite(value) && Math.abs(value - expected[i]) < 1e-8);
}

export function leafRow(value: string) {
  const trimmed = value.trim();
  return /^\d(?:[\s,]*\d)*$/.test(trimmed) ? trimmed.replace(/[\s,]/g, "") : trimmed;
}

export function validGraphLabel(actual: string, accepted: string[]) {
  const normal = (value: string) => value.trim().toLowerCase().replace(/[^a-z]/g, "");
  return accepted.some(label => normal(label) === normal(actual));
}
