import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type PerimeterModel="paUnits"|"paHeight"|"paCorner"|"paFence"|"paRing"|"paArc"|"paJoin";
const dim=(s:string,low=1,high=30):Limit=>[s,low,high,1];
export const turnField:Limit=["Turn (degrees)",0,359,1];
export const approx=(x:number)=>Number(x.toFixed(3));
export function piTerm(num:number,den=1){
  if(!num)return "0";
  let a=Math.abs(num),b=den;
  while(b)[a,b]=[b,a%b];
  const n=Math.abs(num)/a,d=den/a;
  return (num<0?"−":"")+(n===1?"":n)+"π"+(d===1?"":"/"+d);
}
export function footprint([bottom,top,h,x]:number[]){
  const left=Math.hypot(h,x),right=Math.hypot(h,x+top-bottom);
  return {area:(bottom+top)*h/2,boundary:left+bottom+top+right};
}
export function panel([a,b,w,h,inside]:number[]){
  const width=a+w,height=b+h;
  return {width,height,perimeter:2*(width+height+(inside?h:0)),area:width*height-w*h};
}
export function sector([r,angle]:number[]){
  return {arc:piTerm(r*angle,180),area:piTerm(r*r*angle,360),length:r*angle*Math.PI/180};
}
export const perimeterLabs:Record<PerimeterModel,Activity>={
  paUnits:{title:"Edge, face or space?",fields:[dim("Side (cm)",1,10),turnField],
    guide:["Trace a top edge. Count rows of squares on the lid.","How many such layers would fill the cube?","Convert each centimetre to ten millimetres. How many factors of ten do you use?"],
    result:([n])=>"Edge "+n*10+" mm · lid "+(10*n)**2+" mm² · space "+(10*n)**3+" mm³ = "+n**3+" mL."},
  paHeight:{title:"Slide the top edge",fields:[dim("Base"),dim("Top",0),dim("Height"),dim("Shift",-12,12)],
    guide:["Predict what changes when you slide the top sideways.","Set Top to zero for a triangle or to Base for a parallelogram.","Compare perpendicular height with a sloping side. Which measures the distance between parallel lines?"],
    result:v=>"Area = "+footprint(v).area+" square units · perimeter ≈ "+approx(footprint(v).boundary)+" units."},
  paCorner:{title:"Where did the cut go?",fields:[dim("Remaining width"),dim("Lower strip"),dim("Cut width"),dim("Cut depth"),dim("Inset",0,1)],
    guide:["Trace the outline after a corner is cut out.","Move the cut to the middle of the top.","Which two edges are extra? Does the area change?"],
    result:v=>"Area = "+panel(v).area+" square units · perimeter = "+panel(v).perimeter+" units."},
  paFence:{title:"One fence, many gardens",fields:[dim("First side",1,15),dim("Half perimeter",16,40)],
    guide:["Keep the second slider fixed and stretch one side.","The neighbouring side must shrink by the same amount.","Can you find two different rectangles with the same area as well as the same perimeter?"],
    result:([x,s])=>"Sides "+x+" and "+(s-x)+" · perimeter "+2*s+" · area "+x*(s-x)+" square units."},
  paRing:{title:"Disc, ring and square stock",fields:[["Hole radius",0,20,0.1],["Rim width",0.1,20,0.1]],
    guide:["Set the hole to zero to cut out a solid disc.","Increase the hole and decrease the rim by the same amount.","Which boundaries need tape? Which parts of the square are waste?"],
    result:([h,w])=>"Ring area = "+piTerm(Math.round(100*w*(2*h+w)),100)+" ≈ "+approx(Math.PI*w*(2*h+w))+" square units · total circular boundary = "+piTerm(Math.round(20*(2*h+w)),10)+" units."},
  paArc:{title:"Sweep out a sector",fields:[dim("Radius"),dim("Sweep (degrees)",1,359)],
    guide:["Trace just the curved edge. Predict its share of one turn.","Switch to the remaining sector. What do the two arcs add up to?","Walk round a single sector. Include the journey to the centre and back."],
    result:v=>"Arc = "+sector(v).arc+" · perimeter = "+2*v[0]+" + "+sector(v).arc+" · area = "+sector(v).area+" square units."},
  paJoin:{title:"Cut or add a semicircle",fields:[dim("Radius",1,20),dim("Extra length"),dim("Cut out",0,1)],
    guide:["The rectangle is longer than the radius. Its right vertical edge is a diameter.","Swap a rounded end for a hollow.","Does the perimeter change? Account for the seam before you compare areas."],
    result:([r,k,cut])=>"Perimeter = "+(4*r+2*k)+" + "+piTerm(r)+" units · area = "+(2*r*(r+k))+(cut?" − ":" + ")+piTerm(r*r,2)+" square units."}
};
export const isPerimeterModel=(m:string):m is PerimeterModel=>Object.hasOwn(perimeterLabs,m);
