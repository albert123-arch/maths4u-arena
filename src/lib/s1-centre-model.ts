export type CentreLab = "outlier" | "coding" | "grouping" | "weighted" | "records";

type Parameter = { label: string; min: number; max: number; initial: number };
type Reading = [label: string, value: number];

export type StatisticLab = { title: string; context: string; parameter: Parameter; prompt: string;
  calculate: (input: number) => Reading[]; display?: "distribution" };

export const centreLabs: Record<CentreLab, StatisticLab> = {
  outlier: {
    title: "Compare mean and median", context: "The recorded values are 6, 8, 12, 14 and 20. Change the last reading.",
    parameter: { label: "Replacement reading", min: 0, max: 100, initial: 20 },
    prompt: "Which replacement values leave the median unchanged?",
    calculate(replacement) {
      const values = [6, 8, 12, 14, replacement].sort((a, b) => a - b);
      return [["Mean", (40 + replacement) / 5], ["Median", values[2]]];
    },
  },
  coding: {
    title: "Decode a shifted mean", context: "For 20 readings the sum of the coded values x − 18 is initially −34.",
    parameter: { label: "Coded total", min: -100, max: 100, initial: -34 },
    prompt: "What does a coded total of zero tell you about the original mean?",
    calculate: total => [["Coded mean", total / 20], ["Original mean", 18 + total / 20]],
  },
  grouping: {
    title: "Compare an exact mean with its midpoint estimate",
    context: "The classes are 0–4 and 4–10. They contain the readings 1, 2, 3 and 5, 6, 8. Move the last reading within the second class.",
    parameter: { label: "Last reading", min: 4, max: 9, initial: 8 },
    prompt: "Why does the grouped estimate stay fixed if the last reading moves within its class?",
    calculate: reading => [["Exact mean", (17 + reading) / 6], ["Grouped estimate", (3 * 2 + 3 * 7) / 6]],
  },
  weighted: {
    title: "See how a group’s size affects the mean",
    context: "Group A has 10 students with mean score 60. Group B has mean score 80. Change Group B’s size.",
    parameter: { label: "Group B size", min: 1, max: 50, initial: 30 },
    prompt: "When does the overall mean equal 70?",
    calculate: size => [["Group A mean", 60], ["Group B mean", 80], ["Overall mean", (600 + 80 * size) / (10 + size)]],
  },
  records: {
    title: "Correct a mean without re-entering a dataset",
    context: "There are 18 readings with recorded mean 12. One reading was entered as 19. Change its correct value.",
    parameter: { label: "Correct reading", min: 0, max: 40, initial: 9 },
    prompt: "Which corrected reading would leave the mean unchanged?",
    calculate: reading => [["Recorded mean", 12], ["Corrected mean", (216 - 19 + reading) / 18]],
  },
};

export function centreReadings(lab: CentreLab, entry: string) {
  return statisticReadings(centreLabs[lab], entry);
}

export function statisticReadings(lab: StatisticLab, entry: string) {
  const value = entry.trim() ? Number(entry) : NaN;
  const { parameter, calculate } = lab;
  if (!Number.isInteger(value) || value < parameter.min || value > parameter.max) return [];
  return calculate(value);
}
