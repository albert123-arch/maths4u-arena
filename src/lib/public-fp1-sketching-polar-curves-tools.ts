import type {Activity} from "./public-activities";
import {angleText,bearing,cartesian,fmt,pair,pi,polarPlot,trace,type Radius,type XY} from "./public-fp1-polar";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP1PolarSketchesModel="fp1PolarWind"|"fp1PolarSymmetry"|"fp1PolarAdmissible"|"fp1PolarDoubleTurn"|"fp1PolarTail";
function samples(f:Radius,steps:number[]){
  return valuesTable("Sketch table to four decimal places",["Angle","Radius","Height"],steps.map(v=>{
    const a=v*pi/6;return [angleText(v,6),fmt(f(a)),fmt(f(a)*Math.sin(a))];
  }));
}
export function polarSketchTrial(model:FP1PolarSketchesModel,values:number[]):ProofTrial{
  const [i,j]=values,theta=i*pi/6;
  if(model==="fp1PolarWind"){
    const f=(a:number)=>1+2*a/pi,p=cartesian(f(theta),theta),end:XY=[5,0];
    return {title:"A point on a growing spiral",formula:"r=1+2\\theta/\\pi,\\quad 0\\le\\theta"+(j?"\\le":"<")+"2\\pi",
      caption:"θ = "+angleText(i,6)+" · r ≈ "+fmt(f(theta)),
      guide:"Each step is π/6. The solid trace runs up to the probe. Follow the dashed remainder to the outer endpoint. An open circle marks an excluded point.",
      hint:"After a full turn the direction repeats but the radius has grown by four. Only the endpoint convention determines whether that last distance is attained.",
      bridge:"r(0)=1,\\quad\\lim_{\\theta\\to2\\pi^-}r=5",
      report:"Position = "+pair(p)+". "+(j?"Maximum = 5.":"No maximum. Upper bound = 5."),
      panel:polarPlot(p,theta,{tracks:i?[trace(f,0,theta)]:[],secondary:[trace(f,theta,2*pi)],holes:j?[]:[end],marks:j?[[1,0],end]:[[1,0]]}),
      table:samples(f,j?[0,3,6,9,12]:[0,3,6,9,11])};
  }
  if(model==="fp1PolarSymmetry"){
    const f=(a:number)=>3+2*(j?Math.sin(a):Math.cos(a)),other=j?pi-theta:-theta;
    const p=cartesian(f(theta),theta),q=cartesian(f(other),other);
    return {title:"Look for equal distances",formula:"r=3+2\\"+(j?"sin":"cos")+"\\theta",
      caption:"θ = "+angleText(i,6)+" · r ≈ "+fmt(f(theta)),
      guide:"The second dot is the mirror of the moving point. Its dashed radius has the same length. The two dots coincide on the axis of symmetry.",
      hint:"A substitution that preserves the radius suggests an axis of symmetry. Verify that the reflected direction also belongs to the plotted range, using an equivalent angle if needed.",
      bridge:j?"\\sin(\\pi-\\theta)=\\sin\\theta":"\\cos(-\\theta)=\\cos\\theta",
      report:"Reflection in the "+(j?"y":"x")+"-axis. Radius = "+fmt(f(theta))+". Range from 1 to 5.",
      panel:polarPlot(p,theta,{tracks:[trace(f)],marks:[q],guides:[[[0,0],q]]}),table:samples(f,[0,2,3,6,9,10])};
  }
  if(model==="fp1PolarAdmissible"){
    const c=j?3:1,f=(a:number)=>c+2*Math.cos(a),hi=j?pi:2*pi/3,p=cartesian(f(theta),theta);
    return {title:"Which angles can be used?",formula:"r="+c+"+2\\cos\\theta,\\quad -\\pi\\le\\theta\\le\\pi",
      caption:"θ = "+angleText(i,6)+" · r ≈ "+fmt(f(theta)),
      guide:"The probe moves between the original boundary rays, drawn with dashes. The solid graph shows every allowed direction for the chosen rule. Check the change at the pole.",
      hint:"For the smaller constant solve the inequality for the cosine. After raising the constant, even its least possible radius is positive.",
      bridge:j?"1\\le r\\le5":"\\cos\\theta\\ge-\\tfrac12",
      report:"Radius = "+fmt(f(theta))+". "+(j?"All directions. Pole omitted.":"Allowed from -2π/3 to 2π/3. Pole included."),
      panel:polarPlot(p,bearing(p),{tracks:[trace(f,-hi,hi)],guides:[-1,1].map(s=>[[0,0],cartesian(4,s*2*pi/3)])}),
      table:samples(f,[-4,-2,0,2,4])};
  }
  if(model==="fp1PolarDoubleTurn"){
    const s=j?-1:1,f=(a:number)=>3+s*Math.cos(2*a),p=cartesian(f(theta),theta);
    return {title:"Watch the radius rise and fall",formula:"r=3"+(j?"-":"+")+"\\cos(2\\theta)",
      caption:"θ = "+angleText(i,6)+" · r = "+fmt(f(theta)),
      guide:"Each step is π/6. Orange dots mark the four extreme distances. Complete a turn and count distinct farthest points, taking care at the initial ray.",
      hint:"Doubling the angle makes the cosine run through two cycles in one revolution. The signs of the derivative on consecutive quarter turns alternate.",
      bridge:"\\frac{\\mathrm dr}{\\mathrm d\\theta}="+(j?"":"-")+"2\\sin(2\\theta)",
      report:"Radius = "+fmt(f(theta))+". Maximum on the "+(j?"vertical":"horizontal")+" axis.",
      panel:polarPlot(p,theta,{tracks:[trace(f)],marks:[0,pi/2,pi,3*pi/2].map(a=>cartesian(f(a),a))}),table:samples(f,[0,3,6,9,12])};
  }
  const c=j?2:1,a=pi/i,f=(t:number)=>c/t,p=cartesian(f(a),a),unit=j?2:1;
  return {title:"A finite height on an infinite tail",formula:"r=\\frac{"+c+"}{\\theta},\\quad 0<\\theta\\le\\pi",
    caption:"θ = "+angleText(1,i)+" · r ≈ "+fmt(f(a)),
    guide:"Increase the divisor to approach zero from above. The horizontal dashes show the limiting height. Only the visible section of the unbounded curve is drawn. Check the ring spacing.",
    hint:"The radius grows without bound. The height is the product of the radius and the sine. In radians the ratio of sine to its small angle tends to one.",
    bridge:"y="+(j?"2":"")+"\\frac{\\sin\\theta}{\\theta}\\to "+c,
    report:"Radius ≈ "+fmt(f(a))+". Height ≈ "+fmt(p[1])+". Asymptote y = "+c+".",
    panel:polarPlot(p,a,{unit,projections:true,tracks:[trace(f,.19,pi,420)],secondary:[[[-5*unit,c],[5*unit,c]]]}),
    table:valuesTable("Approach from positive angles, to four decimal places",["Angle","Radius","Height"],[1,2,4,8,12].map(v=>{
      const t=pi/v;return [angleText(1,v),fmt(f(t)),fmt(f(t)*Math.sin(t))];
    }))};
}
function lab(key:FP1PolarSketchesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>polarSketchTrial(key,v).report};
}
export const fp1PolarSketchesLabs:Record<FP1PolarSketchesModel,Activity>={
  fp1PolarWind:lab("fp1PolarWind","Trace an open spiral",[["sixths",0,11,1],["Include the final endpoint",0,1,1],["View",0,2,1]],[
    "Begin on the initial ray.","Follow the point through one turn.","Inspect the endpoint as the interval changes."
  ]),
  fp1PolarSymmetry:lab("fp1PolarSymmetry","Predict the reflected radius",[["sixths",0,11,1],["Replace cosine by sine",0,1,1],["View",0,2,1]],[
    "Compare the two marked rays.","Find an axis of reflection.","Identify the nearest and furthest points."
  ]),
  fp1PolarAdmissible:lab("fp1PolarAdmissible","Cut off negative radii",[["sixths",-4,4,1],["Raise the constant to three",0,1,1],["View",0,2,1]],[
    "Find the first and last allowed rays.","Follow the changing distance to the pole.","Raise the constant and predict the new domain."
  ]),
  fp1PolarDoubleTurn:lab("fp1PolarDoubleTurn","Trace more than one maximum",[["sixths",0,12,1],["Change the sign of the cosine",0,1,1],["View",0,2,1]],[
    "Start with the horizontal rays.","Locate each change of radial direction.","Compare both axes after the sign change."
  ]),
  fp1PolarTail:lab("fp1PolarTail","Investigate an excluded direction",[["divisor",1,12,1],["Double the numerator",0,1,1],["View",0,2,1]],[
    "Use θ = π divided by the selected integer.","Follow the point towards the initial direction.","Compare its height with the dashed line."
  ])
};
export const isFP1PolarSketchesModel=(key:string):key is FP1PolarSketchesModel=>Object.hasOwn(fp1PolarSketchesLabs,key);
