import type {Activity} from "./public-activities";
import {arithmeticTerm} from "./public-am-arithmetic-terms-tools";
import {sumAP} from "./public-am-arithmetic-sums-tools";
import {waveAngle} from "./public-am-amplitude-period-tools";

export type P1ApConditionsModel="p1EqualGaps"|"p1ParameterRoots"|"p1AngleMeans"|"p1IndexLinks"|"p1SumLinks";
const close=(a:number,b:number)=>Math.abs(a-b)<1e-8;
export const apText=(x:number)=>close(x,Math.round(x*4)/4)?String(Math.round(x*4)/4):"≈"+x.toFixed(3);
const quadruples=[
  (x:number)=>[-4,x,10,17],(x:number)=>[13,x,-3,-11],(x:number)=>[x,2*x+1,11,16],
  (x:number)=>[2,2+x,2+2*x,14],(x:number)=>[x+1,2*x-3,3*x-7,4*x-11],(x:number)=>[2*x+1,3*x,3*x+6,3*x+12]
];
const triples=[
  (x:number)=>[0,x,x*x-x],(x:number)=>[x*x,x+8,8],(x:number)=>[x+6,2*x+3,x*x],
  (x:number)=>[x*x+4,2*x,0],(x:number)=>[x*x+2,x,1]
];
const angles=[
  (s:number)=>[0,s,1],(s:number,c:number)=>[c*c,.5,s*s],
  (_s:number,c:number)=>[0,c*c,1],(s:number)=>[0,s*s,s],(_s:number,c:number)=>[c,0,.5],(s:number,c:number)=>[s,0,c]
];
const rules=["0, sin θ, 1","cos² θ, 1/2, sin² θ","0, cos² θ, 1","0, sin² θ, sin θ","cos θ, 0, 1/2","sin θ, 0, cos θ"];
const algebra=["0, x, x² − x","x², x + 8, 8","x + 6, 2x + 3, x²","x² + 4, 2x, 0","x² + 2, x, 1"];
const termPairs=[[3,5,31,1],[30,-2,2,1],[7,3,15,1],[4,2,13,2],[2,4,2,2],[6,4,23,1]];
const sumPairs=[[4,4,16,1],[26,-3,6,1],[18,4,4,2],[4,4,6,2],[10,2,1,4],[3,6,12,3]];
const conditions=["Any AP","Non-constant","Increasing"];
export function apCondition(model:P1ApConditionsModel,[step,k,control,view]:number[]){
  const gaps=model==="p1EqualGaps",root=model==="p1ParameterRoots",angle=model==="p1AngleMeans";
  const index=model==="p1IndexLinks",sum=model==="p1SumLinks",linked=index||sum;
  const [a,d,b,e]=linked?(index?termPairs:sumPairs)[k-1]:[0,0,0,0];
  const test=(x:number)=>{
    const rad=x*Math.PI/12;
    const values=gaps?quadruples[k-1](x).slice(0,3+control):root?triples[k-1](x):
      angle?angles[k-1](Math.sin(rad),Math.cos(rad)):[0,0,0];
    const changes=values.slice(1).map((u,i)=>u-values[i]);
    const error=values[0]+values[2]-2*values[1];
    const arithmetic=changes.every(v=>close(v,changes[0]));
    const ok=arithmetic&&(!root||!control||(control===1?changes[0]!==0:changes[0]>0));
    return {x,values,changes,error,arithmetic,ok};
  };
  const trial=test(step);
  const plot=linked?[]:Array.from({length:angle?24:15},(_,i)=>test(angle?i:i-6));
  const label=(x:number)=>angle?waveAngle(15*x,!!control):String(x);
  const hits=plot.filter(p=>p.ok).map(p=>p.x);
  const compare=(n:number)=>{
    const m=control===0?n:control===1?n+1:2*n-(index?1:0);
    const fn=sum?sumAP:arithmeticTerm;
    const left=fn(a,d,n),right=fn(b,e,m);
    return {n,m,left,right,match:left===right};
  };
  const lines=linked?Array.from({length:12},(_,i)=>compare(i+1)):[];
  const now=compare(linked?step:1);
  const rightIndex=control===0?"n":control===1?"n+1":index?"2n−1":"2n";
  const title=gaps?"Compare every gap":root?"Which roots survive?":angle?"Balance three ratios":
    index?"Link two term positions":"Compare two partial sums";
  const caption=linked?"n = "+step+" · m = "+now.m:angle?"θ = "+label(step):
    "x = "+step+" · "+(root?conditions[control]:trial.values.length+" terms");
  const rule=angle?rules[k-1]:root?algebra[k-1]:"";
  const hint=gaps?"Check the differences in the stated order. A fourth term creates one more difference to check.":
    root?"The graph shows first plus third minus twice the middle. A zero gives an AP. Test any extra condition using the original terms.":
    angle?"Each dot tests an angle at a multiple of 15°. Verify all the angles algebraically before deciding that your answer is complete.":
    index?"The horizontal axis shows n. Read the second progression at its own position m. Only positive integer positions count.":
    "Use each length in its own sum formula. Factor only after writing both totals. A zero length is outside the question.";
  const formula=linked?(index?"u_n="+a+"+(n-1)("+d+")":"S_n=\\frac{n}{2}["+2*a+"+(n-1)("+d+")]"):
    gaps?"b-a=c-b":root?"a+c-2b=0":"2b=a+c";
  const outcome=trial.ok?"Accepted AP":trial.arithmetic?"AP excluded by filter":"Unequal gaps";
  const report=linked?"At n = "+step+", m = "+now.m+". A gives "+now.left+" and B gives "+now.right+". "+
    (now.match?"Equal.":"Difference A − B = "+(now.left-now.right)+".")+" Matches for n from 1 to 12 · "+(lines.filter(p=>p.match).map(p=>p.n).join(", ")||"none")+".":
    outcome+". Gaps "+trial.changes.map(apText).join(", ")+". "+(gaps?"":angle&&hits.length===24?"Every sampled angle works.":
      (angle?"Matching samples":"Accepted integer trials")+" · "+(hits.map(label).join(", ")||"none")+".");
  return {step,k,control,view,gaps,root,angle,index,sum,linked,a,b,d,e,trial,plot,hits,lines,now,rightIndex,
    title,caption,rule,hint,formula,outcome,report};
}
function lab(title:string,model:P1ApConditionsModel,range:Activity["fields"][number],count:number,control:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[range,["Case",1,count,1],control,["View",0,2,1]],guide,result:v=>apCondition(model,v).report};
}
export const p1ApConditionsLabs:Record<P1ApConditionsModel,Activity>={
  p1EqualGaps:lab("Test a fourth term","p1EqualGaps",["Trial x",-6,8,1],quadruples.length,["Include fourth",0,1,1],[
    "Move x until the first three terms are equally spaced.","Include the fourth term and check the last gap.","Try to create a decreasing or constant AP."
  ]),
  p1ParameterRoots:lab("Test algebraic candidates","p1ParameterRoots",["Trial x",-6,8,1],triples.length,["Restriction",0,2,1],[
    "Find where the difference graph meets zero.","Check both roots using the original terms.","Switch restrictions and see which roots remain valid."
  ]),
  p1AngleMeans:lab("Explore trigonometric means","p1AngleMeans",["Angle in steps of 15°",0,23,1],angles.length,["Radians",0,1,1],[
    "Move around a full turn in steps of 15°.","Check the signs of consecutive differences at a match.","Switch units and justify every solution using exact ratios."
  ]),
  p1IndexLinks:lab("Locate a shared term","p1IndexLinks",["Position n",1,12,1],termPairs.length,["Index rule",0,2,1],[
    "Read the two first terms and steps.","Move n and watch the second index m.","Change the rule for m. Decide whether the intersection is a valid index."
  ]),
  p1SumLinks:lab("Compare two totals","p1SumLinks",["Length n",1,12,1],sumPairs.length,["Length rule",0,2,1],[
    "Read each AP and its length.","Follow the running totals as n changes.","Switch the second length to compare equal and unequal blocks."
  ])
};
export const isP1ApConditionsModel=(key:string):key is P1ApConditionsModel=>Object.hasOwn(p1ApConditionsLabs,key);
