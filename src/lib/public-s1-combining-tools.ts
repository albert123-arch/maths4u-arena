import type {Activity} from "./public-activities";
import {codeLabel as f} from "./public-s1-coding-tools";

export type S1CombiningModel="s1MeanLever"|"s1GroupTarget"|"s1MomentStack"|"s1SplitSpread"|"s1SharedScale";
function batch(n:number,mean:number,sd:number,origin:number){
  const sum=n*mean,squares=n*(sd**2+mean**2);
  return {n,mean,sd,origin,sum,squares,first:sum-n*origin,second:squares-2*origin*sum+n*origin**2};
}
export function combiningTrial(model:S1CombiningModel,[step,k,c,view]:number[]){
  const lever=model==="s1MeanLever",target=model==="s1GroupTarget",stack=model==="s1MomentStack",
    split=model==="s1SplitSpread",coded=model==="s1SharedScale";
  const left=2+2*k,gap=split?step:lever?2*c:8;
  const a=batch(2+2*k,left,split?c:target?2:k,left-1);
  const b=batch(lever||target?step:6,left+gap,(lever||target)&&step===1?0:stack?step:split?c:2,coded?step:left+6);
  const size=a.n+b.n,sum=a.sum+b.sum,squares=a.squares+b.squares;
  const mean=sum/size,variance=squares/size-mean**2,sd=Math.sqrt(Math.max(0,variance));
  const within=(a.n*a.sd**2+b.n*b.sd**2)/size,between=a.n*b.n*(gap/size)**2;
  const aim=left+c,residual=sum-aim*size;
  const status=residual===0?"On target":residual>0?"Above target":"Below target";
  const title=lever?"Balance both groups":target?"Find a whole count":stack?"Restore the two totals":
    split?"Separate two sources of spread":"Undo two different shifts";
  const caption=lever||target?"Size of B · "+step:stack?"SD of B · "+step:split?"Gap between means · "+step:"Origin for B · "+step;
  const report=lever?"Count "+size+". Total "+sum+". Mean ≈ "+f(mean)+".":
    target?"Target "+aim+". Difference in totals "+f(residual)+". "+status+".":
    stack?"Sum "+sum+". Square-sum "+squares+". SD ≈ "+f(sd)+".":
    split?"Within ≈ "+f(within)+". Between ≈ "+f(between)+". Variance ≈ "+f(variance)+".":
    "Coded sum for B "+f(b.first)+". Restored sum "+b.sum+". Combined mean ≈ "+f(mean)+".";
  const formula=lever?"\\frac{"+a.sum+"+"+b.sum+"}{"+size+"}\\approx "+f(mean):
    target?sum+"-"+aim+"("+size+")="+residual:
    stack?"\\sqrt{\\frac{"+squares+"}{"+size+"}-\\left(\\frac{"+sum+"}{"+size+"}\\right)^2}":
    split?"\\sigma^2="+c+"^2+\\frac{"+a.n*b.n+"("+gap+")^2}{"+size+"^2}":
    c?"\\sum_B x^2="+b.second+"+2("+step+")("+b.first+")+"+b.n+"("+step+")^2":
    "\\sum_B x="+b.first+"+"+b.n+"("+step+")="+b.sum;
  const hint=lever?"The combined centre balances the two weighted distances. Double the size of B and compare its new distance.":
    target?"A whole number of observations must land exactly on the target. Inspect the signs on either side of a crossing.":
    stack?"The mean of B is fixed. Increasing its SD adds to its square-sum while its sum stays constant.":
    split?"The within part averages the group variances by size. The between part averages the squared distances from each group mean to the combined mean.":
    "Here each code is x minus the group origin. Restore the sum and square-sum in each group before you add them.";
  return {step,k,c,view,lever,target,stack,split,coded,a,b,size,sum,squares,mean,variance,sd,within,between,aim,residual,status,title,caption,report,formula,hint};
}
function lab(title:string,model:S1CombiningModel,main:Activity["fields"][number],control:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[main,["Sample",1,3,1],control,["View",0,2,1]],guide,result:v=>combiningTrial(model,v).report};
}
export const s1CombiningLabs:Record<S1CombiningModel,Activity>={
  s1MeanLever:lab("Find the balance point","s1MeanLever",["Size of B",1,12,1],["Half gap",1,5,1],[
    "Compare the distances from each mean to the pointer.","Match the group sizes.","Widen the gap and vary the weight of B."
  ]),
  s1GroupTarget:lab("Hit a target mean","s1GroupTarget",["Size of B",1,12,1],["Target above A",1,7,1],[
    "Compare each dot with the horizontal target.","Find a group size that hits the line.","Move the line to a level between two dots."
  ]),
  s1MomentStack:lab("Add two summaries","s1MomentStack",["SD of B",0,6,1],["Square-sum",0,1,1],[
    "Watch the contributions from A and B.","Change the spread in B and inspect both totals.","Check the resulting combined SD."
  ]),
  s1SplitSpread:lab("Slide the centres apart","s1SplitSpread",["Gap",0,10,1],["Common SD",0,4,1],[
    "Start with equal centres.","Increase the gap and observe the extra variance.","Reduce both group SDs to zero. Explain the remaining spread."
  ]),
  s1SharedScale:lab("Restore a common scale","s1SharedScale",["Origin for B",0,18,1],["Squares",0,1,1],[
    "Compare coded and original totals.","Slide the origin through the mean of B.","Explain why decoding preserves both original totals."
  ])
};
export const isS1CombiningModel=(key:string):key is S1CombiningModel=>Object.hasOwn(s1CombiningLabs,key);
