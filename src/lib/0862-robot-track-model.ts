import { rateGraphIntersection, type GraphPoint } from "./igcse-practical-graphs-model";

export const finishMark = 10;
export const robotB = { start: 5, speed: 1 };
export const robotStarts = [0, 1, 2, 3, 4];
export const robotSpeeds = [1, 2, 3];
export const robotTrackCases = {
  chase: { start: 1, speed: 2 },
  parallel: { start: 1, speed: 1 },
  finish: { start: 0, speed: 2 },
};

export function robotTrackModel(start: number, speed: number) {
  const finishA = (finishMark - start) / speed;
  const finishB = (finishMark - robotB.start) / robotB.speed;
  const time = rateGraphIntersection(start, speed, robotB.start, robotB.speed);
  // With the offered starts and speeds, a catch is either on the track or exactly at the finish.
  const meeting: GraphPoint | null = time === null ? null : [time, robotB.start + robotB.speed * time];
  const outcome = time === null ? "no" : time === finishB ? "finish" : "before";
  const series: GraphPoint[][] = [
    [[0, start], [finishA, finishMark]],
    [[0, robotB.start], [finishB, finishMark]],
    [[0, finishMark], [finishB, finishMark]],
  ];
  const xTicks = [0, 1, 2, 3, 4, 5];
  const times = meeting && !xTicks.includes(meeting[0])
    ? [...xTicks, meeting[0]].sort((a, b) => a - b)
    : xTicks;
  return {
    outcome, meeting,
    plot: {
      xLabel: "Time (s)",
      yLabel: "Distance from start (m)",
      maxX: finishB,
      maxY: finishMark,
      xTicks,
      yTicks: [0, 2, 4, 6, 8, 10],
      series,
      points: meeting ? [meeting] : [],
    },
    rows: times.map(time => ({
      time,
      a: time <= finishA ? start + speed * time : null,
      b: robotB.start + robotB.speed * time,
    })),
  };
}
