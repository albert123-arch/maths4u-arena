import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
import {barKey} from "./public-fs-chi";
import {combine} from "./public-fs-classes";
export type FSChiContinuousModel="fsWidthCounts"|"fsSlopeCounts"|"fsOpenCurve"|"fsPoolDensity"|"fsCompareDensity";
const unit=[0,.25,.5,.75,1];
export function continuousTrial(model:FSChiContinuousModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsWidthCounts"){
    const a=i,b=i+1+j,curve={lo:0,hi:10,value:()=>.1};
    return {title:"Width becomes probability",formula:"E=120\\frac{b-a}{10}",
      caption:"Interval · "+a+" to "+b,
      guide:"A point is selected uniformly from 0 to 10 on each of 120 independent trials. Move the shaded interval, then change its width.",
      hint:"A constant height makes the area proportional to the class width. Including a single endpoint does not change the area.",
      report:"Area = "+show((b-a)/10)+". Expected count = "+12*(b-a)+".",
      chart:{x:[0,2,4,6,8,10],y:[0,.05,.1,.15],vertical:"f(x)",curves:[curve],
        shades:[{...curve,lo:a,hi:b}],marks:[a,b].map(x=>({x,y:.1,project:true}))}};
  }
  if(model==="fsSlopeCounts"){
    const a=i/10,b=(i+1+j)/10,curve={lo:0,hi:1,value:(x:number)=>2*x};
    return {title:"A rising density",formula:"E=100\\int_a^b2x\\,dx",
      caption:"Interval · "+a+" to "+b,
      guide:"A sample of 100 readings comes from a proposed density of twice x on the unit interval. Move the shaded band towards one.",
      hint:"The area equals the width times the average of the two endpoint heights for this straight line. Its antiderivative is x squared.",
      report:"Area = "+show(b*b-a*a)+". Expected count = "+show(100*(b*b-a*a))+".",
      chart:{x:unit,y:[0,.5,1,1.5,2],vertical:"f(x)",curves:[curve],
        shades:[{...curve,lo:a,hi:b}],marks:[a,b].map(x=>({x,y:2*x,project:true}))}};
  }
  if(model==="fsOpenCurve"){
    const value=(x:number)=>1-2**(-x),p=j?1-value(i):value(i+1)-value(i);
    return {title:"A cumulative waiting time",formula:"F(x)=1-2^{-x}\\quad (x\\ge0)",
      caption:j?"From "+i+" onwards":"From "+i+" to "+(i+1),
      guide:"For 160 independent waits read the height at the lower boundary. The second point is the next height or the limiting height of one for an open tail. The dashed horizontal line is the limit.",
      hint:"Use a difference in heights on a cumulative graph. In tail mode the upper mark represents the limit as time increases without bound.",
      report:"Probability = "+show(p,6)+". Expected count = "+show(160*p)+".",
      chart:{x:[0,2,4,6,8,10],y:unit,vertical:"F(x)",curves:[{lo:0,hi:10,value},{lo:0,hi:10,value:()=>1,second:true}],
        marks:[{x:i,y:value(i),project:true},{x:j?i:i+1,y:j?1:value(i+1),second:true,open:!!j,project:!j}]}};
  }
  if(model==="fsPoolDensity"){
    const a=combine([29+i,19-i,10,6],[28,20,12,4],j?[1,1,2]:[1,1,1,1],j?["0–1","1–2","2–4"]:["0–1","1–2","2–3","3–4"]);
    return {title:"The thin end of a density",formula:"f(x)=(4-x)/8\\quad(0\\le x\\le4)",
      caption:"64 values · first count = "+(29+i),
      guide:"Test the specified density at 5%. Use consecutive unit intervals across the support. The last class includes 4. Move observations between the first two groups. "+barKey,
      hint:"Integrate before grouping. The last triangle has area one sixteenth, giving an expectation of four. Merge it with its neighbour in both rows.",
      report:"Final classes = "+a.e.length+". "+a.result,...a.plot};
  }
  const a=combine([5+i,15,25,35-i],j?[20,20,20,20]:[5,15,25,35],[1,1,1,1],["0–1","1–2","2–3","3–4"]);
  return {title:"Two proposed densities",formula:j?"f(x)=1/4":"f(x)=x/8",
    caption:"80 values · shift "+i+" from last to first",
    guide:"Each proposed density is zero outside 0 to 4. Four unit intervals cover the support. Compare two separate 5% tests on the same observations. "+barKey,
    hint:"The rising density gives larger areas on the right. A uniform density gives equal areas. Specify the model for a formal test before seeing the observations.",
    report:(j?"Uniform. ":"Rising. ")+a.result,...a.plot};
}
function lab(key:FSChiContinuousModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>continuousTrial(key,v).report};
}
export const fsChiContinuousLabs:Record<FSChiContinuousModel,Activity>={
  fsWidthCounts:lab("fsWidthCounts","Unequal intervals on a uniform scale",[["left endpoint",0,8,1],["Use width two",0,1,1],["View",0,2,1]],[
    "Measure the shaded width.","Compare two locations.","Multiply its probability by 120."
  ]),
  fsSlopeCounts:lab("fsSlopeCounts","Read the mass under a slope",[["position index",0,8,1],["Use two tenths",0,1,1],["View",0,2,1]],[
    "Compare equal widths at two positions.","Find the shaded area.","Scale up to 100 observations."
  ]),
  fsOpenCurve:lab("fsOpenCurve","Read a tail from the cumulative curve",[["boundary",0,8,1],["Include the full upper tail",0,1,1],["View",0,2,1]],[
    "Find the two marked cumulative probabilities.","Subtract to find the interval probability.","Switch to the complement for the last class."
  ]),
  fsPoolDensity:lab("fsPoolDensity","Test a decreasing density",[["lower transfer",0,8,1],["Join the last intervals",0,1,1],["View",0,2,1]],[
    "Find the small expected tail.","Rebuild the count table.","Compare the statistic with the final row."
  ]),
  fsCompareDensity:lab("fsCompareDensity","Which shape predicts the counts?",[["inward shift",0,8,1],["Test a uniform law",0,1,1],["View",0,2,1]],[
    "Check both proposed densities.","Hold the observed row fixed.","Explain what each 5% decision tests."
  ])
};
export const isFSChiContinuousModel=(key:string):key is FSChiContinuousModel=>Object.hasOwn(fsChiContinuousLabs,key);
