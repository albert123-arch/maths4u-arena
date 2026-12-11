import { z } from "zod";
import { rationalValue } from "./rational-answer";

const label=z.string().min(1).max(60);
const labels=z.array(label).min(2).max(8);
const range=z.number().positive().max(1000);
const coordinate=z.tuple([z.number(),z.number()]);
const axes={xLabel:label,yLabel:label,xMax:range,yMax:range,stepX:range,stepY:range};
export const statisticsChart=z.discriminatedUnion("kind",[
  z.object({kind:z.enum(["bar","dual","stack"]),categories:labels,series:z.array(label).min(1).max(2),yMax:range,step:range}).strict(),
  z.object({kind:z.literal("pictogram"),categories:labels,key:range}).strict(),
  z.object({kind:z.literal("pie"),categories:labels}).strict(),
  z.object({kind:z.literal("stem"),stems:z.array(z.number().int().nonnegative()).min(1).max(8)}).strict(),
  z.object({kind:z.literal("scatter"),...axes,fit:z.boolean()}).strict(),
  z.object({kind:z.literal("cf"),...axes}).strict(),
  z.object({kind:z.literal("hist"),xLabel:label,bounds:z.array(z.number()).min(2).max(12),yMax:range,step:range}).strict(),
  z.object({kind:z.literal("box"),xMax:range,step:range}).strict(),
]);
export type StatisticsChart=z.infer<typeof statisticsChart>;
export type ChartPoint=z.infer<typeof coordinate>;
const draftSchema=z.object({values:z.array(z.string().max(65)).max(24), points:z.array(coordinate).max(24),
  line:z.array(coordinate).max(2), joined:z.boolean(), key:z.string().max(65)}).strict();
export type StatisticsDraft=z.infer<typeof draftSchema>;
export const emptyStatisticsDraft:StatisticsDraft={values:[],points:[],line:[],joined:false,key:""};
export const statisticsDraftLimit=2400;
const answerKey=z.object({values:z.array(z.union([z.number(),z.array(z.number())])).optional(),points:z.array(coordinate).optional()}).strict();

export function chartNumber(raw:string){
  const value=rationalValue(raw);
  if (!value || raw.includes("%")) return NaN;
  return Number(value.numerator)/Number(value.denominator);
}

export function readStatisticsDraft(raw:string):StatisticsDraft|undefined {
  if (!raw || raw.length>statisticsDraftLimit) return;
  try {
    const draft=draftSchema.safeParse(JSON.parse(raw));
    return draft.success ? draft.data : undefined;
  } catch { return undefined; }
}

export function chartLabels(chart:StatisticsChart):string[] {
  switch(chart.kind){
    case "bar":case "dual":case "stack":return chart.series.flatMap(series=>chart.categories.map(category=>`${series} · ${category}`));
    case "pie": return chart.categories.map(category=>`${category} angle (degrees)`);
    case "pictogram": return chart.categories;
    case "hist": return chart.bounds.slice(1).map((upper,i)=>`${chart.bounds[i]}–${upper} density`);
    case "stem": return chart.stems.map(stem=>`Leaves for ${stem}`);
    case "box": return ["Minimum","Lower quartile","Median","Upper quartile","Maximum"];
    default: return [];
  }
}

export function chartPointOnGrid(chart:Extract<StatisticsChart,{kind:"cf"|"scatter"}>,[x,y]:ChartPoint){
  return x>=0 && y>=0 && x<=chart.xMax && y<=chart.yMax && Number.isInteger(x/chart.stepX) && Number.isInteger(y/chart.stepY);
}

export function canJoinCumulative(points:ChartPoint[]) {
  return points.length>=2 && points.every(([x,y],i)=>i===0 || x>points[i-1][0] && y>=points[i-1][1]);
}

function gradePlot(chart:Extract<StatisticsChart,{kind:"cf"|"scatter"}>, points:ChartPoint[], draft:StatisticsDraft) {
  const samePoints=points.length===draft.points.length && new Set(draft.points.map(p=>p.join(","))).size===points.length
    && draft.points.every(p=>chartPointOnGrid(chart,p) && points.some(([x,y])=>x===p[0] && y===p[1]));
  if(chart.kind==="cf"){
    const join=draft.joined && canJoinCumulative(draft.points);
    return {correct:samePoints&&join,automaticPoints:Number(samePoints),message:!samePoints ? "Include the initial zero and every upper boundary at its running total."
      : join ? "Every point is plotted correctly and joined in order." : "Choose Join points after ordering the points from left to right."};
  }
  const endpoints=[...draft.line].sort(([x],[y])=>x-y);
  const fit=chart.fit && endpoints.length===2 && endpoints.every(p=>p.every(Number.isFinite) && p[0]>=0 && p[0]<=chart.xMax && p[1]>=0 && p[1]<=chart.yMax)
    && endpoints[0][0]<endpoints[1][0];
  const spans=fit && endpoints[0][0]<=Math.min(...points.map(p=>p[0])) && endpoints[1][0]>=Math.max(...points.map(p=>p[0]));
  return {correct:samePoints&&(!chart.fit||spans),automaticPoints:Number(samePoints),message:!samePoints ? "Check the coordinates. Include each cross once."
    : !chart.fit ? "Every cross is plotted correctly." : !spans ? "Draw one straight line that extends across the whole data set."
    : "The crosses are correct. Compare the balance on both sides of your line. The best-fit line needs visual review."};
}

export function gradeStatisticsChart(chart:StatisticsChart,expected:string,raw:string) {
  const draft=readStatisticsDraft(raw)??emptyStatisticsDraft;
  const answer=answerKey.parse(JSON.parse(expected));
  if(chart.kind==="cf"||chart.kind==="scatter") return gradePlot(chart,answer.points!,draft);
  const targets=answer.values!;
  const validShape=draft.values.length===targets.length;
  let correct:boolean;
  let message="Check each entry and complete the chart.";
  if(chart.kind==="stem"){
    const leaves=validShape && targets.every((target,i)=>{
      const text=draft.values[i].trim();
      if (text && !/^\d(?:[\s,;]+\d)*$/.test(text)) return false;
      const supplied=text ? text.split(/[\s,;]+/).map(Number) : [];
      return Array.isArray(target) && supplied.length===target.length && target.every((value,j)=>value===supplied[j]);
    });
    const key=/^(\d+)\s*\|\s*(\d)\s*(?:means|=|represents)\s*(\d+)\.?$/i.exec(draft.key.trim());
    correct=leaves && !!key && chart.stems.includes(Number(key[1])) && 10*Number(key[1])+Number(key[2])===Number(key[3]);
    message=leaves ? "Check the stem-and-leaf key." : "Order the leaves and keep repeated observations.";
  }else{
    const values=draft.values.map(chartNumber);
    correct=validShape && targets.every((target,i)=>typeof target==="number" && values[i]>=0 &&
      Math.abs(values[i]-target)<=(chart.kind==="pie"?.5:1e-10));
    if(chart.kind==="pie"&&Math.abs(values.reduce((a,b)=>a+b,0)-360)>.5){
      correct=false;
      message="The angles must add to 360°.";
    }
  }
  return {correct,automaticPoints:Number(correct),message:correct?"The completed chart is correct.":message};
}

export function statisticsFromAcceptedAnswer(key:string|undefined):StatisticsChart|undefined {
  if (!key?.startsWith('{"checker":"arena-exact-v1"')) return;
  try {
    const format=JSON.parse(key).field?.igcse_format;
    if (format?.kind!=="statistics-chart") return;
    const result=statisticsChart.safeParse(format.chart);
    return result.success ? result.data : undefined;
  } catch { return undefined; }
}

export function smoothCumulativePath(points:ChartPoint[],scaled:(x:number,y:number)=>ChartPoint){
  // Horizontal tangents at each knot keep each segment inside its ordinate interval.
  const coords=points.map(([x,y])=>scaled(x,y));
  return coords.map(([x,y],i)=>{
    if(!i) return `M ${x},${y}`;
    const [px,py]=coords[i-1], mid=(px+x)/2;
    return `C ${mid},${py} ${mid},${y} ${x},${y}`;
  }).join(" ");
}
