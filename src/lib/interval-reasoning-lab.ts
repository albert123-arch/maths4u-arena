import { checkExact } from "./exact-answer";
import type { FunctionPlot } from "./function-model";
import { compareRationalValues, rationalValue } from "./rational-answer";

export type IntervalLabMode = "sign" | "level";
type GraphCase = { level: string; crossings: number[]; plot: FunctionPlot; approximate?: true };
type Region = { label: string; sample: string; included: boolean };
type IntervalCase = { title: string; condition: string; regions: Region[]; expected: string; graph?: GraphCase };
export type IntervalRow = { kind: "interval" | "point"; lower: string; upper: string; leftClosed: boolean; rightClosed: boolean };

const region = (label: string, sample: string, included: boolean): Region => ({ label, sample, included });
const gap = (point: string, leftSample: string, rightSample: string) => [
  region("x < " + point, leftSample, true), region("x = " + point, point, false), region("x > " + point, rightSample, true),
];

export const intervalCases: Record<IntervalLabMode, IntervalCase[]> = {
  sign: [
    {
      title: "A single excluded point", condition: "|x+1|>0", regions: gap("−1", "−2", "0"),
      expected: "(-inf,-1) U (-1,inf)",
    },
    {
      title: "A closed middle interval", condition: "|2x-1|\\le5",
      regions: [region("x < −2","−3",false),region("x = −2","−2",true),region("−2 < x < 3","0",true),
        region("x = 3","3",true),region("x > 3","4",false)],
      expected: "[-2,3]",
    },
    {
      title: "An empty solution set", condition: "|x+2|<0",
      regions: [region("x < −2","−3",false),region("x = −2","−2",false),region("x > −2","0",false)],
      expected: "none",
    },
    {
      title: "A signed comparison", condition: "|x-2|\\le2x-6",
      regions: [region("x < 3","2",false),region("x = 3","3",false),region("3 < x < 4","3.5",false),
        region("x = 4","4",true),region("x > 4","5",true)],
      expected: "[4,inf)",
    },
  ],
  level: [
    {
      title: "A touch is an isolated solution", condition: "f(x)=(x-1)(x+2)^2,\\quad f(x)\\ge0",
      graph: { level: "0", crossings: [-2,1], plot: { bounds: [-4,4,-10,10], curves: [x=>(x-1)*(x+2)**2] } },
      regions: [region("x < −2","−3",false),region("x = −2","−2",true),region("−2 < x < 1","0",false),
        region("x = 1","1",true),region("x > 1","2",true)],
      expected: "{-2} U [1,inf)",
    },
    {
      title: "A strict comparison leaves a gap", condition: "f(x)=x^2(x+3),\\quad f(x)<4",
      graph: { level: "4", crossings: [-2,1], plot: { bounds: [-4,4,-8,10], curves: [x=>x*x*(x+3)] } },
      regions: [region("x < −2","−3",true),region("x = −2","−2",false),region("−2 < x < 1","0",true),
        region("x = 1","1",false),region("x > 1","2",false)],
      expected: "(-inf,-2) U (-2,1)",
    },
    {
      title: "Read three crossings to the nearest tenth", condition: "f(x)=4(x-1)-(x-1)^3,\\quad f(x)\\le3",
      graph: { level: "3", crossings: [(1-Math.sqrt(13))/2,2,(1+Math.sqrt(13))/2], approximate: true,
        plot: { bounds: [-3,5,-8,8], curves: [x=>4*(x-1)-(x-1)**3] } },
      regions: [region("Left of the first crossing","−2",false),region("At the first crossing","",true),
        region("Between the first and second crossings","0",true),region("At the second crossing","",true),
        region("Between the second and third crossings","2.1",false),region("At the third crossing","",true),
        region("Right of the third crossing","3",true)],
      expected: "[-1.3,2] U [2.3,inf)",
    },
  ],
};

export const emptyIntervalRow: IntervalRow = { kind: "interval", lower: "", upper: "", leftClosed: false, rightClosed: false };

function endpoint(text: string) {
  return text.trim().toLowerCase().replace(/[−–]/g, "-").replace(/infinity|∞/g, "inf");
}

export function intervalDescription(rows: IntervalRow[], empty: boolean) {
  if (empty) return "none";
  if (!rows.length) return;
  const parts: string[] = [];
  for (const row of rows) {
    const lower = endpoint(row.lower), upper = endpoint(row.upper);
    if (row.kind === "point") {
      if (!rationalValue(lower)) return;
      parts.push("{" + lower + "}");
      continue;
    }
    if (!(lower === "-inf" && !row.leftClosed || rationalValue(lower))) return;
    if (!(/^(?:\+)?inf$/.test(upper) && !row.rightClosed || rationalValue(upper))) return;
    if (compareRationalValues(lower, upper) === 1) return;
    if (compareRationalValues(lower, upper) === 0 && !(row.leftClosed && row.rightClosed)) return;
    parts.push((row.leftClosed ? "[" : "(") + lower + "," + upper + (row.rightClosed ? "]" : ")"));
  }
  return parts.join(" U ");
}

export function checkIntervalRows(current: IntervalCase, rows: IntervalRow[], empty: boolean) {
  const input = intervalDescription(rows, empty);
  if (!input) return "Complete the bounds of each interval. Use open ends at infinity and add a point separately if needed.";
  try {
    return checkExact({ type: "set", key: "answer", label: "Full solution set", expected: current.expected }, input)
      ? "Correct. Your complete solution set includes every required value and excludes the rest."
      : "Compare your set with the regions and boundary points. A gap or an isolated point must be shown explicitly.";
  } catch {
    return "Check the endpoints. Enter a number or an exact fraction, or use -inf and inf for unbounded intervals.";
  }
}

export function checkLevelCrossings(graph: GraphCase, level: string, entries: string[]) {
  if (compareRationalValues(level, graph.level) !== 0) return "Check the horizontal level. Its height is the number compared with f(x).";
  if (entries.length !== graph.crossings.length || entries.some(value => !rationalValue(value))) return "Enter every crossing or touching x-value.";
  const supplied = entries.map(value => {
    const ratio = rationalValue(value)!;
    return Number(ratio.numerator) / Number(ratio.denominator);
  }).sort((a,b)=>a-b);
  const tolerance = graph.approximate ? 0.05 : 1e-10;
  if (!supplied.every((value,index)=>Math.abs(value-graph.crossings[index])<=tolerance)) {
    return "Check every point where the graph meets your line. Include touches and make each value distinct.";
  }
  return "";
}
