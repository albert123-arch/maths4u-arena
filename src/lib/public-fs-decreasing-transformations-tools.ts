import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
export type FSDecreasingModel="fsLowerFromUpper"|"fsFallingLine"|"fsReciprocalCut"|"fsReverseQuartiles"|"fsDecayImage";
const unit=[0,.25,.5,.75,1],two=[0,.5,1,1.5,2];
export function decreaseTrial(model:FSDecreasingModel,values:number[]):GraphTrial{
  const [i,j]=values,t=i/8;
  if(model==="fsLowerFromUpper"){
    const x=2*t,y=5-2*x,p=j?1-t:1-t*t;
    const c={lo:0,hi:2,value:(x:number)=>j?.5:x/2};
    return {title:"A lower output event",formula:"Y=5-2X,\\quad f(x)="+(j?"1/2":"x/2"),
      caption:"Y ≤ "+y+" · X ≥ "+x,
      guide:"X has support from 0 to 2. Move the input threshold in quarters. The shaded right tail is the probability of a low output.",
      hint:"Dividing by a negative number reverses the inequality. Switching the input PDF changes the area while the two matching cutoffs remain fixed.",
      report:"Input cut = "+x+". Output cut = "+y+". Shaded probability = "+p+".",
      chart:{x:two,y:unit,vertical:"f(x)",curves:[c],shades:[{...c,lo:x}],marks:[{x,y:c.value(x),project:true}]}};
  }
  if(model==="fsFallingLine"){
    const y=1+4*t,x=(5-y)/2,p=1-x*x/4;
    const c={lo:1,hi:5,value:(z:number)=>(5-z)/8};
    return {title:"A rising CDF from a reversal",formula:j?"g(y)=(5-y)/8":"G(y)=1-(5-y)^2/16",
      caption:"Output y = "+y+" · input x = "+x,
      guide:"Y = 5 − 2X. The input CDF is x²/4 on the interval from 0 to 2. Move the output cut in halves and check the lower area on the new scale.",
      hint:"Subtract the cumulative input level at (5 − y)/2 from one. The negative derivative of the inverse cancels the minus sign.",
      report:"Input upper area = "+p+". G(y) = "+p+". Density from inside = "+c.value(y)+".",
      chart:{x:[1,2,3,4,5],y:unit,vertical:j?"g(y)":"G(y)",horizontal:"y",
        curves:[j?c:{lo:1,hi:5,value:z=>1-(5-z)**2/16}],shades:j?[{...c,hi:y}]:[],marks:[{x:y,y:j?c.value(y):p,project:true}]}};
  }
  if(model==="fsReciprocalCut"){
    const y=1+3*t,x=4/y,p=(4-x)/3,c={lo:1,hi:4,value:(z:number)=>4/(3*z*z)};
    return {title:"Reciprocals on a positive range",formula:"Y=4/X,\\quad 1\\le X\\le4",
      caption:"y = "+y+" · input cut = "+show(x),
      guide:"X is uniform from 1 to 4. Each step is one eighth of the output width. Compare the output CDF with the area obtained from its PDF.",
      hint:"Both the cut and the input are positive. The event 4/X at most y requires X at least 4/y. Divide the retained input length by three.",
      report:"G(y) = "+show(p)+". Density from inside = "+show(c.value(y))+".",
      chart:{x:[1,2,3,4],y:[0,.5,1,1.5],vertical:j?"g(y)":"G(y)",horizontal:"y",
        curves:[j?c:{lo:1,hi:4,value:z=>(4-4/z)/3}],shades:j?[{...c,hi:y}]:[],marks:[{x:y,y:j?c.value(y):p,project:true}]}};
  }
  if(model==="fsReverseQuartiles"){
    const x=4*Math.sqrt(1-t),y=8-2*x;
    return {title:"Reverse the percentile",formula:"Y=8-2X,\\quad F(x)=x^2/16",
      caption:"Output level = "+t+" · input = "+(1-t),
      guide:"The input support is from 0 to 4. Adjust the output probability level in eighths. The end settings indicate the support boundaries.",
      hint:"The area below the output cut equals the area above its corresponding input. Look for level one minus the chosen probability on the input CDF.",
      report:"Input cut = "+show(x)+". Output cut = "+show(y)+". Input level = "+(1-t)+".",
      chart:{x:j?[0,1,2,3,4]:[0,2,4,6,8],y:unit,vertical:j?"F(x)":"G(y)",horizontal:j?"x":"y",
        curves:[j?{lo:0,hi:4,value:x=>x*x/16}:{lo:0,hi:8,value:y=>1-(8-y)**2/64}],
        marks:[{x:j?x:y,y:j?1-t:t,project:true}]}};
  }
  const a=1+j,p=t**a;
  return {title:"From a delay to a score",formula:"Y=e^{-X},\\quad \\mathrm P(X>x)=e^{-"+(j?"2":"")+"x}",
    caption:"Score cut = "+t+" · rate = "+a,
    guide:"The input time is non-negative. The graph is the score CDF. Move the cut in eighths. The score approaches zero for very long delays.",
    hint:"For a positive cut at most one, use the delay above minus the natural logarithm of that cut. At zero use a limit instead of taking a logarithm.",
    report:(t?"Time cut = "+show(-Math.log(t))+".":"No finite delay reaches zero.")+" G(y) = "+p+".",
    chart:{x:unit,y:unit,vertical:"G(y)",horizontal:"y",curves:[{lo:0,hi:1,value:y=>y**a}],marks:[{x:t,y:p,project:true}]}};
}
function lab(key:FSDecreasingModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>decreaseTrial(key,v).report};
}
export const fsDecreasingLabs:Record<FSDecreasingModel,Activity>={
  fsLowerFromUpper:lab("fsLowerFromUpper","Invert a decreasing event",[["cut index",0,8,1],["Use a uniform input",0,1,1],["View",0,2,1]],[
    "Find the cutoff on the input scale.","Observe the shaded upper area.","Keep the rule but change the input probabilities."
  ]),
  fsFallingLine:lab("fsFallingLine","Differentiate a complementary CDF",[["output index",0,8,1],["Show the density",0,1,1],["View",0,2,1]],[
    "Move from the smallest output to the largest.","Compare the height with the input tail.","Check the same probability as a shaded output area."
  ]),
  fsReciprocalCut:lab("fsReciprocalCut","Invert a positive reciprocal",[["output index",0,8,1],["Show the density",0,1,1],["View",0,2,1]],[
    "Use a positive output cutoff.","Find its reciprocal input threshold.","Compare the CDF with the new density and its integral."
  ]),
  fsReverseQuartiles:lab("fsReverseQuartiles","Exchange two percentile levels",[["level index",0,8,1],["Show the input CDF",0,1,1],["View",0,2,1]],[
    "Choose a lower output percentile.","Read the matching upper input percentile.","Check the reversed pair on the original graph."
  ]),
  fsDecayImage:lab("fsDecayImage","Map an unbounded delay into a score",[["score index",0,8,1],["Double the input rate",0,1,1],["View",0,2,1]],[
    "Start at a positive score.","Find the input time beyond which the score is smaller.","Move to zero and examine the limiting event."
  ])
};
export const isFSDecreasingModel=(key:string):key is FSDecreasingModel=>Object.hasOwn(fsDecreasingLabs,key);
