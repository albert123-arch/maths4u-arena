import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {piMultiple,toRadians} from "./public-am-radians-tools";

export type AmCompoundCircularModel="amAnnulusBuild"|"amRoundEnd"|"amAperture"|"amTangentPocket"|"amJoinedFans";
const field=(name:string,min:number,max:number,step=1):Limit=>[name,min,max,step];
const view=field("View",0,2);
const turn=(n:number)=>({angle:n,label:String(n)});
const exact=(deg:number)=>({angle:toRadians(deg),label:piMultiple(deg).label});
export const gapAngles=[turn(.8),exact(60),turn(1.2),turn(1.4),exact(90),turn(1.8),turn(2),exact(120),turn(2.2),turn(2.4)];
export const gapLayers=["Gap","Two triangles","Sector"];
export function gapGeometry(r:number,angle:number){
  const tangent=r*Math.tan(angle/2),op=r/Math.cos(angle/2);
  const frame=r*tangent,sector=r*r*angle/2;
  return {tangent,op,frame,sector,area:frame-sector,perimeter:2*tangent+r*angle};
}

export function compoundExperiment(model:AmCompoundCircularModel,values:number[]){
  const ring=model==="amAnnulusBuild",cap=model==="amRoundEnd",plate=model==="amAperture";
  const gap=model==="amTangentPocket",join=model==="amJoinedFans";
  const [r,v,w,z]=values,mode=values.at(-1)!;
  const angle=gap?gapAngles[v-1].angle:ring||join?w/10:Math.PI;
  const other=join?z/10:0,outer=ring?r+v:r;
  const hole=plate?w:0,inward=cap&&w===1;
  const construction=gap?gapGeometry(r,angle):null;
  const reason:string[]=[];
  let area=0,perimeter=0,header="",key="",prompt="",extra="";
  if(ring){
    header="Inner radius "+r+" cm · width "+v+" cm";
    key="Angle "+angle+" rad";
    prompt="Which lengths must be added?";
    area=(outer**2-r**2)*w/20;
    perimeter=(outer+r)*w/10+2*v;
    reason.push("R="+r+"+"+v,"A=\\tfrac12(R^2-r^2)\\theta","P=(R+r)\\theta+2(R-r)");
    extra="Outer radius = "+outer+" cm. ";
  }else if(cap){
    header="Rectangle "+v+" cm by "+2*r+" cm";
    key=(inward?"Semicircular cut":"Semicircular end")+" · radius "+r+" cm";
    prompt="Does the diameter need edging?";
    area=2*r*v+(inward?-1:1)*Math.PI*r*r/2;
    perimeter=2*v+2*r+Math.PI*r;
    reason.push("A="+(2*r*v)+(inward?"-":"+")+"\\tfrac12\\pi("+r+")^2",
      "P=2("+v+")+"+2*r+"+"+r+"\\pi");
    extra="Exact area = "+2*r*v+(inward?" − ":" + ")+piMultiple(r*r,2).label+" cm². ";
  }else if(plate){
    header="Plate "+v+" cm by 12 cm";
    key=hole?(hole===1?"One hole":"Two holes")+" · radius "+r+" cm":"Solid plate";
    prompt=hole?"Which edges touch the air?":"Find the outside boundary";
    area=12*v-hole*Math.PI*r*r;
    perimeter=2*(12+v)+hole*2*Math.PI*r;
    reason.push("A="+12*v+(hole?"-"+piMultiple(hole*r*r,1).tex:""),
      "P="+2*(12+v)+(hole?"+"+piMultiple(2*hole*r,1).tex:""));
    extra="Outer perimeter = "+2*(12+v)+" cm. ";
  }else if(construction){
    header="Radius "+r+" cm · angle AOB "+gapAngles[v-1].label+" rad";
    key=gapLayers[w]+" · PA and PB are tangents";
    prompt="How much space lies outside the disc?";
    area=construction.area;
    perimeter=construction.perimeter;
    reason.push("PA=r\\tan(\\theta/2)","A=r\\times PA-\\tfrac12 r^2\\theta","P=2PA+r\\theta");
    extra="One tangent ≈ "+construction.tangent.toFixed(4)+" cm. ";
  }else{
    header="First sector · "+r+" cm and "+angle+" rad";
    key="Second sector · "+v+" cm and "+other+" rad";
    prompt=r===v?"Is the shared radius exposed?":"How much of the join is exposed?";
    area=(r*r*w+v*v*z)/20;
    perimeter=(r*w+v*z)/10+r+v+Math.abs(r-v);
    reason.push("A=\\tfrac12("+r+"^2\\times "+angle+"+"+v+"^2\\times "+other+")",
      "P_{\\text{straight}}="+r+"+"+v+"+|"+r+"-"+v+"|");
    extra="Exposed step = "+Math.abs(r-v)+" cm. ";
  }
  const approximate=cap||gap||plate&&hole>0;
  const length=approximate?perimeter.toFixed(2):String(perimeter),size=approximate?area.toFixed(2):String(area);
  const symbol=approximate?" ≈ ":" = ";
  const result=(gap?"Gap area":"Area")+symbol+size+" cm². Perimeter"+symbol+length+" cm.";
  return {ring,cap,plate,gap,join,r,v,w,z,mode,angle,other,outer,hole,inward,construction,area,perimeter,
    header,key,prompt,reason,answer:size+","+length,report:extra+result,length,size,symbol};
}

export const amCompoundCircularLabs:Record<AmCompoundCircularModel,Activity>={
  amAnnulusBuild:{
    title:"Cut out the inner sector",fields:[field("Inner radius in cm",2,8),field("Width in cm",1,6),field("Tenths of a radian",5,60,5),view],
    guide:["Follow the two arcs and the two short ends. The dotted construction lines run through the cutout.",
      "Keep the width fixed and change the inner radius. Try twice the angle and compare both area and perimeter.",
      "Why does the area involve a difference of squares while the perimeter involves a sum of radii?"],
    result:v=>compoundExperiment("amAnnulusBuild",v).report
  },
  amRoundEnd:{
    title:"Add a cap or cut a notch",fields:[field("Radius in cm",2,7),field("Rectangle length in cm",9,22),field("Cut inwards",0,1),view],
    guide:["The right-hand side is the diameter of a semicircle. The dashed line marks its old position.",
      "Flip the arc inwards or outwards. Track the three straight sides and compare the two areas.",
      "Can the area change while the total perimeter stays the same?"],
    result:v=>compoundExperiment("amRoundEnd",v).report
  },
  amAperture:{
    title:"Drill holes in a plate",fields:[field("Hole radius in cm",1,4),field("Plate length in cm",20,34,2),field("Number of holes",0,2),view],
    guide:["Try a solid plate, one hole and two identical holes. All holes are entirely inside the plate.",
      "Compare the outer perimeter with the length of all edges. Change the hole radius while keeping the plate fixed.",
      "Why is the rim of a hole added to the boundary when its area is subtracted?"],
    result:v=>compoundExperiment("amAperture",v).report
  },
  amTangentPocket:{
    title:"Trace the gap between two tangents",fields:[field("Radius in cm",3,12),field("Angle mark",1,gapAngles.length),field("Layer",0,2),view],
    guide:["Two tangents from P meet the circle at A and B. Switch between the entire pair of right triangles, the sector and the gap.",
      "Move P by changing the central angle. Use the right angle at A and half of angle AOB to calculate PA.",
      "Which straight lengths enclose the gap? Why does the sector have to be removed from the two triangles?"],
    result:v=>compoundExperiment("amTangentPocket",v).report
  },
  amJoinedFans:{
    title:"Join sectors along one ray",fields:[field("First radius in cm",3,9),field("Second radius in cm",3,9),
      field("First angle in tenths",5,25,5),field("Second angle in tenths",5,25,5),view],
    guide:["The two sectors share a centre. The dashed part of the horizontal ray is inside the combined shape.",
      "Drag the coloured handle along that ray to change the second radius. Make the radii equal and then unequal.",
      "What remains of the middle ray when you trace the entire outside edge?"],
    result:v=>compoundExperiment("amJoinedFans",v).report
  }
};
export const isAmCompoundCircularModel=(key:string):key is AmCompoundCircularModel=>Object.hasOwn(amCompoundCircularLabs,key);
