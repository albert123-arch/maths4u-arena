import {show,type Chart,type GraphTrial} from "./public-fs-graph";

export const pgfTotal=(a:number[])=>a.reduce((s,v)=>s+v,0);
export function evaluateTerms(a:number[],t:number){
  return a.reduceRight((v,b)=>v*t+b,0);
}
export function probabilityText(p:number){
  return p!==0&&Math.abs(p)<.000001?p.toExponential(2):show(p,6);
}

// Each bar represents a coefficient, including zero coefficients in any gaps.
// Invalid candidates may have negative coefficients, shown below the axis.
export function coefficientPlot(a:number[],selected:number[],offset=0):Pick<GraphTrial,"chart"|"table">{
  if(!a.length||a.length>25||!Number.isInteger(offset)||a.some(v=>!Number.isFinite(v)))throw new RangeError("Check the displayed polynomial.");
  const focus=new Set(selected);
  const bars=a.map((v,k)=>({lo:k+offset-.32,hi:k+offset+.32,value:()=>v,second:!focus.has(k+offset)}));
  const low=Math.min(0,...a),high=Math.max(...a,0);
  const step=[.01,.025,.05,.1,.15,.2,.25,.5,1,2,5,10,20,50].find(s=>4*s>=Math.max(high,-low));
  if(!step)throw new RangeError("Check the vertical scale.");
  const stride=a.length<=9&&offset>=0?1:a.length<=18?2:4;
  const start=offset-1,end=start+stride*Math.ceil((a.length+1)/stride);
  const chart:Chart={x:Array.from({length:1+(end-start)/stride},(_,k)=>start+k*stride),
    y:(low<0?[-4,-2,0,2,4]:[0,1,2,3,4]).map(v=>Number((v*step).toFixed(4))),
    vertical:"coefficient",horizontal:"r",curves:bars,shades:bars};
  const rows=a.map((v,k)=>[String(k+offset),probabilityText(v),focus.has(k+offset)?"Yes":"No"]);
  return {chart,table:{caption:"Coefficients by power",head:["Power","Coefficient","Selected"],rows}};
}

export function functionPlot(a:number[],t:number):Pick<GraphTrial,"chart"|"table">{
  if(!(t>=-1&&t<=1)||a.some(v=>!Number.isFinite(v)||v<0)||Math.abs(pgfTotal(a)-1)>1e-9)
    throw new RangeError("Use a finite probability law and an argument from minus one to one.");
  const curve={lo:-1,hi:1,value:(x:number)=>evaluateTerms(a,x)};
  const chart:Chart={x:[-1,-.5,0,.5,1],y:[-1,-.5,0,.5,1],vertical:"G(t)",horizontal:"t",
    curves:[curve],marks:[{x:t,y:curve.value(t),project:true}]};
  return {chart,table:{caption:"Terms at t = "+show(t),head:["Power","Coefficient","Term"],
    rows:a.map((v,k)=>[String(k),probabilityText(v),probabilityText(v*t**k)])}};
}
