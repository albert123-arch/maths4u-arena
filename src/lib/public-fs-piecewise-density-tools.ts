import type {Activity} from "./public-activities";
import {show,type GraphTrial,type Curve} from "./public-fs-graph";
export type FSPiecewiseDensityModel="fsJumpValue"|"fsSplitScale"|"fsTentShape"|"fsGapArea"|"fsSplitEvent";
const unit=[0,.25,.5,.75,1],two=[0,.5,1,1.5,2];
function clip(c:Curve,a:number,b:number){
  const lo=Math.min(c.hi,Math.max(c.lo,a));
  return {...c,lo,hi:Math.max(lo,Math.min(c.hi,b))};
}
export function piecewiseTrial(model:FSPiecewiseDensityModel,values:number[]):GraphTrial{
  const [i,j]=values,t=i/4;
  if(model==="fsJumpValue"){
    const a={lo:0,hi:1,value:()=>.25},b={lo:1,hi:2,value:()=>.75},left=t<1||t===1&&!!j;
    const h=left?.25:.75,area=Math.min(t,1)/4+.75*Math.max(0,t-1);
    return {title:"Does the jump matter?",formula:"f(x)=\\begin{cases}1/4&0\\le x"+(j?"\\le":"<")+"1\\\\3/4&1"+(j?"<":"\\le")+" x\\le2\\end{cases}",
      caption:"Cut = "+t+" · join on "+(j?"left":"right"),
      guide:"The open circle excludes the join. The closed circle includes it. The density is zero elsewhere. Move the cut in quarters.",
      hint:"Each branch contributes its height times the included width. Reassigning a single point changes no area.",
      report:"Height = "+h+". Left area = "+area+". Probability at 1 = 0.",
      chart:{x:two,y:unit,vertical:"f(x)",curves:[a,b],shades:[clip(a,0,t),{...clip(b,0,t),second:true}],
        marks:[{x:1,y:.25,open:!j},{x:1,y:.75,open:!!j},...t===1?[]:[{x:t,y:h,project:true}]]}};
  }
  if(model==="fsSplitScale"){
    const c=i/6,d=j?1.5:1,h=c*d,A=c/2,total=A+h;
    const a={lo:0,hi:1,value:(x:number)=>c*x},b={lo:1,hi:2,value:()=>h};
    return {title:"Triangle and plateau",formula:"f(x)=\\begin{cases}cx&0\\le x<1\\\\"+(j?"3c/2":"c")+"&1\\le x\\le2\\end{cases}",
      caption:"c = "+i+"/6 · plateau = "+show(h),
      guide:"The candidate vanishes elsewhere. Change c in sixths. The plateau has width one. Values are shown to at most four decimal places.",
      hint:"Add half the height of the triangle and the full height of the rectangle. The two heights need not match.",
      report:"Triangle = "+show(A)+". Plateau = "+show(h)+". Total = "+show(total)+". "+(Math.abs(total-1)<1e-8?"Valid density.":"Adjust the scale."),
      chart:{x:two,y:two,vertical:"f(x)",curves:[a,b],shades:[a,{...b,second:true}],
        marks:[...j&&i?[{x:1,y:c,open:true}]:[],{x:1,y:h}]}};
  }
  if(model==="fsTentShape"){
    const u=i/2,p=j?3:1;
    const a={lo:0,hi:p,value:(x:number)=>x/(2*p)},b={lo:p,hi:4,value:(x:number)=>(4-x)/(2*(4-p))};
    const A=u<=p?u*u/(4*p):1-(4-u)**2/(4*(4-p));
    return {title:"One peak, two slopes",formula:"(0,0),\\quad ("+p+",1/2),\\quad (4,0)",
      caption:"Peak at "+p+" · cut = "+u,
      guide:"The segments join the three points. The density vanishes elsewhere. Move the cut in halves. The peak can move while the area stays one.",
      hint:"Use rise over run on each side. Compute a small triangle on the left or subtract the right triangle from one.",
      report:"Slopes = "+show(1/(2*p))+" and "+show(-1/(2*(4-p)))+". Area to cut = "+show(A)+".",
      chart:{x:[0,1,2,3,4],y:[0,.1,.2,.3,.4,.5,.6],vertical:"f(x)",curves:[a,b],shades:[clip(a,0,u),{...clip(b,0,u),second:true}],
        marks:[...u===p?[]:[{x:p,y:.5}],{x:u,y:(u<=p?a:b).value(u),project:true}]}};
  }
  if(model==="fsGapArea"){
    const u=i/2-.5,h=j?2/3:1/3;
    const a={lo:0,hi:1,value:()=>h},b={lo:2,hi:3,value:()=>1-h},zero=()=>0;
    const A=h*Math.max(0,Math.min(1,u)),B=(1-h)*Math.max(0,Math.min(1,u-2));
    const y=u>=0&&u<=1?h:u>=2&&u<=3?1-h:0;
    return {title:"An interval with no mass",formula:"f(x)=\\begin{cases}"+(j?"2/3":"1/3")+"&0\\le x\\le1\\\\"+(j?"1/3":"2/3")+"&2\\le x\\le3\\end{cases}",
      caption:"Cut = "+u+" · gap from 1 to 2",
      guide:"The density is zero outside the two blocks. Slide the cut from −0.5 to 3.5 in halves. Only the coloured parts contribute.",
      hint:"Intersect each block with the region to the left of the cut. A wider event need not have a larger probability.",
      report:"First area = "+show(A)+". Second area = "+show(B)+". Total = "+show(A+B)+".",
      chart:{x:[-.5,0,1,2,3,3.5],y:unit,vertical:"f(x)",curves:[{lo:-.5,hi:0,value:zero},a,{lo:1,hi:2,value:zero},b,{lo:3,hi:3.5,value:zero}],
        shades:[clip(a,0,u),{...clip(b,0,u),second:true}],marks:[...[0,1,2,3].flatMap(x=>[{x,y:0,open:true},...x===u?[]:[{x,y:x<2?h:1-h}]]),{x:u,y,project:true}]}};
  }
  const a={lo:0,hi:1,value:(x:number)=>x},b={lo:1,hi:2,value:(x:number)=>2-x};
  const k=j?.5:0,u=Math.max(k,t),D=1-k*k/2,N=(u<=1?u*u/2:1-(2-u)**2/2)-k*k/2;
  return {title:"One event within another",formula:"f(x)=\\begin{cases}x&0\\le x\\le1\\\\2-x&1<x\\le2\\end{cases}",
    caption:"Cut = "+t+" · keep x > "+k,
    guide:"The density vanishes elsewhere. The event is X below the cut. The second colour completes the reference area. Move the cut in quarters.",
    hint:"To find the conditional probability, divide the overlap by the area of the retained region, even if the overlap spans both slopes.",
    report:"Overlap = "+show(N)+". Reference = "+D+". Probability = "+show(N/D)+".",
    chart:{x:two,y:unit,vertical:"f(x)",curves:[a,b],
      shades:[clip(a,k,u),clip(b,k,u),{...clip(a,u,2),second:true},{...clip(b,u,2),second:true}],
      marks:[{x:t,y:Math.min(t,2-t),project:true}]}};
}
function lab(key:FSPiecewiseDensityModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>piecewiseTrial(key,v).report};
}
export const fsPiecewiseDensityLabs:Record<FSPiecewiseDensityModel,Activity>={
  fsJumpValue:lab("fsJumpValue","Move a breakpoint value",[["cut index",0,8,1],["Assign join to left",0,1,1],["View",0,2,1]],[
    "Read the density near the jump.","Decide which segment contains the join.","Reassign the join and compare areas."
  ]),
  fsSplitScale:lab("fsSplitScale","Balance two contributions",[["scale index",0,8,1],["Raise the plateau",0,1,1],["View",0,2,1]],[
    "Scale both branches together.","Find the scale that gives area one.","Vary the plateau and normalise again."
  ]),
  fsTentShape:lab("fsTentShape","Recover two linear branches",[["cut index",0,8,1],["Move peak to 3",0,1,1],["View",0,2,1]],[
    "Read the coordinates of the peak.","Use each slope to reconstruct the density.","Move the peak and test the new areas."
  ]),
  fsGapArea:lab("fsGapArea","Cross an empty interval",[["cut index",0,8,1],["Swap the heights",0,1,1],["View",0,2,1]],[
    "Place the cut inside the gap.","Track the accumulated probability as the cut moves.","Swap the heights and measure the change."
  ]),
  fsSplitEvent:lab("fsSplitEvent","Restrict a two-sided density",[["cut index",0,8,1],["Keep only x above 0.5",0,1,1],["View",0,2,1]],[
    "Shade an interval reaching across the peak.","Restrict the reference interval.","Compare the joint area with the conditional probability."
  ])
};
export const isFSPiecewiseDensityModel=(key:string):key is FSPiecewiseDensityModel=>Object.hasOwn(fsPiecewiseDensityLabs,key);
