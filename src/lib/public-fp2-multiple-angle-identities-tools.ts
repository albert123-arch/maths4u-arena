import type {Activity} from "./public-activities";
import {argandTrial,polarPoint} from "./public-fp2-argand";
import type {ProofTrial} from "./public-fp1-proof";
import {complexText} from "./public-p3-complex";
import {valuesTable} from "./public-fp1-proof";
export type FP2MultipleAnglesModel="fp2MultipleAnglesExpand"|"fp2MultipleAnglesCosine"|"fp2MultipleAnglesSine"|"fp2MultipleAnglesReflect"|"fp2MultipleAnglesRatio";
export function angleTrial(model:FP2MultipleAnglesModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const expand=model==="fp2MultipleAnglesExpand",cosine=model==="fp2MultipleAnglesCosine";
  const sine=model==="fp2MultipleAnglesSine",reflect=model==="fp2MultipleAnglesReflect";
  const n=expand?i:reflect?4:cosine||sine?(j?5:3):3;
  const angle=expand?(j?1/4:1/6):reflect&&j?1-i/12:i/12;
  const start=polarPoint(1,angle),[c,s]=start;
  const [x,y]=polarPoint(1,n*angle);
  let even=0,odd=0,choose=1;
  for(let m=0;m<=n;m++){
    const term=choose*c**(n-m)*s**m;
    if(m%2===0)even+=m%4===0?term:-term;
    else odd+=m%4===1?term:-term;
    choose=choose*(n-m)/(m+1);
  }
  const quotient=(num:number,den:number)=>Math.abs(den)<1e-10?"No ratio":complexText(num/den);
  const ratio=model==="fp2MultipleAnglesRatio";
  const frac=(a:number,b:number)=>j?quotient(a,b):quotient(b,a);
  const first=frac(c,s),last=frac(even,odd);
  const title=expand?"Two parts of a power":cosine?"Project onto the real axis":sine?"Project onto the imaginary axis":
    reflect?"Keep both signs":j?"Triple-angle cotangent":"Triple-angle tangent";
  const formula=expand?"(c+is)^{"+n+"},\\ \\theta=\\pi/"+(j?4:6):reflect&&j?"\\theta=\\pi-k\\pi/12,\\ n=4":
    "\\theta=k\\pi/12,\\ n="+n;
  const bridge=expand?"c=\\cos\\theta,\\quad s=\\sin\\theta":
    cosine?(j?"\\cos5\\theta=16c^5-20c^3+5c":"\\cos3\\theta=4c^3-3c"):
    sine?(j?"\\sin5\\theta=16s^5-20s^3+5s":"\\sin3\\theta=3s-4s^3"):
    reflect?"\\sin4\\theta=4sc(1-2s^2)":
    j?"\\cot3\\theta=\\frac{c^3-3cs^2}{3c^2s-s^3}":"\\tan3\\theta=\\frac{3c^2s-s^3}{c^3-3cs^2}";
  const guide=expand?"Change the exponent. Compare the signed binomial totals in the table with the coordinates of the power.":
    cosine?"Move k. The horizontal coordinate of the result is the cosine of the multiple angle.":
    sine?"Move k through zero and compare opposite angles. Read the height of the result.":
    reflect?"Compare two inputs at the same height. Does the fourth power give the same imaginary part?":
    "Compare the input ratio with the ratio after cubing. Test a point on each axis.";
  const hint=expand?"Even powers of i contribute to the real part. Odd powers supply the imaginary coefficient. Both sets alternate signs.":
    cosine?"Set c equal to the input cosine. Replace every even power of sine using one minus c squared.":
    sine?"Set s equal to the input sine. Replace each cosine squared by one minus s squared.":
    reflect?"Here c and s are the input cosine and sine. Reflection keeps s and reverses c. Dropping c would lose the sign change.":
    "Here c and s are the input cosine and sine. A zero denominator gives no ratio. Check both the input and output before applying a rational formula.";
  const t=argandTrial({title,formula,bridge,guide,hint,start,result:[even,odd],rings:[1],extent:1,
    trail:cosine?[[x,0],[x,y]]:sine||reflect?[[0,y],[x,y]]:[[x,0],[x,y],[0,y]]});
  t.table=valuesTable("Compare the coordinates (rounded)",["Source","Real","Imaginary"],[
    ["Input",complexText(c),complexText(s)],["Binomial",complexText(even),complexText(odd)],
    ["Angle",complexText(x),complexText(y)]
  ]);
  t.report=ratio?(j?"Cotangent":"Tangent")+" at input "+first+". At output "+last+".":
    "Real part "+complexText(even)+". Imaginary part "+complexText(odd)+".";
  return t;
}
function lab(key:FP2MultipleAnglesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>angleTrial(key,v).report};
}
export const fp2MultipleAnglesLabs:Record<FP2MultipleAnglesModel,Activity>={
  fp2MultipleAnglesExpand:lab("fp2MultipleAnglesExpand","Collect even and odd terms",[["exponent",2,9,1],["Use angle π/4",0,1,1],["View",0,2,1]],[
    "Locate the input.","Predict the new radius and direction.","Check both points in the table."
  ]),
  fp2MultipleAnglesCosine:lab("fp2MultipleAnglesCosine","Read the real part",[["angle index",0,12,1],["Use the fifth power",0,1,1],["View",0,2,1]],[
    "Locate the input.","Predict the new radius and direction.","Check both points in the table."
  ]),
  fp2MultipleAnglesSine:lab("fp2MultipleAnglesSine","Read the imaginary part",[["angle index",-6,6,1],["Use the fifth power",0,1,1],["View",0,2,1]],[
    "Locate the input.","Predict the new radius and direction.","Check both points in the table."
  ]),
  fp2MultipleAnglesReflect:lab("fp2MultipleAnglesReflect","Keep the remaining factor",[["angle index",0,6,1],["Reflect in the imaginary axis",0,1,1],["View",0,2,1]],[
    "Locate the input.","Predict the new radius and direction.","Check both points in the table."
  ]),
  fp2MultipleAnglesRatio:lab("fp2MultipleAnglesRatio","Choose the denominator",[["angle index",0,12,1],["Use cotangent",0,1,1],["View",0,2,1]],[
    "Locate the input.","Predict the new radius and direction.","Check both points in the table."
  ])
};
export const isFP2MultipleAnglesModel=(key:string):key is FP2MultipleAnglesModel=>Object.hasOwn(fp2MultipleAnglesLabs,key);
