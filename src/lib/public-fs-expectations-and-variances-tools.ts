import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
export type FSMomentsModel="fsMeanArea"|"fsLossMinimum"|"fsNonlinearSpread"|"fsBranchMean"|"fsRootMoment";
const unit=[0,.25,.5,.75,1],two=[0,.5,1,1.5,2];
export function momentTrial(model:FSMomentsModel,values:number[]):GraphTrial{
  const [i,j]=values,t=i/8;
  if(model==="fsMeanArea"){
    const n=j?2:1,power=n+2,c={lo:0,hi:1,value:(x:number)=>2*x**(n+1)};
    return {title:"Weight the density",formula:"f(x)=2x,\\quad "+(j?"x^2":"x")+"f(x)=2x^"+(n+1),
      guide:"The density is zero outside the unit interval. The graph shows the weighted integrand. Slide in eighths to include more of its area.",
      caption:"Cut = "+t+" · power = "+n,
      hint:"For an expectation use the full support. An area under the weighted curve contributes to a moment and need not be a probability.",
      report:"Partial moment = "+show(2*t**power/power)+". Full moment = "+show(2/power)+".",
      chart:{x:unit,y:two,vertical:j?"x²f(x)":"xf(x)",curves:[c],shades:[{...c,hi:t}],marks:[{x:t,y:c.value(t),project:true}]}};
  }
  if(model==="fsLossMinimum"){
    const a=i/12,mean=j?2/3:.5,v=j?1/18:1/12,loss=v+(a-mean)**2;
    const c={lo:0,hi:1,value:(x:number)=>(x-a)**2*(j?2*x:1)};
    return {title:"Where should the centre go?",formula:"(x-a)^2f(x),\\quad f(x)="+(j?"2x":"1"),
      guide:"The support is from zero to one. Set a in twelfths and compare the whole shaded area with its minimum. Only the weight depends on a.",
      caption:"Centre a = "+i+"/12",
      hint:"Expected squared error equals the variance plus the squared distance between a and the mean. The minimum occurs at the mean.",
      report:"Mean = "+show(mean)+". Squared error expectation = "+show(loss)+". "+(i===(j?8:6)?"At minimum.":"Excess = "+show(loss-v)+"."),
      chart:{x:unit,y:two,vertical:"loss × f",curves:[c],shades:[c],marks:[{x:a,y:0}]}};
  }
  if(model==="fsNonlinearSpread"){
    const a=(i-4)/2,E=a/2,M=a*a/3;
    const c={lo:0,hi:1,value:(x:number)=>2*x*(j?(a*x*x)**2:a*x*x)};
    return {title:"A signed scale",formula:"Y=aX^2,\\quad "+(j?"(ax^2)^2":"ax^2")+"f(x)",
      guide:"X has density 2x from 0 to 1 and zero elsewhere. Adjust a in halves from −2 to 2. The shaded integral is signed for a negative output weight.",
      caption:"a = "+a+" · "+(j?"second":"first")+" moment",
      hint:"The first weight is a times x². The second is the square of that entire expression. Subtract the square of the first moment from the second.",
      report:"E(Y) = "+show(E)+". E(Y²) = "+show(M)+". Variance = "+show(M-E*E)+".",
      chart:{x:unit,y:j?[0,2,4,6,8]:[-4,-2,0,2,4],vertical:j?"y²f(x)":"yf(x)",curves:[c],shades:[c],marks:[{x:1,y:c.value(1),project:true}]}};
  }
  if(model==="fsBranchMean"){
    const h=i/4,n=j?2:1,k=n+1;
    const l={lo:0,hi:1,value:(x:number)=>.75*x**n},r={lo:1,hi:2,value:(x:number)=>.25*x**n};
    const a=.75*Math.min(1,h)**k/k,b=.25*(Math.max(1,h)**k-1)/k;
    return {title:"Two unequal blocks",formula:"f(x)=\\begin{cases}3/4&0\\le x<1\\\\1/4&1\\le x\\le2\\end{cases}",
      guide:"The PDF is zero elsewhere. The plot shows the weighted function. Move in quarters. Add the contributions using their own density heights.",
      caption:"Cut = "+h+" · power = "+n,
      hint:"Compute a separate primitive for each piece. Include the whole interval up to two for the complete moment.",
      report:"First piece = "+show(a)+". Second piece = "+show(b)+". Sum = "+show(a+b)+".",
      chart:{x:two,y:unit,vertical:j?"x²f(x)":"xf(x)",curves:[l,r],
        shades:[{...l,hi:Math.min(h,1)},{...r,hi:Math.max(1,h),second:true}],
        marks:[{x:1,y:.75,open:true},{x:1,y:.25},...h===1?[]:[{x:h,y:(h<1?l:r).value(h),project:true}]]}};
  }
  const u=1+3*t,c={lo:1,hi:4,value:(x:number)=>(j?x:Math.sqrt(x))/3};
  const A=j?(u*u-1)/6:2*(u**1.5-1)/9;
  return {title:"Square a root output",formula:"X\\sim\\mathrm{U}[1,4],\\quad Y=\\sqrt{X}",
    guide:"X is uniform from 1 to 4. Each step covers one eighth of that width. The graph shows the contribution to the chosen moment.",
    caption:"Cut = "+u+" · "+(j?"second":"first")+" moment",
    hint:"For the second moment use the identity Y² = X. The probability density of X is still one third throughout.",
    report:"Partial moment = "+show(A)+". Full moment = "+show(j?5/2:14/9)+".",
    chart:{x:[1,2,3,4],y:[0,.5,1,1.5],vertical:j?"y²f(x)":"yf(x)",curves:[c],
      shades:[{...c,hi:u}],marks:[{x:u,y:c.value(u),project:true}]}};
}
function lab(key:FSMomentsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>momentTrial(key,v).report};
}
export const fsMomentsLabs:Record<FSMomentsModel,Activity>={
  fsMeanArea:lab("fsMeanArea","Accumulate a weighted contribution",[["cut index",0,8,1],["Use the square weight",0,1,1],["View",0,2,1]],[
    "Multiply the density by x.","Move the cut to include the full support.","Square the weight and compare the integrals."
  ]),
  fsLossMinimum:lab("fsLossMinimum","Minimise mean square error",[["centre index",0,12,1],["Use the rising density",0,1,1],["View",0,2,1]],[
    "Set a trial centre in twelfths.","Locate the smallest expected squared distance.","Change the density and find the new minimiser."
  ]),
  fsNonlinearSpread:lab("fsNonlinearSpread","Measure the spread of a square",[["scale index",0,8,1],["Show squared output",0,1,1],["View",0,2,1]],[
    "Scale a squared reading, including negative scales.","Square the entire output in the second moment.","Reverse the sign and compare the variances."
  ]),
  fsBranchMean:lab("fsBranchMean","Combine weighted branches",[["cut index",0,8,1],["Use second moment",0,1,1],["View",0,2,1]],[
    "Trace the contribution from the first block.","Move the cut to the right of the jump.","Switch weights and compare the second moment."
  ]),
  fsRootMoment:lab("fsRootMoment","Measure spread after a square root",[["cut index",0,8,1],["Square the root output",0,1,1],["View",0,2,1]],[
    "Inspect a square-root transformation.","Move the cut towards four.","Square the output before multiplying by the density."
  ])
};
export const isFSMomentsModel=(key:string):key is FSMomentsModel=>Object.hasOwn(fsMomentsLabs,key);
