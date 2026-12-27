import type {Activity} from "./public-activities";
import {ratioRoots} from "./public-am-mixed-trig-tools";
import {rootLabel} from "./public-am-interval-trig-tools";
import {waveAngle,waveNumber} from "./public-am-amplitude-period-tools";
import {trigNames} from "./public-trig-graphs-tools";
import {angleWindow,uniqueAngles} from "./public-p1-intervals-tools";

export type P1TrigQuadraticsModel="p1RatioRoots"|"p1BothSigns"|"p1MixedSquares"|"p1ScaledAngle"|"p1OriginalCheck";
const cards=[[2,-1,-1],[2,1,-1],[1,1,-1],[2,-3,0],[4,0,-3],[1,-2,-2],[3,-5,-1],[1,0,1]];
const close=(a:number,b:number)=>Math.abs(a-b)<1e-8;
const simple=(n:number)=>waveNumber(n);
export function levelText(t:number){
  const y=Math.abs(t),sign=t<0?"−":"";
  return sign+(close(y,1/3)?"1/3":close(y,Math.SQRT1_2)?"√2/2":close(y,Math.sqrt(3)/2)?"√3/2":
    close(y,Math.sqrt(2))?"√2":close(y,Math.sqrt(5)/2)?"√5/2":close(y,Math.sqrt(6)/2)?"√6/2":close(y,Math.sqrt(7)/2)?"√7/2":simple(y));
}
const term=(n:number,s:string)=>!n?"":(n>0?" + ":" − ")+(s&&Math.abs(n)===1?"":simple(Math.abs(n)))+s;
const head=(n:number)=>n===1?"":simple(n);
const polynomial=(a:number,b:number,c:number)=>head(a)+"u²"+term(b,"u")+term(c,"")+" = 0";
export function trigQuadratic(model:P1TrigQuadraticsModel,[step,i,j,view]:number[]){
  const roots=model==="p1RatioRoots",square=model==="p1BothSigns",mix=model==="p1MixedSquares";
  const scale=model==="p1ScaledAngle",check=model==="p1OriginalCheck";
  const fn=roots?j:scale?j%2:i;
  const b=scale?i:1,c=scale?step*15:0;
  const rad=(square&&j===1)||(scale&&j>=2),lo=scale&&rad?-90:0,hi=scale?lo+180:360;
  const [p,q,v]=mix?cards[step-1]:[0,0,0];
  const k=step/2,h=i/2;
  const A=mix?p:scale?fn?4:2:1;
  const B=mix?-q:scale?fn?0:1:roots?-(k+h):0;
  const C=mix?-(p+v):scale?-1:roots?k*h:square?-step/4:-k*k;
  const algebra=ratioRoots(A,B,C),expression=polynomial(A,B,C);
  const levels=algebra.map(z=>{
    const t=close(z,0)?0:z;
    const possible=fn===2||Math.abs(t)<=1;
    const allowed=possible&&(!check||(j?close(t,k):!close(t,k)));
    const candidates=possible?angleWindow(fn,t,b,c,lo,hi,true,false).roots:[];
    return {t,possible,allowed,candidates};
  });
  const keep=levels.filter(l=>l.allowed),lost=levels.filter(l=>l.possible&&!l.allowed);
  const answers=uniqueAngles(keep.flatMap(l=>l.candidates));
  const blocked=uniqueAngles(lost.flatMap(l=>l.candidates));
  const U=(s:number)=>waveAngle(s,rad),span="["+U(lo)+", "+U(hi)+")";
  const input=(b===1?"":b)+"x"+(c?(c<0?" − ":" + ")+U(Math.abs(c)):"");
  const ratio=trigNames[fn];
  const substitution="u = "+ratio+"("+input+")";
  const start=mix?head(p)+trigNames[1-fn]+"² x"+term(q,ratio+" x")+term(v,"")+" = 0":expression;
  const title=roots?"Which roots can be ratios?":square?"Recover both signs":mix?"Rewrite in one ratio":
    scale?"Map each level to angles":"Test the original condition";
  const caption="x in "+span;
  const hint=roots?"The highlighted strip gives the permitted ratio values. A repeated root supplies just one level. Count angles separately.":
    square?"A positive square can have two different square roots. Check which values the ratio can take before searching for angles.":
    mix?"Replace the square of the other ratio by one minus u squared. Multiply by −1 to make the leading coefficient positive.":
    scale?"Solve the polynomial for u. Map the whole x interval into the angle inside the function, then undo the shift and scale for each intersection.":
    j?"Squaring can add an opposite sign. Test each candidate in the original unsquared equation.":"Mark the forbidden denominator before cancelling. A zero of the numerator may be a missing point.";
  const sign=k<0?"+"+(-k):k>0?"-"+k:"";
  const tex=check?j?"u="+k:"\\frac{u^2"+(k?"-"+k*k:"")+"}{u"+sign+"}=0":
    square?"u^2="+step/4:roots?"(u"+sign+")(u"+(h<0?"+"+(-h):h>0?"-"+h:"")+")=0":
    scale?"u=\\"+ratio+"("+input.replaceAll("−","-").replaceAll("π","\\pi").replaceAll("°","^\\circ")+")":
    "\\"+trigNames[1-fn]+"^2 x=1-u^2";
  const accepted=keep.map(l=>levelText(l.t)).join(", ")||"none";
  const invalid=levels.filter(l=>!l.allowed).map(l=>levelText(l.t)).join(", ");
  const report="Real roots "+levels.length+". Accepted levels · "+accepted+"."+(invalid?" Rejected · "+invalid+".":"")+
    " Angles "+answers.length+" · "+(answers.map(x=>rootLabel(x,rad)).join(", ")||"none")+".";
  return {step,i,j,view,roots,square,mix,scale,check,fn,b,c,rad,lo,hi,p,q,v,k,h,A,B,C,levels,expression,
    keep,lost,answers,blocked,span,substitution,start,title,caption,hint,tex,report};
}

function lab(model:P1TrigQuadraticsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>trigQuadratic(model,v).report};
}
export const p1TrigQuadraticsLabs:Record<P1TrigQuadraticsModel,Activity>={
  p1RatioRoots:lab("p1RatioRoots","Compare roots and allowed ratios",[["First root in halves",-4,4,1],["Second root in halves",-4,4,1],["Function",0,2,1]],[
    "Move a root across the shaded range.","Bring the two roots together.","Compare the same roots for sine and tangent."
  ]),
  p1BothSigns:lab("p1BothSigns","Turn squares into horizontal levels",[["Square in quarters",-1,8,1],["Function",0,2,1],["Radians",0,1,1]],[
    "Move from a negative square to zero.","Raise the square and follow both levels.","Compare sine, cosine and tangent once the square exceeds one."
  ]),
  p1MixedSquares:lab("p1MixedSquares","Replace a squared ratio",[["Equation",1,8,1],["Use cosine",0,1,1],["Show polynomial",0,1,1]],[
    "Choose the unsquared ratio as u.","Replace the other square and inspect the quadratic.","Count admissible levels and distinct angles."
  ]),
  p1ScaledAngle:lab("p1ScaledAngle","Map two levels through a changed input",[["Offset in steps of 15°",-6,6,1],["Multiplier",1,3,1],["Equation and interval",0,3,1]],[
    "Check the x interval and the inside angle.","Change the multiplier and count all intersections.","Move a root to an open endpoint and decide whether it counts."
  ]),
  p1OriginalCheck:lab("p1OriginalCheck","Audit a candidate against its source",[["Parameter in halves",-4,4,1],["Function",0,2,1],["Unsquared equation",0,1,1]],[
    "Read the original equation below the graph.","Compare the two candidate ratios from the polynomial.","Switch between a denominator restriction and a sign check."
  ])
};
export const isP1TrigQuadraticsModel=(key:string):key is P1TrigQuadraticsModel=>Object.hasOwn(p1TrigQuadraticsLabs,key);
