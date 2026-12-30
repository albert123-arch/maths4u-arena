import type {Activity} from "./public-activities";
import {angleText,cartesian,fmt,pair,pi,polarPlot,trace,type XY,type Radius} from "./public-fp1-polar";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP1PolarIntersectionsModel="fp1PolarMatch"|"fp1PolarSharedOrigin"|"fp1PolarSecant"|"fp1PolarTouch"|"fp1PolarOrder";
const horizontal=(a:number)=>4*Math.cos(a),vertical=(a:number)=>4*Math.sin(a);
function compare(f:Radius,g:Radius,step:number,d:number,indices:number[]){
  const a=step*pi/d,p=cartesian(f(a),a),q=cartesian(g(a),a);
  return {p,q,caption:"Solid "+fmt(f(a))+" · dashed "+fmt(g(a)),
    order:Math.abs(f(a)-g(a))<1e-9?"Equal radii.":f(a)>g(a)?"Solid outside.":"Dashed outside.",
    table:valuesTable("Radii to four decimal places",["Angle","Solid","Dashed"],indices.map(n=>{
      const t=n*pi/d;return [angleText(n,d),fmt(f(t)),fmt(g(t))];
    }))};
}
export function polarMeetTrial(model:FP1PolarIntersectionsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1PolarMatch"){
    const c=2+j,g=()=>c,t=i*pi/12,h=Math.acos(c/4),{p,q,caption,order,table}=compare(horizontal,g,i,12,[-6,-4,0,4,6]);
    return {title:"Compare radii on one ray",formula:"r=4\\cos\\theta,\\quad r="+c,
      caption,table,guide:"The solid circle passes through O. The dashed circle is centred there. Each step turns the guide by π/12. Two orange dots mark intersections. A third follows the dashed circle on the guide.",
      hint:"Use only angles with a non-negative cosine. A fixed positive radius rules out O. Check both signs of the angle even when the slider cannot reach a crossing exactly.",
      bridge:"\\cos\\theta=\\frac{"+c+"}{4},\\quad -\\pi/2\\le\\theta\\le\\pi/2",
      report:order+" Crossing angles ≈ ±"+fmt(h)+" rad. Points = 2.",
      panel:polarPlot(p,t,{tracks:[trace(horizontal,-pi/2,pi/2)],secondary:[trace(g)],marks:[cartesian(c,h),cartesian(c,-h),q],guides:[[[0,0],cartesian(5,t)]]})};
  }
  if(model==="fp1PolarSharedOrigin"){
    const hi=j?5*pi/12:pi/2,t=i*hi/6,p=cartesian(horizontal(t),t),b=pi/2-t;
    return {title:"Two routes to the same pole",formula:"r=4\\cos\\theta,\\quad r=4\\sin\\theta",
      caption:"First angle = "+angleText(i*(j?5:6),72),
      guide:"Both arcs start at angle zero. The dashed arc ends at π/2. The solid arc ends at "+(j?"5π/12.":"π/2.")+" Follow the dot on the solid arc and check the common point count.",
      hint:"Equal positive radii require the same direction, giving π/4. The dashed arc starts at O. Only the full solid arc ends there. The two visits need different angles.",
      bridge:"4\\cos\\theta=4\\sin\\theta\\implies\\theta=\\pi/4",
      report:"Common points = "+(j?1:2)+". "+(j?"Pole excluded from solid.":"Both visit O.")+" Solid radius ≈ "+fmt(4*Math.sin(b))+".",
      panel:polarPlot(p,t,{tracks:[trace(horizontal,0,hi)],secondary:[trace(vertical,0,pi/2)],marks:j?[[2,2]]:[[2,2],[0,0]]}),
      table:valuesTable("Check each arc independently",["Angle","Solid","Dashed"],[0,3,5,6].map(n=>{
        const a=n*pi/12;return [angleText(n),a>hi?"Outside":fmt(horizontal(a)),fmt(vertical(a))];
      }))};
  }
  if(model==="fp1PolarSecant"){
    const offset=(v:number)=>v-(j?0:2);
    const hits=(v:number):XY[]=>{
      const d=4-offset(v)**2;
      return (d<0?[]:d===0?[0]:[-Math.sqrt(d),Math.sqrt(d)]).map((w):XY=>j?[v,2+w]:[w,v]);
    };
    const q:XY=j?[i,2]:[0,i],marks=hits(i);
    return {title:"A line crossing a polar circle",formula:"r=4\\sin\\theta,\\quad "+(j?"x":"y")+"="+i,
      caption:"Offset "+i+" · points "+marks.length,
      guide:"The green point is the perpendicular projection of the centre onto the dashed line. Orange dots mark intersections. At tangency the foot and the contact coincide.",
      hint:"The circle has centre (0, 2) and radius two. Compare the perpendicular distance to the line with two. A line through the pole can have a second intersection.",
      bridge:"x^2+(y-2)^2=4",
      report:"Distance = "+Math.abs(offset(i))+". Points = "+marks.length+". "+(marks.length===1?"Tangent.":marks.length?"Secant.":"Disjoint."),
      panel:polarPlot(q,null,{tracks:[trace(vertical,0,pi)],secondary:[j?[[i,-5],[i,5]]:[[-5,i],[5,i]]],guides:[[[0,2],q]],marks}),
      table:valuesTable("Distance from the centre",["Offset","Distance","Points"],[-2,0,2,4,5].map(v=>[String(v),String(Math.abs(offset(v))),String(hits(v).length)]))};
  }
  if(model==="fp1PolarTouch"){
    const b=j?pi/2:0,f=(a:number)=>2*(1+Math.cos(a-b)),h=i<=4?Math.acos(i/2-1):0;
    const marks=i>4?[]:(i===4?[b]:[b-h,b+h]).map(t=>cartesian(i,t));
    return {title:"At the last contact",formula:"r=2(1+\\"+(j?"sin":"cos")+"\\theta),\\quad r="+i,
      caption:"Radius "+i+" · contacts "+marks.length,
      guide:"Increase the radius of the dashed circle. The green point follows its intersection with the symmetry ray towards the tip. Observe the two contacts merging.",
      hint:"Away from O, equate radii. A trigonometric value strictly between negative one and one occurs twice per turn. An extreme occurs once.",
      bridge:(j?"\\sin":"\\cos")+"\\theta=\\frac{"+i+"}{2}-1",
      report:"Points = "+marks.length+". "+(i>4?"Circle outside.":i===4?"Contact at "+pair(marks[0])+".":"Two crossings."),
      panel:polarPlot(cartesian(i,b),b,{tracks:[trace(f)],secondary:[trace(()=>i)],marks}),
      table:valuesTable("Solve at each circle radius",["Radius","Target","Points"],[1,2,3,4,5].map(v=>[String(v),fmt(v/2-1),v>4?"0":v===4?"1":"2"]))};
  }
  const t=i*pi/6,b=j?pi/2:0,f=(a:number)=>2*(1+Math.cos(a-b)),g=(a:number)=>2*(1-Math.cos(a-b));
  const {p,q,order,caption,table}=compare(f,g,i,6,[0,2,3,6,9]);
  return {title:"Which curve is farther from O?",formula:"r=2(1\\pm\\"+(j?"sin":"cos")+"\\theta)",
    caption,table,guide:"The solid curve uses the plus sign. The green dot follows it. Compare the other radius on the same guide. Look for the two positive crossings and test O separately.",
    hint:"The difference of the radii changes sign on either side of each positive crossing. At a cusp, one radius is zero while the other is four. Both curves contain O.",
    bridge:"r_+-r_-=4\\"+(j?"sin":"cos")+"\\theta",
    report:order+" Angle = "+angleText(i,6)+". Three common points including O.",
    panel:polarPlot(p,t,{tracks:[trace(f)],secondary:[trace(g)],marks:[q],guides:[[[0,0],cartesian(5,t)]]})};
}
function lab(key:FP1PolarIntersectionsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>polarMeetTrial(key,v).report};
}
export const fp1PolarIntersectionsLabs:Record<FP1PolarIntersectionsModel,Activity>={
  fp1PolarMatch:lab("fp1PolarMatch","Align two polar equations",[["twelfths",-6,6,1],["Increase the fixed radius to three",0,1,1],["View",0,2,1]],[
    "Put both radii on one ray.","Locate the positive intersections.","Check each crossing after moving the circle."
  ]),
  fp1PolarSharedOrigin:lab("fp1PolarSharedOrigin","Find a shared pole",[["twelfths",0,6,1],["Stop the first curve before the pole",0,1,1],["View",0,2,1]],[
    "Trace both arcs from their starting points.","Find where the radii agree.","Check each endpoint at the pole separately."
  ]),
  fp1PolarSecant:lab("fp1PolarSecant","Move a Cartesian line",[["offset",-2,5,1],["Use a vertical line",0,1,1],["View",0,2,1]],[
    "Move the line through the centre.","Find a tangent position.","Repeat with the other orientation."
  ]),
  fp1PolarTouch:lab("fp1PolarTouch","Count distinct contacts",[["radius",1,5,1],["Turn the cardioid upwards",0,1,1],["View",0,2,1]],[
    "Vary a circle centred at O.","Locate the last circle that meets the cardioid.","Check how many contacts survive."
  ]),
  fp1PolarOrder:lab("fp1PolarOrder","Track the outer boundary",[["sixths",0,11,1],["Use vertical symmetry axes",0,1,1],["View",0,2,1]],[
    "Choose a ray between two crossings.","Compare the marked distances.","Find all changes of order on one turn."
  ])
};
export const isFP1PolarIntersectionsModel=(key:string):key is FP1PolarIntersectionsModel=>Object.hasOwn(fp1PolarIntersectionsLabs,key);
