import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimal} from "./public-am-derived-function-tools";
import {piMultiple} from "./public-am-radians-tools";
import {radians12,radLabel,waveRatesAt} from "./public-am-trig-derivatives-tools";
import {value} from "./public-fractions-tools";

export type AmTrigIntegralsModel="amSineIntegral"|"amCosineIntegral"|"amSecIntegral"|"amPairIntegral"|"amTrigThroughPoint";
type Single=Exclude<AmTrigIntegralsModel,"amPairIntegral"|"amTrigThroughPoint">;
type Term=[kind:"sin"|"cos"|"sec",weight:number,rate:number,shift:number];
// Shifts and marked inputs are counted in twelfths of pi.
const lists:Record<Single,Term[]>={
  amSineIntegral:[["sin",1,1,0],["sin",6,2,0],["sin",-5,3,0],["sin",4,2,2],["sin",9,-3,6],["sin",-12,-4,4]],
  amCosineIntegral:[["cos",1,1,0],["cos",8,4,0],["cos",-7,2,-4],["cos",3,-1,12],["cos",2,3,6]],
  amSecIntegral:[["sec",1,1,0],["sec",6,2,0],["sec",-3,-1,3],["sec",2,1,2],["sec",4,2,-6],["sec",5,3,3]]
};
const pairs=[[1,3,2],[2,-6,8],[3,9,-6],[2,4,-2],[1,-5,-4],[3,6,3]];
const points:[Term,number,number,number][]=[
  [["sin",4,2,0],0,1,6],[["cos",-6,3,0],2,-1,0],[["sec",3,1,3],0,5,-3],
  [["sin",6,-2,6],0,-2,3],[["cos",4,2,-6],3,-1,6],[["sec",-2,-1,3],0,-1,3],
  [["cos",9,3,12],0,2,2]
];
const scale=(n:number)=>n===1?"":n===-1?"-":String(n);
const factor=(s:string)=>s==="1"?"":s==="-1"?"-":s.replace(/^(-?)(\d+)\/(\d+)$/,"$1\\frac{$2}{$3}");
const tidy=(v:number)=>Math.abs(v-Math.round(v))<1e-10?Math.round(v):v;
const read=(v:number)=>decimal(Number(v.toFixed(5)));
export const angleTex=(k:number)=>(k<0?"-":"")+piMultiple(Math.abs(k),12).tex;

export function trigIntegralRule([kind,w,a,b]:Term){
  const sec=kind==="sec",outer=sec?"tan":kind==="sin"?"cos":"sin";
  const num=kind==="sin"?-w:w;
  const coefficient=value(num*Math.sign(a),Math.abs(a)),amount=num/a;
  const arg=scale(a)+"x"+(b>0?"+":"")+(b?angleTex(b):"");
  const inner="\\left("+arg+"\\right)";
  const target=scale(w)+(sec?"\\sec^2":"\\"+kind)+inner;
  const primitive=factor(coefficient)+"\\"+outer+inner;
  const point=(x:number)=>waveRatesAt(outer,amount,a,radians12(b),x);
  const gaps:number[]=[];
  if(sec){
    const extent=Math.abs(a)*12;
    for(let m=Math.ceil((b-extent-6)/12);m<=Math.floor((b+extent-6)/12);m++)gaps.push(radians12((6+12*m-b)/a));
    gaps.sort((x,y)=>x-y);
  }
  return {kind,w,a,b,sec,outer,amount,coefficient,arg,target,primitive,point,gaps};
}

export function trigIntegralGraph(model:Single,[k,i,c,view]:number[]){
  const d=trigIntegralRule(lists[model][i-1]),x=radians12(k),angle=radLabel(k);
  const fn=(t:number)=>{
    const {y}=d.point(t);
    return y===null?null:y+c;
  };
  const slope=(t:number)=>d.point(t).m;
  const height=fn(x),gradient=slope(x);
  const bound=(f:typeof fn)=>Math.max(1,Math.ceil(Math.max(...Array.from({length:25},(_,j)=>Math.abs(f(radians12(j-12))??0)))-1e-9));
  const ticks:[number,string][]=[-12,-6,0,6,12].map(t=>[radians12(t),radLabel(t)]);
  const report=height===null?"Excluded x = "+angle+" · cosine is zero":
    "F = "+read(height)+" · gradient "+read(gradient!)+" · C = "+decimal(c);
  return {...d,k,i,c,view,x,angle,phase:radLabel(d.a*k+d.b),fn,slope,height,gradient,report,
    count:lists[model].length,top:bound(fn),bottom:bound(slope),frame:{left:-Math.PI,right:Math.PI,ticks,x,gaps:d.gaps}};
}

function sum(c:number,j:number,a:number){
  const arg=scale(a)+"x";
  if(!c&&!j)return "0";
  return (c?scale(c)+"\\cos("+arg+")":"")+(c&&j>0?"+":"")+(j?scale(j)+"\\sin("+arg+")":"");
}
export function pairIntegral([k,j,i,view]:number[]){
  const [a,p,q]=pairs[i-1],cos=a*j,sin=-a*k;
  const target=sum(q,p,a),attempt=sum(k,j,a),derivative=sum(cos,sin,a);
  const match=cos===q&&sin===p;
  const report="Trial derivative ("+decimal(cos)+", "+decimal(sin)+") · target ("+decimal(q)+", "+decimal(p)+")"+(match?" · match":" · adjust coefficients");
  return {k,j,i,view,a,p,q,cos,sin,target,attempt,derivative,match,report,count:pairs.length};
}

export function trigPoint([k,i,view]:number[]){
  const [wave,t,y,v]=points[i-1],d=trigIntegralRule(wave);
  const start=radians12(t),end=radians12(v);
  const fn=(x:number)=>tidy(d.point(x).y!+k);
  const need=tidy(y-d.point(start).y!),height=fn(start),result=fn(end);
  const left=Math.min(start,end),right=Math.max(start,end),limit=Math.abs(d.amount)+5;
  const report="F("+radLabel(t)+") = "+read(height)+" · target "+decimal(y)+(height===y?" · point reached":" · adjust C")+
     " · F("+radLabel(v)+") = "+read(result);
  return {...d,k,i,view,t,y,v,start,end,fn,left,right,limit,need,height,result,report,count:points.length};
}

const view:Limit=["View",0,2,1];
const graph=(model:Single,title:string,guide:Activity["guide"]):Activity=>({
  title,guide,fields:[["Twelfths of π",-12,12,1],["Wave",1,lists[model].length,1],["Constant",-2,2,1],view],
  result:v=>trigIntegralGraph(model,v).report
});
export const amTrigIntegralsLabs:Record<AmTrigIntegralsModel,Activity>={
  amSineIntegral:graph("amSineIntegral","Recover a cosine",[
    "Drag x to a positive peak of the lower sine wave.","Read the slope of the upper curve there.",
    "Change C and check the two readings again."
  ]),
  amCosineIntegral:graph("amCosineIntegral","Follow the inner angle",[
    "Compare x with the inner angle in radians.","Find a horizontal tangent. Check the lower reading.",
    "Try a negative multiplier and a falling angle."
  ]),
  amSecIntegral:graph("amSecIntegral","Follow a tangent branch",[
    "Look for vertical guides where cosine vanishes.","Check an input at a break and its neighbours.",
    "Compare heights only within a single branch."
  ]),
  amPairIntegral:{
    title:"Match both wave coefficients",
    fields:[["Cosine coefficient",-5,5,1],["Sine coefficient",-5,5,1],["Target",1,pairs.length,1],view],
    guide:["Drag the cosine coefficient to match the vertical position of the ring.",
      "Adjust the sine coefficient to reach its horizontal position.","Explain why differentiation exchanges the two roles."],
    result:v=>pairIntegral(v).report
  },
  amTrigThroughPoint:{
    title:"Fit a wave through a point",fields:[["Constant",-5,5,1],["Condition",1,points.length,1],view],
    guide:["Find a wave with the correct gradient.","Move it through the marked point without changing its shape.",
      "Read the other endpoint and verify it exactly in radians."],result:v=>trigPoint(v).report
  }
};
export const isAmTrigIntegralsModel=(key:string):key is AmTrigIntegralsModel=>Object.hasOwn(amTrigIntegralsLabs,key);
