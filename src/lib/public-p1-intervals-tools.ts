import {exactPi} from "./public-p1-radians-tools";
import type {Activity} from "./public-activities";
import {intervalRoots,rootLabel} from "./public-am-interval-trig-tools";
import {waveAngle,waveNumber} from "./public-am-amplitude-period-tools";
import {trigNames} from "./public-trig-graphs-tools";

export type P1IntervalsModel="p1LevelCuts"|"p1EndTests"|"p1TangentSearch"|"p1ManyTurns"|"p1TranslateInputs"|"p1KeepBoth";
export const uniqueAngles=(values:number[])=>[...new Set(values.map(x=>Math.round(x*1e9)/1e9||0))].sort((a,b)=>a-b);
export function angleWindow(fn:number,level:number,b:number,c:number,lo:number,hi:number,left:boolean,right:boolean){
  const low=b*(b>0?lo:hi)+c,high=b*(b>0?hi:lo)+c;
  const first=b>0?left:right,last=b>0?right:left;
  const inner=intervalRoots(fn,level,low,high,first,last);
  const roots=uniqueAngles(inner.map(u=>(u-c)/b));
  const rejected=intervalRoots(fn,level,low,high).filter(u=>!inner.includes(u));
  return {low,high,first,last,inner,roots,rejected};
}
const levels=[0,.5,Math.SQRT1_2,Math.sqrt(3)/2,1],slopes=[0,Math.sqrt(3)/3,1,Math.sqrt(3)];
const marks=["0","1/2","√2/2","√3/2","1"],gradients=["0","√3/3","1","√3"];
const signed=(v:number[],k:number)=>Math.sign(k)*v[Math.abs(k)];
const label=(v:string[],k:number)=>(k<0?"−":"")+v[Math.abs(k)];
const bounds=(a:number,b:number,l:boolean,r:boolean,rad:boolean)=>(l?"[":"(")+waveAngle(a,rad)+", "+waveAngle(b,rad)+(r?"]":")");
const show=(v:number,rad:boolean)=>rootLabel(v,rad);
const list=(v:number[],rad:boolean)=>v.length?v.map(x=>show(x,rad)).join(", "):"none";
const multipliers=[-3,-2,-1,1,2,3];
export function searchTrial(model:P1IntervalsModel,[step,i,j,view]:number[]){
  const cuts=model==="p1LevelCuts",ends=model==="p1EndTests",tangent=model==="p1TangentSearch";
  const turns=model==="p1ManyTurns",change=model==="p1TranslateInputs",both=model==="p1KeepBoth";
  const fn=tangent?2:turns?j%2:change?[0,1,0,2][j]:both?1-i:i;
  const b=turns?i:change?multipliers[i]:1;
  const c=change?step*15:tangent?[0,30,-30,45,-45][i]:0;
  const rad=tangent?j===1:turns&&j>1;
  const lo=ends?step*30:cuts?[0,-180,-360][j]:tangent?-180:turns&&rad?-180:change?-90:0;
  const hi=ends?lo+360:cuts?[360,180,360][j]:turns||tangent||change?180:360;
  const left=ends?j<2:!(cuts&&j===1);
  const right=ends?j%2===0:cuts?j!==0:turns?rad:false;
  const level=cuts?step/10:ends?0:tangent?signed(slopes,step):turns?signed(levels,step):change?[0,.5,-.5,1][j]:step/2;
  const value=tangent?label(gradients,step):turns?label(marks,step):waveNumber(level);
  const {low,high,first,last,inner,roots,rejected}=angleWindow(fn,level,b,c,lo,hi,left,right);
  const extra=both?intervalRoots(i,0,lo,hi,left,right):[];
  const omitted=extra.filter(x=>!roots.includes(x));
  const all=uniqueAngles(roots.concat(extra));
  const domain=bounds(lo,hi,left,right,rad),transformed=bounds(low,high,first,last,rad);
  const input=(b===-1?"−":b===1?"":waveNumber(b))+"x"+(c>0?" + ":c<0?" − ":"")+(c?waveAngle(Math.abs(c),rad):"");
  const equation=trigNames[fn]+"("+input+") = "+value;
  const title=cuts?"Find every crossing":ends?"Inspect both endpoints":tangent?"Follow each tangent branch":
    turns?"Count the extra turns":change?"Transform the whole interval":"Keep both factors";
  const caption=both?(j?"Second factor alone":"Original product")+" · "+(j?roots:all).length+" solutions":"x in "+domain;
  const hint=cuts?"Slide the horizontal line. At a turning point two crossings merge into one. Check the range before using an inverse.":
    ends?"A filled endpoint is included. Switch between interval types without moving the graph and check any roots at the ends.":
    tangent?"Adjacent solutions are 180° apart. An asymptote can never be a solution. Subtract the offset before reporting x.":
    turns?"The input u covers a longer interval than x if the multiplier exceeds one. Divide every crossing by the multiplier.":
    change?"Transform both endpoints. A negative multiplier reverses their order and carries each endpoint condition with it.":
    "The product is zero when either factor is zero. Dividing by the first factor can remove an entire group of solutions.";
  const tex=both?"\\"+trigNames[i]+" x\\left(\\"+trigNames[fn]+" x-"+(level<0?"("+level+")":level)+"\\right)=0":
    "u="+(b===1?"":b===-1?"-":b)+"x"+(c?(c>0?"+":"")+(rad?exactPi(c,180).tex:c+"^\\circ"):"");
  const report=both?"First factor gives "+list(extra,false)+". Second gives "+list(roots,false)+". Full set is "+list(all,false)+". Missed by the second factor alone · "+list(omitted,false)+".":
    (b!==1||c?"u in "+transformed+". ":"")+all.length+" solution"+(all.length===1?"":"s")+". Solution set · "+list(all,rad)+"."+
      (rejected.length?" Dropped endpoint"+(rejected.length===1?"":"s")+" at "+list(rejected.map(u=>(u-c)/b),rad)+".":"");
  return {step,i,j,view,cuts,ends,tangent,turns,change,both,fn,b,c,rad,lo,hi,left,right,level,low,high,first,last,
    inner,roots,rejected,extra,omitted,all,domain,transformed,equation,title,caption,hint,tex,report};
}
function lab(model:P1IntervalsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>searchTrial(model,v).report};
}
export const p1IntervalsLabs:Record<P1IntervalsModel,Activity>={
  p1LevelCuts:lab("p1LevelCuts","Move a horizontal line",[["Tenths",-12,12,1],["Cosine",0,1,1],["Interval",0,2,1]],[
    "Slide from a low input level to a high one.","Count distinct intersections at a maximum.","Compare one turn with a window two turns wide."
  ]),
  p1EndTests:lab("p1EndTests","Include or exclude endpoints",[["Start in steps of 30°",-6,6,1],["Function",0,2,1],["Endpoint choice",0,3,1]],[
    "Move an interval through a full turn.","Change the endpoint conditions and count the retained zeros.","Look for solutions at both ends."
  ]),
  p1TangentSearch:lab("p1TangentSearch","Solve on separate tangent branches",[["Slope card",-3,3,1],["Offset choice",0,4,1],["Radians",0,1,1]],[
    "Choose a positive or negative slope.","Trace the separate branches between the dashed lines.","Add an offset and compare the two angle intervals."
  ]),
  p1ManyTurns:lab("p1ManyTurns","Stretch the angle interval",[["Level card",-4,4,1],["Multiplier",1,3,1],["Curve and interval",0,3,1]],[
    "Count crossings for one multiplier.","Double and triple the angle.","Choose the radian interval and check the endpoints again."
  ]),
  p1TranslateInputs:lab("p1TranslateInputs","Transform endpoints and angles",[["Offset in steps of 15°",-6,6,1],["Multiplier card",0,5,1],["Equation",0,3,1]],[
    "Compare x with the transformed angle u.","Change the sign of the multiplier and follow the open endpoint.","Undo the offset and multiplier for each crossing."
  ]),
  p1KeepBoth:lab("p1KeepBoth","Trace a product back to both factors",[["Level in halves",-2,2,1],["First factor cosine",0,1,1],["Second alone",0,1,1]],[
    "Find zeros of the first factor.","Find the second set of solutions and combine them.","Compare with dividing straight away. Which roots disappear?"
  ])
};
export const isP1IntervalsModel=(key:string):key is P1IntervalsModel=>Object.hasOwn(p1IntervalsLabs,key);
