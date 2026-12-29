import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
export type FSQuantilesModel="fsReadQuantile"|"fsQuantileBranch"|"fsTailCut"|"fsRoundCut"|"fsModeMedian";
const unit=[0,.25,.5,.75,1],three=[0,1,2,3];
export function quantileTrial(model:FSQuantilesModel,values:number[]):GraphTrial{
  const [i,j]=values,p=i/8;
  if(model==="fsReadQuantile"){
    const n=j?3:2,q=p**(1/n);
    return {title:"Read the crossing",formula:"F(x)=x^"+n+",\\quad 0\\le x\\le1",
      guide:"Choose a cumulative level in eighths. Follow it across to the curve and down to the support. The two extreme settings mark the endpoints.",
      caption:"Target = "+p+" · power = "+n,
      hint:"Take the positive root for levels strictly between zero and one. The input is a probability and the output is a value on the horizontal axis.",
      report:"Level = "+p+". Cut on support = "+show(q)+". Upper area = "+(1-p)+".",
      chart:{x:unit,y:unit,vertical:"F(x)",curves:[{lo:0,hi:1,value:x=>x**n}],marks:[{x:q,y:p,project:true}]}};
  }
  if(model==="fsQuantileBranch"){
    const a=j?.75:.25,b=(1-a)/2,q=p<=a?p/a:1+(p-a)/b;
    return {title:"Find the correct branch",formula:"F(1)="+a+",\\quad F(3)=1",
      guide:"The CDF is linear on each side of 1 within the support from 0 to 3. Set a level in eighths. The end settings select the endpoints.",
      caption:"Target = "+p+" · join = "+a,
      hint:"Compare the target with the height at 1. On the second branch divide the extra probability by the new slope and add the first unit of width.",
      report:(p<a?"First branch.":p===a?"At the join.":"Second branch.")+" Cut on support = "+show(q)+".",
      chart:{x:three,y:unit,vertical:"F(x)",curves:[{lo:0,hi:1,value:x=>a*x},{lo:1,hi:3,value:x=>a+b*(x-1),second:true}],
        marks:[...p===a?[]:[{x:1,y:a}],{x:q,y:p,project:true}]}};
  }
  if(model==="fsTailCut"){
    const tail=(i+1)/10,rate=j?2:1,q=-Math.log(tail)/rate;
    return {title:"An upper-tail requirement",formula:"F(x)=1-e^{-"+(j?"2":"")+"x},\\quad x\\ge0",
      caption:"Tail = "+tail+" · rate = "+rate,
      guide:"Select an upper-tail probability from 0.1 to 0.9 in tenths. The graph shows the first three units only. The curve tends to one as x increases.",
      hint:"The crossing has level one minus the upper tail. Use a natural logarithm to solve for the horizontal coordinate.",
      report:"CDF level = "+show(1-tail)+". Cut = "+show(q)+". Upper tail = "+tail+".",
      chart:{x:three,y:unit,vertical:"F(x)",curves:[{lo:0,hi:3,value:x=>1-Math.exp(-rate*x)}],marks:[{x:q,y:1-tail,project:true}]}};
  }
  if(model==="fsRoundCut"){
    const target=j?.499:.5,t=(790+i)/1000,l=t-.0005,h=t+.0005;
    const status=l**3>target?"Too high.":h**3<=target?"Too low.":"Correct to three decimal places.";
    return {title:"Zoom in on the crossing",formula:"F(x)=x^3,\\quad 0\\le x\\le1",
      caption:"Try "+t.toFixed(3)+" · target = "+target,
      guide:"This is a magnified window. The dashed line is the target level. The dots mark the curve at the two rounding boundaries, each 0.0005 from the candidate.",
      hint:"As F increases, the lower dot must be at or below the target and the upper dot above it. Compare unrounded values.",
      report:"Boundary levels = "+show(l**3,6)+" and "+show(h**3,6)+". "+status,
      chart:{x:[.789,.794,.8],y:[.49,.5,.51,.52],vertical:"F(x)",
        curves:[{lo:.789,hi:.8,value:x=>x**3},{lo:.789,hi:.8,value:()=>target,second:true}],
        marks:[{x:l,y:l**3},{x:h,y:h**3}]}};
  }
  const a=1+i/2,median=a>=3?Math.sqrt(3*a):6-Math.sqrt(3*(6-a)),mean=(6+a)/3;
  const left={lo:0,hi:a,value:(x:number)=>x/(3*a)},right={lo:a,hi:6,value:(x:number)=>(6-x)/(3*(6-a))};
  const cut=j?mean:median,F=cut<=a?cut**2/(6*a):1-(6-cut)**2/(6*(6-a));
  return {title:"Peak, balance and half area",formula:"(0,0),\\quad ("+a+",1/3),\\quad (6,0)",
    caption:"Peak at "+a+" · "+(j?"mean":"median")+" marked",
    guide:"The density is triangular with base from 0 to 6. Move its peak in halves from 1 to 5. The shaded area ends at the selected measure.",
    hint:"The mode is the peak location. The median divides the area equally. The mean is the balance point, here the average of the three horizontal vertex coordinates.",
    report:"Mode = "+a+". Median = "+show(median)+". Mean = "+show(mean)+". Left area = "+show(F)+".",
    chart:{x:[0,1,2,3,4,5,6],y:[0,.1,.2,.3,.4],vertical:"f(x)",curves:[left,right],
      shades:[{...left,hi:Math.min(a,cut)},{...right,hi:Math.max(a,cut)}],
      marks:[{x:cut,y:cut<=a?left.value(cut):right.value(cut),project:true}]}};
}
function lab(key:FSQuantilesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>quantileTrial(key,v).report};
}
export const fsQuantilesLabs:Record<FSQuantilesModel,Activity>={
  fsReadQuantile:lab("fsReadQuantile","Invert a cumulative level",[["level index",0,8,1],["Use the cubic CDF",0,1,1],["View",0,2,1]],[
    "Choose a probability level in eighths.","Find the crossing on the graph.","Change the power and compare the new cut."
  ]),
  fsQuantileBranch:lab("fsQuantileBranch","Select the correct branch",[["level index",0,8,1],["Raise the join",0,1,1],["View",0,2,1]],[
    "Locate the cumulative value at the join.","Move the target across it.","Change the first slope and locate both quartiles."
  ]),
  fsTailCut:lab("fsTailCut","Convert a tail limit to a percentile",[["tail index",0,8,1],["Double the rate",0,1,1],["View",0,2,1]],[
    "Select the probability above the cut.","Read the complementary level.","Compare the cuts before and after doubling the rate."
  ]),
  fsRoundCut:lab("fsRoundCut","Certify a rounded percentile",[["candidate index",0,8,1],["Target probability 0.499",0,1,1],["View",0,2,1]],[
    "Choose a candidate to three decimal places.","Compare the CDF at both rounding boundaries.","Adjust the candidate until the crossing is inside."
  ]),
  fsModeMedian:lab("fsModeMedian","Separate three measures of centre",[["peak index",0,8,1],["Mark the mean",0,1,1],["View",0,2,1]],[
    "Move the peak of a triangular density.","Compare its location with the half-area cut.","Mark the mean and check the symmetric case."
  ])
};
export const isFSQuantilesModel=(key:string):key is FSQuantilesModel=>Object.hasOwn(fsQuantilesLabs,key);
