import type {Activity} from "./public-activities";
import {finiteGP} from "./public-am-geometric-sums-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";
import {waveAngle} from "./public-am-amplitude-period-tools";

export type P1GpConditionsModel="p1GpRecurrence"|"p1GpParameter"|"p1GpAngles"|"p1GpDomain"|"p1GpLimits";
const close=(u:number,v:number)=>Math.abs(u-v)<1e-8;
const clean=(v:number)=>close(v,0)?0:v;
export const gpTrialText=(v:number)=>close(v,Math.round(v*1000)/1000)?String(Math.round(v*1000)/1000):"≈"+v.toFixed(3);
const triples=[[4,-6,9],[7,0,0],[0,0,5],[0,0,0],[-12,-6,-3],[8,4,-2]];
const parameters=["2, x, 8","x, x, 4","x + 2, x, 1","x + 3, 2x, x + 3","x, 2, x"];
const angleCases=["1, 2sin θ, 1","cos θ, 1/2, cos θ","1, sin θ, cos² θ","sin θ, sin θ, 1","1, cos θ, 0","1, cos θ, 1 − sin θ"];
const restrictions=["1, sin θ / cos θ, 1","cos θ, sin θ, sin² θ / cos θ","sin θ, 1, 1 / sin θ","1, (1 − cos² θ) / sin θ, sin² θ","1, (1 − cos² θ) / sin θ, 1/4"];
const ends=[[8,2],[4,16],[12,3],[9,4],[18,2],[6,6],[15,0],[-18,-2],[18,8]];
export function gpCondition(model:P1GpConditionsModel,[step,k,control,view]:number[]){
  const test=model==="p1GpRecurrence",param=model==="p1GpParameter",angle=model==="p1GpAngles";
  const domain=model==="p1GpDomain",limit=model==="p1GpLimits",circular=angle||domain;
  const [first,third]=limit?ends[k-1]:[1,1];
  const magnitude=Math.sqrt(third/first)||0;
  const multiplier=control?-magnitude:magnitude;
  const check=(x:number)=>{
    const s=clean(Math.sin(x*Math.PI/12)),c=clean(Math.cos(x*Math.PI/12));
    const defined=!domain||(k<=2?c!==0:s!==0);
    const values=!defined?[0,0,0]:test?triples[k-1]:param?[[2,x,8],[x,x,4],[x+2,x,1],[x+3,2*x,x+3],[x,2,x]][k-1]:
      angle?[[1,2*s,1],[c,.5,c],[1,s,c*c],[s,s,1],[1,c,0],[1,c,1-s]][k-1]:
      domain?k===1?[1,s/c,1]:k===2?[c,s,s*s/c]:k===3?[s,1,1/s]:[1,(1-c*c)/s,k===4?s*s:.25]:
      [first,first*multiplier,third];
    const [a,b,z]=values.map(clean),allZero=defined&&a===0&&b===0&&z===0;
    const square=defined&&close(b*b,a*z);
    const r=test?x/2:a===0?0:b/a;
    const matchA=defined&&close(a*r,b),matchB=defined&&close(b*r,z);
    const gp=matchA&&matchB;
    const converges=gp&&(allZero||Math.abs(r)<1-1e-8);
    const ok=gp&&(param?control===0||(control===1?r>0:converges):domain?!control||converges:true);
    const message=!defined?"Undefined":!gp?test?"Trial fails":square?"Square test only":"Not a GP":
      !ok?"GP excluded":allZero?"Any real ratio":"Valid GP";
    return {x,a,b,z,s,c,r,defined,square,matchA,matchB,allZero,gp,converges,ok,message};
  };
  const trial=check(step);
  const samples=limit?[]:Array.from({length:circular?24:13},(_,i)=>check(circular?i:i-6));
  const matches=samples.filter(p=>p.ok);
  const format=(x:number)=>circular?waveAngle(15*x,angle&&!!control):test?gpTrialText(x/2):String(x);
  const set=matches.length===samples.length?"all samples":matches.length>6?matches.length+" samples":matches.map(p=>format(p.x)).join(", ")||"none";
  const {r,a,b,z}=trial;
  const ratio=limit?ratioLabel(b,a):gpTrialText(r);
  const bound=limit&&trial.converges?ratioLabel(a*a,a-b):"none";
  const sums=limit?Array.from({length:9},(_,i)=>finiteGP(first,multiplier,i+1)):[];
  const title=test?"Can one multiplier do both jobs?":param?"Which candidates really work?":
    angle?"Test the middle square":domain?"Keep the excluded angles":"Two signs, two possible totals";
  const caption=test?"Trial r = "+format(step):param?"x = "+step+" · "+["Any GP","Positive ratio","Convergent"][control]:
    circular?"θ = "+format(step)+(domain?control?" · convergent":" · any GP":""):"n = "+step+" · r = "+ratio;
  const rule=param?parameters[k-1]:angle?angleCases[k-1]:domain?restrictions[k-1]:"";
  const hint=test?"Apply the trial ratio to the first term, then to the given middle term. Both results must match their targets.":
    param?"Check the square equation first. Reconstruct a multiplier that works twice before imposing the extra condition.":
    angle?"The samples are 15° apart. Use the exact trigonometric equation to prove the complete result and test zero terms separately.":
    domain?"Use the original denominator to mark missing angles. Cancelling a common factor cannot restore an angle that made the original denominator zero.":
    "Both signs can satisfy the square test. Compare the totals and check the magnitude of the ratio before using the infinite sum.";
  const formula=test?"ar=b,\\quad br=c":param||angle?"b^2=ac":domain?(k<=2?"\\cos\\theta\\ne0":"\\sin\\theta\\ne0"):
    trial.converges?"S_\\infty=\\frac{a}{1-r}":"|r|\\ge1";
  const report=limit?"Middle "+gpTrialText(b)+". Ratio "+ratio+". Sum at "+step+" is "+gpTrialText(sums[step-1])+". Limit "+bound+".":
    trial.message+". "+(!trial.defined?"Original denominator is zero.":test?"First product "+gpTrialText(a*r)+". Second product "+gpTrialText(b*r)+".":
      "Middle square "+gpTrialText(b*b)+". Outer product "+gpTrialText(a*z)+"."+(trial.gp&&!trial.allZero?" Ratio "+ratio+".":""))+
      " Matching trials · "+set+".";
  return {step,k,control,view,test,param,angle,domain,limit,circular,trial,samples,matches,sums,ratio,bound,title,caption,rule,hint,formula,report};
}
function lab(title:string,model:P1GpConditionsModel,probe:Activity["fields"][number],cases:number,option:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[probe,["Case",1,cases,1],option,["View",0,2,1]],guide,result:v=>gpCondition(model,v).report};
}
export const p1GpConditionsLabs:Record<P1GpConditionsModel,Activity>={
  p1GpRecurrence:lab("Apply the same ratio twice","p1GpRecurrence",["Trial ratio in halves",-6,6,1],triples.length,["Show square test",0,1,1],[
    "Predict the next two values using one ratio.","Compare both products with the given terms.","Reveal the square test and try a zero first term."
  ]),
  p1GpParameter:lab("Filter parameter candidates","p1GpParameter",["Trial x",-6,6,1],parameters.length,["Restriction",0,2,1],[
    "Find where the middle square equals the outer product.","Check that one multiplier really works.","Add a positive-ratio or convergence condition."
  ]),
  p1GpAngles:lab("Check trigonometric terms","p1GpAngles",["Angle in steps of 15°",0,23,1],angleCases.length,["Radians",0,1,1],[
    "Select a triple and inspect each candidate on the circle.","Identify a square match with no common ratio.","Switch angle units and solve the full equation."
  ]),
  p1GpDomain:lab("Test the original domain","p1GpDomain",["Angle in steps of 15°",0,23,1],restrictions.length,["Require convergence",0,1,1],[
    "Find which denominator is present.","Move to a forbidden direction and inspect the original triple.","Compare the finite and convergent sets of samples."
  ]),
  p1GpLimits:lab("Compare totals for opposite signs","p1GpLimits",["Number of terms",1,9,1],ends.length,["Negative branch",0,1,1],[
    "Choose the first and third terms.","Switch the branch and check the middle term.","Read the running totals and test whether the dashed limit exists."
  ])
};
export const isP1GpConditionsModel=(key:string):key is P1GpConditionsModel=>Object.hasOwn(p1GpConditionsLabs,key);
