import type {Activity} from "./public-activities";

export type P3CobwebsModel="p3RisingSteps"|"p3InwardWeb"|"p3GrowingGap"|"p3ReturnPair"|"p3MeanStep";

export function cobwebTrial(model:P3CobwebsModel,values:number[]){
  const [probe,i,j,view]=values,rising=model==="p3RisingSteps",alt=model==="p3InwardWeb",
    away=model==="p3GrowingGap",cycle=model==="p3ReturnPair",mean=model==="p3MeanStep";
  const top=cycle?9:mean?5:8,target=mean?Math.SQRT2:4;
  const start=away?j?4.25:3.75:cycle?2+j:mean?j?4:1:j?7:1;
  const ratio=rising?i?1/3:.5:alt?i?-.25:-.5:away?i?-1.5:1.5:-1;
  const g=(x:number)=>mean?i?2/x:(x+2/x)/2:cycle&&i?16/x:4+ratio*(x-4);
  const rule=rising?i?"\\frac{x+8}3":"\\frac{x+4}2":alt?i?"5-\\tfrac14x":"6-\\tfrac12x":away?
    i?"10-\\tfrac32x":"\\tfrac32x-2":cycle?i?"\\frac{16}x":"8-x":i?"\\frac2x":"\\tfrac12\\left(x+\\frac2x\\right)";
  const sequence:number[]=[start];
  for(let n=0;n<6;n++)sequence.push(g(sequence[n]));
  const current=sequence[probe],gap=current-target,loop=cycle||(mean&&!!i);
  const title=rising?"Climb towards the diagonal":alt?"Change sides and move closer":away?"Magnify a small gap":
    cycle?"Return to the same input":"Two rules for one positive root";
  const hint=rising?"Subtract 4 from each term. The next gap has the same sign and a smaller size. The staircase approaches the intersection.":
    alt?"The negative multiplier switches sides. The shrinking distance to 4 distinguishes this approach from an endless pair.":
    away?"The distance from 4 grows by a factor of 1.5 on every step. Changing the sign of the multiplier changes which side comes next.":
    cycle?"Two applications restore the start exactly. The path closes without reaching the fixed point.":
    i?"Dividing 2 by the current input twice returns that input. The positive fixed point exists, yet this start produces a cycle.":
    "Averaging the input with 2 divided by the input breaks the cycle. Verify the proposed digits using the original square.";
  const fmt=(x:number)=>String(Number(x.toFixed(6)));
  const caption="Signed gap = "+fmt(gap);
  const report="Step "+probe+". Current = "+fmt(current)+". "+caption+".";
  return {probe,i,j,view,top,start,target,rule,g,sequence,current,gap,loop,title,hint,caption,report,fmt};
}
function lab(model:P3CobwebsModel,title:string,variant:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Steps",0,6,1],[variant,0,1,1],["Second start",0,1,1],["View",0,2,1]],guide,
    result:v=>cobwebTrial(model,v).report};
}
export const p3CobwebsLabs:Record<P3CobwebsModel,Activity>={
  p3RisingSteps:lab("p3RisingSteps","Build a staircase","Smaller factor",[
    "Start at zero steps and locate the initial dot.","Add a vertical and horizontal pair.","Switch the start and compare both approaches."
  ]),
  p3InwardWeb:lab("p3InwardWeb","Follow an inward cobweb","Quarter gap",[
    "Advance one step at a time.","Observe the sign of the gap.","Change the rule and compare the distances after three steps."
  ]),
  p3GrowingGap:lab("p3GrowingGap","Follow a growing error","Alternate sides",[
    "Locate the intersection at 4.","Start just below or above it.","Watch the last dot move away from the intersection."
  ]),
  p3ReturnPair:lab("p3ReturnPair","Find a closed path","Reciprocal",[
    "Trace the first two updates.","Check the return algebraically.","Try a different start and a different rule."
  ]),
  p3MeanStep:lab("p3MeanStep","Break a two-value cycle","Reciprocal only",[
    "Compare an input with 2 divided by the input.","Use their average as the next input.","Switch to the reciprocal alone and test for a cycle."
  ])
};
export const isP3CobwebsModel=(key:string):key is P3CobwebsModel=>Object.hasOwn(p3CobwebsLabs,key);
