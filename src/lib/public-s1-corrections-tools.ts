import type {Activity} from "./public-activities";
import {moments,codeLabel as f} from "./public-s1-coding-tools";

export type S1CorrectionsModel="s1ReplaceEntry"|"s1CountEdit"|"s1MissingEntry"|"s1PairConstraint"|"s1VarianceCap";
const sets=[[2,4,6,8],[1,5,7,7],[4,6,10,12]];
export function correctionsTrial(model:S1CorrectionsModel,[step,k,c,view]:number[]){
  const replace=model==="s1ReplaceEntry",edit=model==="s1CountEdit",reverse=model==="s1MissingEntry",
    pair=model==="s1PairConstraint",cap=model==="s1VarianceCap";
  const fixed=sets[k-1],old=replace?fixed[c-1]:0,remove=edit&&c===1;
  const centre=[5,6,8][k-1],total=2*centre,other=total-step;
  const required=2*(centre**2+c**2),trial=step**2+other**2;
  const before=remove?[...fixed,step]:fixed;
  const after=replace?fixed.map((x,i)=>i===c-1?step:x):remove?fixed:pair?[step,other]:[...fixed,step];
  const initial=moments(before),result=moments(after);
  const need=c-initial.sum,delta=result.sum-c;
  const baseline=4*initial.variance/5;
  const variance=(x:number)=>baseline+4*(x-initial.mean)**2/25;
  const admissible=variance(step)<=c+1e-10;
  const match=trial===required;
  const title=replace?"Correct one entry":edit?"Change the sample size":reverse?"Rebuild a missing value":
    pair?"Two values and two conditions":"Keep the variance within a limit";
  const caption=replace?"New reading · "+step:edit?(remove?"Remove ":"Append ")+step:pair?"First value · "+step:"Extra reading · "+step;
  const report=replace?"Sum "+result.sum+". Square-sum "+result.squares+". Mean "+f(result.mean)+".":
    edit?"Count "+result.n+". Sum "+result.sum+". Variance ≈ "+f(result.variance)+".":
    reverse?"Target sum "+c+". Actual sum "+result.sum+". "+(delta===0?"Exact match":delta<0?"Short by "+(-delta):"Over by "+delta)+".":
    pair?"Sum "+total+". Square-sum "+trial+". "+(match?"Both conditions met.":"Try a different gap."):
    "Minimum "+f(baseline)+". Variance "+f(variance(step))+". "+(admissible?"Within limit.":"Above limit.");
  const formula=replace?initial.squares+"-"+old+"^2+"+step+"^2="+result.squares:
    edit?"\\sigma^2=\\frac{"+result.squares+"}{"+result.n+"}-\\left(\\frac{"+result.sum+"}{"+result.n+"}\\right)^2":
    reverse?"5("+f(c/5)+")-"+initial.sum+"="+need:
    pair?"("+step+"-("+other+"))^2="+(2*trial-total**2):
    "\\sigma^2="+f(baseline)+"+\\frac4{25}("+step+"-"+initial.mean+")^2";
  const hint=replace?"The count stays fixed. Compare the square of the change with the actual change in the square-sum.":
    edit?"Compare the means and variances when the extra reading equals the original mean. Reverse the operation to check it.":
    reverse?"Five times the target mean gives the required sum. Take away the sum of the four known values.":
    pair?"The first condition fixes the sum. The target square-sum then fixes the gap. Swapping the entries preserves both.":
    "Adding the previous mean minimises the variance. Equal steps either side of that mean give equal variances.";
  return {step,k,c,view,replace,edit,reverse,pair,cap,fixed,old,remove,centre,total,other,required,trial,before,after,initial,
    result,need,delta,baseline,variance,admissible,match,title,caption,report,formula,hint};
}
function lab(title:string,model:S1CorrectionsModel,main:Activity["fields"][number],control:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[main,["Sample",1,3,1],control,["View",0,2,1]],guide,result:v=>correctionsTrial(model,v).report};
}
export const s1CorrectionsLabs:Record<S1CorrectionsModel,Activity>={
  s1ReplaceEntry:lab("Repair a record","s1ReplaceEntry",["New value",0,16,1],["Entry",1,4,1],[
    "Pick one of the four entries.","Replace it and inspect both totals.","Restore its original value to undo both changes."
  ]),
  s1CountEdit:lab("Add or delete a reading","s1CountEdit",["Reading",0,16,1],["Remove",0,1,1],[
    "Choose the fifth reading.","Change it to the mean of the other four.","Reverse the edit and compare both SDs."
  ]),
  s1MissingEntry:lab("Supply the missing amount","s1MissingEntry",["Reading",-8,16,1],["Target sum",14,50,1],[
    "Reconstruct the total for five readings.","Adjust the extra reading until the bars agree.","Find a target outside the available range."
  ]),
  s1PairConstraint:lab("Recover two readings","s1PairConstraint",["First value",0,16,1],["Half gap",0,8,1],[
    "Move the first value and watch its partner.","Find both intersections with the target.","Reduce the half gap to zero and count the solutions."
  ]),
  s1VarianceCap:lab("Bound an extra reading","s1VarianceCap",["Reading",0,16,1],["Variance limit",4,12,1],[
    "Find the lowest point on the curve.","Choose a limit and locate the allowed readings.","Test points at equal distances from the minimum."
  ])
};
export const isS1CorrectionsModel=(key:string):key is S1CorrectionsModel=>Object.hasOwn(s1CorrectionsLabs,key);
