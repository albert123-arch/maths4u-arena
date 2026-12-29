import type {Activity} from "./public-activities";
import {show,type GraphTrial,type Curve} from "./public-fs-graph";
export type FSPiecewiseTransformModel="fsMapBreakpoint"|"fsReflectGap"|"fsSymmetricPreimage"|"fsClippedSquare"|"fsFoldContributions";
const unit=[0,.25,.5,.75,1],four=[0,1,2,3,4];
export function pieceTransformTrial(model:FSPiecewiseTransformModel,values:number[]):GraphTrial{
  const [i,j]=values;
  if(model==="fsMapBreakpoint"){
    const x=i/2-.5,y=2*x+1,P=x<=0?0:x<=1?x/2:x<3?.5+(x-1)/4:1;
    const map=(x:number)=>j?2*x+1:x,point=map(x);
    const line=(a:number,b:number,p:number,q:number):Curve=>({lo:map(a),hi:map(b),value:z=>p+(q-p)*(z-map(a))/(map(b)-map(a))});
    return {title:"Transport all three joins",formula:"Y=2X+1,\\quad F(1)=1/2",
      caption:"Input x = "+x+" · output y = "+y,
      guide:"The input density is one half from 0 to 1 and one quarter from 1 to 3, zero elsewhere. The outer flat pieces show the full CDF rule.",
      hint:"Map 0, 1 and 3. Each output width doubles, so each slope is halved. The cumulative probability at the internal join stays one half.",
      report:"Join on this axis = "+map(1)+". F("+x+") = "+P+". G("+y+") = "+P+".",
      chart:{x:j?[0,1,3,5,7,8]:[-.5,0,1,2,3,3.5],y:unit,vertical:j?"G(y)":"F(x)",horizontal:j?"y":"x",
        curves:[line(-.5,0,0,0),line(0,1,0,.5),line(1,3,.5,1),line(3,3.5,1,1)],
        marks:[...x===1?[]:[{x:map(1),y:.5}],{x:point,y:P,project:true}]}};
  }
  if(model==="fsReflectGap"){
    const y=i/2,A=Math.min(2,y)*.375,B=Math.max(0,y-3)/4,P=A+B;
    const a={lo:0,hi:2,value:()=>.375},b={lo:3,hi:4,value:()=>.25};
    const gaps=[{x:2,y:0,open:true},{x:3,y:0,open:true},{x:2,y:.375},{x:3,y:.25}];
    return {title:"Reflect two separated blocks",formula:"Y=4-X,\\quad 0\\le Y\\le4",
      caption:"Output y = "+y+" · input cut = "+(4-y),
      guide:"The input PDF is 0.25 on [0, 1] and 0.375 on [2, 4], zero elsewhere. The displayed axis is the output. Move the cut in halves.",
      hint:"The right input block comes first on the output axis. The missing interval has a flat CDF but positive accumulated probability.",
      report:"Output gap from 2 to 3. First area = "+A+". Last area = "+B+". G(y) = "+P+".",
      chart:{x:four,y:j?[0,.1,.2,.3,.4]:unit,vertical:j?"g(y)":"G(y)",horizontal:"y",
        curves:j?[a,{lo:2,hi:3,value:()=>0},b]:[{lo:0,hi:2,value:y=>.375*y},{lo:2,hi:3,value:()=>.75},{lo:3,hi:4,value:y=>.75+(y-3)/4}],
        shades:j?[{...a,hi:Math.min(y,2)},{...b,hi:Math.max(3,y),second:true}]:[],
        marks:j?[...gaps.filter(p=>p.open||p.x!==y),{x:y,y:y<=2?.375:y>=3?.25:0,project:true}]:[{x:y,y:P,project:true}]}};
  }
  if(model==="fsSymmetricPreimage"){
    const r=i/4,y=j?r:r*r,c={lo:-2,hi:2,value:()=>.25};
    return {title:"Two input boundaries",formula:j?"Y=|X|,\\quad |X|\\le y":"Y=X^2,\\quad X^2\\le y",
      caption:"Radius = "+r+" · y = "+y,
      guide:"X is uniform from −2 to 2. Change the radius of the input interval in quarters. The two output rules use different cuts for the same interval.",
      hint:"Include both sides of zero. The input interval has length twice its radius. Divide that length by four.",
      report:"Input interval = ["+(-r)+", "+r+"]. Output cut = "+y+". Probability = "+r/2+".",
      chart:{x:[-2,-1,0,1,2],y:[0,.1,.2,.3],vertical:"f(x)",curves:[c],shades:[{...c,lo:-r,hi:0},{...c,lo:0,hi:r,second:true}],
        marks:[...r?[{x:-r,y:.25,project:true}]:[],{x:r,y:.25,project:true}]}};
  }
  if(model==="fsClippedSquare"){
    const r=i/4,lo=-Math.min(1,r),y=r*r,P=(r-lo)/4,c={lo:-1,hi:3,value:()=>.25};
    return {title:"Stop at the short side",formula:"Y=X^2,\\quad -1\\le X\\le3",
      caption:"Radius = "+r+" · y = "+y,
      guide:"X is uniform from −1 to 3. Increase the radius in quarters. The interval cannot include inputs below −1. Switch to the CDF of the square.",
      hint:"Up to radius one both sides grow. After that, only the positive side grows. The change of rule occurs at output one.",
      report:"Input interval = ["+lo+", "+r+"]. G(y) = "+P+". "+(r>1?"Left edge fixed.":"Both sides fit."),
      chart:j?{x:[0,1,3,6,9],y:unit,vertical:"G(y)",horizontal:"y",
        curves:[{lo:0,hi:1,value:y=>Math.sqrt(y)/2},{lo:1,hi:9,value:y=>(1+Math.sqrt(y))/4}],
        marks:[{x:y,y:P,project:true}]}:
        {x:[-1,0,1,2,3],y:[0,.1,.2,.3],vertical:"f(x)",curves:[c],shades:[{...c,lo,hi:0},{...c,lo:0,hi:r,second:true}],
          marks:[...r?[{x:lo,y:.25,project:true}]:[],{x:r,y:.25,project:true}]}};
  }
  const r=i/8,c={lo:-1,hi:1,value:(x:number)=>j?1.5*x*x:(x+1)/2};
  const A=j?r**3/2:r/2-r*r/4,B=j?A:r/2+r*r/4;
  return {title:"Equal widths, different areas",formula:"Y=|X|,\\quad f(x)="+(j?"3x^2/2":"(x+1)/2"),
    caption:"Cut y = "+r+" · radius = "+r,
    guide:"The input support runs from −1 to 1. Move the cut in eighths. The regions have equal width. Test whether their probabilities also agree.",
    hint:"For absolute value the input event runs from minus the cut to plus the cut. Add the two contributions. Doubling one side requires symmetry.",
    report:"Left = "+show(A)+". Right = "+show(B)+". G(y) = "+show(A+B)+".",
    chart:{x:[-1,-.5,0,.5,1],y:[0,.5,1,1.5],vertical:"f(x)",curves:[c],
      shades:[{...c,lo:-r,hi:0},{...c,lo:0,hi:r,second:true}],
      marks:[...r?[{x:-r,y:c.value(-r),project:true}]:[],{x:r,y:c.value(r),project:true}]}};
}
function lab(key:FSPiecewiseTransformModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>pieceTransformTrial(key,v).report};
}
export const fsPiecewiseTransformLabs:Record<FSPiecewiseTransformModel,Activity>={
  fsMapBreakpoint:lab("fsMapBreakpoint","Carry an interior join",[["cut index",0,8,1],["View output CDF",0,1,1],["View",0,2,1]],[
    "Mark each change of input slope.","Locate its image under the increasing rule.","Compare the cumulative heights at matching cuts."
  ]),
  fsReflectGap:lab("fsReflectGap","Reverse the order of two blocks",[["cut index",0,8,1],["View output density",0,1,1],["View",0,2,1]],[
    "Track the transformed gap.","Compare the cumulative levels at its endpoints.","Switch to the density and check each block area."
  ]),
  fsSymmetricPreimage:lab("fsSymmetricPreimage","Find both sides of an event",[["radius index",0,8,1],["Use absolute value",0,1,1],["View",0,2,1]],[
    "Locate both input boundaries.","Shade the full inverse interval.","Keep the interval fixed while changing the output rule."
  ]),
  fsClippedSquare:lab("fsClippedSquare","Clip a square to unequal endpoints",[["radius index",0,12,1],["View output CDF",0,1,1],["View",0,2,1]],[
    "Grow the interval on both sides of zero.","Stop its left edge when the support ends.","Read the new CDF after the change of rule."
  ]),
  fsFoldContributions:lab("fsFoldContributions","Add unequal left and right areas",[["radius index",0,8,1],["Use a symmetric PDF",0,1,1],["View",0,2,1]],[
    "Measure each contribution before folding.","Compare their sum with the requested probability.","Change the input density and test whether doubling works."
  ])
};
export const isFSPiecewiseTransformModel=(key:string):key is FSPiecewiseTransformModel=>Object.hasOwn(fsPiecewiseTransformLabs,key);
