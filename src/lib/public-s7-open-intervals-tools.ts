import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export const rayRule=([b,right]:number[])=>"x "+(right?">":"<")+" "+b;
export function rayTrial([b,right,x]:number[]){
  const inside=right?x>b:x<b;
  return {inside,equal:x===b,verdict:x===b?"on the open end":inside?"inside":"outside"};
}
export function firstBeyond([b,right]:number[]){
  const first=right?Math.floor(b)+1:Math.ceil(b)-1;
  return [first,first+(right?1:-1),first+(right?2:-2)];
}
export type OpenIntervalsModel="s7OpenRay"|"s7NextInteger"|"s7PointOrRay";
const end:Limit=["Boundary",-12,12,.5],side:Limit=["Right (1) or left (0)",0,1,1],test:Limit=["Test x",-16,16,.5];
export const openIntervalsLabs:Record<OpenIntervalsModel,Activity>={
  s7OpenRay:{title:"Find the open end",
    fields:[end,side,test,["Tick spacing",1,2,1]],
    guide:["Read the number at the hollow circle and use the arrow to choose a side.","Test the boundary, then a half unit on either side. Change the spacing so that the arrow passes different numbers.","Does changing the scale change which numbers work? Why is the one at the hollow circle always excluded?"],
    result:v=>rayRule(v)+" · "+v[2]+" is "+rayTrial(v).verdict},
  s7NextInteger:{title:"Walk to an integer",
    fields:[end,side,["Mark the first three",0,1,1]],
    guide:["Identify the boundary. Predict the first integer strictly in the arrow direction.","Reveal the first three integers. Move the end by half a unit. Try moving it across zero and switching sides.","Why might two different boundaries give the same first integer?"],
    result:v=>"From the open end · "+firstBeyond(v).join(", ")},
  s7PointOrRay:{title:"One point or a whole ray?",
    fields:[end,side,test],
    guide:["Read the top line as an equation. The lower line shows a strict inequality.","Test the boundary and a nearby value. Reverse the inequality and repeat both tests.","Which rule selects exactly one value? Can a value ever satisfy both these rules at once?"],
    result:v=>{
      const {inside,equal}=rayTrial(v);
      return "At "+v[2]+" · "+(equal?"equation only":inside?"inequality only":"neither rule");
    }}
};
export const isOpenIntervalsModel=(m:string):m is OpenIntervalsModel=>Object.hasOwn(openIntervalsLabs,m);
