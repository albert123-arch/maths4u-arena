import type {Activity} from "./public-activities";
import {angleText,bearing,cartesian,fmt,pair,pi,polarPlot,type XY} from "./public-fp1-polar";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP1PolarCoordinatesModel="fp1PolarTurn"|"fp1PolarProject"|"fp1PolarRecover"|"fp1PolarWindow"|"fp1PolarOpposite";
const components=(r:number,d:number,steps:number[])=>valuesTable("Cartesian components to four decimal places",["Angle","x","y"],steps.map(v=>{
  const [x,y]=cartesian(r,v*pi/d);
  return [angleText(v,d),fmt(x),fmt(y)];
}));
export function polarCoordinatesTrial(model:FP1PolarCoordinatesModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1PolarTurn"){
    const r=j?0:4,theta=i*pi/6,point=cartesian(r,theta);
    return {title:"Start on the positive x-axis",formula:"r="+r+",\\quad\\theta="+angleText(i,6,true),
      caption:"Radius "+r+" · angle "+angleText(i,6),
      guide:"Each step turns through a sixth of π radians. Follow the curved arrow from the positive horizontal ray. Then set the radius to zero.",
      hint:"At the pole, every angle describes the same point. At a positive distance, the sign of the turn distinguishes clockwise and anticlockwise rotation.",
      bridge:"(x,y)=(r\\cos\\theta,r\\sin\\theta)",
      report:"Position = "+pair(point)+". "+(j?"Pole. No unique angle.":i<0?"Clockwise turn.":i>0?"Anticlockwise turn.":"Initial line."),
      panel:polarPlot(point,j?null:theta),table:components(r,6,[-3,-1,0,1,3])};
  }
  if(model==="fp1PolarProject"){
    const r=j?2:4,theta=i*pi/12,p=cartesian(r,theta);
    return {title:"Resolve a radius",formula:"(r,\\theta)=\\left("+r+","+angleText(i,12,true)+"\\right)",
      caption:"x = "+fmt(p[0])+" · y = "+fmt(p[1]),
      guide:"Each step is π/12. Follow the dashed projections to the axes and predict both signs. Non-integer values are shown to four decimal places where needed.",
      hint:"Cosine measures the horizontal component of a unit radius. Sine measures the vertical component. Scaling the radius multiplies each component by the same factor.",
      bridge:"x="+r+"\\cos\\theta,\\qquad y="+r+"\\sin\\theta",
      report:"Position = "+pair(p)+". Sum of squares = "+r*r+".",
      panel:polarPlot(p,theta,{projections:true}),table:components(r,12,[2,4,8,14,22])};
  }
  if(model==="fp1PolarRecover"){
    const x=j?3:-3,p:XY=[x,i],theta=bearing(p)!,r=Math.hypot(x,i);
    const part=i===0?"Horizontal axis":x>0?i>0?"Quadrant I":"Quadrant IV":i>0?"Quadrant II":"Quadrant III";
    return {title:"Which quadrant contains the point?",formula:"(x,y)=("+x+","+i+"),\\quad -\\pi<\\theta\\le\\pi",
      caption:"r = "+fmt(r)+" · θ ≈ "+fmt(theta),
      guide:"Move the point up the dashed line. Switch half-planes and watch the directed angle. Measurements are in radians, rounded to four decimal places where needed.",
      hint:"A ratio alone repeats after half a turn. Use the signs of both coordinates. When the point is directly to the left, this interval requires positive π.",
      bridge:"r=\\sqrt{x^2+y^2},\\quad\\tan\\theta=\\frac yx",
      report:part+". Radius = "+fmt(r)+". Angle ≈ "+fmt(theta)+" rad.",
      panel:polarPlot(p,theta,{guides:[[[x,-4],[x,4]]],projections:true}),
      table:valuesTable("Polar coordinates to four decimal places",["y","Radius","Angle (rad)"],[-4,-3,0,3,4].map(h=>[String(h),fmt(Math.hypot(x,h)),fmt(bearing([x,h])!)]))};
  }
  if(model==="fp1PolarWindow"){
    const signed=(v:number)=>v>6?v-12:v,k=j?signed(i):i,p=cartesian(3,k*pi/6);
    return {title:"One point in two angle intervals",formula:j?"-\\pi<\\theta\\le\\pi":"0\\le\\theta<2\\pi",
      caption:"r = 3 · θ = "+angleText(k,6),
      guide:"Choose the sixths of π on a full turn. Change the interval while keeping the point in place. Watch the direction of the arrow below the horizontal axis.",
      hint:"Subtract a full turn if the original angle exceeds π. Keep π itself because the signed interval excludes negative π.",
      bridge:"(r,\\theta)\\equiv(r,\\theta+2\\pi)",
      report:"Selected angle = "+angleText(k,6)+". Full turns removed = "+(i-k)/12+".",
      panel:polarPlot(p,k*pi/6),
      table:valuesTable("Equivalent directions",["Sixths","Full turn","Signed"],[0,4,6,7,9,11].map(v=>[String(v),angleText(v,6),angleText(signed(v),6)]))};
  }
  const theta=i*pi/8,a=cartesian(2,theta),p=cartesian(4,theta+(j?pi:0)),angle=bearing(p)!;
  return {title:"Same line, different rays",formula:"A=(2,\\alpha),\\quad B=(4,\\alpha"+(j?"+\\pi":"")+")",
    caption:"α = "+angleText(i,8)+" · AB = "+(j?6:2),
    guide:"The smaller radius ends at the orange point A. Each step changes its angle by π/8. The green point B is twice as far from the pole. Switch its ray.",
    hint:"Both points lie on a straight line through the pole. Add their distances from the pole on opposite rays and subtract the smaller distance on a shared ray.",
    bridge:j?"AB=OA+OB":"AB=OB-OA",
    report:(j?"Opposite rays. Distance = 6.":"Same ray. Distance = 2.")+" B = "+pair(p)+".",
    panel:polarPlot(p,angle,{marks:[a],guides:[[a,p]],arc:false}),
    table:valuesTable("Cartesian coordinates to four decimal places",["Point","x","y"],[["A",fmt(a[0]),fmt(a[1])],["B",fmt(p[0]),fmt(p[1])],["Midpoint",fmt((p[0]+a[0])/2),fmt((p[1]+a[1])/2)]])};
}
function lab(key:FP1PolarCoordinatesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>polarCoordinatesTrial(key,v).report};
}
export const fp1PolarCoordinatesLabs:Record<FP1PolarCoordinatesModel,Activity>={
  fp1PolarTurn:lab("fp1PolarTurn","Measure a directed angle",[["sixths",-6,6,1],["Measure zero radius",0,1,1],["View",0,2,1]],[
    "Take one step anticlockwise.","Compare it with a clockwise step.","Set the radius to zero and change the angle."
  ]),
  fp1PolarProject:lab("fp1PolarProject","Project onto both axes",[["twelfths",0,23,1],["Halve the radius",0,1,1],["View",0,2,1]],[
    "Locate the quadrant.","Read the two perpendicular projections.","Check the effect of changing the radius."
  ]),
  fp1PolarRecover:lab("fp1PolarRecover","Recover an angle from coordinates",[["vertical coordinate",-4,4,1],["Move to the right half-plane",0,1,1],["View",0,2,1]],[
    "Follow the vertical line.","Use the signs to decide the quadrant.","Compare the angle with the slope ratio."
  ]),
  fp1PolarWindow:lab("fp1PolarWindow","Choose an interval for the angle",[["sixths",0,11,1],["Use the signed interval",0,1,1],["View",0,2,1]],[
    "Locate a point below the axis.","Change the interval without moving the point.","Find the representative of the negative horizontal ray."
  ]),
  fp1PolarOpposite:lab("fp1PolarOpposite","Compare two rays",[["eighths",-8,8,1],["Use the opposite ray",0,1,1],["View",0,2,1]],[
    "Keep the marked point fixed in the comparison.","Double the distance along its ray.","Reverse the direction and compare the separation."
  ])
};
export const isFP1PolarCoordinatesModel=(key:string):key is FP1PolarCoordinatesModel=>Object.hasOwn(fp1PolarCoordinatesLabs,key);
