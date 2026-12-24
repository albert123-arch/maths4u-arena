import type {Activity} from "./public-activities";

export const readings=[
  [0,2,4,4,4,2,0],
  [0,1,2,5,8,8,10],
  [6,5,4,4,2,0,0],
  [1,3,5,4,3,3,5],
  [0,4,6,7,7,6,4],
  [4,4,2,0,1,2,3]
];
export const steady=([start,rate]:number[])=>Array.from({length:7},(_,i)=>start+rate*i);
export function interval(row:number[],a:number,b:number){
  const lo=Math.min(a,b),hi=Math.max(a,b),delta=row[hi]-row[lo];
  return {lo,hi,delta,elapsed:hi-lo};
}
export function vessel([lower,upper,t]:number[]){
  const bend=lower*3,full=bend+upper*3;
  const level=(s:number)=>Math.min(s,bend)/lower+Math.min(3,Math.max(0,s-bend)/upper);
  return {bend,full,depth:level(t),overflow:4*Math.max(0,t-full),row:Array.from({length:13},(_,i)=>level(i))};
}
export type GraphStoriesModel="s7SteadyTrace"|"s7IntervalStory"|"s7FillingTank";
export const graphStoriesLabs:Record<GraphStoriesModel,Activity>={
  s7SteadyTrace:{title:"Where does the graph start?",
    fields:[["Starting reading",-12,30,1],["Change per step",-6,10,1],["Input",0,6,1],["Show the change",0,1,1]],
    guide:["Read the value at zero. Predict the reading one step later. Use the units in your question.",
      "Move the input. Reveal the change from the start. Keep the starting value fixed and change the rate, then try keeping the rate fixed instead.",
      "What changes if the rate is negative? Explain why a high reading need not mean a rapid rise."],
    result:v=>"Reading "+steady(v)[v[2]]+" · change "+v[1]*v[2]},
  s7IntervalStory:{title:"Tell the story between two times",
    fields:[["Story",1,6,1],["One time",0,6,1],["Other time",0,6,1],["Mark the interval",0,1,1]],
    guide:["Read the vertical quantity in your question. Start at the earlier time. Describe each sloping or level part in order.",
      "Compare two readings using their difference. Mark the interval and look for turns inside it. Test an interval of the same length elsewhere.",
      "Could a falling section show total distance travelled? What could it mean if the graph instead showed distance from home, depth or speed?"],
    result:([id,a,b])=>{const row=readings[id-1],{lo,hi,delta,elapsed}=interval(row,a,b);
      return elapsed?"From "+row[lo]+" to "+row[hi]+" · change "+delta+" in "+elapsed+" steps":"Reading "+row[lo]+" · choose two different times for change";}},
  s7FillingTank:{title:"A steady tap and two chambers",
    fields:[["Lower area in multiples of 4 cm²",1,2,1],["Upper area in multiples of 4 cm²",1,2,1],["Time (s)",0,12,1],["Turn (°)",0,359,1]],
    guide:["The tap adds 4 cubic centimetres every second. Each chamber is 3 cm high. A setting of 1 means a floor area of 4 cm² and 2 means 8 cm².",
      "Turn the transparent tank, then advance one second at a time. Predict when the surface will reach the join. Swap the two settings.",
      "Why does the depth rise more slowly in the wider part? After the tank fills, where does the extra water go?"],
    result:v=>{const {depth,bend,full,overflow}=vessel(v);return "Depth "+depth+" cm · join "+bend+" s · full "+full+" s"+(overflow?" · spilled "+overflow+" cm³":"");}}
};
export const isGraphStoriesModel=(m:string):m is GraphStoriesModel=>Object.hasOwn(graphStoriesLabs,m);
