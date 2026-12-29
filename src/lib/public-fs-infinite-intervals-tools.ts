import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
export type FSInfiniteModel="fsLimitExp"|"fsPowerSurvival"|"fsMomentLimit"|"fsJoinedTail"|"fsTwoSidedLimit";
const four=[0,1,2,3,4],unit=[0,.25,.5,.75,1];
export function infiniteTrial(model:FSInfiniteModel,values:number[]):GraphTrial{
  const [i,j]=values,t=i/2;
  if(model==="fsLimitExp"){
    const a=j?.5:1,T=Math.exp(-a*t),c={lo:0,hi:4,value:(x:number)=>a*Math.exp(-a*x)};
    return {title:"Approach probability one",formula:"f(x)="+(j?"\\tfrac12 e^{-x/2}":"e^{-x}")+",\\quad x\\ge0",
      caption:"Limit b = "+t+" · rate = "+a,
      guide:"The density vanishes for negative x. The curve continues to the right beyond this window. Increase b in halves.",
      hint:"The shaded area is the integral up to b. Its complement is the exponential tail from b to infinity. Every finite cutoff leaves some probability.",
      report:"Area to b = "+show(1-T)+". Remaining tail = "+show(T)+". Limiting total = 1.",
      chart:{x:four,y:unit,vertical:"f(x)",curves:[c],shades:[{...c,hi:t}],marks:[{x:t,y:c.value(t),project:true}]}};
  }
  if(model==="fsPowerSurvival"){
    const u=1+t,p=j?3:2,total=u**(-p),extra=5**(-p);
    const c={lo:1,hi:5,value:(x:number)=>p/x**(p+1)};
    return {title:"Beyond the visible window",formula:"f(x)=\\frac{"+p+"}{x^"+(p+1)+"},\\quad x\\ge1",
      caption:"Cut = "+u+" · window ends at 5",
      guide:"The density vanishes below one. Only the part of the tail up to 5 is visible. Move the cut in halves and account for the unseen remainder.",
      hint:"The complete tail is the cut raised to the negative power shown by the primitive. Subtract the tail beyond 5 to find the visible area.",
      report:"Visible tail = "+show(total-extra)+". Beyond 5 = "+show(extra)+". Whole tail = "+show(total)+".",
      chart:{x:[1,2,3,4,5],y:[0,1,2,3],vertical:"f(x)",curves:[c],shades:[{...c,lo:u}],marks:[{x:u,y:c.value(u),project:true}]}};
  }
  if(model==="fsMomentLimit"){
    const u=1+i,A=j?2*Math.log(u):3*(1-1/u);
    const c={lo:1,hi:9,value:(x:number)=>j?2/x:3/(x*x)};
    return {title:"Does the moment settle?",formula:"f(x)="+(j?"2/x^3":"3/x^4")+",\\quad x\\ge1",
      caption:"Upper limit b = "+u,
      guide:"Each PDF vanishes below one and integrates to one. The plot shows x² times the PDF. Move the upper limit from 1 to 9 in whole units.",
      hint:j?"The weighted integral is 2 ln b. Its growth slows but there is no finite limit.":"The weighted integral is 3(1 − 1/b). Its gap from three tends to zero.",
      report:"Partial second moment = "+show(A)+". "+(j?"No finite second moment.":"Limit = 3."),
      chart:{x:[1,3,5,7,9],y:[0,1,2,3],vertical:"x²f(x)",curves:[c],shades:[{...c,hi:u}],marks:[{x:u,y:c.value(u),project:true}]}};
  }
  if(model==="fsJoinedTail"){
    const B=Math.min(1,t)/2,R=t<=1?1-B:j?.5/t:.5*Math.exp(1-t);
    const a={lo:0,hi:1,value:()=>.5},b={lo:1,hi:4,value:(x:number)=>j?.5/x**2:.5*Math.exp(1-x)};
    return {title:"A block followed by a tail",formula:"f(x)=\\begin{cases}1/2&0\\le x\\le1\\\\"+(j?"1/(2x^2)":"e^{1-x}/2")+"&x>1\\end{cases}",
      caption:"Cut = "+t+" · join at 1",
      guide:"There is no mass below zero. Each part has total probability one half. Compare how much of each part lies below the moving cut.",
      hint:"Below one use the height times the width. Above one carry the full block forward and integrate the tail from the join.",
      report:"Block kept = "+show(B)+". Tail kept = "+show(1-B-R)+". Remaining = "+show(R)+".",
      chart:{x:four,y:[0,.2,.4,.6],vertical:"f(x)",curves:[a,b],shades:[{...a,hi:Math.min(1,t)},{...b,hi:Math.max(1,t),second:true}],
        marks:[{x:t,y:t<=1?.5:b.value(t),project:true}]}};
  }
  const u=i-4,a=j?2:1,small=.5*Math.exp(-a*Math.abs(u)),F=u<0?small:1-small;
  const f=(x:number)=>a/2*Math.exp(-a*Math.abs(x));
  const l={lo:-4,hi:0,value:f},r={lo:0,hi:4,value:f};
  return {title:"Account for both tails",formula:"f(x)="+(j?"e^{-2|x|}":"\\tfrac12 e^{-|x|}")+",\\quad x\\in\\mathbb R",
    caption:"Cut = "+u+" · rate = "+a,
    guide:"Slide across zero in whole units. The curve extends beyond both edges. The shaded left probability also includes the unseen part below −4.",
    hint:"For a negative cut integrate a rising exponential from minus infinity. For a positive cut subtract the reflected left tail from one.",
    report:"Left probability = "+show(F)+". Reflected left probability = "+show(1-F)+". Below −4 = "+show(.5*Math.exp(-4*a))+".",
    chart:{x:[-4,-2,0,2,4],y:unit,vertical:"f(x)",curves:[l,r],
      shades:[{...l,hi:Math.min(0,u)},{...r,hi:Math.max(0,u),second:true}],marks:[{x:u,y:f(u),project:true}]}};
}
function lab(key:FSInfiniteModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>infiniteTrial(key,v).report};
}
export const fsInfiniteLabs:Record<FSInfiniteModel,Activity>={
  fsLimitExp:lab("fsLimitExp","Grow a finite integral",[["limit index",0,8,1],["Halve the rate",0,1,1],["View",0,2,1]],[
    "Increase the finite upper limit.","Compare the area with the omitted tail.","Change the rate and test whether the total stays one."
  ]),
  fsPowerSurvival:lab("fsPowerSurvival","Compare two power tails",[["cut index",0,8,1],["Use the faster decay",0,1,1],["View",0,2,1]],[
    "Shade a right tail.","Separate the visible area from the part off the graph.","Change the power and compare survival at the same cut."
  ]),
  fsMomentLimit:lab("fsMomentLimit","Test a second moment",[["limit index",0,8,1],["Use the heavier tail",0,1,1],["View",0,2,1]],[
    "Use the second-moment integrand.","Raise the cutoff and check the formula.","Contrast a finite limit with logarithmic growth."
  ]),
  fsJoinedTail:lab("fsJoinedTail","Join a finite block and a tail",[["cut index",0,8,1],["Use a power tail",0,1,1],["View",0,2,1]],[
    "Check the contribution up to one.","Add the area from one to the cut.","Compare two tails of equal total mass."
  ]),
  fsTwoSidedLimit:lab("fsTwoSidedLimit","Split the real line at zero",[["cut index",0,8,1],["Double the decay rate",0,1,1],["View",0,2,1]],[
    "Place the cut on the negative axis.","Move across zero and compare left areas.","Test symmetry after doubling the rate."
  ])
};
export const isFSInfiniteModel=(key:string):key is FSInfiniteModel=>Object.hasOwn(fsInfiniteLabs,key);
