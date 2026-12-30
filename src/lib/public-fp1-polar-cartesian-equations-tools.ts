import type {Activity} from "./public-activities";
import {angleText,bearing,cartesian,fmt,pair,pi,polarPlot,trace,type XY} from "./public-fp1-polar";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP1PolarEquationsModel="fp1PolarLine"|"fp1PolarCircle"|"fp1PolarDifference"|"fp1PolarProduct"|"fp1PolarArc";
const xyTable=(steps:number[],at:(v:number)=>XY)=>valuesTable("Coordinates to four decimal places",["Step","x","y"],steps.map(h=>{
  const [x,y]=at(h);return [String(h),fmt(x),fmt(y)];
}));
const horizontal=(t:number)=>4*Math.cos(t);
export function polarEquationTrial(model:FP1PolarEquationsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1PolarLine"){
    const base=j?pi/2:0,theta=base+i*pi/12;
    const at=(v:number)=>cartesian(2/Math.cos(v*pi/12),base+v*pi/12),p=at(i);
    return {title:"A straight line in polar form",formula:j?"r\\sin\\theta=2":"r\\cos\\theta=2",
      caption:"θ = "+angleText(i+6*j)+" · r ≈ "+fmt(Math.hypot(...p)),
      guide:"Each step adds π/12 to the direction of the shortest radius. Trace the displayed section of the line. The dashed guides show the two components.",
      hint:"One projection is fixed, so only the other coordinate can vary. The radius is smallest where the moving ray is perpendicular to the line.",
      bridge:j?"y=2,\\quad 0<\\theta<\\pi":"x=2,\\quad -\\pi/2<\\theta<\\pi/2",
      report:"Position = "+pair(p)+". Fixed component "+(j?"y":"x")+" = 2.",
      panel:polarPlot(p,theta,{projections:true,tracks:[j?[[-5,2],[5,2]]:[[2,-5],[2,5]]]}),
      table:xyTable([-4,-2,0,2,4],at)};
  }
  if(model==="fp1PolarCircle"){
    const base=j?pi/2:0,theta=base+i*pi/12,centre:XY=j?[0,2]:[2,0];
    const f=(v:number)=>horizontal(v-base),at=(v:number)=>cartesian(f(base+v*pi/12),base+v*pi/12),p=at(i);
    return {title:"Which length stays constant?",formula:j?"r=4\\sin\\theta":"r=4\\cos\\theta",
      caption:"θ = "+angleText(i+6*j)+" · r ≈ "+fmt(f(theta)),
      guide:"Each step turns the ray by π/12. Compare the variable distance from the pole with the fixed distance to the orange centre. Both endpoints represent the pole.",
      hint:"Multiply by r, substitute the two Cartesian expressions and complete a square. The coefficient four is the diameter, not the radius of the circle.",
      bridge:j?"x^2+(y-2)^2=4":"(x-2)^2+y^2=4",
      report:"Centre = "+pair(centre)+". Circle radius = 2. Point = "+pair(p)+".",
      panel:polarPlot(p,bearing(p),{tracks:[trace(f,base-pi/2,base+pi/2)],marks:[centre],guides:[[centre,p]]}),
      table:xyTable([-6,-3,0,3,6],at)};
  }
  if(model==="fp1PolarDifference"){
    const at=(v:number):XY=>[(j?-1:1)*Math.hypot(2,v),v],p=at(i);
    const branch=(s:number)=>Array.from({length:161},(_,n):XY=>[s*Math.hypot(2,n/20-4),n/20-4]);
    return {title:"A difference of two squares",formula:"r^2\\cos(2\\theta)=4",
      caption:"x² = "+(4+i*i)+" · y² = "+i*i,
      guide:"Slide the point vertically along a branch and then switch branches. The dashed projections show which coordinate has the larger magnitude. Both curves continue outwards.",
      hint:"Expand the double angle as cosine squared minus sine squared. Replacing x by its negative keeps both squares unchanged.",
      bridge:"r^2(\\cos^2\\theta-\\sin^2\\theta)=x^2-y^2",
      report:"Position = "+pair(p)+". Difference of squares = 4. "+(j?"Left":"Right")+" branch.",
      panel:polarPlot(p,bearing(p),{projections:true,tracks:[branch(-1),branch(1)]}),table:xyTable([-4,-2,0,2,4],at)};
  }
  if(model==="fp1PolarProduct"){
    const k=j?-2:2,at=(v:number):XY=>[v/2,2*k/v],p=at(i),q=at(-i);
    const branch=(s:number)=>Array.from({length:161},(_,n)=>at(s*(.8+9.2*n/160)));
    return {title:"A product of coordinates",formula:"r^2\\sin(2\\theta)="+2*k,
      caption:"xy = "+k+" · x = "+fmt(i/2),
      guide:"Each step adds one half to the positive x-coordinate. The second dot is the point on the opposite ray at the same distance. The branches extend towards the axes.",
      hint:"The double angle introduces a factor of two. Negating both components leaves their product unchanged, while changing one sign moves the graph to the other quadrants.",
      bridge:"2r^2\\sin\\theta\\cos\\theta=2xy",
      report:"Position = "+pair(p)+". Product = "+k+". Quadrants "+(j?"IV and II.":"I and III."),
      panel:polarPlot(p,bearing(p),{marks:[q],projections:true,tracks:[branch(1),branch(-1)]}),
      table:xyTable([1,2,4,8,10],at)};
  }
  const hi=j?pi/2:pi/4,at=(v:number)=>cartesian(horizontal(v*hi/6),v*hi/6),p=at(i);
  return {title:"Which part of the circle?",formula:"r=4\\cos\\theta,\\quad 0\\le\\theta\\le"+(j?"\\pi/2":"\\pi/4"),
    caption:"θ = "+angleText(i,j?12:24)+" · x ≈ "+fmt(p[0]),
    guide:"The solid arc shows the given interval. The broken curve completes the Cartesian circle. Use the six equal steps to reach the final point and then widen the angle.",
    hint:"The whole circle satisfies the Cartesian equation. Keep only the part reached by the permitted polar angles. The pole is reached only if π/2 is included.",
    bridge:j?"(x-2)^2+y^2=4,\\quad y\\ge0":"(x-2)^2+y^2=4,\\quad x\\ge2,\\ y\\ge0",
    report:"Position = "+pair(p)+". "+(j?"Upper semicircle. Pole included.":"Upper right quarter. Pole excluded."),
    panel:polarPlot(p,bearing(p),{tracks:[trace(horizontal,0,hi)],secondary:j?[trace(horizontal,-pi/2,0)]:[trace(horizontal,hi,pi/2),trace(horizontal,-pi/2,0)],marks:[at(0),at(6)]}),
    table:xyTable([0,2,3,4,6],at)};
}
function lab(key:FP1PolarEquationsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>polarEquationTrial(key,v).report};
}
export const fp1PolarEquationsLabs:Record<FP1PolarEquationsModel,Activity>={
  fp1PolarLine:lab("fp1PolarLine","Hold a projection constant",[["angle steps",-4,4,1],["Fix the vertical component",0,1,1],["View",0,2,1]],[
    "Change the angle by π/12.","Read both projections.","Change which projection is fixed."
  ]),
  fp1PolarCircle:lab("fp1PolarCircle","Find the centre after conversion",[["angle steps",-6,6,1],["Move the centre above the pole",0,1,1],["View",0,2,1]],[
    "Find both ends of a diameter.","Watch the distance from the marked centre.","Return to zero radius."
  ]),
  fp1PolarDifference:lab("fp1PolarDifference","Test the cosine double angle",[["height",-4,4,1],["Choose the left branch",0,1,1],["View",0,2,1]],[
    "Set a height on the right branch.","Compare the squares of the coordinates.","Move to the other branch at the same height."
  ]),
  fp1PolarProduct:lab("fp1PolarProduct","Hold a product constant",[["half steps",1,10,1],["Negate the product",0,1,1],["View",0,2,1]],[
    "Increase the positive horizontal coordinate.","Follow the second branch at the same time.","Change the sign of the constant."
  ]),
  fp1PolarArc:lab("fp1PolarArc","Preserve an angular restriction",[["angle steps",0,6,1],["Allow twice the angle",0,1,1],["View",0,2,1]],[
    "Trace the permitted arc.","Compare its endpoint with the omitted part.","Widen the interval and test the pole."
  ])
};
export const isFP1PolarEquationsModel=(key:string):key is FP1PolarEquationsModel=>Object.hasOwn(fp1PolarEquationsLabs,key);
