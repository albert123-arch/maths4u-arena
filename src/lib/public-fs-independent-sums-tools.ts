import type {Activity} from "./public-activities";
import {type GraphTrial} from "./public-fs-graph";
import {binomialCells,poissonCells,waitingCells} from "./public-fs-discrete";
import {coefficientPlot,pgfTotal,probabilityText as fmt} from "./public-fs-pgf";
export type FSPgfSumsModel="fsPgfDependent"|"fsPgfPairs"|"fsPgfClosure"|"fsPgfAddRates"|"fsPgfDivide";
function convolve(a:number[],b:number[]){
  const p=Array<number>(a.length+b.length-1).fill(0);
  a.forEach((v,h)=>b.forEach((w,k)=>p[h+k]+=v*w));
  return p;
}
export function sumTrial(model:FSPgfSumsModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsPgfDependent"){
    const p=i/8,q=1-p,z=j?[q,0,p]:[q*q,2*p*q,p*p];
    return {title:"Can the total be one?",formula:j?"G_{2X}(t)=q+pt^2":"G_{X+Y}(t)=(q+pt)^2",
      caption:"p = "+p+" · "+(j?"same result twice":"independent"),
      guide:"Both records are zero or one with success probability p and failure probability q. Compare two independent observations with two records of the same observation.",
      hint:"Independent observations can disagree. A copied result must agree with its original. Both have the same marginal distribution.",
      report:"P(total = 1) = "+fmt(z[1])+". P(total = 2) = "+fmt(z[2])+".",...coefficientPlot(z,[1])};
  }
  if(model==="fsPgfPairs"){
    const a=[1,2,0,1].map(x=>x/4),b=[2,1,0,1].map(x=>x/4),z=convolve(a,b);
    const terms=a.flatMap((x,k)=>x>0&&i>=k&&i-k<b.length&&b[i-k]>0?["("+k+", "+(i-k)+")"]:[]);
    const chosen=j?z.map((_,k)=>k).slice(0,i+1):[i];
    return {title:"Pairs with a common total",formula:"G_S(t)=\\frac{(1+2t+t^3)(2+t+t^3)}{16}",
      caption:"Select S "+(j?"≤ ":"= ")+i,
      guide:"Read the first bracket as weights for X and the second for Y. Each has total weight four. The counts are independent. Check values lists the pairs for the exact total.",
      hint:"Fix a value of X and subtract it from the total. Keep the product of weights only if the matching Y is possible. A cumulative question includes earlier totals too.",
      report:"Pairs at "+i+" = "+(terms.join(", ")||"none")+". Exact = "+fmt(z[i])+". Selected = "+fmt(pgfTotal(chosen.map(k=>z[k])))+".",...coefficientPlot(z,chosen)};
  }
  if(model==="fsPgfClosure"){
    const z=convolve(binomialCells(3,1/3),binomialCells(3,(1+j)/3));
    return {title:"Two sets of three trials",formula:j?"G(t)=\\frac{(2+t)^3(1+2t)^3}{3^6}":"G(t)=\\left(\\frac{2+t}{3}\\right)^6",
      caption:"Total = "+i+" · second p = "+(j?"2/3":"1/3"),
      guide:"The six trials are independent. The first three have success probability one third. Inspect the extremes and middle when the last three change.",
      hint:"Equal probabilities give six identical linear factors. For different probabilities the two distinct factors cannot be replaced by a single common factor.",
      report:"P(S = "+i+") = "+Math.round(z[i]*729)+" / 729. "+(j?"Different probabilities.":"Common probability."),...coefficientPlot(z,[i])};
  }
  if(model==="fsPgfAddRates"){
    const z=poissonCells(2+j,9),tail=z.pop()!;
    return {title:"Two independent event counts",formula:"G(t)=e^{1.2(t-1)}e^{"+(j?"1.8":"0.8")+"(t-1)}",
      caption:"Total = "+i+" · means 1.2 and "+(j?"1.8":"0.8"),
      guide:"The bars show the first nine probabilities for the sum. Higher event counts remain possible. Check values reports their combined probability.",
      hint:"When multiplying exponentials, add the exponents. The parameter of the new Poisson distribution is the sum of the original means.",
      report:"Mean = "+(2+j)+". P(S = "+i+") = "+fmt(z[i])+". Beyond 8 = "+fmt(tail)+".",...coefficientPlot(z,[i])};
  }
  const a=[0,...waitingCells(1/2,9).slice(0,8)],b=[0,...waitingCells(2/3,9).slice(0,8)];
  const z=j?b:convolve(a,b).slice(0,9);
  return {title:"Remove a known factor",formula:j?"G_B(t)=\\frac{2t}{3-t}":"G_S(t)=\\frac{2t^2}{(2-t)(3-t)}",
    caption:(j?"B":"S")+" = "+i,
    guide:"Two independent waits A and B each include the successful trial. Their sum is S. Remove the PGF of A, which is t divided by (2 − t). Powers above eight continue.",
    hint:"Cancel common polynomial factors first. Read the new minimum from the first non-zero term and check the simplified function at one.",
    report:"Minimum = "+(j?1:2)+". Coefficient = "+fmt(z[i])+". Beyond 8 = "+fmt(1-pgfTotal(z))+".",...coefficientPlot(z,[i])};
}
function lab(key:FSPgfSumsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>sumTrial(key,v).report};
}
export const fsPgfSumsLabs:Record<FSPgfSumsModel,Activity>={
  fsPgfDependent:lab("fsPgfDependent","Independent or copied counts",[["success eighths",0,8,1],["Copy the first result",0,1,1],["View",0,2,1]],[
    "Choose the chance of one.","Compare a fresh trial with a repeated record.","Explain the missing middle bar."
  ]),
  fsPgfPairs:lab("fsPgfPairs","List the routes to a total",[["total",0,6,1],["Include all smaller totals",0,1,1],["View",0,2,1]],[
    "Choose a total.","Find the pairs contributing to it.","Compare the point probability with a cumulative one."
  ]),
  fsPgfClosure:lab("fsPgfClosure","Match or change a success probability",[["total",0,6,1],["Change the second chance to two thirds",0,1,1],["View",0,2,1]],[
    "Compare two groups of three.","Read a coefficient in the product.","Check the endpoints after changing one group."
  ]),
  fsPgfAddRates:lab("fsPgfAddRates","Add two Poisson counts",[["total",0,8,1],["Increase the second mean by one",0,1,1],["View",0,2,1]],[
    "Identify both means.","Collect the exponential factors.","Check the omitted upper tail."
  ]),
  fsPgfDivide:lab("fsPgfDivide","Recover a waiting time",[["count",0,8,1],["Divide out the first waiting time",0,1,1],["View",0,2,1]],[
    "Read the minimum total.","Cancel the known PGF.","Check the starting power of the quotient."
  ])
};
export const isFSPgfSumsModel=(key:string):key is FSPgfSumsModel=>Object.hasOwn(fsPgfSumsLabs,key);
