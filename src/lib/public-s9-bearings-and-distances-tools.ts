import type {Activity} from "./public-activities";
import {compassPoint,bearingText} from "./public-scale-drawings-tools";

export function signal9([a,b,span,scale]:number[]){
  const u=compassPoint(a,1),v=compassPoint(b,1);
  const det=u.x*v.y-v.x*u.y;
  const along=span*v.y/det,other=span*u.y/det;
  const fix=Math.abs(det)>1e-9&&along>1e-8&&other>1e-8?{x:along*u.x,y:along*u.y}:null;
  const label="A "+bearingText(a)+" · B "+bearingText(b)+" · AB "+span+" cm";
  const report=fix?"AP ≈ "+Number((along*scale).toFixed(2))+" km · BP ≈ "+Number((other*scale).toFixed(2))+" km":"No unique crossing ahead of both stations";
  return {u,v,fix,span,scale,label,report};
}
export type Fix9Model="s9Signal"|"s9Flight";
export const fix9Labs:Record<Fix9Model,Activity>={
  s9Signal:{
    title:"Find a beacon with two bearings",
    fields:[["Bearing from A",0,359,1],["Bearing from B",0,359,1],["AB on map (cm)",1,16,1],["Kilometres per cm",1,20,1],["Show B ray",0,1,1],["Test fix",0,1,1]],
    guide:["B is due east of A. Trace the solid ray clockwise from north at A. Decide which possible signals it includes.",
      "Add the dashed ray at B. Locate a point ahead of both stations. The map rescales to keep the crossing visible.",
      "Test the fix. Compare distances as you change only the scale. What happens when the rays point away from each other?"],
    result:v=>signal9(v).report
  },
  s9Flight:{
    title:"Compare a route with a scale bar",
    fields:[["Bar length (cm)",1,10,1],["Bar distance (km)",10,1500,10],["Route (mm)",10,200,1],["Compare distances",0,1,1]],
    guide:["Compare the two bars by their labelled lengths. They share a scale even if your screen changes size.",
      "Convert millimetres to centimetres before finding the route as a multiple of the scale bar.",
      "Keep the route fixed and double the distance marked on the bar. Predict and check the effect."],
    result:([cm,km,mm])=>"Route ≈ "+Number((mm*km/(10*cm)).toFixed(2))+" km"
  }
};
export const isFix9Model=(m:string):m is Fix9Model=>Object.hasOwn(fix9Labs,m);
