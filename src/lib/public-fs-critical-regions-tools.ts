import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {tailChart} from "./public-fs-test-graph";
import {normalCdf,normalQuantile} from "./s1-normal-model";
export type FSCriticalRegionsModel="fsPreselectTail"|"fsNullShift"|"fsCriticalSplit"|"fsPValueArea"|"fsEvidenceThreshold";
const verdict=(reject:boolean)=>reject?"Reject H₀.":"Do not reject H₀.";
const upper=normalQuantile(.95),two=normalQuantile(.975),strict=normalQuantile(.995);
export function criticalTrial(model:FSCriticalRegionsModel,values:number[]):GraphTrial{
  const [i,j]=values,z=(i-4)/2;
  if(model==="fsPreselectTail"){
    const c=j?-upper:upper;
    return {title:"Choose the tail first",formula:"H_0:\\mu=50,\\quad H_1:\\mu"+(j?"<":">")+"50",
      caption:"z = "+z+" · "+(j?"left":"right")+" test at 5%",
      guide:"The shaded null area is the rejection region. The guided point is the observed z. The two alternatives represent different studies chosen in advance.",
      hint:"A decrease calls for a left tail and an increase calls for a right tail. A large effect in the opposite direction does not enter the planned region.",
      report:"Boundary = "+show(c,3)+". Observed z = "+z+". "+verdict(j?z<=c:z>=c),
      chart:tailChart(z,c,j?"left":"right")};
  }
  if(model==="fsNullShift"){
    const x=50+z,n=j?36:9,se=j?1:2,T=z/se;
    return {title:"Distance under the null",formula:"z=\\frac{\\bar x-50}{6/\\sqrt n}",
      caption:"Sample mean = "+x+" · n = "+n,
      guide:"Use independent normal readings with known standard deviation 6. Test for an increase at 5%. Move the sample mean in halves. The plot uses the standardised scale.",
      hint:"Keep the hypothesised centre fixed. Increasing n reduces the standard error and moves a nonzero difference further from zero in standardised units.",
      report:"Standard error = "+se+". Observed z = "+T+". "+verdict(T>=upper),
      chart:tailChart(T,upper,"right")};
  }
  if(model==="fsCriticalSplit"){
    const t=1+i/4,c=j?two:upper;
    return {title:"One total, two allocations",formula:j?"\\mathrm P(|Z|\\ge c)=0.05":"\\mathrm P(Z\\ge c)=0.05",
      caption:"z = "+t+" · "+(j?"two tails":"one tail"),
      guide:"Compare two prespecified alternatives at the same level. The observed point moves in quarters from 1 to 3. The shading stays tied to the chosen test.",
      hint:"With two tails each end receives half the total probability. Use a larger positive boundary to make each tail smaller.",
      report:"Area per tail = "+(j?.025:.05)+". Positive boundary = "+c.toFixed(3)+". "+verdict(t>=c),
      chart:tailChart(t,c,j?"both":"right")};
  }
  if(model==="fsPValueArea"){
    const p=j===2?normalCdf(z):j?2*normalCdf(-Math.abs(z)):normalCdf(-z);
    return {title:"The observed tail area",formula:j===2?"p=\\Phi(z)":j?"p=2\\Phi(-|z|)":"p=1-\\Phi(z)",
      caption:"Observed z = "+z+" · "+(j===2?"lower":j?"two-sided":"upper"),
      guide:"Shading follows the observed result and more extreme outcomes. Settings 0, 1 and 2 use the upper, two-sided and lower tests. Areas include unseen tails.",
      hint:"For an upper alternative use all results at least as large, even if z is negative. For two sides count both tails beyond the absolute size of z.",
      report:"p-value = "+p.toFixed(5)+". At 5%: "+verdict(p<=.05),
      chart:tailChart(z,z,j===2?"left":j?"both":"right")};
  }
  const t=[1,1.3,1.5,1.7,1.9,2.1,2.3,2.6,3][i],alpha=j?.01:.05,c=j?strict:two;
  const p=2*normalCdf(-t);
  return {title:"A stricter decision rule",formula:"H_1:\\mu\\ne\\mu_0,\\quad \\alpha="+alpha,
    caption:"z = "+t+" · level = "+(100*alpha)+"%",
    guide:"Try nine observed z-values in a two-sided test. The shaded regions are fixed by the significance level. The p-value depends on the observed point.",
    hint:"Lowering the significance level moves the critical values outwards. A result can meet one threshold and miss the other.",
    report:"p-value = "+p.toFixed(5)+". Critical magnitude = "+c.toFixed(3)+". "+verdict(p<=alpha),
    chart:tailChart(t,c,"both")};
}
function lab(key:FSCriticalRegionsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>criticalTrial(key,v).report};
}
export const fsCriticalRegionsLabs:Record<FSCriticalRegionsModel,Activity>={
  fsPreselectTail:lab("fsPreselectTail","Commit to a direction",[["statistic index",0,8,1],["Test for a decrease",0,1,1],["View",0,2,1]],[
    "Choose the alternative before moving the point.","Move through the fixed critical region.","Compare with a study asking the opposite question."
  ]),
  fsNullShift:lab("fsNullShift","Standardise a sample result",[["mean index",0,8,1],["Use 36 observations",0,1,1],["View",0,2,1]],[
    "Choose a sample mean near the claimed value.","Read the standardised statistic.","Compare the same mean using a larger sample."
  ]),
  fsCriticalSplit:lab("fsCriticalSplit","Allocate the significance level",[["statistic index",0,8,1],["Split between two tails",0,1,1],["View",0,2,1]],[
    "Keep a total significance level of five per cent.","Compare the two boundary values.","Find a result that changes decision."
  ]),
  fsPValueArea:lab("fsPValueArea","Shade at least as extreme outcomes",[["statistic index",0,8,1],["tail setting",0,2,1],["View",0,2,1]],[
    "Slide the observed statistic through zero.","Read the right-tail p-value.","Compare both extremes at the same distance."
  ]),
  fsEvidenceThreshold:lab("fsEvidenceThreshold","Vary the decision threshold",[["evidence index",0,8,1],["Use a 1% level",0,1,1],["View",0,2,1]],[
    "Move the observed point.","Compare its two-sided p-value with five per cent.","Apply a stricter rule to the same result."
  ])
};
export const isFSCriticalRegionsModel=(key:string):key is FSCriticalRegionsModel=>Object.hasOwn(fsCriticalRegionsLabs,key);
