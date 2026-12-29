import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
export type FSMixedContinuousModel="fsReviewCalibration"|"fsReviewAllowance"|"fsReviewCost"|"fsReviewReliability"|"fsReviewDeviation";
const three=[0,1,2,3],unit=[0,.25,.5,.75,1];
export function continuousReview(model:FSMixedContinuousModel,values:number[]):GraphTrial{
  const [i,j]=values,u=i/4;
  if(model==="fsReviewCalibration"){
    const a={lo:0,hi:1,value:(x:number)=>2*x/3},b={lo:1,hi:3,value:()=>1/3};
    const A=Math.min(1,u)**2/3,B=Math.max(0,u-1)/3;
    return {title:"A jump after the ramp",formula:j?"F(x)=\\begin{cases}x^2/3&0\\le x<1\\\\x/3&1\\le x\\le3\\end{cases}":"f(x)=\\begin{cases}2x/3&0\\le x<1\\\\1/3&1\\le x\\le3\\end{cases}",
      caption:"Cut x = "+u+" · join at 1",
      guide:"This is the normalised model. The PDF vanishes outside the plotted support. Advance in quarters. Check both sides of the change of rule.",
      hint:"The ramp contributes a third of the total area. Continue the CDF from that level. Use the correct branch when solving for a percentile.",
      report:"Ramp area = "+show(A)+". Plateau area = "+show(B)+". F(x) = "+show(A+B)+".",
      chart:{x:three,y:unit,vertical:j?"F(x)":"f(x)",curves:j?[{lo:0,hi:1,value:x=>x*x/3},{lo:1,hi:3,value:x=>x/3}]:[a,b],
        shades:j?[]:[{...a,hi:Math.min(1,u)},{...b,lo:1,hi:Math.max(1,u),second:true}],
        marks:j?[{x:u,y:A+B,project:true}]:[{x:1,y:2/3,open:true},...u===1?[]:[{x:1,y:1/3}],{x:u,y:u<1?2*u/3:1/3,project:true}]}};
  }
  if(model==="fsReviewAllowance"){
    const x=3-u,P=u<=2?u/3:1-x*x/3;
    const a={lo:0,hi:2,value:()=>1/3},b={lo:2,hi:3,value:(y:number)=>2*(3-y)/3};
    return {title:"The remaining allowance",formula:"Y=3-X,\\quad G(y)=1-F(3-y)",
      caption:"Allowance y = "+u+" · input = "+x,
      guide:"The input CDF is x²/3 up to 1, then x/3 up to 3. The input changes rule at 1. Move the output cut in quarters.",
      hint:"Small allowances mean high inputs. At the output join use the density value inherited from the input plateau. A single height has zero area.",
      report:"Mapped join = 2. Input tail = "+show(P)+". G(y) = "+show(P)+".",
      chart:{x:three,y:unit,vertical:j?"g(y)":"G(y)",horizontal:"y",curves:j?[a,b]:[{lo:0,hi:2,value:y=>y/3},{lo:2,hi:3,value:y=>1-(3-y)**2/3}],
        shades:j?[{...a,hi:Math.min(2,u)},{...b,hi:Math.max(2,u),second:true}]:[],
        marks:j?[{x:2,y:2/3,open:true},...u===2?[]:[{x:2,y:1/3}],{x:u,y:u<=2?1/3:b.value(u),project:true}]:[{x:u,y:P,project:true}]}};
  }
  if(model==="fsReviewCost"){
    const n=j?2:1,a={lo:0,hi:1,value:(x:number)=>2*x**(n+1)/3},b={lo:1,hi:3,value:(x:number)=>x**n/3};
    const A=2*Math.min(u,1)**(n+2)/(3*(n+2)),B=(Math.max(1,u)**(n+1)-1)/(3*(n+1));
    return {title:"Price a variable reading",formula:(j?"x^2":"x")+"f(x),\\quad 0\\le x\\le3",
      caption:"Limit = "+u+" · weight = "+(j?"x²":"x"),
      guide:"Multiply the rising density 2x/3 below 1 and the plateau 1/3 from 1 to 3 by the same weight. Move the limit in quarters.",
      hint:"Add both branches before forming a variance. For a linear payment, scale this variance by the square of the rate.",
      report:"First integral = "+show(A)+". Second integral = "+show(B)+". Sum = "+show(A+B)+".",
      chart:{x:three,y:j?three:unit,vertical:j?"x²f(x)":"xf(x)",curves:[a,b],
        shades:[{...a,hi:Math.min(1,u)},{...b,hi:Math.max(1,u),second:true}],
        marks:[{x:1,y:2/3,open:true},...u===1?[]:[{x:1,y:1/3}],{x:u,y:u<1?a.value(u):b.value(u),project:true}]}};
  }
  if(model==="fsReviewReliability"){
    const y=i/8,c={lo:0,hi:1,value:(y:number)=>2*y};
    return {title:"A reciprocal score",formula:"Y=\\frac1{1+X},\\quad f(x)=\\frac2{(1+x)^3}",
      caption:"Score cut = "+y,
      guide:"The delay X is non-negative. Slide the score in eighths. A very long delay gives a score close to zero. The chart is on the score scale.",
      hint:"For a positive y use the input tail from 1/y − 1 upwards. Substitute that boundary into the power tail. At y = 0 use the limiting event.",
      report:(y?"Minimum delay = "+show(1/y-1)+".":"No finite input qualifies.")+" G(y) = "+y*y+".",
      chart:{x:unit,y:j?[0,.5,1,1.5,2]:unit,vertical:j?"g(y)":"G(y)",horizontal:"y",
        curves:[j?c:{lo:0,hi:1,value:y=>y*y}],shades:j?[{...c,hi:y}]:[],marks:[{x:y,y:j?2*y:y*y,project:true}]}};
  }
  const d={lo:-2,hi:1,value:(x:number)=>2*(x+2)/9},hi=Math.min(u,1);
  const P=((hi+2)**2-(2-u)**2)/9;
  return {title:"An asymmetric error",formula:"Y=X^2,\\quad f(x)=2(x+2)/9",
    caption:"Radius = "+u+" · output = "+u*u,
    guide:"The error X ranges from −2 to 1. Move the radius in quarters. Beyond radius one the positive input limit stays at the end of the support.",
    hint:"The input CDF on its support is (x + 2)²/9. Take its difference at the two clipped limits. The upper level becomes one once the right side ends.",
    report:"Input interval = ["+(-u)+", "+hi+"]. G(y) = "+show(P)+".",
    chart:j?{x:[0,1,2,3,4],y:unit,vertical:"G(y)",horizontal:"y",
      curves:[{lo:0,hi:1,value:y=>8*Math.sqrt(y)/9},{lo:1,hi:4,value:y=>1-(2-Math.sqrt(y))**2/9}],marks:[{x:u*u,y:P,project:true}]}:
      {x:[-2,-1,0,1],y:unit,vertical:"f(x)",curves:[d],shades:[{...d,lo:-u,hi:0},{...d,lo:0,hi,second:true}],
        marks:[...u?[{x:-u,y:d.value(-u),project:true}]:[],{x:hi,y:d.value(hi),project:true}]}};
}
function lab(key:FSMixedContinuousModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>continuousReview(key,v).report};
}
export const fsMixedContinuousLabs:Record<FSMixedContinuousModel,Activity>={
  fsReviewCalibration:lab("fsReviewCalibration","Reconstruct a calibration density",[["cut index",0,12,1],["View the CDF",0,1,1],["View",0,2,1]],[
    "Split the rising part and the plateau.","Keep a cut while switching to the CDF.","Check a quartile on each branch."
  ]),
  fsReviewAllowance:lab("fsReviewAllowance","Reflect a remaining allowance",[["allowance index",0,12,1],["View the density",0,1,1],["View",0,2,1]],[
    "Calculate the new position of the join.","Read a cumulative level on either side.","Verify the reflected probability from the shaded density."
  ]),
  fsReviewCost:lab("fsReviewCost","Accumulate two cost moments",[["limit index",0,12,1],["Use second moment",0,1,1],["View",0,2,1]],[
    "Compare the contributions before and after one.","Switch weights and estimate the variance.","Check the total at the upper endpoint."
  ]),
  fsReviewReliability:lab("fsReviewReliability","Turn a long delay into a reliability score",[["score index",0,8,1],["View the density",0,1,1],["View",0,2,1]],[
    "Select a score between zero and one.","Recover the required delay threshold.","Verify the new density area without truncating the input tail."
  ]),
  fsReviewDeviation:lab("fsReviewDeviation","Clip a squared error event",[["radius index",0,8,1],["View the CDF",0,1,1],["View",0,2,1]],[
    "Grow both sides around zero.","Observe when the right side stops contributing.","Switch graphs to study the change of slope."
  ])
};
export const isFSMixedContinuousModel=(key:string):key is FSMixedContinuousModel=>Object.hasOwn(fsMixedContinuousLabs,key);
