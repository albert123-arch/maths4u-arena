import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type ConstructionModel="rulerMark"|"compassCopy"|"sssBuilder"|"bisectorBuilder"|"rhombusBuilder"|"chordCentre";
export function intersections(base:number,left:number,right:number){
  const x=(base*base+left*left-right*right)/(2*base);
  const h2=left*left-x*x;
  if(base>left+right)return {count:0,x,h:0,reason:"The arcs are too far apart"};
  if(base<Math.abs(left-right))return {count:0,x,h:0,reason:"One circle lies inside the other"};
  if(base===left+right||base===Math.abs(left-right))return {count:1,x,h:0,reason:"One contact on the baseline"};
  return {count:2,x,h:Math.sqrt(h2),reason:"Two crossings"};
}
export function arcSetup(model:ConstructionModel,[base,left,k,m]:number[]){
  const right=model==="sssBuilder"?k:left,step=model==="sssBuilder"?m:k;
  const hit=intersections(base,left,right);
  const min=Math.min(-left,base-right),max=Math.max(left,base+right);
  const ratio=Math.min(452/(max-min),120/Math.max(left,right));
  const a=260-(min+max)*ratio/2;
  return {base,left,right,step,hit,ratio,a,b:a+base*ratio,c:a+hit.x*ratio,h:hit.h*ratio};
}
export function constructionResult(model:ConstructionModel,v:number[]){
  const [a,b]=v;
  if(model==="rulerMark")return (b-a)+" mm · "+(b-a)/10+" cm";
  if(model==="compassCopy")return a===b?"Exact copy · "+a+" mm":
    "Copy "+Math.abs(a-b)+" mm too "+(b<a?"short":"long");
  if(model==="chordCentre")return b===3?"Both bisectors meet at the centre":"Each perpendicular bisector passes through the centre";
  const {hit,right}=arcSetup(model,v);
  if(hit.count<2)return hit.reason+" · no triangle";
  if(model==="bisectorBuilder")return "Two crossings · AM = MB = "+a/2+" mm · perpendicular at M";
  if(model==="rhombusBuilder")return "Two crossings · four sides of "+b+" mm · perimeter "+4*b+" mm";
  return "Two crossings · perimeter "+(a+b+right)+" mm";
}
const length=(label:string):Limit=>[label,25,100,1];
const step:Limit=["Step",1,4,1];
function lab(model:ConstructionModel,title:string,fields:Limit[],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>constructionResult(model,v)};
}
export const constructionLabs:Record<ConstructionModel,Activity>={
  rulerMark:lab("rulerMark","A ruler in millimetres",[["A reading",0,34,1],["B reading",35,100,1]],
    ["Is the reading at B the length of AB?","Drag either endpoint or use the arrow keys on its slider. Put A away from the zero mark.","How can you find the length when a ruler has a broken end?"]),
  compassCopy:lab("compassCopy","Transfer a length",[length("Length AB"),length("Opening"),["Stage",1,3,1]],
    ["Which distance must stay fixed as you move the compass?","Lift the compass to P without changing its opening. Draw the arc, check your copy and correct the opening if needed.","How do you know PQ matches AB?"]),
  sssBuilder:lab("sssBuilder","Construct from three lengths",[length("Base AB"),length("Opening at A"),length("Opening at B"),step],
    ["Which two lengths fix the top vertex?","Draw AB. Swing one arc from A and the other from B. Join the upper crossing to both ends. Try a base equal to the sum of the openings.","Why does the second crossing give a congruent triangle?"]),
  bisectorBuilder:lab("bisectorBuilder","Bisect a line segment",[length("Base AB"),length("Shared opening"),step],
    ["How wide must the compasses open for two crossings?","Keep the same opening from A and B. Draw both pairs of arcs and join their crossings. Try exactly half of AB.","Why are both crossings equally far from A and B?"]),
  rhombusBuilder:lab("rhombusBuilder","Use both crossings",[length("Diagonal AB"),length("Side length"),step],
    ["How can two triangles share AB?","Draw arcs of the same radius from A and B. Join each crossing to both endpoints to make ACBD.","Why must all four sides match, even when the diagonals differ?"]),
  chordCentre:lab("chordCentre","Locate a missing centre",[["Chord position",26,73,1],["Stage",1,3,1]],
    ["Which line must contain the centre of the circle?","Draw the perpendicular bisector of AB. Then repeat with CD. Change AB and watch the intersection.","Why do we need two non-parallel chords?"])
};
export const isConstructionModel=(m:string):m is ConstructionModel=>Object.hasOwn(constructionLabs,m);
