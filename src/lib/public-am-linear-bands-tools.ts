import type {Activity} from "./public-activities";
import {modulusCuts} from "./public-am-linear-modulus-tools";
import {linear} from "./public-lines-tools";
import type {Limit} from "./public-number-tools";

export type AmLinearBandsModel="amBandDistance"|"amBandIntegers"|"amBandLine"|"amBandPair";
const scale:Limit=["Scale k",1,4,1],level:Limit=["Height h",0,15,1];
const first:Limit[]=[["Coefficient a",-4,4,1],["Constant b",-8,8,1]];
const second:Limit[]=[["Coefficient c",-4,4,1],["Constant d",-8,8,1]];
const compare:Limit=["Strict comparison",0,1,1],step:Limit=["View",0,2,1],trial:Limit=["Test x",-6,6,0.5];
type Edge={x:number;exact:string};
type Interval={lo:Edge|null;hi:Edge|null};

function describe({lo,hi}:Interval,strict:boolean){
  const lt=strict?" < ":" ≤ ",gt=strict?" > ":" ≥ ";
  if(!lo)return hi?"x"+lt+hi.exact:"All real x";
  if(!hi)return "x"+gt+lo.exact;
  return lo.x===hi.x?"x = "+lo.exact:lo.exact+lt+"x"+lt+hi.exact;
}

export function linearBand(model:AmLinearBandsModel,values:number[]){
  const twin=model==="amBandPair",line=model==="amBandLine",discrete=model==="amBandIntegers";
  const [k,a,b,m,n]=line?[1,...values]:values;
  const c=twin||line?m:0,d=twin||line?n:m;
  const strict=values.at(-3)===1,t=values.at(-2)!,stage=values.at(-1)!;
  const cuts=modulusCuts(twin?"amTwinCuts":"amLineCuts",[k*a,k*b,c,d,stage]);
  const left=(x:number)=>k*Math.abs(a*x+b),right=(x:number)=>twin?Math.abs(c*x+d):c*x+d;
  const boundaries=cuts.all?[]:cuts.roots;
  const test=(x:number)=>{
    // Rational crossings and coincident arms are equal even if a computed fraction rounds.
    if(cuts.all||boundaries.some(p=>p.x===x)||(cuts.ray&&(cuts.ray.right?x>=cuts.ray.edge:x<=cuts.ray.edge)))return !strict;
    return strict?left(x)>right(x):left(x)<=right(x);
  };
  const gaps=Array.from({length:boundaries.length+1},(_,i)=>{
    const lo=boundaries[i-1]??null,hi=boundaries[i]??null;
    const x=lo&&hi?(lo.x+hi.x)/2:lo?lo.x+1:hi?hi.x-1:0;
    return {lo,hi,allowed:test(x)};
  });
  const intervals:Interval[]=[];
  // A single touching point can be a whole solution. An excluded point splits two open rays.
  for(const {lo,hi,allowed} of gaps){
    const prev=intervals.at(-1);
    if(!strict&&lo&&prev?.hi!==lo)intervals.push({lo,hi:lo});
    if(allowed){
      const last=intervals.at(-1);
      if(!strict&&lo&&last?.hi===lo)last.hi=hi;
      else intervals.push({lo,hi});
    }
  }
  const integers=discrete?Array.from({length:2*t+1},(_,i)=>i-t):[];
  const kept=integers.filter(test);
  const solution=intervals.map(i=>describe(i,strict)).join(" or ")||"No real x";
  const selection=kept.length?kept.join(", "):"none";
  const report=solution+". "+(discrete?"Integers from "+(-t)+" to "+t+" · "+selection+".":
    "At x = "+t+", "+(test(t)?"included":"excluded")+".");
  const lhs=(k===1?"":String(k))+"|"+linear(String(a),String(b))+"|";
  const rhs=twin?"|"+cuts.v+"|":cuts.v;
  return {twin,line,discrete,k,a,b,c,d,strict,t,stage,cuts,left,right,test,boundaries,gaps,intervals,integers,kept,
    selection,solution,report,lhs,rhs};
}

export const amLinearBandsLabs:Record<AmLinearBandsModel,Activity>={
  amBandDistance:{
    title:"Look above and below a level",
    fields:[scale,...first,level,compare,trial,step],
    guide:["Trace the solid graph and the horizontal line. Predict where the solid graph is lower.",
      "Mark the meetings. Shade x and switch between At most and Greater than. Move Test x to an endpoint.",
      "Why does one comparison need two separate rays? Move h to zero and explain what happens."],
    result:v=>linearBand("amBandDistance",v).report
  },
  amBandIntegers:{
    title:"Sample only whole steps",
    fields:[scale,...first,level,compare,["Integer radius",1,8,1],step],
    guide:["The instrument samples integer x from the negative radius to the positive radius. Which readings pass?",
      "Find the real boundaries first. Shade x and count the filled dots. Change the radius or the height.",
      "What would go wrong if you rounded both boundaries to the nearest integer?"],
    result:v=>linearBand("amBandIntegers",v).report
  },
  amBandLine:{
    title:"Compare a V with a sloping line",
    fields:[...first,...second,compare,trial,step],
    guide:["For At most, decide where the dashed line is high enough even to be considered.",
      "Mark the meetings. Test a negative right side and try a line along a whole arm. Shade and switch comparison.",
      "Why does testing both signed inequalities automatically rule out a negative right side?"],
    result:v=>linearBand("amBandLine",v).report
  },
  amBandPair:{
    title:"Which magnitude is larger?",
    fields:[scale,...first,...second,compare,trial,step],
    guide:["Predict which V is higher far to the left and far to the right. Look at their gradients.",
      "Move the scale k and mark the meetings. Shade the inputs that work. Test a crossing, then change comparison.",
      "What makes two disjoint rays possible for At most? Try two graphs that coincide."],
    result:v=>linearBand("amBandPair",v).report
  }
};
export const isAmLinearBandsModel=(key:string):key is AmLinearBandsModel=>Object.hasOwn(amLinearBandsLabs,key);
