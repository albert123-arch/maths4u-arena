import type {Activity} from "./public-activities";
import {rectangleStudy} from "./public-fp2-rectangles";
import type {ProofTrial} from "./public-fp1-proof";
export type FP2RectangleBoundsModel="fp2RectangleBoundsRamp"|"fp2RectangleBoundsReciprocal"|"fp2RectangleBoundsSquares"|"fp2RectangleBoundsHarmonic"|"fp2RectangleBoundsDecay";
export function boundsTrial(model:FP2RectangleBoundsModel,values:number[]):ProofTrial{
  const [n,j]=values,right=!!j;
  if(model==="fp2RectangleBoundsRamp"){
    return rectangleStudy(n,right,{title:"A rising line",formula:"f(x)=1+x/2,\\ 0\\le x\\le4",
      a:0,b:4,f:x=>1+x/2,area:8,bridge:"U-L=\\frac4n(3-1)=\\frac8n",
      guide:"Switch the sample point while keeping the width fixed. Predict the direction of the error.",
      hint:"Every right corner touches the line at the tallest point of its strip. Each triangular error is half the difference between the two rectangles."});
  }
  if(model==="fp2RectangleBoundsReciprocal"){
    return rectangleStudy(n,right,{title:"A falling reciprocal",formula:"f(x)=1/x,\\ 1\\le x\\le2",
      a:1,b:2,f:x=>1/x,area:Math.LN2,bridge:"U-L=\\frac1n(1-1/2)=\\frac1{2n}",
      guide:"At a fixed number of strips, compare the two sums with the integral. Which side now gives the lower sum?",
      hint:"The smallest height on each strip is at the right. All intermediate heights cancel when you subtract the sums."});
  }
  if(model==="fp2RectangleBoundsSquares"){
    return rectangleStudy(n,right,{title:"Unit steps for squares",formula:"f(x)=x^2,\\ 0\\le x\\le n",
      a:0,b:n,f:x=>x*x,area:n**3/3,bridge:"\\sum_{k=1}^n k^2>n^3/3",
      guide:"Here the slider extends the interval by whole units. Switch to the right to include the final square.",
      hint:"The main plot keeps width one. The table subdivides the same interval, so only the first row has width one."});
  }
  if(model==="fp2RectangleBoundsHarmonic"){
    return rectangleStudy(n,right,{title:"Unit reciprocal strips",formula:"f(x)=1/x,\\ 1\\le x\\le n+1",
      a:1,b:n+1,f:x=>1/x,area:Math.log(n+1),bridge:"\\ln(n+1)<\\sum_{k=1}^n 1/k",
      guide:"Increasing the strip count extends the interval. Compare the first and last sample positions on each side.",
      hint:"With unit width the left sum includes the term one. The right sum drops it and adds the reciprocal of the new right endpoint. The table refines the current interval."});
  }
  return rectangleStudy(n,right,{title:"A shrinking error bound",formula:"f(x)=e^{-x},\\ 0\\le x\\le2",
    a:0,b:2,f:x=>Math.exp(-x),area:1-Math.exp(-2),bridge:"U-L=2(1-e^{-2})/n",
    guide:"Double the number of strips. Compare the change in the gap with the change in the error of one estimate.",
    hint:"The gap halves exactly. Either one-sided error is bounded by the gap, but need not halve exactly."});
}
function lab(key:FP2RectangleBoundsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>boundsTrial(key,v).report};
}
export const fp2RectangleBoundsLabs:Record<FP2RectangleBoundsModel,Activity>={
  fp2RectangleBoundsRamp:lab("fp2RectangleBoundsRamp","Slope and width",[["strips",1,12,1],["Sample right endpoints",0,1,1],["View",0,2,1]],[
    "Choose the number of strips.","Compare the sample points with the curve.","Check the two bounds on a finer grid."
  ]),
  fp2RectangleBoundsReciprocal:lab("fp2RectangleBoundsReciprocal","Reverse the bounds",[["strips",1,12,1],["Sample right endpoints",0,1,1],["View",0,2,1]],[
    "Choose the number of strips.","Compare the sample points with the curve.","Check the two bounds on a finer grid."
  ]),
  fp2RectangleBoundsSquares:lab("fp2RectangleBoundsSquares","Sum of squares",[["strips",1,12,1],["Sample right endpoints",0,1,1],["View",0,2,1]],[
    "Choose the number of strips.","Compare the sample points with the curve.","Check the two bounds on a finer grid."
  ]),
  fp2RectangleBoundsHarmonic:lab("fp2RectangleBoundsHarmonic","Shift the index",[["strips",1,12,1],["Sample right endpoints",0,1,1],["View",0,2,1]],[
    "Choose the number of strips.","Compare the sample points with the curve.","Check the two bounds on a finer grid."
  ]),
  fp2RectangleBoundsDecay:lab("fp2RectangleBoundsDecay","Close the gap",[["strips",1,12,1],["Sample right endpoints",0,1,1],["View",0,2,1]],[
    "Choose the number of strips.","Compare the sample points with the curve.","Check the two bounds on a finer grid."
  ])
};
export const isFP2RectangleBoundsModel=(key:string):key is FP2RectangleBoundsModel=>Object.hasOwn(fp2RectangleBoundsLabs,key);
