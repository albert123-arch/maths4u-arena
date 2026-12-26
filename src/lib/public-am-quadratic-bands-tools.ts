import type {Activity} from "./public-activities";
import {quadraticFold} from "./public-am-quadratic-modulus-tools";
import type {Limit} from "./public-number-tools";

export type AmQuadraticBandsModel="amQuadStrip"|"amQuadGaps"|"amQuadTouch"|"amQuadSamples";
const stretch:Limit[]=[["Stretch",1,4,1],["Open downwards",0,1,1]];
const coefficients:Limit[]=[...stretch,["Coefficient b",-10,10,1],["Constant c",-16,16,1]];
const compare:Limit[]=[["Height d",-4,16,1],["Strict comparison",0,1,1]];
const step:Limit=["View",0,2,1],trial:Limit=["Test x",-5,5,0.5];
type Edge={x:number;tex:string};
type Span={lo?:Edge;hi?:Edge};

// Take an integer if possible. Otherwise halve the spacing until a simple test input lies inside.
function interior(lo?:Edge,hi?:Edge){
  if(!lo)return hi?Math.ceil(hi.x)-1:0;
  if(!hi)return Math.floor(lo.x)+1;
  for(let scale=1;scale<=1024;scale*=2){
    const x=(Math.floor(lo.x*scale)+1)/scale;
    if(x<hi.x)return x;
  }
  return (lo.x+hi.x)/2;
}

function describe({lo,hi}:Span,strict:boolean){
  if(!lo&&!hi)return "\\text{All real }x";
  if(!lo)return "x<"+hi!.tex;
  if(!hi)return "x>"+lo.tex;
  if(lo.x===hi.x)return "x="+lo.tex;
  return lo.tex+(strict?"<x<":"\\le x\\le ")+hi.tex;
}
const plain=(tex:string)=>tex.startsWith("\\text")?"All real x":tex.replaceAll(" ","")
  .replace(/\\sqrt\{(\d+)\}/g,"√$1").replace(/\\frac\{([^}]+)\}\{(\d+)\}/g,"($1)/$2")
  .replaceAll("\\le"," ≤ ").replace(/([=<>])/g," $1 ");

export function quadraticBand(model:AmQuadraticBandsModel,values:number[]){
  const turn=model==="amQuadTouch",regions=model==="amQuadGaps",samples=model==="amQuadSamples";
  const stage=values.at(-1)!,strict=values[5]===1,t=regions?null:values[6];
  const curve=quadraticFold(turn?"amQuadCounts":"amQuadLevels",[...values.slice(0,5),stage]);
  const {q,d,points}=curve;
  const test=(x:number)=>{
    if(points.some(p=>p.x===x))return !strict;
    return strict?Math.abs(q(x))>d:Math.abs(q(x))<=d;
  };
  const gaps=Array.from({length:points.length+1},(_,i)=>{
    const lo=points[i-1],hi=points[i],x=interior(lo,hi);
    return {lo,hi,x,y:q(x),allowed:test(x)};
  });
  const spans:Span[]=[];
  if(strict){
    // Each equality is excluded, even when the graph only touches the cut.
    for(const {lo,hi,allowed} of gaps)if(allowed)spans.push({lo,hi});
  }else{
    // The outer tails of a quadratic modulus are unbounded. Join adjacent closed pieces at a tangent.
    for(let i=0;i<points.length;i++){
      const lo=points[i];
      while(i+1<points.length&&gaps[i+1].allowed)i++;
      spans.push({lo,hi:points[i]});
    }
  }
  const labels=spans.map(span=>describe(span,strict));
  const radius=values[6],first=values[7]===1?0:-radius;
  const integers=samples?Array.from({length:radius-first+1},(_,i)=>first+i):[];
  const accepted=integers.filter(test);
  const answer=labels.length?labels.map(plain).join(" or "):"No real x";
  const summary=samples?"Integer solutions in range · "+(accepted.length?accepted.join(", "):"none"):
    t===null?points.length+" distinct equality points":"At x = "+t+", "+(test(t)?"included":"excluded");
  return {curve,turn,regions,samples,stage,strict,t,test,gaps,spans,labels,integers,accepted,answer,summary,report:answer+". "+summary+"."};
}

export const amQuadraticBandsLabs:Record<AmQuadraticBandsModel,Activity>={
  amQuadStrip:{
    title:"Compare a strip with a folded curve",
    fields:[...coefficients,...compare,trial,step],
    guide:["On the original parabola, predict which inputs land between the two signed levels.",
      "Switch to the folded graph. Move Test x, then shade the answer and switch comparison.",
      "Why does the same set of x-values work in both views? What happens to a point on either boundary?"],
    result:v=>quadraticBand("amQuadStrip",v).report
  },
  amQuadGaps:{
    title:"Test each region between the crossings",
    fields:[...coefficients,...compare,step],
    guide:["Read the equality points from left to right. Predict the sign of the comparison between each pair.",
      "Shade x and inspect one test reading in each region. Shift d and watch the table change.",
      "Does the result always change as you pass an equality point? Find a case where it stays the same."],
    result:v=>quadraticBand("amQuadGaps",v).report
  },
  amQuadTouch:{
    title:"Move the cut through a turning point",
    fields:[...stretch,["Axis p",-4,4,1],["Turning height k",-12,12,1],...compare,trial,step],
    guide:["Compare d with the magnitude of the turning height. Decide whether the central input is included.",
      "Choose At turn, then move the cut just below and above it. Repeat with the other comparison.",
      "When do two intervals join? Can the entire solution consist of just one point?"],
    result:v=>quadraticBand("amQuadTouch",v).report
  },
  amQuadSamples:{
    title:"Sample an integer grid",
    fields:[...coefficients,...compare,["Integer radius",1,8,1],["Start at zero",0,1,1],step],
    guide:["Find the real solution first. Check the displayed input range. For a clock, start the sampler at zero.",
      "Shade x, count the accepted integers and vary the radius. Compare strict and inclusive results.",
      "Why can changing the comparison lose a boundary input? How do you decide which side of an irrational endpoint to keep?"],
    result:v=>quadraticBand("amQuadSamples",v).report
  }
};
export const isAmQuadraticBandsModel=(key:string):key is AmQuadraticBandsModel=>Object.hasOwn(amQuadraticBandsLabs,key);
