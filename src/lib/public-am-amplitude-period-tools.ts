import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {period,trigNames,trigValue} from "./public-trig-graphs-tools";
import {piMultiple,toDegrees} from "./public-am-radians-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";

export type AmAmplitudePeriodModel="amCycleProbe"|"amHeightProbe"|"amCycleScale"|"amTanRepeat"|"amWavePair";
export const waveRates=[.5,1,1.5,2,3,4];
export const waveNumber=(n:number)=>String(Math.round(n*1000)/1000).replace("-","−");
export const rateText=(b:number)=>ratioLabel(Math.round(24*b),24);
export function waveAngle(deg:number,rad:boolean){
  if(!rad)return waveNumber(deg)+"°";
  return (deg<0?"−":"")+piMultiple(Math.round(Math.abs(deg)*24),4320).label;
}
export function waveName(fn:number,a:number,b:number,c=0){
  const [p,q]=rateText(b).split("/");
  return (a===1?"":a)+trigNames[fn]+"("+(p==="1"?"":p)+"x"+(q?"/"+q:"")+")"+
    (c===0?"":(c<0?" − ":" + ")+Math.abs(c));
}
export function waveValue(fn:number,a:number,b:number,c:number,x:number){
  const y=trigValue(fn,b*x);
  return y===null?null:a*y+c;
}
export type WavePoint=[number,number];
export function waveTrace(fn:number,a:number,b:number,c:number,lo:number,hi:number,limit:number){
  const t=period(fn,b);
  const pieces:WavePoint[][]=[];
  // A tangent branch is drawn only in its own visible interval, never across a pole.
  if(fn===2){
    const left=toDegrees(Math.atan((-limit-c)/a))/b,right=toDegrees(Math.atan((limit-c)/a))/b;
    for(let n=Math.ceil((lo-right)/t);n<=Math.floor((hi-left)/t);n++){
      const u=Math.max(lo,n*t+left),v=Math.min(hi,n*t+right);
      if(v<=u)continue;
      const m=Math.max(20,Math.ceil((v-u)*b));
      pieces.push(Array.from({length:m+1},(_,k)=>{
        const x=u+(v-u)*k/m;
        return [x,waveValue(fn,a,b,c,x)!];
      }));
    }
  }else{
    const m=Math.max(80,Math.ceil((hi-lo)*b/3));
    pieces.push(Array.from({length:m+1},(_,k)=>{
      const x=lo+(hi-lo)*k/m;
      return [x,waveValue(fn,a,b,c,x)!];
    }));
  }
  return pieces;
}
export function tangentCuts(b:number,lo:number,hi:number){
  const t=period(2,b),cuts:number[]=[];
  for(let n=Math.ceil(lo/t-.5);n<=Math.floor(hi/t-.5);n++)cuts.push((n+.5)*t);
  return cuts;
}
export const snapCycle=(x:number)=>Math.max(0,Math.min(360,Math.round((x-46)/7.5)*15));
export const snapHeight=(y:number,c:number)=>Math.max(1,Math.min(6,Math.round(Math.abs((180-y)/10-c))));
const field=(s:string,lo:number,hi:number,step=1):Limit=>[s,lo,hi,step];
const view=field("View",0,2),unit=field("Radian display",0,1),fn=field("Sine or cosine",0,1);
const speed=field("Multiplier card",1,waveRates.length),height=field("Vertical factor",1,6);
export function cycleTrial(model:AmAmplitudePeriodModel,v:number[]){
  const probe=model==="amCycleProbe",range=model==="amHeightProbe",scale=model==="amCycleScale";
  const tan=model==="amTanRepeat",pair=model==="amWavePair";
  const mode=v.at(-1)!,rad=v.at(-2)===1;
  const fn=tan?2:v[0],a=range||pair?v[1]:tan?v[0]:1;
  const card=probe||range?2:pair?v[2]:v[1];
  const b=waveRates[card-1],c=range?v[2]:0;
  const t=period(fn,b),lo=0,hi=range?360:tan?2*t:720;
  const limit=range?10:tan?7:pair?6:1.25;
  const first=probe?v[1]:0,gap=probe?90*v[2]:t,second=first+gap;
  const y1=waveValue(fn,a,b,c,first)!,y2=waveValue(fn,a,b,c,second)!;
  const same=Math.abs(y2-y1)<1e-9;
  const angle=(x:number)=>waveAngle(x,rad);
  const length=angle(t),parent=waveName(fn,1,1),formula=waveName(fn,a,b,c);
  const span=angle(gap),repeats=gap===t;
  const min=c-a,max=c+a;
  const header="y = "+formula;
  const note=probe?angle(first)+" to "+angle(second)+" · gap "+span:
    range?"Lowest "+min+" · highest "+max:
    tan?"Gaps at "+angle(t/2)+" and "+angle(3*t/2):
    pair?"Dashed curve · "+parent:"One full cycle is marked";
  const prompt=probe?"Does the whole graph repeat?":range?"How far from the midline?":
    tan?"How far apart are the gaps?":pair?"Compare with the dashed curve":"Read one cycle in both units";
  const summary=probe?repeats?"Same phase · one cycle":same?"Equal height · different phase":"Different heights":
    range?"Amplitude "+a+" · midline "+c:tan?"Period "+length+" · no amplitude":
    "Amplitude "+a+" · period "+length;
  const report=header+". "+summary+". "+(probe?"Heights "+waveNumber(y1)+" and "+waveNumber(y2)+". Gap "+span+".":
    range?"Range "+min+" to "+max+".":tan?note+".":"Input multiplier "+rateText(b)+".");
  const reason:string[]=[];
  if(probe)reason.push("\\Delta x="+gap+"^\\circ","f(x+360^\\circ)=f(x)");
  if(pair||range)reason.push("A=\\frac{"+max+"-("+min+")}{2}="+a);
  if(range)reason.push("c=\\frac{"+max+"+("+min+")}{2}="+c);
  if(!range&&!probe){
    reason.push("bT="+(tan?"180^\\circ":"360^\\circ"));
    reason.push("T="+t+"^\\circ="+piMultiple(t).tex+"\\text{ rad}");
  }
  return {probe,range,scale,tan,pair,mode,rad,fn,a,b,c,card,t,lo,hi,limit,first,second,gap,y1,y2,same,repeats,
    min,max,header,note,prompt,summary,report,reason,angle};
}

export const amAmplitudePeriodLabs:Record<AmAmplitudePeriodModel,Activity>={
  amCycleProbe:{
    title:"Test a repeat",fields:[fn,field("First angle in degrees",0,360,15),field("Quarter turns",1,4),unit,view],
    guide:["Drag the first marker in the first turn. Its partner follows at the selected gap.",
      "Find a pair of equal heights. Slide the two markers together along the graph while keeping the gap fixed.",
      "A true period works at every starting point. Compare the directions of travel at consecutive zeros."],
    result:v=>cycleTrial("amCycleProbe",v).report
  },
  amHeightProbe:{
    title:"Measure from the midline",fields:[fn,height,field("Midline",-4,4),unit,view],
    guide:["Drag vertically to change the distance from the dashed midline. Read the top and bottom of the wave.",
      "Shift the midline but keep the vertical factor. Compare the total height with the marked half-height.",
      "Can a wave with a negative maximum have positive amplitude?"],
    result:v=>cycleTrial("amHeightProbe",v).report
  },
  amCycleScale:{
    title:"Fit complete cycles",fields:[fn,speed,unit,view],
    guide:["The window covers two full turns of x. Change the input multiplier and watch the width of the first cycle.",
      "Switch units. Check the product of the input multiplier and the marked width.",
      "What happens when the input multiplier is one half?"],
    result:v=>cycleTrial("amCycleScale",v).report
  },
  amTanRepeat:{
    title:"Measure between tangent branches",fields:[height,speed,unit,view],
    guide:["The dashed lines mark asymptotes. The window always shows two periods, so read the changing axis labels.",
      "Compare the spacing of the asymptotes with the distance between consecutive zeros.",
      "Change the vertical factor. A branch can leave the window. Does a greatest y-value ever appear?"],
    result:v=>cycleTrial("amTanRepeat",v).report
  },
  amWavePair:{
    title:"Compare with the original",fields:[fn,height,speed,unit,view],
    guide:["Start with both factors equal to 1. The solid curve covers the dashed original.",
      "Change one factor at a time. The bracket follows one period of the solid curve.",
      "How could you triple the amplitude and halve the period in a single equation?"],
    result:v=>cycleTrial("amWavePair",v).report
  }
};
export const isAmAmplitudePeriodModel=(key:string):key is AmAmplitudePeriodModel=>Object.hasOwn(amAmplitudePeriodLabs,key);
