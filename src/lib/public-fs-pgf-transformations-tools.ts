import type {Activity} from "./public-activities";
import {type GraphTrial} from "./public-fs-graph";
import {coefficientPlot,pgfTotal,probabilityText as fmt} from "./public-fs-pgf";
export type FSPgfTransformModel="fsPgfMap"|"fsPgfReflect"|"fsPgfCopy"|"fsPgfCombination"|"fsPgfDifference";
const xMass=[1,3,4].map(w=>w/8),yMass=[2,1,1].map(w=>w/4);
function scores(a:number,b:number,c:number,other:number[],lo:number,hi:number,focus:number){
  const z=Array<number>(hi-lo+1).fill(0),pairs:string[]=[];
  xMass.forEach((p,x)=>other.forEach((q,y)=>{
    const r=a*x+b*y+c;
    z[r-lo]+=p*q;
    if(r===focus)pairs.push("("+x+", "+y+")");
  }));
  return {report:"Pairs = "+(pairs.join(", ")||"none")+". ",value:z[focus-lo],
    diagram:coefficientPlot(z,[focus],lo)};
}
const xGuide="X takes 0, 1, 2 with weights 1, 3, 4 out of eight. ";
const xyGuide=xGuide+"Independent Y takes 0, 1, 2 with weights 2, 1, 1 out of four. ";
export function transformTrial(model:FSPgfTransformModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsPgfMap"||model==="fsPgfReflect"){
    const reverse=model==="fsPgfReflect",a=(j+1)*(reverse?-1:1),lo=Math.min(i,i+2*a);
    const z=Array<number>(2*Math.abs(a)+1).fill(0);
    xMass.forEach((p,x)=>z[a*x+i-lo]=p);
    const neg=pgfTotal(z.filter((_,k)=>k+lo<0));
    return {title:reverse?"Subtract from a fixed score":"Add a bonus after scaling",formula:"G_S(t)=t^{"+i+"}G_X(t^{"+a+"})",
      caption:"S = "+i+(a>0?" + ":" − ")+(j+1)+"X",
      guide:xGuide+"The solid cap follows X = 1 as the scoring rule changes. All original probabilities move with their outcomes.",
      hint:reverse?"The smallest score comes from the largest X. Read negative powers as negative scores. Use non-zero inputs when negative powers occur.":"Adding a fixed bonus translates the support. Multiplying X by two doubles the gaps between outcomes.",
      report:"Range = "+lo+" to "+(lo+z.length-1)+". Mean = "+fmt(i+11*a/8)+". P(S < 0) = "+neg+".",...coefficientPlot(z,[i+a],lo)};
  }
  if(model==="fsPgfCopy"){
    const result=scores(j?1:2,j,0,j?xMass:[1],0,6,i);
    return {title:"Which count was repeated?",formula:j?"G_S(t)=G_X(t)^2":"G_S(t)=G_X(t^2)",
      caption:(j?"X₁ + X₂":"2X")+" = "+i,
      guide:xGuide+"The score doubles one observation or adds two independent observations with this law. The chart includes unachievable scores.",
      hint:"Both rules give the same mean. In the independent sum each ordered pair can contribute. Doubling one outcome leaves only even scores.",
      report:(j?result.report:"One draw. ")+"P(S = "+i+") = "+fmt(result.value)+". Variance = "+fmt((j?2:4)*31/64)+".",...result.diagram};
  }
  if(model==="fsPgfCombination"){
    const result=scores(2,j?-1:1,1,yMass,-1,7,i);
    return {title:"A bonus and two counts",formula:j?"G_S(t)=tG_X(t^2)G_Y(t^{-1})":"G_S(t)=tG_X(t^2)G_Y(t)",
      caption:"1 + 2X "+(j?"−":"+")+" Y = "+i,
      guide:xyGuide+"The selected power is the target score. Check values lists the contributing pairs in X, Y order.",
      hint:"Include the bonus exactly once. Multiply the two probabilities for each ordered pair, then sum over the pairs with the target score.",
      report:result.report+"P(S = "+i+") = "+fmt(result.value)+".",...result.diagram};
  }
  const r=i-3,result=scores(1,-1,j*2,yMass,-3,5,r);
  return {title:"Tie and difference",formula:j?"G_S(t)=t^2G_X(t)G_Y(t^{-1})":"G_D(t)=G_X(t)G_Y(t^{-1})",
    caption:(j?"2 + X − Y":"X − Y")+" = "+r,
    guide:xyGuide+"The index begins at power −3. The caption gives the selected difference or shifted score.",
    hint:"A tie produces a constant term before the shift. Shift by two to obtain a polynomial, then use the power two for a tie.",
    report:result.report+"Coefficient at "+r+" = "+fmt(result.value)+". Tie power = "+2*j+".",...result.diagram};
}
function lab(key:FSPgfTransformModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>transformTrial(key,v).report};
}
export const fsPgfTransformLabs:Record<FSPgfTransformModel,Activity>={
  fsPgfMap:lab("fsPgfMap","Translate and widen a support",[["shift",0,6,1],["Double the count before shifting",0,1,1],["View",0,2,1]],[
    "Choose the fixed bonus.","Trace the score attached to one success.","Compare the gaps after doubling."
  ]),
  fsPgfReflect:lab("fsPgfReflect","Reverse a score scale",[["starting score",0,6,1],["Deduct two per count",0,1,1],["View",0,2,1]],[
    "Choose the starting score.","Deduct points for each count.","Check the probability below zero."
  ]),
  fsPgfCopy:lab("fsPgfCopy","Double a result or add two draws",[["score",0,6,1],["Use two independent draws",0,1,1],["View",0,2,1]],[
    "Compare the two formulas.","Look for an odd score.","At score two, list every possible route."
  ]),
  fsPgfCombination:lab("fsPgfCombination","Combine two independent scores",[["target",0,7,1],["Subtract Y instead",0,1,1],["View",0,2,1]],[
    "Keep the bonus fixed.","Choose a target and look for matching pairs.","Reverse the sign of the second contribution."
  ]),
  fsPgfDifference:lab("fsPgfDifference","Move a signed difference",[["power index",0,8,1],["Shift every difference up by two",0,1,1],["View",0,2,1]],[
    "Find the lowest power.","Compare a tie with the shifted event.","Choose an input index and check the actual exponent."
  ])
};
export const isFSPgfTransformModel=(key:string):key is FSPgfTransformModel=>Object.hasOwn(fsPgfTransformLabs,key);
