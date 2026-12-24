import type {Activity} from "./public-activities";

export function matchedFaces([w,d,h,pair,open]:number[]){
  const face=[w*d,w*h,d*h],counts=[open?1:2,2,2];
  const total=face.reduce((s,v,i)=>s+v*counts[i],0);
  return {face,counts,total,selected:face[pair]*counts[pair],volume:w*d*h};
}
export function paintOrder([w,d,h,coats,coverage,base]:number[]){
  const walls=2*h*(w+d),surface=walls+w*d*(base+1),required=surface*coats;
  return {walls,surface,required,tins:Math.ceil(required/coverage)};
}
export type NetFacesModel="s7FacePairs"|"s7PaintTins";
export const netFacesLabs:Record<NetFacesModel,Activity>={
  s7FacePairs:{title:"Match a box to its net",
    fields:[["Width",1,20,1],["Depth",1,20,1],["Height",1,20,1],["Pair · top, front or side",0,2,1],["Remove lid",0,1,1],["Turn (°)",0,359,1]],
    guide:["Turn the box to find the marked faces. The net stays flat. Match the long edges in the net to edges of the box.",
      "Choose a new pair. Which two measurements give the area of each face? Trace the hidden partner on the net.",
      "Take off the lid. Predict how much surface is left. Check whether the area removed is the same for every box."],
    result:v=>{const f=matchedFaces(v);return "Marked area "+f.selected+" · total "+f.total+" square units";}
  },
  s7PaintTins:{title:"How many tins?",
    fields:[["Width (m)",1,15,1],["Depth (m)",1,15,1],["Height (m)",1,12,1],["Coats",1,3,1],["One tin covers (m²)",1,100,1],["Paint underneath too",0,1,1],["Turn (°)",0,359,1]],
    guide:["Paint the four vertical faces and the top. Decide whether the base is also painted.",
      "Allow for the number of coats. Choose the coverage of a tin and predict the number of whole tins needed.",
      "Change the dimensions to use the last tin exactly. How much spare coverage is there after adding a coat?"],
    result:v=>{const r=paintOrder(v);return r.required+" m² to cover · "+r.tins+" whole "+(r.tins===1?"tin":"tins");}
  }
};
export const isNetFacesModel=(m:string):m is NetFacesModel=>Object.hasOwn(netFacesLabs,m);
