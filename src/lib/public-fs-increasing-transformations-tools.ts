import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
export type FSIncreasingModel="fsIncreasingMap"|"fsStretchCdf"|"fsCubicImage"|"fsRootImage"|"fsLogImage";
const two=[0,.5,1,1.5,2],unit=[0,.25,.5,.75,1];
export function increaseTrial(model:FSIncreasingModel,values:number[]):GraphTrial{
  const [i,j]=values,t=i/4;
  if(model==="fsIncreasingMap"){
    const h=(x:number)=>1+(j?x*x:2*x);
    return {title:"From input to output",formula:"Y="+(j?"X^2+1":"2X+1")+",\\quad 0\\le X\\le2",
      guide:"This graph shows the transformation rule. Move the input in quarters. A horizontal cut on the output axis gives a cutoff on the input axis.",
      caption:"Input = "+t+" · output = "+h(t),
      hint:"The graph rises throughout its support. Move to the left of the marked point to see smaller outputs. The two rules have the same endpoint images.",
      report:"Output interval = [1, 5]. Y ≤ "+h(t)+" means X ≤ "+t+".",
      chart:{x:two,y:[0,1,2,3,4,5],vertical:"h(x)",curves:[{lo:0,hi:2,value:h}],marks:[{x:t,y:h(t),project:true}]}};
  }
  if(model==="fsStretchCdf"){
    const q=2*t+1,p=t*t/4;
    return {title:"Same probability, new scale",formula:j?"G(y)=(y-1)^2/16":"F(x)=x^2/4",
      caption:"x = "+t+" · y = "+q,
      guide:"X ranges from 0 to 2 and Y = 2X + 1. The horizontal axis follows the selected variable. Both charts include the full active branch.",
      hint:"Rewrite Y at most y as X at most (y − 1)/2. Substitution into the input CDF preserves the height at corresponding cuts.",
      report:"F("+t+") = "+p+". G("+q+") = "+p+".",
      chart:{x:j?[1,2,3,4,5]:two,y:unit,vertical:j?"G(y)":"F(x)",horizontal:j?"y":"x",
        curves:[j?{lo:1,hi:5,value:y=>(y-1)**2/16}:{lo:0,hi:2,value:x=>x*x/4}],
        marks:[{x:j?q:t,y:p,project:true}]}};
  }
  if(model==="fsCubicImage"){
    const y=i/8,x=Math.cbrt(y),g=(z:number)=>j?z*z:z;
    return {title:"Undo a cube",formula:"F(x)=x^"+(j?6:3)+",\\quad Y=X^3",
      caption:"y = "+y+" · input = "+show(x),
      guide:"Both variables have support from zero to one. The graph shows the output CDF. Move the output cut in eighths.",
      hint:"Take the cube root of the cut before using the input CDF. Raising that root to the input power simplifies the expression.",
      report:"Inverse cut = "+show(x)+". G(y) = "+g(y)+". Output CDF = "+(j?"y².":"y."),
      chart:{x:unit,y:unit,vertical:"G(y)",horizontal:"y",curves:[{lo:0,hi:1,value:g}],marks:[{x:y,y:g(y),project:true}]}};
  }
  if(model==="fsRootImage"){
    const p=t*t/4,c={lo:0,hi:2,value:(y:number)=>y/2};
    return {title:"Undo a square root",formula:"Y=\\sqrt X,\\quad "+(j?"g(y)=y/2":"G(y)=y^2/4"),
      caption:"y = "+t+" · input cut = "+t*t,
      guide:"X is uniform from 0 to 4. Move the output cut in quarters from 0 to 2. Compare the output cumulative height with the shaded probability.",
      hint:"The input event is X at most y². Differentiate y²/4 on the interior to recover the density.",
      report:"G(y) = "+p+". Area under output density to cut = "+p+".",
      chart:{x:two,y:unit,vertical:j?"g(y)":"G(y)",horizontal:"y",curves:[j?c:{lo:0,hi:2,value:y=>y*y/4}],
        shades:j?[{...c,hi:t}]:[],marks:[{x:t,y:j?t/2:p,project:true}]}};
  }
  const k=Math.expm1(2),c={lo:0,hi:2,value:(y:number)=>Math.exp(y)/k},p=Math.expm1(t)/k;
  return {title:"Invert a logarithm",formula:"Y=\\ln X,\\quad 1\\le X\\le e^2",
    caption:"y = "+t+" · input = "+show(Math.exp(t)),
    guide:"X is uniform on its interval. The output is between 0 and 2. Move the cut in quarters and compare the output CDF with its density.",
    hint:"Use X at most exp(y). Subtract the input lower endpoint and divide by the full width. The derivative of the numerator is exp(y).",
    report:"G(y) = "+show(p)+". Density from inside = "+show(c.value(t))+".",
    chart:{x:two,y:[0,.3,.6,.9,1.2],vertical:j?"g(y)":"G(y)",horizontal:"y",curves:[j?c:{lo:0,hi:2,value:y=>Math.expm1(y)/k}],
      shades:j?[{...c,hi:t}]:[],marks:[{x:t,y:j?c.value(t):p,project:true}]}};
}
function lab(key:FSIncreasingModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>increaseTrial(key,v).report};
}
export const fsIncreasingLabs:Record<FSIncreasingModel,Activity>={
  fsIncreasingMap:lab("fsIncreasingMap","Map a cut on the support",[["input index",0,8,1],["Use a curved rule",0,1,1],["View",0,2,1]],[
    "Record both input endpoints.","Move the cut and read the output.","Change the rule and compare the event directions."
  ]),
  fsStretchCdf:lab("fsStretchCdf","Transport cumulative heights",[["cut index",0,8,1],["Use the output scale",0,1,1],["View",0,2,1]],[
    "Read a level on the input CDF.","Move to the corresponding output coordinate.","Check that area to the left is unchanged."
  ]),
  fsCubicImage:lab("fsCubicImage","Turn a power into a CDF",[["level index",0,8,1],["Use input power six",0,1,1],["View",0,2,1]],[
    "Fix the output cut.","Pass through the inverse cube root.","Change the input distribution and compare output CDFs."
  ]),
  fsRootImage:lab("fsRootImage","Differentiate a square-root transformation",[["cut index",0,8,1],["Show the output PDF",0,1,1],["View",0,2,1]],[
    "Square the proposed output cut.","Read its cumulative probability.","Match that height to the area under the output density."
  ]),
  fsLogImage:lab("fsLogImage","Change to a logarithmic scale",[["cut index",0,8,1],["Show the output PDF",0,1,1],["View",0,2,1]],[
    "Undo the logarithm at a given cut.","Measure the output probability.","Switch to the density and compare its integral."
  ])
};
export const isFSIncreasingModel=(key:string):key is FSIncreasingModel=>Object.hasOwn(fsIncreasingLabs,key);
