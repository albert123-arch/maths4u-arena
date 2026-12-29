import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {sampleSummary} from "./public-fs-inference";
import {pool} from "./public-fs-pooled";
export type FSPooledVarianceModel="fsWithinSpread"|"fsPooledWeights"|"fsCorrectedTotals"|"fsLostDivisors"|"fsPooledRoot";

export function poolingTrial(model:FSPooledVarianceModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsWithinSpread"){
    const w=j?4:2,B=[8+i-w,8+i,8+i+w],A=[6,8,10];
    const a=sampleSummary(A),b=sampleSummary(B),both=sampleSummary([...A,...B]);
    const p=pool(3,a.s2,3,b.s2),D=a.ss+b.ss;
    const base=()=>D,value=(g:number)=>D+1.5*g*g;
    return {title:"One centre or two?",formula:"D_{\\rm all}=D_A+D_B+\\tfrac32(\\bar x_A-\\bar x_B)^2",
      caption:"A · 6, 8, 10    B · "+B.join(", "),
      guide:"Move the mean of B. The flat line tracks the sum of squares about separate means. The curved line uses one overall mean. The vertical gap at the selected mean difference g is the extra sum of squares.",
      hint:"Moving every value of B by the same amount preserves its deviations from its own mean. It can still increase the overall sum of squares.",
      report:"Within = "+D+". Overall = "+both.ss+". Extra = "+(both.ss-D)+". Pooled variance = "+p.s2+".",
      chart:{x:[0,2,4,6,8],y:[0,35,70,105,140],vertical:"SS",horizontal:"g",
        curves:[{lo:0,hi:8,value},{lo:0,hi:8,value:base,second:true}],
        shades:[{lo:0,hi:i,value,base}],marks:[{x:i,y:D,second:true},{x:i,y:both.ss,project:true}]}};
  }
  if(model==="fsPooledWeights"){
    const a=j?16:4,b=j?4:16,n=i+1,m=11-i,p=pool(n,a,m,b);
    const value=(x:number)=>(x*a+(10-x)*b)/10;
    return {title:"Balance ten degrees of freedom",formula:"s_p^2=\\frac{"+i+"("+a+")+"+(10-i)+"("+b+")}{10}",
      caption:"nA = "+n+" · nB = "+m+" · df = 10",
      guide:"Twelve observations are divided between two samples. The horizontal axis gives the degrees of freedom in A. The line shows how the pooled variance changes as that share grows.",
      hint:"Keep the total weight at ten. The result approaches the variance from the group with more degrees of freedom.",
      report:"Weights "+i+" and "+(10-i)+". Within sums = "+p.ssA+" and "+p.ssB+". Pooled variance = "+show(p.s2)+".",
      chart:{x:[1,3,5,7,9],y:[0,4,8,12,16],vertical:"variance",horizontal:"d",curves:[{lo:1,hi:9,value}],marks:[{x:i,y:p.s2,project:true}]}};
  }
  if(model==="fsCorrectedTotals"){
    const B=j?48:12,A=2*i*i,base=(x:number)=>2*x*x,value=(x:number)=>base(x)+B;
    return {title:"Correct the two totals",formula:"D=\\sum x^2-\\frac{(\\sum x)^2}{n}",
      caption:"ΣA² = "+(100+A)+" · ΣB² = "+(384+B),
      guide:"Four A values total 20. Two equal 5 and the others lie the selected distance either side of 5. Six B values total 48. The dashed curve is corrected A alone. The solid curve includes corrected B.",
      hint:"The corrections are 100 and 384. Subtract each from its own sum of squares. Eight degrees of freedom remain.",
      report:"Corrected A = "+A+". Corrected B = "+B+". Numerator = "+(A+B)+". Pooled variance = "+(A+B)/8+".",
      chart:{x:[1,3,5,7,9],y:[0,55,110,165,220],vertical:"SS",horizontal:"d",
        curves:[{lo:1,hi:9,value},{lo:1,hi:9,value:base,second:true}],
        shades:[{lo:1,hi:i,value,base}],marks:[{x:i,y:value(i),project:true},{x:i,y:A,second:true}]}};
  }
  if(model==="fsLostDivisors"){
    const a=j?4:3,b=j?6:5,value=(x:number)=>(a*x+b*4)/8;
    return {title:"Decode the given divisors",formula:"s_p^2=\\frac{"+a+"("+i+")+"+b+"(4)}{8}",
      caption:"nA = 4 · nB = 6 · inputs "+i+" and 4",
      guide:"Default inputs are unbiased sample variances. Switch to inputs calculated by dividing by the full group sizes. The graph plots the corrected pooled variance against the first input.",
      hint:"Undo the actual division used to produce each input. Two means are estimated in either case, so the pooled divisor stays at eight.",
      report:"Divisors "+a+" and "+b+". Within sums = "+(a*i)+" and "+(4*b)+". Pooled variance = "+value(i)+".",
      chart:{x:[0,2,4,6,8],y:[0,2,4,6,8],vertical:"variance",horizontal:"v",curves:[{lo:0,hi:8,value}],marks:[{x:i,y:value(i),project:true}]}};
  }
  const d=j?6:2,p=pool(3,4,d+1,i),value=(v:number)=>Math.sqrt((8+d*v)/(2+d));
  return {title:"Recover a variance from a root",formula:"s_p=\\sqrt{\\frac{8+"+d+"v_B}{"+(d+2)+"}}",
    caption:"Variance A = 4 · nA = 3 · nB = "+(d+1),
    guide:"The horizontal input is the unbiased variance estimate for B. Follow the point to read the pooled standard deviation. Find the input that makes the pooled standard deviation exactly 2.",
    hint:"Square the displayed standard deviation before undoing the weighting. Keep unrounded values during the reverse calculation.",
    report:"Variance B = "+i+". Pooled variance = "+p.s2+". Pooled SD = "+show(p.s)+".",
    chart:{x:[0,2,4,6,8],y:[0,1,2,3],vertical:"SD",horizontal:"v",curves:[{lo:0,hi:8,value}],marks:[{x:i,y:p.s,project:true}]}};
}
function lab(key:FSPooledVarianceModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>poolingTrial(key,v).report};
}
export const fsPooledVarianceLabs:Record<FSPooledVarianceModel,Activity>={
  fsWithinSpread:lab("fsWithinSpread","Separate two centres",[["mean gap",0,8,1],["Double the gaps inside B",0,1,1],["View",0,2,1]],[
    "Start with equal means.","Slide the second group away.","Compare the two measures of spread."
  ]),
  fsPooledWeights:lab("fsPooledWeights","Allocate the degrees of freedom",[["degrees in A",1,9,1],["Exchange the two variances",0,1,1],["View",0,2,1]],[
    "Choose the size of group A.","Read the contribution from each sample.","Exchange the variances and predict the new estimate."
  ]),
  fsCorrectedTotals:lab("fsCorrectedTotals","Reconstruct both corrections",[["outer distance",1,9,1],["Double the deviations in B",0,1,1],["View",0,2,1]],[
    "Read the data totals.","Calculate the two correction terms.","Recover the pooled numerator."
  ]),
  fsLostDivisors:lab("fsLostDivisors","Repair the variance divisors",[["first input",0,8,1],["Treat inputs as mean squares about sample means",0,1,1],["View",0,2,1]],[
    "Check how the given values were calculated.","Rebuild the two sums of squared deviations.","Keep the pooled degrees of freedom fixed."
  ]),
  fsPooledRoot:lab("fsPooledRoot","Recover a missing spread",[["variance in B",0,8,1],["Give B three times the weight",0,1,1],["View",0,2,1]],[
    "Move the unknown second variance.","Read the pooled standard deviation.","Reverse the calculation to recover the missing input."
  ])
};
export const isFSPooledVarianceModel=(key:string):key is FSPooledVarianceModel=>Object.hasOwn(fsPooledVarianceLabs,key);
