import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";

export type FSDensityModel="fsNarrowUniform"|"fsTriangleScale"|"fsPositiveDensity"|"fsFirstIntegral"|"fsGivenArea";
const ticks=[0,.25,.5,.75,1];
export function densityTrial(model:FSDensityModel,values:number[]):GraphTrial{
  const [index,flag]=values,t=index/8;
  if(model==="fsNarrowUniform"){
    const width=flag?1:.5,height=1/width,cut=t*width;
    const curve={lo:0,hi:width,value:()=>height};
    return {title:"A narrow rectangle",formula:"f(x)="+height+",\\quad 0\\le x\\le "+width,
      guide:"The density is zero elsewhere. Move the cut to change the shaded area. The point marks a height.",
      caption:"Width = "+width+" · cut = "+cut,
      hint:"The index counts eighths of the support. Multiply the shaded width by the height. A vertical line has zero area.",
      report:"Height = "+height+". Shaded probability = "+t+". Probability at the cut = 0.",
      chart:{x:ticks,y:[0,.5,1,1.5,2,2.5],vertical:"f(x)",
        curves:flag?[curve]:[curve,{lo:width,hi:1,value:()=>0}],shades:[{...curve,hi:cut}],
        marks:[{x:cut,y:height,project:true},...flag?[]:[{x:width,y:0,open:true}]]}};
  }
  if(model==="fsTriangleScale"){
    const c=index/2,area=c/2;
    const curve={lo:0,hi:1,value:(x:number)=>c*(flag?1-x:x)};
    return {title:"Adjust the peak",formula:"f(x)="+c+(flag?"(1-x)":"x")+",\\quad 0\\le x\\le1",
      guide:"The candidate is zero elsewhere. Drag to change the peak in steps of 0.5. Decide whether the total area is one.",
      caption:"Peak = "+c+" · base = 1",
      hint:"The total area is half the base times the peak. Only a non-negative candidate with total area one is a probability density.",
      report:"Total area = "+area+". "+(area===1?"Valid density.":area<1?"Too little area.":"Too much area."),
      chart:{x:ticks,y:[0,1,2,3,4],vertical:"f(x)",curves:[curve],shades:[curve],marks:[{x:flag?0:1,y:c,project:true}]}};
  }
  if(model==="fsPositiveDensity"){
    const a=(index-4)*(flag?-.5:.5),min=1-Math.abs(a);
    const curve={lo:0,hi:1,value:(x:number)=>1+a*(2*x-1)};
    const cut=min<0?(a-1)/(2*a):0;
    return {title:"Signed area and validity",formula:"f(x)=1+a(2x-1),\\quad 0\\le x\\le1",
      guide:"The candidate is zero elsewhere. Vary a. The two endpoint heights always average to one. Shading below the axis marks a violation.",
      caption:"a = "+a+" · integral = 1",
      hint:"A straight line takes its minimum at an endpoint. Both endpoint heights must be non-negative, including when one is zero.",
      report:"Minimum = "+min+". "+(min<0?"Invalid density. Negative values occur.":"Valid density."),
      chart:{x:ticks,y:[-1,0,1,2,3],vertical:"f(x)",curves:[curve],
        shades:min<0?[{...curve,hi:cut,second:a>0},{...curve,lo:cut,second:a<0}]:[curve],
        marks:[{x:0,y:1-a},{x:1,y:1+a}]}};
  }
  if(model==="fsFirstIntegral"){
    const curve={lo:0,hi:1,value:(x:number)=>2*x};
    return {title:"Complementary regions",formula:"f(x)=2x,\\quad 0\\le x\\le1",
      guide:"The density is zero elsewhere. The index counts eighths. Compare the height at the cut with the area on either side.",
      caption:(flag?"Right":"Left")+" of x = "+t,
      hint:"The integral from zero to the cut is the square of the cut. The remaining probability is its complement.",
      report:"Height = "+2*t+". Shaded probability = "+(flag?1-t*t:t*t)+".",
      chart:{x:ticks,y:[0,.5,1,1.5,2],vertical:"f(x)",curves:[curve],
        shades:[flag?{...curve,lo:t}:{...curve,hi:t}],marks:[{x:t,y:2*t,project:true}]}};
  }
  const curve={lo:0,hi:1,value:(x:number)=>3*x*x};
  const start=flag?.5:0,base=1-start**3,end=Math.max(start,t),area=end**3-start**3;
  return {title:"Change the sample space",formula:"f(x)=3x^2,\\quad 0\\le x\\le1",
    guide:"The density is zero elsewhere. The event is X at most the cut. In conditional mode keep only X above 0.5. Both colours together show the retained region.",
    caption:"Cut = "+t+" · keep x > "+start,
    hint:"The first shaded region is the part of the event kept. Divide its area by the whole retained area. Values use up to four decimal places.",
    report:"Event area kept = "+show(area)+". Reference area = "+base+". Probability = "+show(area/base)+".",
    chart:{x:ticks,y:[0,1,2,3],vertical:"f(x)",curves:[curve],
      shades:[{...curve,lo:start,hi:end},{...curve,lo:end,second:true}],
      marks:[{x:t,y:curve.value(t),project:true}]}};
}
function lab(key:FSDensityModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>densityTrial(key,v).report};
}
export const fsDensityLabs:Record<FSDensityModel,Activity>={
  fsNarrowUniform:lab("fsNarrowUniform","Compare height and probability",[["cut index",0,8,1],["Use width 1",0,1,1],["View",0,2,1]],[
    "Slide the cut from left to right.","Read the shaded proportion at the midpoint.","Double the width and compare the new height."
  ]),
  fsTriangleScale:lab("fsTriangleScale","Normalise a triangular model",[["height index",0,8,1],["Reverse the slope",0,1,1],["View",0,2,1]],[
    "Change the endpoint height.","Find the setting that gives total area one.","Reverse the slope and check the total again."
  ]),
  fsPositiveDensity:lab("fsPositiveDensity","Check the sign of a candidate",[["slope index",0,8,1],["Mirror the graph",0,1,1],["View",0,2,1]],[
    "Vary the slope while preserving the integral.","Find the interval of valid slopes.","Mirror the curve and locate any negative region."
  ]),
  fsFirstIntegral:lab("fsFirstIntegral","Measure a curved region",[["cut index",0,8,1],["Shade right tail",0,1,1],["View",0,2,1]],[
    "Set the upper boundary.","Use an antiderivative for the shaded area.","Switch tails and verify that the areas add to one."
  ]),
  fsGivenArea:lab("fsGivenArea","Change the reference area",[["cut index",0,8,1],["Use conditional probability",0,1,1],["View",0,2,1]],[
    "Compare the event with the whole distribution.","Condition on the upper half of the support.","Track the event and the reference region separately."
  ])
};
export const isFSDensityModel=(key:string):key is FSDensityModel=>Object.hasOwn(fsDensityLabs,key);
