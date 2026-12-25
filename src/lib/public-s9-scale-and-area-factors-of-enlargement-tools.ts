import type {Activity} from "./public-activities";

export function scaleCard9([w,h,k,m,linked]:number[]){
  const l=linked?k:m;
  const p=2*(w+h),area=w*h,W=w*k,H=h*l,P=2*(W+H),A=W*H;
  const similar=k===l;
  return {w,h,k,l,p,area,W,H,P,A,similar,report:"Perimeter "+P+" cm · area "+A+" cm² · "+(similar?"scale "+k:"unequal factors")};
}
export type ScaleArea9Model="s9ScaleCard";
export const scaleArea9Labs:Record<ScaleArea9Model,Activity>={
  s9ScaleCard:{
    title:"Compare growth along and across",
    fields:[["Original width (cm)",1,16,1],["Original height (cm)",1,16,1],["Horizontal factor",1,8,1],["Vertical factor when independent",1,8,1],["Link the factors",0,1,1],["Tiles or factor plot",0,1,1],["Reveal measurements",0,1,1]],
    guide:["The outlined shape is built from copies of the small rectangle. Count the copies along and across, then trace the perimeter.",
      "With linked factors switch to the plot. The horizontal axis shows the length factor. Compare the perimeter and area factors on the vertical axis.",
      "Unlink the factors in the tile view to test a stretch instead. Corresponding horizontal and vertical sides must have the same ratio for an enlargement without rotation."],
    result:v=>scaleCard9(v).report
  }
};
export const isScaleArea9Model=(m:string):m is ScaleArea9Model=>Object.hasOwn(scaleArea9Labs,m);
