import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";
import type {Limit} from "./public-number-tools";

export type AmLogGraphModel="amLogGate"|"amLogPoints"|"amLogLevel";
const coefficients:Limit[]=[["Size of a",1,4,1],["Negate a",0,1,1],["Constant b",-5,5,1],
  ["Size of k",1,3,1],["Negate k",0,1,1]];
const factor=(n:number)=>n===1?"":n===-1?"-":String(n);
const signed=(n:number)=>n===0?"":n>0?"+"+n:String(n);
export const label=(n:number)=>String(Number(n.toFixed(4))).replace("-","−");

export function logGraphData(model:AmLogGraphModel,[size,flip,b,stretch,down,t,compare]:number[]){
  const a=flip?-size:size,k=down?-stretch:stretch;
  const h=-b/a,root=(1-b)/a;
  const exact=(num:number)=>value(flip?-num:num,size).replace("-","−");
  const boundary=exact(-b),zero=exact(1-b);
  const formula="y="+factor(k)+"\\ln("+factor(a)+"x"+signed(b)+")";
  const domain="x "+(a>0?">":"<")+" "+boundary;
  const f=(x:number)=>a*x+b>0?k*Math.log(a*x+b):null;
  const intercept=f(0),increasing=a*k>0;
  const gate=model==="amLogGate",points=model==="amLogPoints";
  const u=gate?a*t+b:Math.exp(points?t:t/k);
  const x=gate?t:(u-b)/a,y=gate?f(t):points?k*t:t;
  const report="Domain "+domain+". Asymptote x = "+boundary+". Crosses at ("+zero+", 0). "+
    (increasing?"Increasing. ":"Decreasing. ")+(intercept===null?"No y-intercept. ":"At x = 0, y ≈ "+label(intercept)+". ")+
    (y===null?"Trial input excluded.":"Marked point ≈ ("+label(x)+", "+label(y)+").");

  // Keep the asymptote, axes, intercepts and the two points in the same window.
  const left=Math.floor(Math.min(h,root,x,0))-1,right=Math.ceil(Math.max(h,root,x,points?Math.E:0))+1;
  const top=Math.max(3,2*stretch,Math.ceil(Math.abs(y??0))+1);
  const X=(v:number)=>40+375*(v-left)/(right-left),Y=(v:number)=>126-105*v/top;
  // Parametrise the argument by exp(s) so no point crosses into the forbidden half-plane.
  function trace(m:number,c:number,p:number){
    const extent=top/Math.abs(p),end=Math.min(extent,Math.log(m*(m>0?right:left)+c));
    return Array.from({length:161},(_,i)=>{
      const s=-extent+(end+extent)*i/160;
      return (i?"L":"M")+X((Math.exp(s)-c)/m).toFixed(3)+" "+Y(p*s).toFixed(3);
    }).join("");
  }
  return {a,b,k,h,root,boundary,zero,domain,formula,f,intercept,increasing,gate,points,t,u,x,y,report,
    X,Y,top,left,right,curve:trace(a,b,k),original:points&&compare?trace(1,0,1):null};
}

export const amLogGraphLabs:Record<AmLogGraphModel,Activity>={
  amLogGate:{
    title:"Test an input against the boundary",
    fields:[...coefficients,["Trial input x",-6,6,0.25]],
    guide:["Predict which side of the dashed line contains the graph. Will zero be an allowed input?",
      "Move the trial input through the boundary. Compare the argument with zero and watch the point on the curve.",
      "What happens when the argument equals 1? How is that different from an argument of zero?"],
    result:v=>logGraphData("amLogGate",v).report
  },
  amLogPoints:{
    title:"Follow a point from the original curve",
    fields:[...coefficients,["Original height t",-1,1,1],["Show original curve",0,1,1]],
    guide:["Start at a point on y = ln x. Predict which coordinates change when a, b or k changes.",
      "Match the original input to the new argument. Try each original height and reverse one sign at a time.",
      "Which changes preserve the x-intercept? Which changes move the asymptote?"],
    result:v=>logGraphData("amLogPoints",v).report
  },
  amLogLevel:{
    title:"Intersect a horizontal line",
    fields:[...coefficients,["Test height",-2,2,0.5]],
    guide:["How many times can the horizontal line cross this graph? Predict how the crossing moves when the height rises.",
      "Compare a negative height, zero and a positive height. Reverse k, then a. Check the boundary each time.",
      "Which choices make the graph increase? Why can a logarithmic curve attain every real height?"],
    result:v=>logGraphData("amLogLevel",v).report
  }
};
export const isAmLogGraphModel=(key:string):key is AmLogGraphModel=>Object.hasOwn(amLogGraphLabs,key);
