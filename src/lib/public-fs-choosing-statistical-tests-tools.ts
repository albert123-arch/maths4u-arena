import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {normalDensity,sampleSummary} from "./public-fs-inference";
import {normalQuantile} from "./s1-normal-model";
import {student} from "./public-fs-student";
import {pool} from "./public-fs-pooled";
import {tailChart} from "./public-fs-test-graph";
export type FSChooseTestModel="fsReferenceChoice"|"fsPairedEvidence"|"fsPoolingAudit"|"fsUnequalSamples"|"fsTailAudit";
const decision=(e:boolean)=>e?"Reject H₀.":"Do not reject H₀.";
export function chooseTestTrial(model:FSChooseTestModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsReferenceChoice"){
    const lower=j===2,t=(1+i/4)*(lower?-1:1),L=student(5),c=lower?L.quantile(.05):j?L.quantile(.975):normalQuantile(.975);
    return {title:"Ask what was measured",formula:j?"T=\\frac{\\bar X-\\mu_0}{S/\\sqrt6}":"Z=\\frac{\\bar X-\\mu_0}{\\sigma/\\sqrt6}",
      caption:"Statistic = "+t+" · "+(lower?"lower tail":"two tails"),
      guide:"Six independent normal readings are used at 5%. Settings 0 and 1 test both tails with known and estimated spread respectively. Setting 2 tests for a reduction using six normal paired changes.",
      hint:"The statistic can have the same numerical value while the reference law differs. Decide which procedure is justified before looking at the decision.",
      report:lower?"Paired t, df = 5. Cut = "+c.toFixed(3)+". "+decision(t<=c):(j?"One-sample t, df = 5":"Exact normal")+". Cuts = ±"+c.toFixed(3)+". "+decision(t>=c),
      chart:tailChart(t,c,lower?"left":"both",{density:j?L.density:x=>normalDensity(x),axis:j?"t":"z"})};
  }
  if(model==="fsPairedEvidence"){
    const shift=(i-4)/2;
    const a=[10,14,18,22,26],d=[-1,-2,0,2,1].map(v=>v+shift),b=a.map((v,k)=>v+d[k]);
    const sd2=(v:number[])=>sampleSummary(v).s2;
    const se=Math.sqrt((j?sd2(a)+sd2(b):sd2(d))/5),t=shift/se;
    return {title:"Same people, two readings",formula:j?"\\text{Invalid here: }\\sqrt{s_X^2/5+s_Y^2/5}":"\\mathrm{SE}=s_D/\\sqrt5",
      caption:"Mean change = "+shift+" · five pairs",
      guide:"The same five people supply before scores x and after scores y. The diagonal marks no change. Compare the matched calculation with an invalid calculation that treats the columns as independent.",
      hint:"Take one difference per person. The large person-to-person variation in the two columns can disappear when subtracting within each pair.",
      report:(j?"Invalid independent calculation":"Paired t, df = 4")+". SE = "+show(se)+". Statistic = "+show(t)+".",
      chart:{x:[6,12,18,24,30],y:[6,12,18,24,30],vertical:"after",horizontal:"x",
        curves:[{lo:6,hi:30,value:x=>x}],marks:a.map((x,k)=>({x,y:b[k],second:!!j}))}};
  }
  if(model==="fsPoolingAudit"){
    const n=40+i*10,b=j?4:36;
    const value=(n:number)=>Math.sqrt(4/n+b/(160-n));
    const pooled=(n:number)=>Math.sqrt(((n-1)*4+(159-n)*b)/158*(1/n+1/(160-n)));
    const q=pool(n,4,160-n,b);
    return {title:"Does combining spreads matter?",formula:"\\widehat{\\mathrm{SE}}=\\sqrt{\\frac4{n_A}+\\frac{"+b+"}{160-n_A}}",
      caption:"nA = "+n+" · nB = "+(160-n),
      guide:"Two large independent samples have variance estimates 4 and "+b+". The solid curve uses separate estimates. The dashed curve assumes a common variance. The horizontal axis shows the size of A.",
      hint:"A pooled calculation changes the weights. With equal sizes the numerical answers agree even for different estimates. That coincidence cannot establish equal population spreads.",
      report:"Separate SE = "+show(value(n))+". Pooled SE = "+show(q.se)+".",
      chart:{x:[40,60,80,100,120],y:[0,.25,.5,.75,1,1.25],vertical:"SE",horizontal:"n",
        curves:[{lo:40,hi:120,value},{lo:40,hi:120,value:pooled,second:true}],
        marks:[{x:n,y:q.se,second:true},{x:n,y:value(n),project:true}]}};
  }
  if(model==="fsUnequalSamples"){
    const n=j?900:100,k=[4,5,6,8,10,12,16,20,24][i];
    const value=(m:number)=>4/n+4/m,base=()=>4/n;
    return {title:"A small second sample",formula:"\\widehat V=\\frac4{"+n+"}+\\frac4{n_B}",
      caption:"nA = "+n+" · nB = "+k,
      guide:"Samples A and B are independent. B is strongly skewed. Each sample variance estimate is 4. The horizontal axis gives the size of B. The gap above the dashed line is its contribution to the estimated variance.",
      hint:"A large sample from A cannot guarantee an approximately normal mean for B. The plot describes estimated variance contributions. It cannot certify normality.",
      report:"Estimated variance = "+show(value(k))+". Share from B = "+show(100*(4/k)/value(k),2)+"%.",
      chart:{x:[4,9,14,19,24],y:[0,.3,.6,.9,1.2],vertical:"variance",horizontal:"n",
        curves:[{lo:4,hi:24,value},{lo:4,hi:24,value:base,second:true}],shades:[{lo:4,hi:k,value,base}],marks:[{x:k,y:value(k),project:true}]}};
  }
  const z=[-2.1,-1.8,-1.6,-1,0,1,1.6,1.8,2.1][i],c=normalQuantile(j?.95:.975);
  return {title:"A direction chosen too late",formula:"\\mathrm P(|Z|\\ge c)="+(j?"0.10":"0.05"),
    caption:"Observed z = "+z+" · "+(j?"incorrect rule":"planned rule"),
    guide:"The planned study tests for either sign at 5%. The incorrect procedure waits for the sign and then applies the 5% one-tail cut in that direction. Shading shows every outcome that triggers rejection.",
    hint:"Under the null both signs can occur. Count both rejection tails when finding the actual size of the rule.",
    report:"Actual size = "+(j?10:5)+"%. Cuts = ±"+c.toFixed(3)+". "+(j?"Invalid rule: ":"")+decision(Math.abs(z)>=c),
    chart:tailChart(z,c,"both")};
}
function lab(key:FSChooseTestModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>chooseTestTrial(key,v).report};
}
export const fsChooseTestLabs:Record<FSChooseTestModel,Activity>={
  fsReferenceChoice:lab("fsReferenceChoice","Choose the law from the design",[["distance index",0,8,1],["design setting",0,2,1],["View",0,2,1]],[
    "Keep the observed number of standard errors fixed.","Check which spread is available.","Compare the correct two-tailed boundaries."
  ]),
  fsPairedEvidence:lab("fsPairedEvidence","Audit a discarded pairing",[["change index",0,8,1],["Show the mistaken independent calculation",0,1,1],["View",0,2,1]],[
    "Observe five matched changes.","Compare the correct and mistaken standard errors.","Explain where the link between columns matters."
  ]),
  fsPoolingAudit:lab("fsPoolingAudit","Question the pooling assumption",[["allocation index",0,8,1],["Use equal sample variance estimates",0,1,1],["View",0,2,1]],[
    "Redistribute a total of 160 observations.","Compare separate and pooled standard errors.","Identify a case where equal numbers hide different assumptions."
  ]),
  fsUnequalSamples:lab("fsUnequalSamples","Check both large-sample conditions",[["smaller size index",0,8,1],["Use 900 readings in A",0,1,1],["View",0,2,1]],[
    "Keep a large sample from A.","Vary the number of observations in B.","Find which group contributes most of the uncertainty."
  ]),
  fsTailAudit:lab("fsTailAudit","Audit a choice made after seeing the sign",[["statistic index",0,8,1],["Inspect the incorrect rule",0,1,1],["View",0,2,1]],[
    "Plan to detect either direction.","Compare the two correct cuts.","Inspect the size of a rule using a one-tail cut at both ends."
  ])
};
export const isFSChooseTestModel=(key:string):key is FSChooseTestModel=>Object.hasOwn(fsChooseTestLabs,key);
