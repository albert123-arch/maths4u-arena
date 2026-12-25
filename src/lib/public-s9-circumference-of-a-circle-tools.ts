import type {Activity} from "./public-activities";

export type Circumference9Model="s9CircularLanes";
export function lanes9([r,gap,laps,angle]:number[]){
  const revolutions=laps+angle/360;
  const distance=2*Math.PI*revolutions;
  return {inner:r*distance,outer:(r+gap)*distance,extra:gap*distance};
}
export const circumference9Labs:Record<Circumference9Model,Activity>={
  s9CircularLanes:{
    title:"Match two circular paths",
    fields:[["Inner radius (m)",2,80,.5],["Distance between paths (m)",.5,10,.5],["Complete laps",0,20,1],["Extra turn (°)",0,360,1],["Reveal difference",0,1,1]],
    guide:["Both runners travel through the same angle. Predict the longer path. Compare their distances after a quarter turn and a complete lap.",
      "Keep the distance between paths fixed. Change the inner radius. Compare the additional distance travelled in the outer lane.",
      "Subtract the two circumference formulae to explain why only the gap and number of turns determine the difference."],
    result:v=>{const {inner,outer,extra}=lanes9(v);return "Inner "+inner.toFixed(2)+" m · outer "+outer.toFixed(2)+" m · extra "+extra.toFixed(2)+" m"}
  }
};
export const isCircumference9Model=(m:string):m is Circumference9Model=>Object.hasOwn(circumference9Labs,m);
