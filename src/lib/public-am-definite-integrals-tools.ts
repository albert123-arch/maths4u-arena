import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimal} from "./public-am-derived-function-tools";
import {value} from "./public-fractions-tools";
import {piMultiple} from "./public-am-radians-tools";

export type AmDefiniteIntegralsModel="amStripBounds"|"amBoundsDifference"|"amDirectedIntegral"|"amSplitLimits"|"amExactEndpoints";
type Polynomial=[label:string,rule:string,quadratic:number,linear:number,constant:number];
const strips:Polynomial[]=[["x^2","x^3/3",1,0,0],["1+x^2","x+x^3/3",1,0,1],
  ["(4-x)^2","-(4-x)^3/3",1,-8,16],["2x+1","x^2+x",0,2,1]];
const square:Polynomial=["x^2","x^3/3",1,0,0],cube:Polynomial=["3x^2","x^3",3,0,0];
const linear:Polynomial=["2x","x^2",0,2,0];
const bounds:[Polynomial,number][]=[
  [cube,1],[["4x+1","2x^2+x",0,4,1],-2],[["3x^2-2x","x^3-x^2",3,-2,0],-1],
  [["2x-3","x^2-3x",0,2,-3],0],[square,-2],[["6x^2-4x+1","2x^3-2x^2+x",6,-4,1],-1]
];
const directions:Polynomial[]=[linear,["3","3x",0,0,3],["1-2x","x-x^2",0,-2,1],["x^2+1","x^3/3+x",1,0,1],["-2","-2x",0,0,-2]];
const splits:[Polynomial,number,number][]=[
  [linear,1,3],[cube,-1,2],[["4-2x","4x-x^2",0,-2,4],0,2],
  [["2x+1","x^2+x",0,2,1],2,-2],[["3x^2-1","x^3-x",3,0,-1],-2,2],[square,-3,2]
];
export const showBound=(s:string)=>s.replace("-","−");
const scaled=(s:string)=>s.replace(/^(-?)(\d+)\/(\d+)$/,"$1\\frac{$2}{$3}");
const read=(v:number)=>decimal(Number(v.toFixed(5)));

function polynomial([label,rule,p,q,r]:Polynomial){
  const f=(x:number)=>p*x*x+q*x+r;
  // Six times the antiderivative gives exact differences at every integer endpoint.
  const six=(x:number)=>2*p*x**3+3*q*x*x+6*r*x;
  const difference=(a:number,b:number)=>value(six(b)-six(a),6);
  return {label,rule,p,q,r,f,six,difference};
}

export function rectangleEstimate([n,i,j,view]:number[]){
  const d=polynomial(strips[i-1]),width=4/n;
  // Each sample is a multiple of 1/n, including midpoints.
  const heights=(mode:number)=>Array.from({length:n},(_,t)=>{
    const s=4*t+[0,4,2][mode];
    return d.p*s*s+d.q*s*n+d.r*n*n;
  });
  const sum=(mode:number)=>4*heights(mode).reduce((x,y)=>x+y,0);
  const den=n**3,L=sum(0),R=sum(1),total=sum(j);
  const bars=heights(j).map(h=>h/(n*n));
  const estimate=value(total,den),low=value(Math.min(L,R),den),high=value(Math.max(L,R),den);
  const gap=value(Math.abs(L-R),den),exact=d.difference(0,4);
  const mode=["Left","Right","Midpoint"][j],kind=6*total-d.six(4)*den;
  const verdict=kind<0?"below":kind>0?"above":"exact";
  const report=mode+" sum "+estimate+" · "+verdict+" · lower "+low+" · upper "+high+" · gap "+gap;
  return {...d,n,i,j,view,bars,width,mode,estimate,low,high,gap,exact,verdict,report,count:strips.length};
}
export function boundsTrial([b,i,c,view]:number[]){
  const [rule,a]=bounds[i-1],d=polynomial(rule),start=d.six(a)+6*c,end=d.six(b)+6*c;
  const first=value(start,6),last=value(end,6),result=d.difference(a,b);
  const limit=Math.max(6,Math.abs(start),Math.abs(end));
  const report="End "+showBound(last)+" · start "+showBound(first)+" · integral "+showBound(result);
  return {...d,a,b,i,c,view,start,end,first,last,result,limit,report,count:bounds.length};
}
export function directedTrial([b,a,i,view]:number[]){
  const d=polynomial(directions[i-1]),result=d.difference(a,b);
  const limit=Math.max(Math.abs(d.f(-4)),Math.abs(d.f(4)),Math.abs(d.f(0)));
  const left=Math.min(a,b),right=Math.max(a,b);
  const split=d.p===0&&d.q!==0?-d.r/d.q:null;
  const cuts=split!==null&&left<split&&split<right?[left,split,right]:[left,right];
  const report="From "+decimal(a)+" to "+decimal(b)+" · integral "+showBound(result)+
    (a===b?" · equal limits":a>b?" · reversed":" · forward");
  return {...d,b,a,i,view,left,right,result,limit,cuts,report,count:directions.length};
}
export function splitLimits([t,i,view]:number[]){
  const [rule,a,b]=splits[i-1],d=polynomial(rule);
  const first=d.difference(a,t),last=d.difference(t,b),result=d.difference(a,b);
  const report="First "+showBound(first)+" · second "+showBound(last)+" · total "+showBound(result);
  return {...d,t,i,view,a,b,first,last,result,report,count:splits.length};
}

type Case=[label:string,rule:string,start:number,step:number,den:number,poles:number[],fn:(x:number)=>number];
const {sin,cos,tan,log,exp,PI}=Math;
// Each marked position is an integer tick. The step converts it to the actual input.
const endpoints:Case[]=[
  ["2/x","2\\ln|x|",1,1,0,[0],x=>2*log(Math.abs(x))],
  ["1/(x-1)","\\ln|x-1|",0,1,0,[1],x=>log(Math.abs(x-1))],
  ["4/(2x+2)","2\\ln|2x+2|",-3,1,0,[-1],x=>2*log(Math.abs(2*x+2))],
  ["3\\cos(3x)","\\sin(3x)",0,PI/12,12,[],x=>sin(3*x)],
  ["4\\sin(2x)","-2\\cos(2x)",1,PI/4,4,[],x=>-2*cos(2*x)],
  ["2\\sec^2(2x)","\\tan(2x)",0,PI/8,8,[-2,2],x=>tan(2*x)],
  ["4e^{2x}","2e^{2x}",0,log(2)/2,-2,[],x=>2*exp(2*x)]
];
export function exactBounds([k,i,view]:number[]){
  const [label,rule,t,step,den,poles,fn]=endpoints[i-1];
  const a=t*step,b=k*step;
  const axis=(j:number,tex=false)=>{
    if(!den||!j)return tex?String(j):decimal(j);
    const prefix=j<0?tex?"-":"−":"",r=Math.abs(j);
    if(den>0){
      const angle=piMultiple(r,den);
      return prefix+(tex?angle.tex:angle.label);
    }
    const m=value(r,2);
    return prefix+(m==="1"?"":tex?scaled(m):m)+(tex?"\\ln 2":" ln 2");
  };
  const on=poles.includes(k),cross=poles.some(h=>Math.min(t,k)<h&&h<Math.max(t,k));
  const first=fn(a),last=on?null:fn(b);
  const result=last===null||cross?null:last-first;
  const report=on?"Excluded endpoint · denominator zero":cross?"Break inside · do not subtract endpoints":
    "End "+read(last!)+" · start "+read(first)+" · integral "+read(result!);
  return {k,i,view,label,rule,t,step,poles,fn,a,b,axis,on,cross,first,last,result,report,count:endpoints.length};
}

const view:Limit=["View",0,2,1];
export const amDefiniteIntegralsLabs:Record<AmDefiniteIntegralsModel,Activity>={
  amStripBounds:{
    title:"Narrow the gap between sums",fields:[["Strips",1,16,1],["Curve",1,strips.length,1],["Sample",0,2,1],view],
    guide:["Use the left and right ends on the same partition.","Double the strip count and check how the gap changes.",
      "Try a decreasing curve and then use midpoints."],result:v=>rectangleEstimate(v).report
  },
  amBoundsDifference:{
    title:"Subtract the whole starting height",fields:[["End",-3,3,1],["Expression",1,bounds.length,1],["Constant",-3,3,1],view],
    guide:["Mark the starting and ending heights.","Read the end minus the start, including both signs.",
      "Change C and check whether the difference moves."],result:v=>boundsTrial(v).report
  },
  amDirectedIntegral:{
    title:"Follow the integration direction",fields:[["End",-4,4,1],["Start",-4,4,1],["Function",1,directions.length,1],view],
    guide:["Move the endpoint through the start.","Compare a forward step with a backward one.",
      "Use a crossing to test when signed contributions cancel."],result:v=>directedTrial(v).report
  },
  amSplitLimits:{
    title:"Move a split point",fields:[["Split point",-3,3,1],["Journey",1,splits.length,1],view],
    guide:["Slide the split between the two limits.","Move it beyond a limit for a return step.",
      "Track both changes and check their sum."],result:v=>splitLimits(v).report
  },
  amExactEndpoints:{
    title:"Inspect an interval before substituting",fields:[["End tick",-4,4,1],["Rule",1,endpoints.length,1],view],
    guide:["Read the actual bounds above the rail.","Look for a gap at an endpoint or between them.",
      "Where the interval is valid, compare exact work with the decimal check."],result:v=>exactBounds(v).report
  }
};
export const isAmDefiniteIntegralsModel=(key:string):key is AmDefiniteIntegralsModel=>Object.hasOwn(amDefiniteIntegralsLabs,key);
