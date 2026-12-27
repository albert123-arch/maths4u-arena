import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {rangeData} from "./public-am-range-tools";

export type AmFunctionRangesModel="amLinearWindow"|"amRootGate"|"amReciprocalGap"|"amTurnWindow"|"amDoubleGate";
export type Band={lo:number,hi:number,left:boolean,right:boolean,gap?:number};
export const inBand=(b:Band,x:number)=>(x>b.lo||x===b.lo&&b.left)&&(x<b.hi||x===b.hi&&b.right)&&x!==b.gap;
const number=(x:number)=>String(x).replace("-","−");
const signed=(v:number)=>v===0?"":(v<0?" − ":" + ")+Math.abs(v);
const reading=(x:number)=>Number.isInteger(x)?"= "+number(x):"≈ "+number(Number(x.toFixed(3)));
const band=(lo:number,hi:number,left=true,right=true,gap?:number):Band=>({lo,hi,left,right,gap});
export function bandText(b:Band,s:string){
  if(b.gap!==undefined)return s+" ≠ "+number(b.gap);
  if(b.lo===b.hi)return s+" = "+number(b.lo);
  if(!Number.isFinite(b.lo))return s+(b.right?" ≤ ":" < ")+number(b.hi);
  if(!Number.isFinite(b.hi))return s+(b.left?" ≥ ":" > ")+number(b.lo);
  return number(b.lo)+(b.left?" ≤ ":" < ")+s+(b.right?" ≤ ":" < ")+number(b.hi);
}
const numerators=[-2,-1,1,2];
export function rangeTrial(model:AmFunctionRangesModel,v:number[]){
  const linear=model==="amLinearWindow",root=model==="amRootGate",gap=model==="amReciprocalGap";
  const turn=model==="amTurnWindow",double=model==="amDoubleGate";
  const [h,k,m,n]=v,probe=v.at(-2)!;
  const bounded=linear||turn,limit=bounded?3:6;
  let height=6;
  let domain:Band,range:Band,header:string,explain:string;
  let f:(x:number)=>number;
  const a=gap?numerators[m]:1;
  if(linear){
    f=x=>h*x+k;
    domain=band(-2,2,!m,!n);
    range=h===0?band(k,k):h>0?band(f(-2),f(2),!m,!n):band(f(2),f(-2),!n,!m);
    header="y = "+(!h?number(k):(h===1?"":h===-1?"−":number(h))+"x"+signed(k));
    explain=h===0?"Every permitted input reaches the same height. The range contains that single value.":h>0?
      "The line rises from left to right. Its smaller output belongs to the left end.":"The line falls from left to right. Its smaller output belongs to the right end.";
    height=8;
  }else if(root){
    f=x=>k+(n?-1:1)*Math.sqrt(m?h-x:x-h);
    domain=m?band(-Infinity,h,false,true):band(h,Infinity,true,false);
    range=n?band(-Infinity,k,false,true):band(k,Infinity,true,false);
    header="y = "+number(k)+(n?" − ":" + ")+"√("+(m?number(h)+" − x":"x"+signed(-h))+")";
    explain="The quantity under the root must be at least zero. The root itself is non-negative. Its smallest value is zero at x = "+number(h)+".";
  }else if(gap){
    f=x=>k+a/(x-h);
    domain=band(-Infinity,Infinity,false,false,h);
    range=band(-Infinity,Infinity,false,false,k);
    header="y = "+number(k)+(a<0?" − ":" + ")+Math.abs(a)+"/(x"+signed(-h)+")";
    explain="The denominator cannot be zero. The fraction cannot be zero either. Any other output gives an input by rearranging the equation.";
  }else if(turn){
    const z=rangeData([h,k,1,m,0,2,n%2,Math.floor(n/2)]);
    domain=band(z.left,z.right,!z.openLeft,!z.openRight);
    range=band(z.low,z.high,!z.openLow,!z.openHigh);
    header=z.equation;
    f=z.f;
    height=Math.max(6,Math.abs(z.low)+1,Math.abs(z.high)+1);
    explain="Compare both end heights with the turning point if it lies inside. An excluded end height may still occur at the other end.";
  }else{
    domain=band(-h,h,!k,!k);
    range=k?band(1,Infinity,true,false):band(0,h);
    f=x=>k?h/Math.sqrt(h*h-x*x):Math.sqrt(h*h-x*x);
    header="y = "+(k?h+"/":"")+"√("+h*h+" − x²)";
    explain=k?"The divisor must be positive. It is largest at x = 0, so the quotient is smallest there. Near either end the quotient grows without bound.":
      "The radicand may equal zero at either end. Its largest value occurs in the middle at x = 0.";
  }
  const accepted=inBand(gap?range:domain,probe);
  const x=gap?accepted?h+a/(probe-k):null:probe;
  const y=gap?probe:accepted?f(probe):null;
  const note=gap?"y = "+number(probe)+(x===null?" · no input":" · x "+reading(x)):
    "x = "+number(probe)+(y===null?" · no output":" · y "+reading(y));
  const inputs=bandText(domain,"x"),outputs=bandText(range,"y");
  const report=header+". Domain "+inputs+". Range "+outputs+". "+note+".";
  return {linear,root,gap,turn,double,bounded,limit,height,h,k,m,n,a,domain,range,header,f,explain,probe,x,y,inputs,outputs,note,report};
}

export type RangeTrial=ReturnType<typeof rangeTrial>;
export function visiblePieces(d:RangeTrial){
  let spans=[[Math.max(-d.limit,d.domain.lo),Math.min(d.limit,d.domain.hi)]];
  if(d.gap){
    // Clip each branch analytically at the top or bottom of the viewing window.
    const stops=[d.h+d.a/(-d.height-d.k),d.h+d.a/(d.height-d.k)];
    spans=[[-d.limit,Math.min(...stops)],[Math.max(...stops),d.limit]];
  }else if(d.double&&d.k){
    const r=d.h*Math.sqrt(1-1/d.height**2);
    spans=[[-r,r]];
  }
  return spans.map(([lo,hi])=>Array.from({length:241},(_,i)=>{
    const x=lo+(hi-lo)*i/240;
    return [x,d.f(x)];
  }));
}
export const probeFromPoint=(d:RangeTrial,x:number,y:number)=>{
  const v=Math.round(d.gap?(167-y)*d.height/105:(x-213)*d.limit/160);
  return Math.max(-5,Math.min(5,d.bounded?Math.max(-3,Math.min(3,v)):v));
};
const field=(s:string,a:number,b:number):Limit=>[s,a,b,1];
const view=field("View",0,2),short=field("Test input",-3,3),probe=field("Test input",-5,5);
const up=field("Vertical shift",-3,3),across=field("Horizontal shift",-2,2);
export const amFunctionRangesLabs:Record<AmFunctionRangesModel,Activity>={
  amLinearWindow:{
    title:"Follow the endpoint",fields:[field("Gradient",-2,2),up,field("Open left",0,1),field("Open right",0,1),short,view],
    guide:["Drag to test x. The bottom strip marks the inputs and the side strip marks the outputs.",
      "Open just one end. A filled dot includes a value and a hollow dot excludes it.",
      "Reverse the slope. Try a flat line with two open ends and see whether its output is reached."],
    result:v=>rangeTrial("amLinearWindow",v).report
  },
  amRootGate:{
    title:"Move a square root",fields:[across,up,field("Reflect horizontally",0,1),field("Subtract the root",0,1),probe,view],
    guide:["Find the start of the curve. The strips show inputs below and outputs on the right. Arrowheads mean the set continues.",
      "Move the test input to each side of the start. Reflect horizontally and compare the two domains.",
      "Subtract the square root. Which inequality changes direction now? Decimal probes are rounded to three places."],
    result:v=>rangeTrial("amRootGate",v).report
  },
  amReciprocalGap:{
    title:"Search for a missing height",fields:[across,up,field("Numerator card",0,3),field("Test output",-5,5),view],
    guide:["Move the dashed horizontal probe to a target output. Find its input on one of the two branches.",
      "Test the height of the horizontal asymptote. Open circles mark the gaps in the two strips.",
      "Change the numerator and translate the curve. Track which change moves each forbidden value."],
    result:v=>rangeTrial("amReciprocalGap",v).report
  },
  amTurnWindow:{
    title:"Check the vertex and both ends",fields:[across,up,field("Open downwards",0,1),field("Open ends card",0,3),short,view],
    guide:["Use the test input to compare the vertex and the two endpoints. The bottom strip records the domain.",
      "Move the vertex to one end and exclude that input. Check the side strip for the missing output.",
      "Centre the vertex, then exclude just one end. Which input still gives the same height?"],
    result:v=>rangeTrial("amTurnWindow",v).report
  },
  amDoubleGate:{
    title:"Put the root in the denominator",fields:[field("Radius",2,4),field("Divide by the root",0,1),probe,view],
    guide:["Move across the upper semicircle and check the two endpoints. The strips show the domain and range.",
      "Switch to the quotient. Can a denominator equal zero? Find the new lowest output.",
      "Compare different radii. The arrow on the output strip means there is no upper bound."],
    result:v=>rangeTrial("amDoubleGate",v).report
  }
};
export const isAmFunctionRangesModel=(key:string):key is AmFunctionRangesModel=>Object.hasOwn(amFunctionRangesLabs,key);
