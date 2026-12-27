import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {trigNames} from "./public-trig-graphs-tools";
import {waveAngle,waveNumber} from "./public-am-amplitude-period-tools";
import {intervalRoots,rootLabel} from "./public-am-interval-trig-tools";
import {toRadians} from "./public-am-radians-tools";

export type AmMixedTrigModel="amRatioParabola"|"amIdentityOverlay"|"amPartnerQuadratic"|"amDomainHoles"|"amMixedInput";
// a t² + b t + c. The same polynomial can be viewed in the ratio plane or as two waves.
const bounded=[[4,0,-1],[2,1,-1],[2,-5,2],[4,-4,1],[4,0,-3],[2,-1,-1],[2,0,-1],[1,0,1],[2,5,2]];
const unbounded=[[1,0,-1],[1,1,-2],[1,-1,-2],[1,0,-3],[1,-1,0],[1,0,0],[1,0,1],[2,-1,-1]];
const combos=[[1,-1],[1,1],[3,-4],[4,3],[1,-Math.sqrt(3)],[Math.sqrt(3),1]];
const multiples=[1,3,4,-1];
const side=[1,-1,2,-2];
const distinct=(values:number[])=>[...new Set(values)].sort((x,y)=>x-y);
const same=(a:number,b:number)=>Math.abs(a-b)<1e-8;
const one=(n:number)=>Math.abs(n)===1?"":same(Math.abs(n),Math.sqrt(3))?"√3 ":String(Math.abs(n));
const term=(value:number,name="")=>!value?"":(value>0?" + ":" − ")+(name?one(value):Math.abs(value))+name;
const polynomial=(a:number,b:number,c:number,t:string)=>one(a)+t+"²"+term(b,t)+term(c);
export function ratioRoots(a:number,b:number,c:number){
  const d=b*b-4*a*c;
  if(d<0)return [];
  return distinct([(-b-Math.sqrt(d))/(2*a),(-b+Math.sqrt(d))/(2*a)]);
}
const levelName=(v:number)=>{
  const a=Math.abs(v);
  const s=same(a,Math.sqrt(3))?"√3":same(a,Math.sqrt(3)/2)?"√3/2":same(a,Math.SQRT1_2)?"√2/2":a===.5?"1/2":String(a);
  return (v<0?"−":"")+s;
};
export function mixedTicks(lo:number,hi:number){
  const step=Math.ceil((hi-lo)/5),first=Math.ceil(lo/step);
  return Array.from({length:Math.floor(hi/step)-first+1},(_,i)=>(first+i)*step);
}
export const mixedProbe=(x:number,ratio:boolean)=>ratio?
  Math.max(-8,Math.min(8,Math.round((x-220)/20))):Math.max(0,Math.min(24,Math.round((x-52)/14)));

export function mixedTrial(model:AmMixedTrigModel,v:number[]){
  const plane=model==="amRatioParabola",overlay=model==="amIdentityOverlay",partner=model==="amPartnerQuadratic";
  const holes=model==="amDomainHoles",mix=model==="amMixedInput",rad=v.at(-2)===1;
  const [i,j]=v,probe=v.at(-3)!,both=holes&&i===2,division=holes&&!both;
  const fn=both?2:mix?2:partner?2+i:i;
  const name=fn===3?"cot":trigNames[fn],other=trigNames[1-i];
  const [a,b,c]=partner?unbounded[j]:both?[1,0,-multiples[j]]:division?[2,-side[j],0]:mix?[0,0,0]:bounded[j];
  const [p,q]=combos[mix?i:0];
  const k=mix?j:1,h=mix?v[2]*30:0,end=mix?180:360,right=Boolean(v.at(-4));
  const top=k*end+h,angle=(x:number)=>waveAngle(x,rad);
  const values=mix?[-q/p]:ratioRoots(a,b,c);
  const kept=values.filter(t=>(fn>1||Math.abs(t)<=1)&&(!division||t!==0));
  const rejected=values.filter(t=>!kept.includes(t));
  const forbidden=division?intervalRoots(fn,0,0,end,true,right):partner||both?
    [0,90,180,270,360].filter(x=>(x!==360||right)&&(both||x%180===(i?0:90))):[];
  function inputs(t:number){
    if(fn!==3)return intervalRoots(fn,t,h,top,true,right);
    return t===0?intervalRoots(1,0,h,top,true,right):intervalRoots(2,1/t,h,top,true,right);
  }
  const args=distinct(kept.flatMap(inputs));
  const roots=args.map(u=>(u-h)/k);
  const bounds="0"+(rad?"":"°")+" ≤ x "+(right?"≤ ":"< ")+angle(end);
  const u=(k===1?"":k)+"x"+(h?(h<0?" − ":" + ")+angle(Math.abs(h)):"");
  const formula=polynomial(a,b,c,"t")+" = 0";
  const header=plane?formula:overlay?one(a)+other+"² x = "+(a+c)+term(b,name+" x"):
    partner?one(a)+(i?"cosec":"sec")+"² x"+term(b,name+" x")+" = "+(a-c):
    both?"tan x = "+(multiples[j]===-1?"−":"")+one(multiples[j])+"cot x":
    division?"("+polynomial(a,b,c,"t")+") / t = 0":one(p)+"sin u"+term(q,"cos u")+" = 0";
  const note=mix?"u = "+u:"t = "+name+" x";
  const size=roots.length+" solution"+(roots.length===1?"":"s");
  const shown=roots.map(x=>rootLabel(x,rad)).join(", ");
  const factors="t values "+(values.map(levelName).join(", ")||"none")+". "+(rejected.length?"Reject "+rejected.map(levelName).join(", ")+". ":"");
  const report=header+". "+note+". "+bounds+". "+(mix?"u values "+args.map(t=>rootLabel(t,rad)).join(", ")+". ":factors)+
    size+(roots.length?" · x values "+shown:"")+".";
  const rule=plane?"-1\\le t\\le 1":overlay?"\\"+other+"^2x=1-t^2":
    partner?(i?"\\operatorname{cosec}^2 x=1+t^2":"\\sec^2 x=1+t^2"):
    both?"\\cot x=1/t,\\quad t\\ne0":division?"t\\ne0":"\\tan u=-b/a";
  const explain=plane?"Green shading shows the range of the chosen ratio. Check every intercept against this strip.":
    overlay?"The solid and dashed curves show the two sides. Replace the square and collect terms.":
    partner?"A cross marks a forbidden direction. At cotangent zero use cosine zero and check that sine exists and is non-zero.":
    both?"Both sine and cosine must be non-zero. Multiply by tangent only on that domain.":
    division?"Mark the zeros of the denominator first. A numerator zero at one of these inputs cannot solve the fraction.":
    "Write the coefficients as a and b in order, including their signs. At cosine zero the sine term cannot vanish, so division by cosine is safe.";
  const position=plane?probe/4:end*probe/24,argument=k*position+h;
  const getPair=(z:number)=>{
    const s=Math.sin(toRadians(z)),y=Math.cos(toRadians(z));
    return mix?[p*s,-q*y]:[a*(i?s:y)**2,(a+c)+b*(i?y:s)];
  };
  const display=angle(position);
  const atRoot=roots.some(x=>same(x,position)),banned=forbidden.includes(position);
  const probeLabel=plane?"t = "+waveNumber(position)+" · P(t) = "+waveNumber(a*position**2+b*position+c):
    display+" · "+(!right&&position===end?"open end":banned?"outside domain":atRoot?"solution":
      overlay||mix?"gap ≈ "+waveNumber(Math.abs(getPair(argument)[0]-getPair(argument)[1])):"allowed, misses target");
  return {model,plane,overlay,partner,holes,mix,both,division,rad,fn,name,values,kept,rejected,forbidden,roots,args,
    a,b,c,p,q,h,k,end,top,right,angle,header,note,bounds,formula,report,rule,explain,size,position,probeLabel,getPair};
}
const field=(s:string,lo:number,hi:number):Limit=>[s,lo,hi,1];
const fn=field("Sine or cosine",0,1),card=field("Equation card",0,8),end=field("Include right end",0,1);
const unit=field("Radian display",0,1),view=field("View",0,2),probe=field("Angle probe",0,24);
export const amMixedTrigLabs:Record<AmMixedTrigModel,Activity>={
  amRatioParabola:{
    title:"From a root to a ratio",fields:[fn,card,end,field("Quarter steps in t",-8,8),unit,view],
    guide:["Drag the probe horizontally to read the polynomial P(t). Its zeros are candidate ratio values.",
      "The shaded strip runs from −1 to 1. Try a double root and a root outside this strip.",
      "Change sine to cosine. Compare the counts of ratio values and angles."],
    result:v=>mixedTrial("amRatioParabola",v).report
  },
  amIdentityOverlay:{
    title:"Match the two sides",fields:[fn,card,end,probe,unit,view],
    guide:["The solid curve is the left side. The dashed curve is the right side. Drag across to measure the vertical gap.",
      "Find all contacts. Replace the squared term by one minus the square of t and compare the quadratic.",
      "Switch the included endpoint. The graph still reaches the boundary even if that input is excluded."],
    result:v=>mixedTrial("amIdentityOverlay",v).report
  },
  amPartnerQuadratic:{
    title:"Pair the square and the slope",fields:[field("Secant or cosecant",0,1),field("Equation card",0,7),end,probe,unit,view],
    guide:["Use the angle probe to test a direction on the unit circle. Crosses mark breaks in the original equation.",
      "Use the identity to obtain a quadratic in tangent or cotangent. Both can take any real value.",
      "Check all directions and compare with the number of distinct angles when both ends count."],
    result:v=>mixedTrial("amPartnerQuadratic",v).report
  },
  amDomainHoles:{
    title:"Filter the candidate list",fields:[field("Denominator case",0,2),field("Equation card",0,3),end,probe,unit,view],
    guide:["Drag along the lower axis. A cross marks a value forbidden by the original equation.",
      "Compare the zeros of the polynomial on the top line with the legal results below.",
      "Try the tangent and cotangent case. Exclude zeros of both sine and cosine."],
    result:v=>mixedTrial("amDomainHoles",v).report
  },
  amMixedInput:{
    title:"Follow the combined angle",fields:[field("Equation card",0,5),field("Multiplier",1,3),field("Shift in twelfths of a turn",-1,1),end,probe,unit,view],
    guide:["The solid curve shows the sine term. The dashed curve shows the negative of the cosine term. Drag to compare them.",
      "Change the multiplier or the shift and count intersections on the x axis from zero to a half-turn.",
      "Divide by cosine after checking its zeros. Solve for u before returning to x. Rounded angles use two decimal places in degrees or three significant figures in radians."],
    result:v=>mixedTrial("amMixedInput",v).report
  }
};
export const isAmMixedTrigModel=(key:string):key is AmMixedTrigModel=>Object.hasOwn(amMixedTrigLabs,key);
