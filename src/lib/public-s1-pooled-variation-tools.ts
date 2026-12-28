import type {Activity} from "./public-activities";
import {codeLabel as f,moments} from "./public-s1-coding-tools";

export type S1PooledVariationModel="s1EditLedger"|"s1PoolCodes"|"s1Unpool"|"s1SteadySD"|"s1MovingPair";
export function pooledVariationTrial(model:S1PooledVariationModel,[step,k,c,view]:number[]){
  const edit=model==="s1EditLedger",pool=model==="s1PoolCodes",unpool=model==="s1Unpool",
    steady=model==="s1SteadySD",moving=model==="s1MovingPair";
  const original=[[3,5,7,9,12],[2,4,4,8,12],[4,8,8,10,12]][k-1];
  const revised=[...original.slice(0,4),step];
  const finished=c===0?revised:c===1?revised.slice(1):[...revised,6];
  const ledger=[original,revised,finished].map(moments);
  const a=k*2+4,b=step,scale=c?-2:2;
  const A=[a-2,a,a,a+2],B=[b-scale,b+scale];
  const groups=[A,B].map(moments),together=moments([...A,...B]);
  const within=(4*groups[0].variance+2*groups[1].variance)/6,between=2*(a-b)**2/9;
  const V=[3,11,18][k-1],va=c?0:4,mb=20-step;
  const vb=(m:number)=>2*(V-(m-10)**2)-va,other=vb(step);
  const remainder=8*(100+V)-4*(step**2+va);
  const n=[3,4,8][k-1],v=[12,20,0][k-1];
  const next=(z:number)=>n*v/(n+1)+n*((z-10)/(n+1))**2;
  const diff=n*(step-10)**2-(n+1)*v;
  const change=diff===0?"Unchanged":diff>0?"Increases":"Decreases";
  const d=k,inner=[1,3,4][k-1],pair=(z:number)=>[12-d-z,12-inner,12+inner,12+d+z];
  const old=moments(pair(0)),updated=moments(pair(step));
  const limit=c,allowed=updated.variance<=limit**2;
  const title=edit?"A sequence of edits":pool?"Pool on a common scale":unpool?"Test the missing group":
    steady?"Add a reading and keep the SD":"Widen a symmetric pair";
  const caption=edit?"Replace 12 by "+step:pool?"Origin for B · "+step:unpool?"Mean of A · "+step:
    steady?"Added reading · "+step:"Outward movement · "+step;
  const report=edit?"Count "+ledger[2].n+". Total "+ledger[2].sum+". Square-sum "+ledger[2].squares+".":
    pool?"Combined mean ≈ "+f(together.mean)+". Variance ≈ "+f(together.variance)+".":
    unpool?"Mean of B "+mb+". Implied variance "+other+". "+(other<0?"Impossible.":"Feasible."):
    steady?"New variance ≈ "+f(next(step))+". SD "+change.toLowerCase()+".":
    "Mean 12. Variance "+updated.variance+". "+(allowed?"Within bound.":"Above bound.");
  const formula=edit?"\\sigma^2=\\frac{"+ledger[2].squares+"}{"+ledger[2].n+"}-\\left(\\frac{"+ledger[2].sum+"}{"+ledger[2].n+"}\\right)^2":
    pool?"\\sigma^2=\\frac{"+together.squares+"}{6}-\\left(\\frac{"+together.sum+"}{6}\\right)^2":
    unpool?"v_B=\\frac{"+remainder+"}{4}-"+mb+"^2="+other:
    steady?"v_{new}=\\frac{"+n*v+"}{"+(n+1)+"}+\\frac{"+n+"("+step+"-10)^2}{"+(n+1)**2+"}":
    "v_{new}="+old.variance+"+\\frac{"+(4*d*step)+"+"+(2*step**2)+"}{4}";
  const hint=edit?"Follow the count, sum and square-sum on each row. The second edit acts on the corrected list.":
    pool?"The codes for A are −2, 0, 0, 2. Add the origin of A. For B multiply −1 and 1 by the signed scale before adding its origin. Both origins equal the respective means.":
    unpool?"Both groups have size four. Subtract the known square-sum from the combined square-sum. A negative implied variance makes the summaries inconsistent.":
    steady?"The curve has its minimum at the old mean 10. Compare it with the old variance. Equality at either intersection means the SD stays fixed.":
    "The two readings move equally far in opposite directions. Their sum is fixed. Compare the new variance with the squared SD limit.";
  return {step,k,c,view,edit,pool,unpool,steady,moving,original,revised,finished,ledger,a,b,scale,A,B,groups,together,within,between,
    V,va,mb,vb,other,remainder,n,v,next,diff,change,d,inner,pair,old,updated,limit,allowed,title,caption,report,formula,hint};
}
function lab(title:string,model:S1PooledVariationModel,main:Activity["fields"][number],control:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[main,["Sample",1,3,1],control,["View",0,2,1]],guide,result:v=>pooledVariationTrial(model,v).report};
}
export const s1PooledVariationLabs:Record<S1PooledVariationModel,Activity>={
  s1EditLedger:lab("Apply edits in order","s1EditLedger",["Correct value",0,16,1],["Second edit",0,2,1],[
    "Replace the last reading.","Remove the first reading or append a new one.","Compare all three totals at each stage."
  ]),
  s1PoolCodes:lab("Decode two batches","s1PoolCodes",["Origin for B",0,16,1],["Reverse B",0,1,1],[
    "Match both origins.","Move the centre of B away from A.","Reverse the symmetric codes for B and compare the pooled spread."
  ]),
  s1Unpool:lab("Subtract one group","s1Unpool",["Mean of A",4,16,1],["Constant A",0,1,1],[
    "Fix the overall mean at 10.","Move the first group and follow the same change in reverse in the other.","Locate the boundary where B becomes constant."
  ]),
  s1SteadySD:lab("Preserve the spread","s1SteadySD",["Extra reading",0,20,1],["Show SD",0,1,1],[
    "Add a reading close to the mean.","Find every crossing of the old level.","Test a sample with zero original variance."
  ]),
  s1MovingPair:lab("Keep the same centre","s1MovingPair",["Distance moved",0,8,1],["SD limit",1,8,1],[
    "Check the original deviations.","Separate the selected pair equally.","Find the last integer movement that meets the SD limit."
  ])
};
export const isS1PooledVariationModel=(key:string):key is S1PooledVariationModel=>Object.hasOwn(s1PooledVariationLabs,key);
