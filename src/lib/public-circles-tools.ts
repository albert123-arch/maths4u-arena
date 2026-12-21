import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type CirclesModel="circleLines"|"circleDraw"|"circleBoundary"|"circleContact"|"circleTangent"|"circleAtP"|"circleSemi";
export type XY=[number,number];
const rad=Math.PI/180;
export const onCircle=(angle:number,r=112):XY=>[r*Math.cos(angle*rad),-r*Math.sin(angle*rad)];
export const arcPath=(angle:number,r=112)=>"M"+r+" 0 A"+[r,r]+" 0 "+(angle>180?1:0)+" 0 "+onCircle(angle,r);
export const lineNames=["Radius","Chord","Diameter","Minor arc","Circumference","Centre"];
export const drawNames=["No line yet","Radius OA","Chord AB","Minor arc AB","Minor sector AOB","Minor segment bounded by AB and its minor arc"];
export function regionName(angle:number,kind:number){
  if(kind===1)return angle===180?"Semicircular arc":(angle<180?"Minor":"Major")+" arc";
  if(kind===2)return angle===180?"Diameter":"Chord";
  if(angle===180)return "Semicircular region";
  return (angle<180?"Minor ":"Major ")+(kind===3?"sector":"segment");
}
export function contact(d:number){
  const count=d<10?2:d===10?1:0;
  const half=Math.sqrt(Math.max(0,100-d*d));
  return {count,half,name:count===2?"Secant":count===1?"Tangent":"No intersection"};
}
// OT is horizontal. The ray from O meets the tangent x = r at P.
export function tangentTriangle(angle:number){
  const ratio=Math.tan(angle*rad),r=Math.min(116,222/(ratio+1));
  return {r,h:r*ratio};
}
function result(model:CirclesModel,[a,b]:number[]){
  if(model==="circleLines")return lineNames[a-1]+(a===3?" · also a chord":"");
  if(model==="circleDraw")return drawNames[a];
  if(model==="circleBoundary")return regionName(a,b)+(b===2?"":" · turn "+a+"°");
  if(model==="circleContact"){
    const {name,count}=contact(a);
    return name+" · "+count+(count===1?" point of contact":" intersections");
  }
  if(model==="circleAtP")return "OTP 90° · OPT "+a+"° · TOP "+(90-a)+"°";
  if(model==="circleTangent")return "OTP 90° · TOP "+a+"° · OPT "+(90-a)+"°";
  return "ACB 90° · CAB "+a/2+"° · ABC "+(90-a/2)+"°";
}
const direction:Limit=["Turn to B",36,144,1];
function lab(model:CirclesModel,title:string,fields:Limit[],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>result(model,v)};
}
export const circlesLabs:Record<CirclesModel,Activity>={
  circleLines:lab("circleLines","Trace the highlight",[["Highlight",1,6,1],direction],
    ["Which endpoints lie on the circle?","Switch highlights. Drag B round the top of the circle, keeping A and C fixed.","Which highlighted straight line is both a chord and a diameter?"]),
  circleDraw:lab("circleDraw","Draw with endpoints",[["Drawing",0,5,1],direction],
    ["What is the boundary of the part you want to draw?","Choose a straight join or trace the arc. Close that arc through O or directly along AB. Move B afterwards.","Why do the two ways of closing the same arc give different regions?"]),
  circleBoundary:lab("circleBoundary","Two routes from A to B",[["Anticlockwise turn",36,324,1],["Boundary",1,4,1]],
    ["Can a chord and an arc share their endpoints?","Drag B past a half-turn. Compare the curve, the straight join and the two shaded regions.","How do the boundaries of a sector and a segment differ?"]),
  circleContact:lab("circleContact","Slide a line past a circle",[["Distance from O",0,13,1],["Rotation",0,180,1]],
    ["The radius is 10 units. When will the line just touch the circle?","Vary the perpendicular distance, then rotate the whole construction. Count the points shared by the circle and the line.","Why is the perpendicular distance equal to the radius for a tangent?"]),
  circleTangent:lab("circleTangent","A radius at contact",[["Angle TOP",18,72,1],["Right angle mark",0,1,1]],
    ["Which line is tangent and where does it touch?","Move P along the tangent using the angle control. Mark the fixed angle. Compare the other two angles.","Why can the radius rule be applied at T, but not at P?"]),
  circleAtP:lab("circleAtP","View from the tangent",[["Angle OPT",18,72,1],["Right angle mark",0,1,1]],
    ["How does the view at P change as you move along the tangent?","Change the angle at P. Mark the fixed right angle at T, then predict the angle at the centre.","How does each increase of one degree at P affect the angle at O?"]),
  circleSemi:lab("circleSemi","A point above a diameter",[["Turn from OB",28,152,1],["Show OC",0,1,1]],
    ["AB is a diameter. What stays fixed at C?","Drag C to another point above AB. Draw OC to form two isosceles triangles.","Why do the two angles at C together equal 90°?"])
};
export const isCirclesModel=(m:string):m is CirclesModel=>Object.hasOwn(circlesLabs,m);
