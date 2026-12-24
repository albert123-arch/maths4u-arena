import type {Activity} from "./public-activities";

export type ParallelAnglesModel="s8Rails";
export const railPairs=[
  ["a","e","Corresponding"],["c","e","Alternate interior"],
  ["d","e","Same-side interior"],["a","c","Vertically opposite"]
] as const;

export function railReading([a,e,,pair]:number[]){
  const [x,y,reason]=railPairs[pair],first=pair===2?180-a:a,second=pair===3?a:e;
  return {x,y,reason,first,second,parallel:a===e};
}

export const parallelAnglesLabs:Record<ParallelAnglesModel,Activity>={
  s8Rails:{
    title:"Turn the whole crossing",
    fields:[["Angle a (°)",45,135,1],["Angle e (°)",45,135,1],["Quarter turns",0,3,1],["Pair · 0 to 3",0,3,1]],
    guide:["Follow P, U, V and Q in order. Which angles lie between XY and LM?",
      "Turn the paper. Compare the marked angles. Now change only e and test each pair again.",
      "Which pair stays equal without the parallel marks? Describe a test that would put the marks back."],
    result:v=>{
      const {x,y,reason,first,second,parallel}=railReading(v);
      return reason+" · "+x+" = "+first+"° · "+y+" = "+second+"° · sum "+(first+second)+"° · "+(parallel?"XY parallel to LM":"XY and LM not parallel");
    }
  }
};
export const isParallelAnglesModel=(m:string):m is ParallelAnglesModel=>Object.hasOwn(parallelAnglesLabs,m);
