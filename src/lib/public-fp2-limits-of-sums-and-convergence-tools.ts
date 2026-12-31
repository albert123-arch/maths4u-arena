import type {Activity} from "./public-activities";
import {rectangleStudy} from "./public-fp2-rectangles";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2LimitsOfSumsModel="fp2LimitsOfSumsSquare"|"fp2LimitsOfSumsLog"|"fp2LimitsOfSumsTranslate"|"fp2LimitsOfSumsOdd"|"fp2LimitsOfSumsTail";
export function limitTrial(model:FP2LimitsOfSumsModel,values:number[]):ProofTrial{
  const [n,j]=values,right=!!j;
  if(model==="fp2LimitsOfSumsSquare"){
    return rectangleStudy(n,right,{title:"The unit interval",formula:"f(x)=x^2,\\ 0\\le x\\le1",
      a:0,b:1,f:x=>x*x,area:1/3,bridge:"\\frac{1}{n}\\sum_{k=1}^n(k/n)^2\\to\\frac13",
      guide:"Compare the estimates for n and twice n. The interval stays fixed while every strip gets narrower.",
      hint:"The endpoints differ in height by one. The gap between the two sums is exactly the width."});
  }
  if(model==="fp2LimitsOfSumsLog"){
    return rectangleStudy(n,right,{title:"The hidden factor",formula:"f(x)=1/(1+x),\\ 0\\le x\\le1",
      a:0,b:1,f:x=>1/(1+x),area:Math.LN2,bridge:"\\sum_{k=1}^n\\frac1{n+k}\\to\\ln 2",
      guide:"Switch to the right endpoints. Compare the first sample with the first term of the sum.",
      hint:"At k over n, multiplying the height by the width gives the reciprocal of the sum of n and k. The graph decreases, so the right sum approaches from below."});
  }
  if(model==="fp2LimitsOfSumsTranslate"){
    return rectangleStudy(n,right,{title:"A shifted grid",formula:"f(x)=x^2,\\ 1\\le x\\le3",
      a:1,b:3,f:x=>x*x,area:26/3,bridge:"x_k=1+2k/n,\\quad h=2/n",
      guide:"Read off the first and last right endpoints. Compare the effect of multiplying all heights by one over n instead of two over n.",
      hint:"The interval is two units wide. Using half the width in every term halves the limiting area."});
  }
  if(model==="fp2LimitsOfSumsOdd"){
    return rectangleStudy(n,right,{title:"Odd reciprocals",formula:"f(x)=1/(2x+1),\\ 0\\le x\\le n",
      a:0,b:n,f:x=>1/(2*x+1),area:Math.log(2*n+1)/2,bridge:"\\frac12\\ln(2n+1)<\\sum_{k=0}^{n-1}\\frac1{2k+1}",
      guide:"The slider adds whole unit strips. Keep the left samples and watch the integral grow with the right endpoint.",
      hint:"The first row contains the unit sums. Other rows refine that interval. The integral grows without bound as the interval extends."});
  }
  return rectangleStudy(n,right,{title:"A moving block",formula:"f(x)=1/x^2,\\ n\\le x\\le2n",
    a:n,b:2*n,f:x=>1/(x*x),area:1/(2*n),bridge:"\\sum_{k=n+1}^{2n}k^{-2}<1/(2n)",
    guide:"The interval moves right as n increases. Read the vertical scale. The first row uses unit widths.",
    hint:"The right sum is below the area of this block. To bound all remaining terms, extend the integral from n to infinity."});
}
function lab(key:FP2LimitsOfSumsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>limitTrial(key,v).report};
}
export const fp2LimitsOfSumsLabs:Record<FP2LimitsOfSumsModel,Activity>={
  fp2LimitsOfSumsSquare:lab("fp2LimitsOfSumsSquare","Normalise a sum",[["strips",1,12,1],["Sample right endpoints",0,1,1],["View",0,2,1]],[
    "Choose the number of strips.","Compare the sample points with the curve.","Check the two bounds on a finer grid."
  ]),
  fp2LimitsOfSumsLog:lab("fp2LimitsOfSumsLog","Reveal the width",[["strips",1,12,1],["Sample right endpoints",0,1,1],["View",0,2,1]],[
    "Choose the number of strips.","Compare the sample points with the curve.","Check the two bounds on a finer grid."
  ]),
  fp2LimitsOfSumsTranslate:lab("fp2LimitsOfSumsTranslate","Move the interval",[["strips",1,12,1],["Sample right endpoints",0,1,1],["View",0,2,1]],[
    "Choose the number of strips.","Compare the sample points with the curve.","Check the two bounds on a finer grid."
  ]),
  fp2LimitsOfSumsOdd:lab("fp2LimitsOfSumsOdd","Divergence of odd reciprocals",[["strips",1,12,1],["Sample right endpoints",0,1,1],["View",0,2,1]],[
    "Choose the number of strips.","Compare the sample points with the curve.","Check the two bounds on a finer grid."
  ]),
  fp2LimitsOfSumsTail:lab("fp2LimitsOfSumsTail","Bound a tail",[["strips",1,12,1],["Sample right endpoints",0,1,1],["View",0,2,1]],[
    "Choose the number of strips.","Compare the sample points with the curve.","Check the two bounds on a finer grid."
  ])
};
export const isFP2LimitsOfSumsModel=(key:string):key is FP2LimitsOfSumsModel=>Object.hasOwn(fp2LimitsOfSumsLabs,key);
