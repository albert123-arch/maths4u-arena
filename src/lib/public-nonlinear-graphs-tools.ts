import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {reading} from "./public-reciprocal-tools";
import {combine} from "./public-simplifying-tools";

export type NonlinearModel="nlFamily"|"nlCubic"|"nlPair"|"nlPowers"|"nlExp"|"nlCool";
type Rule={name:string;at:(x:number)=>number;domain?:"positive"|"nonnegative"|"nonzero"};
export const families:Rule[]=[
  {name:"x",at:x=>x},{name:"x²",at:x=>x*x},{name:"x³",at:x=>x**3},
  {name:"1 / x",at:x=>1/x,domain:"nonzero"},{name:"√x",at:Math.sqrt,domain:"nonnegative"},{name:"2ˣ",at:x=>2**x}
];
export const powers:Rule[]=[
  {name:"x − √x",at:x=>x-Math.sqrt(x),domain:"nonnegative"},
  {name:"√x + 1 / √x",at:x=>Math.sqrt(x)+1/Math.sqrt(x),domain:"positive"},
  {name:"x + 4 / x",at:x=>x+4/x,domain:"nonzero"},
  {name:"x² + 4 / x",at:x=>x*x+4/x,domain:"nonzero"},
  {name:"x² + 1 / x²",at:x=>x*x+1/(x*x),domain:"nonzero"},
  {name:"2x + 4 / x²",at:x=>2*x+4/(x*x),domain:"nonzero"},
  {name:"√x",at:Math.sqrt,domain:"nonnegative"},
  {name:"1 / √x",at:x=>1/Math.sqrt(x),domain:"positive"}
];
export function valid({domain}:Rule,x:number){
  return domain==="nonzero"?x!==0:domain==="positive"?x>0:domain==="nonnegative"?x>=0:true;
}
export function segments({domain}:Rule,lo:number,hi:number){
  if(domain==="nonzero")return [[lo,-0.01],[0.01,hi]];
  if(domain==="positive"||domain==="nonnegative")return [[domain==="positive"?0.01:0,hi]];
  return [[lo,hi]];
}
export function probe(rule:Rule,x:number){
  return valid(rule,x)?"("+x+", "+reading(rule.at(x))+")":"No real value at x = "+x;
}
// Split x³ + bx + c at its two possible extrema before bracketing crossings.
// For the slider ranges all roots are strictly between −4 and 4.
export function cubic([b,c,x,level]:number[]){
  const at=(t:number)=>t**3+b*t+c,delta=(t:number)=>at(t)-level;
  const r=Math.sqrt(Math.max(0,-b/3)),cuts=b<0?[-4,-r,r,4]:[-4,4];
  const roots:number[]=[];
  for(let i=1;i<cuts.length;i++){
    let left=cuts[i-1],right=cuts[i];
    if(Math.abs(delta(left))<1e-10){roots.push(left);continue;}
    if(Math.abs(delta(right))<1e-10||delta(left)*delta(right)>0)continue;
    for(let j=0;j<48;j++){
      const mid=(left+right)/2;
      if(delta(left)*delta(mid)<=0)right=mid;else left=mid;
    }
    roots.push((left+right)/2);
  }
  return {at,roots,rule:combine([1,b,c],["x³","x",""]),x,y:at(x)};
}
export function exponential([scale,base,shift,decay,x]:number[]){
  const at=(t:number)=>scale*base**(decay?-t:t)+shift;
  const factor=decay?1/base:base;
  return {at,x,y:at(x),factor};
}
export function cooling([ambient,excess,interval,time]:number[]){
  const at=(t:number)=>ambient+excess*2**(-t/interval);
  return {at,time,y:at(time)};
}
const show=(label:string):Limit=>[label,0,1,1];
const trace:Limit=["Trace x",-4,4,0.25];
export const nonlinearLabs:Record<NonlinearModel,Activity>={
  nlFamily:{
    title:"Six graph families",fields:[["Graph number",1,6,1],trace,show("Reveal rule")],
    guide:["Choose A to F. Compare the visible domains, intercepts and behaviour for negative inputs.","Trace a point before revealing the equation. Check x = 0, 1 and 2. Readings use up to four decimal places.","Which curves share the point (1, 1)? How could you still tell them apart?"],
    result:([n,x])=>"y = "+families[n-1].name+" · "+probe(families[n-1],x)
  },
  nlCubic:{
    title:"Trace and refine a cubic",fields:[["Coefficient of x",-8,8,1],["Constant",-8,8,1],trace,["Line height",-15,15,0.5],show("Zoom near turns"),show("Mark meetings")],
    guide:["Trace the cubic to estimate the solutions at the dashed height. Inspect all three sections of the curve when there are two turns.","Move the level to a turn, change the x coefficient and compare the number of contacts. Zoom shows a smaller window. Markings use up to four decimal places.","Why might a coarse table fail to show a pair of crossings?"],
    result:v=>{const {roots,y,x}=cubic(v);return "Trace ("+x+", "+reading(y)+") · x ≈ "+roots.map(reading).join(", ");}
  },
  nlPair:{
    title:"Compare a cubic and a parabola",fields:[trace,show("Show meetings")],
    guide:["The solid cubic is y = x³ − 2x. The dashed parabola is y = x².","Move the probe left to right and record every shared height at the same input.","How do you check that you have found all the meetings?"],
    result:([x])=>"Cubic "+reading(x**3-2*x)+" · square "+reading(x*x)+" · meetings (−1, 1), (0, 0), (2, 4)"
  },
  nlPowers:{
    title:"Where can you plot a point?",fields:[["Rule number",1,8,1],["Trace x",-5,6,0.25],show("Magnify near zero")],
    guide:["Read the rule first. Negative inputs may be forbidden and a denominator can never be zero.","Try a negative value and zero. Use quarter steps to check between whole numbers. Values use up to four decimal places.","Can an unbroken line across zero represent a rule with x in the denominator?"],
    result:([n,x])=>"y = "+powers[n-1].name+" · "+probe(powers[n-1],x)
  },
  nlExp:{
    title:"Reflect an exponential",fields:[["Multiplier",-5,5,1],["Base",2,4,1],["Vertical shift",-6,6,1],show("Reverse x"),trace,show("Show guide")],
    guide:["Trace consecutive values. Compare their distances from the horizontal guide.","Reverse the input or change the sign of the multiplier. Move the guide and inspect the y-intercept. Heights use up to four decimal places.","Which reflection reverses growth and decay? When is the curve a horizontal line?"],
    result:v=>{const p=exponential(v);return "Height "+reading(p.y)+(v[0]?" · factor from guide "+reading(p.factor)+" · asymptote y = "+v[2]:" · constant line");}
  },
  nlCool:{
    title:"Cooling towards room temperature",fields:[["Room (°C)",10,30,1],["Initial excess (°C)",5,80,1],["Minutes to halve",1,10,1],["Time (min)",0,40,1],show("Mark halvings")],
    guide:["The excess over room temperature halves at equal intervals. The total temperature does not.","Compare two consecutive halvings. Change the room temperature while keeping the initial excess fixed. Readings use up to four decimal places.","What temperature does the model approach after a long time?"],
    result:v=>"Temperature "+reading(cooling(v).y)+" °C · approaches "+v[0]+" °C"
  }
};
export const isNonlinearModel=(m:string):m is NonlinearModel=>Object.hasOwn(nonlinearLabs,m);
