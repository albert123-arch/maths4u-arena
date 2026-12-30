import type {Activity} from "./public-activities";
import {angleText,bearing,cartesian,fmt,pair,pi,polarPlot,tidy,trace,type XY} from "./public-fp1-polar";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP1PolarExtremaModel="fp1PolarDistance"|"fp1PolarBoundary"|"fp1PolarCusp"|"fp1PolarSlope"|"fp1PolarPeak";
function segment([x,y]:XY,u:number,v:number,half=1.25){
  const factor=half/Math.hypot(u,v);
  return [-factor,factor].map((s):XY=>[x+s*u,y+s*v]);
}
function describe(u:number,v:number){
  return !tidy(u)?"Vertical":!tidy(v)?"Horizontal":"Slope ≈ "+fmt(v/u);
}
export function polarExtremaTrial(model:FP1PolarExtremaModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1PolarDistance"){
    const t=i*pi/6,f=(a:number)=>3+(j?-2:2)*Math.sin(a),p=cartesian(f(t),t);
    return {title:"Three different measurements",formula:"r=3"+(j?"-":"+")+"2\\sin\\theta",
      caption:"r ≈ "+fmt(f(t))+" · y ≈ "+fmt(p[1]),
      guide:"The solid radius measures distance from O. The vertical dashes measure distance from the horizontal axis. Each step changes the angle by π/6.",
      hint:"Below the axis y is negative, while a distance cannot be negative. To find the greatest perpendicular distance compare both extremes of y in magnitude.",
      bridge:"d=\\lvert y\\rvert=\\lvert r\\sin\\theta\\rvert",
      report:"Height = "+fmt(p[1])+". Distance to x-axis = "+fmt(Math.abs(p[1]))+". Radius = "+fmt(f(t))+".",
      panel:polarPlot(p,t,{tracks:[trace(f)],guides:[[p,[p[0],0]]]}),
      table:valuesTable("Compare the radius and height",["Angle","r","y"],[-3,-1,0,1,3].map(v=>{
        const a=v*pi/6;return [angleText(v,6),fmt(f(a)),fmt(f(a)*Math.sin(a))];
      }))};
  }
  if(model==="fp1PolarBoundary"){
    const hi=j?pi/6:pi/2,t=i*hi/6,f=(a:number)=>4*Math.cos(a),at=(a:number)=>cartesian(f(a),a);
    const p=at(t),peak=at(j?hi:pi/4);
    return {title:"Is the best point an endpoint?",formula:"r=4\\cos\\theta,\\quad 0\\le\\theta\\le"+(j?"\\pi/6":"\\pi/2"),
      caption:"θ = "+angleText(i,j?36:12)+" · y ≈ "+fmt(p[1]),
      guide:"The solid arc is the allowed part. The horizontal dashes give its greatest height. Compare the two ends with any interior stationary point.",
      hint:"The full arc reaches its highest point at π/4. On the shorter arc the height is still increasing at the last angle, so its maximum occurs at the endpoint.",
      bridge:"y=2\\sin(2\\theta),\\quad y'=4\\cos(2\\theta)",
      report:"Highest point ≈ "+pair(peak)+". "+(j?"Endpoint maximum.":"Interior maximum."),
      panel:polarPlot(p,bearing(p),{tracks:[trace(f,0,hi)],secondary:[[[-1,peak[1]],[5,peak[1]]]],marks:[peak]}),
      table:valuesTable("Height and derivative by step",["Step","y","dy/dθ"],[0,2,3,4,6].map(h=>{
        const a=h*hi/6;return [String(h),fmt(at(a)[1]),fmt(4*Math.cos(2*a))];
      }))};
  }
  if(model==="fp1PolarCusp"){
    const t=i*pi/12,s=j?-1:1,f=(a:number)=>2*(1+s*Math.cos(a)),p=cartesian(f(t),t);
    const dx=(a:number)=>-2*(Math.sin(a)+s*Math.sin(2*a)),dy=(a:number)=>2*(Math.cos(a)+s*Math.cos(2*a));
    const cusp=i===(j?0:12);
    return {title:"The tangent at a limiting point",formula:"r=2(1"+(j?"-":"+")+"\\cos\\theta)",
      caption:"θ = "+angleText(i)+" · y ≈ "+fmt(p[1]),
      guide:"Move along the upper half of the cardioid. The dashed segment follows the tangent. At the pole both derivatives vanish. Use the limiting line there.",
      hint:"At a positive radius compare the derivatives of the projections. At the cusp follow a chord from O. Its slope is the tangent of the angle and tends to zero.",
      bridge:"x'=r'\\cos\\theta-r\\sin\\theta,\\quad y'=r'\\sin\\theta+r\\cos\\theta",
      report:cusp?"Cusp. Both derivatives vanish. Limiting tangent y = 0.":describe(dx(t),dy(t))+". Position ≈ "+pair(p)+".",
      panel:polarPlot(p,bearing(p),{tracks:[trace(f,0,pi)],secondary:[cusp?segment(p,1,0):segment(p,dx(t),dy(t))]}),
      table:valuesTable("Derivatives with respect to the angle",["Angle","dx/dθ","dy/dθ"],[0,4,6,8,12].map(v=>[angleText(v),fmt(dx(v*pi/12)),fmt(dy(v*pi/12))]))};
  }
  if(model==="fp1PolarSlope"){
    const t=i*pi/8,f=(a:number)=>4*Math.sin(a),p=cartesian(f(t),t);
    const vector=(a:number):XY=>j?[-Math.sin(2*a),Math.cos(2*a)]:[Math.cos(2*a),Math.sin(2*a)];
    const [u,v]=vector(t);
    return {title:"Inspect a line through the point",formula:"r=4\\sin\\theta,\\quad 0\\le\\theta\\le\\pi",
      caption:"θ = "+angleText(i,8)+" · "+(j?"normal":"tangent"),
      guide:"The dashed segment passes through the moving point. Switch from the tangent to its perpendicular. The orange dot marks the centre of the circle.",
      hint:"Use the derivative pair as a tangent direction. Rotating it by a right angle gives a normal direction, even when a slope is unavailable.",
      bridge:j?"\\mathbf n=(-\\sin2\\theta,\\cos2\\theta)":"(x',y')=4(\\cos2\\theta,\\sin2\\theta)",
      report:(j?"Normal. ":"Tangent. ")+describe(u,v)+". Point ≈ "+pair(p)+".",
      panel:polarPlot(p,bearing(p),{tracks:[trace(f,0,pi)],secondary:[j?[[0,2],[1.6*p[0],2+1.6*(p[1]-2)]]:segment(p,u,v,1.8)],marks:[[0,2]]}),
      table:valuesTable("Components of a unit direction vector",["Angle","Δx","Δy"],[0,1,2,3,4].map(h=>{
        const [a,b]=vector(h*pi/8);return [angleText(h,8),fmt(a),fmt(b)];
      }))};
  }
  const a=Math.asin(1/Math.sqrt(3)),ts=[0,pi/6,a,pi/4,pi/2-a,pi/3,pi/2],t=ts[i],f=(v:number)=>4*Math.sin(2*v);
  const at=(v:number)=>cartesian(f(v),v),p=at(t),best=at(ts[j?2:4]),q:XY=j?[0,p[1]]:[p[0],0];
  return {title:"Three candidates on a petal",formula:"r=4\\sin(2\\theta),\\quad 0\\le\\theta\\le\\pi/2",
    caption:"θ ≈ "+fmt(t)+" · "+(j?"x":"y")+" ≈ "+fmt(p[j?0:1]),
    guide:"The samples include the exact turning angles and are not equally spaced. The orange dot marks the greatest selected projection. Compare it with the tip at sample three.",
    hint:"The largest radius is at π/4. The largest horizontal and vertical projections lie on opposite sides of the tip. Differentiate the required projection to justify its angle.",
    bridge:j?"x'=8\\cos\\theta(1-3\\sin^2\\theta)":"y'=8\\sin\\theta(2-3\\sin^2\\theta)",
    report:"Sample "+i+". Radius ≈ "+fmt(f(t))+". Greatest "+(j?"x at sample 2.":"y at sample 4."),
    panel:polarPlot(p,bearing(p),{tracks:[trace(f,0,pi/2)],marks:[best],guides:[[q,p]]}),
    table:valuesTable("Compare both projections by sample",["Sample","x","y"],ts.map((v,n)=>{
      const [x,y]=at(v);return [String(n),fmt(x),fmt(y)];
    }))};
}
function lab(key:FP1PolarExtremaModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>polarExtremaTrial(key,v).report};
}
export const fp1PolarExtremaLabs:Record<FP1PolarExtremaModel,Activity>={
  fp1PolarDistance:lab("fp1PolarDistance","Compare distance and signed height",[["sixths",-6,6,1],["Reflect in the horizontal axis",0,1,1],["View",0,2,1]],[
    "Move below the horizontal axis.","Compare the radius with the vertical distance.","Reflect and compare the largest distances."
  ]),
  fp1PolarBoundary:lab("fp1PolarBoundary","Test a restricted interval",[["steps",0,6,1],["Stop at π/6",0,1,1],["View",0,2,1]],[
    "Find the highest point on the arc.","Restrict the endpoint.","Check the derivative at the new winner."
  ]),
  fp1PolarCusp:lab("fp1PolarCusp","Follow a tangent into a cusp",[["twelfths",0,12,1],["Reflect in the vertical axis",0,1,1],["View",0,2,1]],[
    "Compare a large radius with a high point.","Test the horizontal tangent.","At the cusp use the limiting direction."
  ]),
  fp1PolarSlope:lab("fp1PolarSlope","Rotate a tangent or a normal",[["eighths",0,8,1],["Draw the normal",0,1,1],["View",0,2,1]],[
    "Identify the horizontal tangents.","Find a vertical tangent.","Swap tangent and normal at the same point."
  ]),
  fp1PolarPeak:lab("fp1PolarPeak","Find the extrema on one petal",[["sample",0,6,1],["Measure horizontal displacement",0,1,1],["View",0,2,1]],[
    "Find the greatest radius.","Compare both projections on nearby rays.","Find the exact maximum of each projection."
  ])
};
export const isFP1PolarExtremaModel=(key:string):key is FP1PolarExtremaModel=>Object.hasOwn(fp1PolarExtremaLabs,key);
