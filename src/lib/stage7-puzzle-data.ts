import { stageSevenPath } from "./stage-seven-navigation";

export const investigation = [
  ["collecting-data", "Plan the sample"],
  ["sorting-tables", "Record the times"],
  ["bars-pies", "Build a chart"],
  ["interpreting-graphs", "Check the scale"],
  ["averages-range", "Decide and reconsider"],
] as const;
export const puzzleId = (index: number) => "lower-0862-s7-" + investigation[index][0];
export const puzzlePath = (index: number) => stageSevenPath + "/topics/" + puzzleId(index) + "#puzzle-study";
export const puzzleStep = (id: string) => investigation.findIndex((_, index) => id === puzzleId(index));

export const teams = ["A", "B"] as const;
export type Team = typeof teams[number];
export const bands = [20, 25, 30, 35];
export const bandLabel = (start: number) => start + "–" + (start + 4);
export const times = {
  A: [27, 22, 35, 24, 29, 25],
  B: [25, 30, 24, 28, 26, 29],
};
export const changedTimes = times.A.map(time => time === 35 ? 95 : time);
export const later = [18, 21, 21, 24, 26, 30];
export const laterChange = later.map(time => time === 30 ? 60 : time);
export const weekTable = [[12, 1], [15, 3], [19, 2], [24, 2]] as const;

export function summary(data: readonly number[]) {
  const ordered = [...data].sort((a,b) => a-b);
  const n = ordered.length;
  return {
    ordered,
    mean: ordered.reduce((sum,value) => sum + value,0) / n,
    median: (ordered[Math.floor((n-1)/2)] + ordered[Math.floor(n/2)]) / 2,
    range: ordered[n-1] - ordered[0],
  };
}

export function counts(data: readonly number[]) {
  return bands.map(start => data.filter(t => t >= start && t < start+5).length);
}

// The first six in each shuffled roster are the fixed random sample used in lessons 8.2–8.5.
export function sample(team: Team, size: number, fastest: boolean) {
  const roster = team === "A" ? [...times.A, 31, 23, 38, 28] : [...times.B, 22, 33, 32, 27];
  return (fastest ? roster.sort((a,b) => a-b) : roster).slice(0,size);
}
