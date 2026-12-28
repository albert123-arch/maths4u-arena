import type {Activity} from "./public-activities";
import {moments,codeLabel as f} from "./public-s1-coding-tools";

export type S1ReconstructionModel="s1MomentBound"|"s1MeanBranches"|"s1CountRoots"|"s1LostOrigin"|"s1MomentWitness";
export function reconstructionTrial(model:S1ReconstructionModel,[step,k,c,view]:number[]){
  const bound=model==="s1MomentBound",branches=model==="s1MeanBranches",counts=model==="s1CountRoots",
    lost=model==="s1LostOrigin",witness=model==="s1MomentWitness";
  const n=bound?c:counts?step:witness?k+3:4;
  const S=bound?4+2*k:counts&&c===0?30:[6,4,3][k-1],T=bound?step:branches?[100,80,52][k-1]:counts&&c===0?150:[13,10,10][k-1];
  const lower=S*S/n,gap=n*T-S*S;
  const feasibility=gap<0?"Impossible":gap===0?"All equal":"Possible";
  const square=T/4-step;
  const roots=square<0?[]:square===0?[0]:[-Math.sqrt(square),Math.sqrt(square)];
  const keep=(z:number)=>c===0||(c===1?z>0:z<0);
  const means=roots.filter(keep),condition=["Any sign","Positive only","Negative only"][c]??"";
  const residual=(r:number)=>c*r*r-T*r+S*S;
  const possible=(r:number)=>r>=1&&Number.isInteger(r)&&(r>1||c===0)&&residual(r)===0;
  const matches=Array.from({length:12},(_,i)=>i+1).filter(possible);
  const mean=[10,14,8][k-1],D=[8,-4,0][k-1],E=D*D/4+16+(c===1?4:0);
  const d=(a:number)=>4*(mean-a),e=(a:number)=>16+4*(mean-a)**2;
  const signed=c===2?"any":c===3?"positive":f(D);
  const agree=(c===2||(c===3?d(step)>0:d(step)===D))&&e(step)===E;
  const values=Array.from({length:n},(_,i)=>c+(i===0?-step:i===n-1?step:0)),stats=moments(values);
  const title=bound?"Test a proposed square-sum":branches?"Keep the allowed signs":counts?"Test every candidate count":
    lost?"Find a consistent origin":"Build observations that fit";
  const caption=bound?"Proposed total · "+step:branches?"Variance · "+step:counts?"Trial count · "+n:
    lost?"Trial origin · "+step:"Distance from mean · "+step;
  const report=bound?"Minimum ≈ "+f(lower)+". "+feasibility+".":
    branches?"Squared mean "+f(square)+". Means "+(means.map(f).join(" and ")||"none")+".":
    counts?"Residual "+f(residual(n))+". "+(possible(n)?"Valid count.":n===1&&c>0?"One value has zero variance.":"Count fails.")+" Valid counts "+(matches.join(", ")||"none")+".":
    lost?"Trial sum "+f(d(step))+". Trial square-sum "+e(step)+". "+(agree?"Both match.":"Mismatch."):
    "Sum "+stats.sum+". Square-sum "+stats.squares+". Variance ≈ "+f(stats.variance)+".";
  const formula=bound?n+"("+T+")-"+S+"^2="+gap:branches?"\\bar x^2=\\frac{"+T+"}{4}-"+step+"="+square:
    counts?c+"("+n+")^2-"+T+"("+n+")+"+S+"^2="+residual(n):
    lost?"4("+mean+"-"+step+")="+d(step):
    n+"("+c+")^2+2("+step+")^2="+stats.squares;
  const hint=bound?"The signed difference nT minus the squared sum is n times the centred square-total. Equality forces every deviation to vanish.":
    branches?"Intersect the horizontal level with the square curve. An extra sign condition may exclude a root, including zero.":
    counts?"The curve is the quadratic residual. A zero at a whole count must still describe a real sample. Positive variance rules out one observation.":
    lost?"The square-sum gives the possible distances from the mean. Apply the given condition on the signed sum at each candidate origin.":
    "Start with every value at the mean. Move two by the same distance in opposite directions. The sum stays fixed and the square-sum rises by twice the squared distance.";
  return {step,k,c,view,bound,branches,counts,lost,witness,n,S,T,lower,gap,feasibility,square,roots,keep,means,condition,residual,
    possible,matches,mean,D,E,d,e,signed,agree,values,stats,title,caption,report,formula,hint};
}
function lab(title:string,model:S1ReconstructionModel,main:Activity["fields"][number],control:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[main,["Sample",1,3,1],control,["View",0,2,1]],guide,result:v=>reconstructionTrial(model,v).report};
}
export const s1ReconstructionLabs:Record<S1ReconstructionModel,Activity>={
  s1MomentBound:lab("Check the lower bound","s1MomentBound",["Square-sum",0,54,1],["Count",2,6,1],[
    "Compare the trial with the minimum.","Reach equality for a sample with an integer minimum.","Change the count without changing the sum."
  ]),
  s1MeanBranches:lab("Recover signed means","s1MeanBranches",["Variance",0,28,1],["Restriction",0,2,1],[
    "Find two intersections.","Increase the variance until only one intersection remains.","Apply a strict sign test at zero."
  ]),
  s1CountRoots:lab("Find a feasible count","s1CountRoots",["Count",1,12,1],["Variance",0,4,1],[
    "Look for every whole count on the zero line.","Change the variance to move the roots.","Test the special case of one observation."
  ]),
  s1LostOrigin:lab("Check both conditions","s1LostOrigin",["Origin",0,18,1],["Report",0,3,1],[
    "Match the signed sum first.","Compare the predicted square-sum with the report.","Change the report and decide which origins work."
  ]),
  s1MomentWitness:lab("Construct a possible list","s1MomentWitness",["Distance",0,8,1],["Mean",2,5,1],[
    "Begin with all readings equal.","Move the two outer points apart.","Find the distance for a chosen excess square-sum."
  ])
};
export const isS1ReconstructionModel=(key:string):key is S1ReconstructionModel=>Object.hasOwn(s1ReconstructionLabs,key);
