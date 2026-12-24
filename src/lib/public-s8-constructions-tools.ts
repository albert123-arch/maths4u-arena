import type {Activity} from "./public-activities";

import type {Limit} from "./public-number-tools";
export type DraftTrianglesModel="s8SAS"|"s8ASA"|"s8RHS"|"s8ArcSplit"|"s8Centres";
type Construction="s8SAS"|"s8ASA"|"s8RHS";
const radians=Math.PI/180;
const step:Limit=["Construction step",1,4,1],base:Limit=["AB (mm)",25,100,1];

export function draftTip(model:Construction,[ab,p,q]:number[]){
  if(model==="s8RHS")return p>ab?[0,Math.sqrt(p*p-ab*ab)]:null;
  if(model==="s8SAS")return [p*Math.cos(q*radians),p*Math.sin(q*radians)];
  if(p+q>=180)return null;
  const ac=ab*Math.sin(q*radians)/Math.sin((p+q)*radians);
  return [ac*Math.cos(p*radians),ac*Math.sin(p*radians)];
}

export function centreData([x,h]:number[]){
  const ac=Math.hypot(x,h),bc=Math.hypot(12-x,h);
  const o=[6,(x*x+h*h-12*x)/(2*h)],p=12+ac+bc;
  const i=[(12*ac+12*x)/p,12*h/p];
  return {o,i,r:i[1],radius:Math.hypot(...o),position:o[1]===0?"on AB":o[1]>0?"inside":"outside"};
}
const show=(n:number)=>Math.round(n*10)/10;
export const triangleSteps={
  s8SAS:["Draw AB.","Draw the ray at A with the given angle.","Use the given opening at A to mark C on the ray.","Join C to B and check the two given sides."],
  s8ASA:["Draw AB.","Construct the angle at A from AB.","Construct the angle at B from BA on the same side.","Mark the intersection C. Check the angle sum."],
  s8RHS:["Draw AB, the shorter given side.","Construct a perpendicular at A.","Centre the compasses at B. Set them to BC, the hypotenuse.","Join B to the crossing C above AB."],
  s8ArcSplit:["Draw two rays from A.","Swing one arc from A. Label its crossings X and Y.","Use equal openings from X and Y. Mark their crossing P away from A.","Draw AP and check the two smaller angles."]
};
function draft(model:Construction,title:string,fields:Limit[],guide:Activity["guide"]):Activity{
  return {title,fields:[base,...fields,step],guide,result:v=>{
    const c=draftTip(model,v);
    if(!c)return model==="s8RHS"?"No triangle · BC must exceed AB":"No triangle · A and B must total less than 180°";
    const [x,y]=c;
    return "AC = "+show(Math.hypot(x,y))+" mm · BC = "+show(Math.hypot(x-v[0],y))+" mm"+
      (model==="s8ASA"?" · angle C = "+(180-v[1]-v[2])+"°":"");
  }};
}

export const draftTrianglesLabs:Record<DraftTrianglesModel,Activity>={
  s8SAS:draft("s8SAS","Two sides and the angle between them",[["AC (mm)",25,100,1],["Angle A (°)",24,150,1]],
    ["Which vertex joins both given sides?","Use the four steps to draw the figure on paper. Compare BC in millimetres, rounded to the nearest tenth.","How does BC change as you open the angle without changing either given side?"]),
  s8ASA:draft("s8ASA","One side between two angles",[["Angle A (°)",20,115,1],["Angle B (°)",20,115,1]],
    ["Can both rays meet above AB?","Draw the two rays one at a time. Change the base and check the final angle. Lengths are shown to the nearest tenth of a millimetre.","What happens as the two given angles approach a total of 180°?"]),
  s8RHS:draft("s8RHS","Right angle, hypotenuse and one side",[["BC (mm)",25,125,1]],
    ["The right angle is at A. Which side must reach the perpendicular from B?","Move through the steps. Reduce BC until the arc just touches A. Lengths are shown to the nearest tenth of a millimetre.","Why is one contact at A insufficient?"]),
  s8ArcSplit:{
    title:"Bisect an angle with equal arcs",fields:[["Angle XAY (°)",32,144,1],step],
    guide:["Can you split an angle without reading its size?","Keep the same compass opening for all three arcs. Step through the construction, then try an odd number of degrees.","Explain why the two triangles either side of AP match."],
    result:([a])=>"XAP = PAY = "+a/2+"° · together "+a+"°"
  },
  s8Centres:{
    title:"Two different centres",fields:[["C across from A",2,10,1],["C above AB",3,12,1],["Centre · 0 vertices, 1 sides",0,1,1],["Draw circle",0,1,1]],
    guide:["A is at (0, 0) and B at (12, 0). Predict which centre might leave the triangle.",
      "Compare the perpendicular bisectors and the angle bisectors. Draw each circle and move C. Radii are rounded to two decimal places when needed.",
      "Which circle passes through the corners? Which one touches all three sides?"],
    result:v=>{
      const {position,r,radius}=centreData(v);
      const rounded=(n:number)=>Math.round(n*100)/100;
      return v[2]?"Incentre I · inside · distance to each side "+rounded(r):"Circumcentre O · "+position+" · distance to each vertex "+rounded(radius);
    }
  }
};
export const isDraftTrianglesModel=(m:string):m is DraftTrianglesModel=>Object.hasOwn(draftTrianglesLabs,m);
