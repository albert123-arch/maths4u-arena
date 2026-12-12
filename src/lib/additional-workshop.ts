import type { StudyBlock } from "./study-lesson-model";

export type Studio = "motion" | "boundary" | "growth";
export function additionalExperiment(topic:string):StudyBlock[]{
  const suffix=topic.slice("addmaths-0606-".length);
  const id="experiment-"+suffix;
  switch(suffix){
    case "series-pascal-binomial":
    case "series-general-term":
    case "series-target-coefficients": return [{kind:"pascalBinomial",id}];
    case "series-infinite-series":return [{kind:"seriesConvergence",id}];
    case "series-sequence-models": case "series-arithmetic-progressions": case "series-geometric-progressions":
      return [{kind:"additionalExperiment",mode:"growth",id}];
    case "d1-gradient":case "d1-tangents-normals":case "d1-increments":return [{kind:"secantTangent",normal:true,id}];
    case "d1-optimisation":case "d1-stationary-points":case "d2-applications":case "d2-exponential":
      return [{kind:"additionalExperiment",mode:"boundary",id}];
    case "int-definite":case "int-area-axis":case "int-between-curves":return [{kind:"signedArea",id}];
    default:return suffix.startsWith("kinematic-")?[{kind:"additionalExperiment",mode:"motion",id}]:[];
  }
}

export function displacement(t:number){return t*(t-3)**2;}
export function velocity(t:number){return 3*(t-1)*(t-3);}
export function acceleration(t:number){return 6*t-12;}
export function travel(t:number){
  const s=displacement(t);
  return t<=1?s:t<=3?8-s:8+s;
}
export const output=(x:number)=>x*Math.exp(-x);
export const peak=(limit:number)=>Math.min(1,limit);
export const progression=(n:number)=>({arithmetic:8+4*(n-1),geometric:8*1.5**(n-1)});
