import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {cubicData} from "./public-am-cubic-graphs-tools";
import {waveAngle,waveName,waveNumber,waveValue} from "./public-am-amplitude-period-tools";
import {intersections} from "./public-trig-graphs-tools";

export type AmModulusWavesModel="amFoldCubicSigns"|"amReadCubic"|"amFoldCycles"|"amShiftFold"|"amReadCycles";
const rootCards=[[-2,0,2],[-2,1,1],[-1,-1,2],[0,0,0]];
const waveCards=[[0,3,2],[1,2,3],[0,2,1],[1,3,1],[0,1,3],[1,1,2]];
const clean=(x:number)=>Math.round(x*1e10)/1e10;
const val=(x:number)=>(Number.isInteger(x*1000)?" = ":" ≈ ")+waveNumber(x);
// This chart uses one degree per SVG unit, over one complete turn.
export const turnProbe=(x:number)=>Math.max(0,Math.min(360,15*Math.round((x-46)/15)));
export const cubicProbe=(x:number)=>Math.max(-2.5,Math.min(2.5,Math.round((x-226)/36)/2));
export const scaleProbe=(x:number)=>Math.max(1,Math.min(3,Math.round((x-226)/120)+2));

export function modulusWaveTrial(model:AmModulusWavesModel,v:number[]){
  const cubic=model==="amFoldCubicSigns"||model==="amReadCubic",shift=model==="amShiftFold";
  const fit=model==="amReadCubic"||model==="amReadCycles";
  const [i,j,k,m]=v;
  const mode=fit?2:v.at(-2)!,view=v.at(-1)!;
  if(cubic){
    const roots=rootCards[i],trial=fit?k:1,reverse=fit?m:j,x=fit?[1,0,0,1][i]:k;
    const curve=(size:number,negative:number)=>cubicData("amCubicFold",[...roots,size,negative,x,1]);
    const d=curve(trial,reverse),target=curve(fit?j:1,0);
    const corners=d.contacts.filter(p=>p.count===1).length;
    const zeros=d.contacts.map(p=>p.x),names=zeros.map(waveNumber).join(", ");
    const y=d.f(x),mark=target.value(x);
    const match=trial===j,formula=d.formula.replaceAll("-","−").replace("xxx","x³")
      .replace("(x−1)(x−1)","(x−1)²").replace("(x+1)(x+1)","(x+1)²");
    const header=fit?"Try y = |"+formula+"|":"f(x) = "+formula;
    const note=fit?"Known point ("+waveNumber(x)+", "+mark+")":
      "x = "+waveNumber(x)+" · f(x) = "+waveNumber(y)+" · |f(x)| = "+waveNumber(Math.abs(y));
    const detail=fit?"Zeros at "+names:"Sharp corners · "+corners;
    const behaviour=d.contacts.map(p=>waveNumber(p.x)+" · "+p.action).join(". ");
    const result=fit?match?"Both graphs match":"Trial height "+waveNumber(Math.abs(y)):detail;
    const report=fit?detail+". "+note+". "+result+". Scale magnitude "+j+". Either inner sign works.":
      note+". "+behaviour+". "+detail+". Both ends rise.";
    const explain=fit?"Use one factor per simple root and repeat it at a smooth double root. A single triple root uses all three factors. Use the marked point to find the scale.":
      "A simple crossing folds into a corner. A double root gives a smooth touch. At a triple root the cubic changes sign with a horizontal tangent, so the folded graph has a flat minimum.";
    return {kind:"cubic" as const,d,target,fit,trial,mode,view,x,y,mark,zeros,corners,header,note,detail,result,report,explain};
  }
  const fn=fit?j:i,a=fit?k:shift?2:j,b=fit?m:shift?1:k,c=shift?j:0;
  const rad=Boolean(v.at(fit?-2:-3)),angle=(t:number)=>waveAngle(t,rad);
  const [family,height,rate]=fit?waveCards[i]:[fn,a,b];
  const zeros=intersections(family,-c/height,rate),period=(c?360:180)/rate;
  const low=Math.max(0,Math.abs(c)-height),high=height+Math.abs(c);
  const x=fit?0:shift?k:m,y=clean(waveValue(fn,a,b,c,x)!);
  const match=fn===family&&a===height&&b===rate;
  const name=waveName(fn,a,b,c),header=fit?"Try y = |"+name+"|":"f(x) = "+name;
  const note=fit?"Dashed target · solid trial":"x = "+angle(x)+" · f(x)"+val(y)+" · |f(x)|"+val(Math.abs(y));
  const detail="Period "+angle(period)+" · range "+low+" to "+high;
  const result=fit?match?"Both graphs match":"Compare peaks and zeros":detail;
  const contacts=zeros.length?"Zeros at "+zeros.map(angle).join(", "):"No zeros";
  const report=(fit?result+". Target y = |"+waveName(family,height,rate)+"|. ":note+". ")+detail+". "+contacts+".";
  const explain=fit?"Start at zero input to distinguish sine from cosine. The highest point fixes the vertical factor. The gap between neighbouring zeros fixes the input multiplier.":
    shift?"A vertical shift changes the relative heights of the two arches. Test two inputs half a cycle apart. Only a zero shift gives the same folded height at every such pair.":
    "The original wave changes sign after half a cycle. The modulus makes the two halves identical. The distance between successive zeros is one period of the folded wave.";
  return {kind:"wave" as const,fn,a,b,c,family,height,rate,fit,trial:a,mode,view,angle,x,y,period,zeros,low,high,header,note,detail,result,report,explain};
}

const field=(title:string,lo:number,hi:number,step=1):Limit=>[title,lo,hi,step];
const view=field("View",0,2),plot=field("Graph card",0,2),rad=field("Radians",0,1);
const roots=field("Cubic card",0,3),sign=field("Reverse sign",0,1),scale=field("Trial scale",1,3);
const fn=field("Sine or cosine",0,1),rate=field("Input multiplier",1,3),angle=field("Angle in degrees",0,360,15);
export const amModulusWavesLabs:Record<AmModulusWavesModel,Activity>={
  amFoldCubicSigns:{
    title:"Cross, touch or flatten?",fields:[roots,sign,field("Input",-2.5,2.5,.5),plot,view],
    guide:["Follow the dashed curve through its zeros. Drag left and right to read the sign of the original height.",
      "Compare the two graphs. Count the sharp corners and look at the two ends of the solid curve.",
      "Change the cubic card to see a double or triple root. Reverse the sign and compare the modulus."],
    result:v=>modulusWaveTrial("amFoldCubicSigns",v).report
  },
  amReadCubic:{
    title:"Recover a cubic from its contacts",fields:[roots,field("Target scale",1,3),scale,sign,view],
    guide:["Use the dashed graph to find the zeros. Count how many times each factor is needed.",
      "Find the factor product at the marked point. Drag along the scale strip to set the trial magnitude.",
      "Check at the marked input and then reverse the inner sign to test uniqueness."],
    result:v=>modulusWaveTrial("amReadCubic",v).report
  },
  amFoldCycles:{
    title:"Compare a cycle with its folded image",fields:[fn,field("Vertical factor",1,3),rate,angle,rad,plot,view],
    guide:["Select sine or cosine. Drag the point along the horizontal scale and compare signed and folded heights.",
      "Use Modulus only to count matching arches in one turn. Measure the gap between two consecutive zeros.",
      "Double the input multiplier. Try the same trial with radian labels."],
    result:v=>modulusWaveTrial("amFoldCycles",v).report
  },
  amShiftFold:{
    title:"Shift before taking the modulus",fields:[fn,field("Vertical shift",-3,3),angle,rad,plot,view],
    guide:["Start with a shift of zero. Compare the heights at a peak and the next trough.",
      "Move the signed wave up by one unit before folding. Are the two arches still identical?",
      "Choose a shift of 2 and then 3. Check how many zeros are left in the displayed turn."],
    result:v=>modulusWaveTrial("amShiftFold",v).report
  },
  amReadCycles:{
    title:"Reconstruct the wave",fields:[field("Target card",0,5),fn,scale,rate,rad,view],
    guide:["Look at the dashed target at zero. Choose the sine or cosine family.",
      "Count the arches and measure their width. Drag along the scale strip to match the height.",
      "Check the full graph. Can two curves meet at the same peak and still disagree elsewhere?"],
    result:v=>modulusWaveTrial("amReadCycles",v).report
  }
};
export const isAmModulusWavesModel=(key:string):key is AmModulusWavesModel=>Object.hasOwn(amModulusWavesLabs,key);
