import type {Activity} from "./public-activities";
import {show,type GraphTrial} from "./public-fs-graph";
export type FSCumulativeModel="fsAreaOrdinate"|"fsCarryJoin"|"fsCdfTangent"|"fsCdfGap"|"fsCdfJoinTest";
const unit=[0,.25,.5,.75,1],four=[0,1,2,3,4];
export function cdfTrial(model:FSCumulativeModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsAreaOrdinate"){
    const t=i/2-1,u=Math.min(2,Math.max(t,0)),A=u*u/4;
    const pdf={lo:0,hi:2,value:(x:number)=>x/2};
    const zero={lo:-1,hi:0,value:()=>0};
    return {title:"From area to height",formula:j?"F(x)=x^2/4,\\quad 0\\le x\\le2":"f(x)=x/2,\\quad 0\\le x\\le2",
      caption:"Cut = "+t+" · "+(j?"cumulative":"density"),
      guide:j?"Read the ordinate at the cut. The graph is horizontal at zero before the support and one after it.":"The density is zero elsewhere. Move the cut in halves from −1 to 3. Switch graphs at the same position.",
      hint:"Integrate t/2 from zero to the cut inside the support. Beyond 2 all the probability has already accumulated.",
      report:"Area to cut = "+A+". Cumulative height = "+A+". Right tail = "+(1-A)+".",
      chart:{x:[-1,0,1,2,3],y:unit,vertical:j?"F(x)":"f(x)",
        curves:[zero,j?{lo:0,hi:2,value:x=>x*x/4}:pdf,{lo:2,hi:3,value:()=>j}],
        shades:j?[]:[{...pdf,hi:u}],marks:[...j?[]:[{x:2,y:0,open:true}],{x:t,y:j?A:t>2?0:u/2,project:true}]}};
  }
  if(model==="fsCarryJoin"){
    const t=i/2,a=j?.25:.5,b=(1-a)/2,y=t<=1?a*t:a+b*(Math.min(t,3)-1);
    return {title:"Keep the area at the join",formula:"F(x)="+a+"+"+b+"(x-1),\\quad 1<x<3",
      guide:"The density is constant on each of two intervals, from 0 to 1 and from 1 to 3, and zero elsewhere. Move in halves. Read the two slopes.",
      caption:"x = "+t+" · F(1) = "+a,
      hint:"The CDF is continuous. A change of density is a change of slope. The second interval has width two and must supply the missing probability.",
      report:"First slope = "+a+". Second slope = "+b+". F("+t+") = "+y+".",
      chart:{x:four,y:unit,vertical:"F(x)",curves:[{lo:0,hi:1,value:x=>a*x},{lo:1,hi:3,value:x=>a+b*(x-1)},{lo:3,hi:4,value:()=>1}],
        marks:[...t===1?[]:[{x:1,y:a}],{x:t,y,project:true}]}};
  }
  if(model==="fsCdfTangent"){
    const t=i/8,F=(x:number)=>j?1-(1-x)**3:x**3,y=F(t),d=3*(j?1-t:t)**2;
    const line=(x:number)=>y+d*(x-t);
    const lo=Math.max(0,t-.25,d?t-y/d:0),hi=Math.min(1,t+.25,d?t+(1-y)/d:1);
    return {title:"Slope versus height",formula:"F(x)="+(j?"1-(1-x)^3":"x^3")+",\\quad 0\\le x\\le1",
      caption:"x = "+t+" · "+(j?"falling":"rising")+" density",
      guide:"Move in eighths. The straight segment is tangent to the CDF. At an endpoint use the slope from inside the support.",
      hint:"Differentiate on the open interval. A steep slope can exceed one. The height of a CDF cannot exceed one.",
      report:"Cumulative height = "+show(y)+". Slope from the support = "+show(d)+".",
      chart:{x:unit,y:unit,vertical:"F(x)",curves:[{lo:0,hi:1,value:F},{lo,hi,value:line,second:true}],marks:[{x:t,y,project:true}]}};
  }
  if(model==="fsCdfGap"){
    const t=i/2,a=j?.75:.25,d=(1-a)/2,F=t<=1?a*t:t<=2?a:a+d*(t-2);
    return {title:"A flat cumulative interval",formula:"F(x)="+a+",\\quad 1\\le x\\le2",
      caption:"x = "+t+" · plateau = "+a,
      guide:"The support consists of two blocks, from 0 to 1 and from 2 to 4. Slide in halves. Compare a change in the plateau height with its slope.",
      hint:"The increase in F over an interval is its probability. A positive constant can have derivative zero.",
      report:"F("+t+") = "+F+". Probability from 1 to 2 = 0. Last slope = "+d+".",
      chart:{x:four,y:unit,vertical:"F(x)",curves:[{lo:0,hi:1,value:x=>a*x},{lo:1,hi:2,value:()=>a,second:true},{lo:2,hi:4,value:x=>a+d*(x-2)}],
        marks:[{x:t,y:F,project:true}]}};
  }
  const b=i/8,diff=b-.5;
  return {title:"A continuity test",formula:"F(x)=\\begin{cases}x^2/2&0\\le x<1\\\\b+(1-b)(x-1)"+(j?"^2":"")+"&1\\le x\\le2\\end{cases}",
    caption:"b = "+b+" · left limit = 0.5",
    guide:"The candidate starts at zero and ends at one. Only a continuous distribution with a density is allowed. Adjust b in eighths.",
    hint:"The filled point at 1 must meet the limit from the left. A positive jump would put probability at a single point. A downward step would lose probability.",
    report:"Change at join = "+diff+". "+(diff>0?"Point mass at 1.":diff<0?"Downward step.":"Continuous CDF for a density."),
    chart:{x:[0,.5,1,1.5,2],y:unit,vertical:"F(x)",curves:[{lo:0,hi:1,value:x=>x*x/2},{lo:1,hi:2,value:x=>b+(1-b)*(x-1)**(j?2:1)}],
      marks:[...diff?[{x:1,y:.5,open:true}]:[],{x:1,y:b,project:true}]}};
}
function lab(key:FSCumulativeModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>cdfTrial(key,v).report};
}
export const fsCumulativeLabs:Record<FSCumulativeModel,Activity>={
  fsAreaOrdinate:lab("fsAreaOrdinate","Connect area to cumulative height",[["cut index",0,8,1],["Show the CDF",0,1,1],["View",0,2,1]],[
    "Trace the shaded area up to the cut.","Switch to the cumulative graph.","Check both ends and move beyond the support."
  ]),
  fsCarryJoin:lab("fsCarryJoin","Carry the first area forward",[["position index",0,8,1],["Reduce the first density",0,1,1],["View",0,2,1]],[
    "Read the CDF at the join.","Extend the graph from that height.","Reduce the first slope and compare both sides."
  ]),
  fsCdfTangent:lab("fsCdfTangent","Recover a density from the tangent",[["position index",0,8,1],["Reflect the density",0,1,1],["View",0,2,1]],[
    "Mark the cumulative height at a point.","Read the tangent slope at the same point.","Compare a rising density with a falling density."
  ]),
  fsCdfGap:lab("fsCdfGap","Find where probability stops growing",[["cut index",0,8,1],["Move mass to the left",0,1,1],["View",0,2,1]],[
    "Move across the horizontal segment.","Compare the density and the CDF inside the gap.","Redistribute the mass while keeping the gap."
  ]),
  fsCdfJoinTest:lab("fsCdfJoinTest","Remove a jump between formulas",[["join index",0,8,1],["Curve the second branch",0,1,1],["View",0,2,1]],[
    "Compare the open and filled markers.","Make the two pieces meet at the join.","Test whether a different second slope is allowed."
  ])
};
export const isFSCumulativeModel=(key:string):key is FSCumulativeModel=>Object.hasOwn(fsCumulativeLabs,key);
