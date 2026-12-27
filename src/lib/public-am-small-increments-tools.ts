import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimal} from "./public-am-derived-function-tools";

export type AmSmallIncrementsModel="amSquareStep"|"amNearbyRoot"|"amReciprocalStep"|"amNearZero"|"amRelativeStep";
type Rule={tex:string;prime:string;fn:(x:number)=>number;slope:(x:number)=>number};
const square:Rule={tex:"x^2",prime:"2x",fn:x=>x*x,slope:x=>2*x};
const root:Rule={tex:"\\sqrt{x}",prime:"\\frac1{2\\sqrt{x}}",fn:Math.sqrt,slope:x=>.5/Math.sqrt(x)};
const inverse:Rule={tex:"\\frac1x",prime:"-\\frac1{x^2}",fn:x=>1/x,slope:x=>-1/(x*x)};
const rad=Math.PI/180;
const near:Rule[]=[
  {tex:"e^x",prime:"e^x",fn:Math.exp,slope:Math.exp},
  {tex:"\\ln(1+x)",prime:"\\frac1{1+x}",fn:Math.log1p,slope:x=>1/(1+x)},
  {tex:"\\sin x",prime:"\\cos x",fn:Math.sin,slope:Math.cos},
  {tex:"\\cos x",prime:"-\\sin x",fn:Math.cos,slope:x=>-Math.sin(x)},
  {tex:"\\sin(\\pi x/180)",prime:"\\frac{\\pi}{180}\\cos(\\pi x/180)",fn:x=>Math.sin(rad*x),slope:x=>rad*Math.cos(rad*x)}
];
const powers=[square,inverse,root];
export function incrementTrial(model:AmSmallIncrementsModel,v:number[]){
  const [k,b]=v,view=v[v.length-1];
  const zero=model==="amNearZero",percent=model==="amRelativeStep",radical=model==="amNearbyRoot";
  const rule=zero?near[b-1]:percent?powers[v[2]-1]:radical?root:model==="amSquareStep"?square:inverse;
  const a=zero?0:radical||percent?b*b:b;
  const degrees=zero&&b===5;
  const unit=percent?a/100:degrees?0.5:0.01,h=k*unit,base=rule.fn(a),m=rule.slope(a);
  const rise=(t:number)=>rule.fn(a+t*unit)-base;
  const line=(t:number)=>m*(t*unit);
  const gap=(t:number)=>rise(t)-line(t);
  const predicted=line(k),estimate=base+predicted,actual=rule.fn(a+h);
  const error=gap(k),change=rise(k);
  const direction=error>0?"underestimate":error<0?"overestimate":"exact";
  const relative=percent?100*predicted/base:null;
  const report="Linear change "+decimal(predicted)+" · estimate "+decimal(estimate)+
    " · actual value "+decimal(actual)+" · actual change "+decimal(change)+
    " · actual minus estimate "+decimal(error)+" ("+direction+")"+
    (relative===null?"":" · estimated change "+decimal(relative)+"% · actual change "+decimal(100*change/base)+"%");
  const caption="a = "+decimal(a)+" · h = "+decimal(h)+(percent?" ("+decimal(k)+"%)":"");
  const guide=degrees?"Each tick is half a degree. Convert the angle to radians before using the sine tangent.":zero?"Switch functions at zero. Use radians for the waves. Which tangent is flat?":
    percent?"Keep the percentage step fixed and change the starting size. Compare the percentage changes in the output.":
    radical?"Set the root at the start, then drag either side of its square. Check which graph lies above the other.":
    model==="amSquareStep"?"Halve a step of four ticks. Compare the change in the lower plot. Try a starting input of zero.":
    "Try equal steps on opposite sides. Compare the two gaps, then move the starting input away from zero.";
  return {k,b,view,zero,percent,degrees,functions:near.length,rule,a,h,unit,base,m,rise,line,gap,predicted,estimate,actual,error,change,
    direction,relative,report,caption,guide};
}

const step:Limit=["Step in hundredths",-10,10,1],view:Limit=["View",0,2,1],size:Limit=["Starting square root",1,6,1];
export const amSmallIncrementsLabs:Record<AmSmallIncrementsModel,Activity>={
  amSquareStep:{
    title:"Magnify the missed square",fields:[step,["Starting input",0,6,1],view],
    guide:["Move the step from right to left.","Turn on the tangent and locate the two readings.",
      "Check the difference. Reduce the step and see how much faster the gap shrinks."],
    result:v=>incrementTrial("amSquareStep",v).report
  },
  amNearbyRoot:{
    title:"Choose a convenient square",fields:[step,size,view],
    guide:["Choose an integer root and start at its square.","Try steps just above and below the square.",
      "Compare the predicted value with the root. Inspect the sign of the gap."],
    result:v=>incrementTrial("amNearbyRoot",v).report
  },
  amReciprocalStep:{
    title:"Move towards a smaller divisor",fields:[step,["Starting input",1,6,1],view],
    guide:["Set an input greater than zero.","Predict the sign of the change after a negative step.",
      "Reverse the step. Compare the two errors at the same starting input."],
    result:v=>incrementTrial("amReciprocalStep",v).report
  },
  amNearZero:{
    title:"Build a tangent at zero",fields:[["Step in ticks",-10,10,1],["Function",1,near.length,1],view],
    guide:["Identify the value and gradient at zero.","Compare exponential and logarithmic changes.",
      "Try the waves. The fifth function converts a step in degrees to radians inside the sine."],
    result:v=>incrementTrial("amNearZero",v).report
  },
  amRelativeStep:{
    title:"Transfer a percentage change",fields:[["Input change in %",-10,10,1],size,["Power rule",1,powers.length,1],view],
    guide:["Choose an input percentage and a starting square.","Check the predicted change as a fraction of the initial output.",
      "Switch between squaring, reciprocating and taking a square root. Compare the signs and sizes."],
    result:v=>incrementTrial("amRelativeStep",v).report
  }
};
export const isAmSmallIncrementsModel=(key:string):key is AmSmallIncrementsModel=>Object.hasOwn(amSmallIncrementsLabs,key);
