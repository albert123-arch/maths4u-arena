import type {Activity} from "./public-activities";
import type {Point3} from "./public-solid-view";
import {slidingPrism8} from "./public-s8-calculating-the-volume-of-triangular-prisms-tools";

export type PrismArea9Model="s9CylinderSkin"|"s9CylinderPair"|"s9Shelter";
export const neatArea9=(n:number)=>Number(n.toFixed(4));
export function skin9([radius,height,ends,unroll]:number[]){
  const angle=Math.PI*(1-unroll/100),tilt=Math.PI*unroll/200;
  const width=2*Math.PI*radius,wrap=2*radius*height,area=wrap+ends*radius**2;
  function edge(t:number,y:number):Point3{
    if(angle===0)return [t*width/2,y,0];
    const R=radius*Math.PI/angle;
    return [R*Math.sin(t*angle),y,R*(1-Math.cos(t*angle))];
  }
  const strip=[-1,1].map(sign=>Array.from({length:65},(_,i)=>edge((i-32)/32,sign*height/2)));
  const caps=Array.from({length:ends},(_,i)=>Array.from({length:64},(_,j):Point3=>{
    const u=j*Math.PI/32,z=radius*(1-Math.cos(u));
    return [radius*Math.sin(u),(i?1:-1)*(height/2+z*Math.sin(tilt)),z*Math.cos(tilt)];
  }));
  return {width,wrap,area,strip,caps};
}
export function compareCylinders9([radius,height,r2,lock,h2]:number[]){
  const volume=radius**2*height,h=lock?volume/r2**2:h2;
  return {volume,height:h,other:lock?volume:r2**2*h2,area:2*radius*(radius+height),second:2*r2*(r2+h)};
}
export function shelter9([width,rise,length,floor,ends,equal]:number[]){
  const h=equal?width*Math.sqrt(3)/2:rise;
  const slant=Math.hypot(width/2,h),roof=2*slant*length,base=width*length,end=width*h/2;
  return {h,slant,roof,base,end,area:roof+floor*base+ends*end,mesh:slidingPrism8(width,h,length,50)};
}
const turn:Activity["fields"][number]=["Turn (degrees)",0,359,1];
export const prismArea9Labs:Record<PrismArea9Model,Activity>={
  s9CylinderSkin:{
    title:"Open the cylinder into a net",
    fields:[["Radius",.5,20,.5],["Height",.5,40,.5],["Circular ends",0,2,1],["Unroll (%)",0,100,5],turn,["Show areas",0,1,1]],
    guide:["Imagine a vertical cut along the back of the curved surface. Open the strip while preserving its length. Turn to face the flat net.",
      "Remove one or both circles. The curved sheet is unchanged. Which version models a label, an open pot or a closed can?",
      "Compare the width with the circumference. Area values shown are coefficients of π in square units."],
    result:v=>{const r=skin9(v);return "Wrap "+r.wrap+"π · exposed "+r.area+"π"}
  },
  s9CylinderPair:{
    title:"Keep volume or height?",
    fields:[["Radius A",1,10,1],["Height A",1,30,1],["Radius B",1,10,1],["Match volumes",0,1,1],["B height when unlocked",1,30,1],turn,["Show areas",0,1,1]],
    guide:["Two closed cylinders share a scale. Try the same height with twice the radius. Compare lateral and total area.",
      "Lock the volumes. The model chooses the height of B for you. Try doubling its radius. Does the height halve?",
      "Find equal-volume designs that use different amounts of material. Coefficients of π are rounded to four decimal places when needed."],
    result:v=>{const r=compareCylinders9(v);return "Areas "+r.area+"π and "+neatArea9(r.second)+"π"}
  },
  s9Shelter:{
    title:"Choose the fabric panels",
    fields:[["End width",1,20,.5],["Rise when adjustable",.5,20,.5],["Length",1,30,.5],["Include floor",0,1,1],["Include end panels",0,2,1],["Equilateral end",0,1,1],turn,["Show calculation",0,1,1]],
    guide:["An isosceles triangle forms each end. The perpendicular from the ridge halves the width. Identify the sloping sides before finding the roof area.",
      "Add a floor and choose how many triangular panels to include. Turn the wire frame to check each panel.",
      "Switch to an equilateral end. Now the width determines the height. Which measurements are still independent?"],
    result:v=>{const r=shelter9(v);return "Slant ≈ "+neatArea9(r.slant)+" · fabric ≈ "+neatArea9(r.area)}
  }
};
export const isPrismArea9Model=(m:string):m is PrismArea9Model=>Object.hasOwn(prismArea9Labs,m);
