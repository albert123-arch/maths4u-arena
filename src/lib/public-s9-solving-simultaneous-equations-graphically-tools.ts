import type {Activity} from "./public-activities";
import {signedRatio} from "./public-s8-gradient-and-intercept-tools";
import {planeLine9} from "./public-s9-deducing-equations-from-graphs-tools";
import type {Point} from "./public-simple-plane-transformations-tools";

export function crossLines9([a,b,c,d,e,f]:number[]){
  const lines=[planeLine9(a,b,c),planeLine9(d,e,f)];
  const det=a*e-b*d,nx=c*e-b*f,ny=a*f-c*d;
  const point:Point|null=det?[nx/det,ny/det]:null;
  const report=det?"Common point ("+signedRatio(nx,det)+", "+signedRatio(ny,det)+")":
    lines.some(l=>!l.a&&!l.b)?"Choose two lines":nx||ny?"Parallel · no common point":"Same line · infinitely many points";
  return {lines,point,report};
}
export type Crossing9Model="s9CrossLines";
export const crossing9Labs:Record<Crossing9Model,Activity>={
  s9CrossLines:{
    title:"Intersect two lines",
    fields:[["Solid x coefficient",-8,8,1],["Solid y coefficient",-8,8,1],["Solid total",-32,32,1],
      ["Dashed x coefficient",-8,8,1],["Dashed y coefficient",-8,8,1],["Dashed total",-32,32,1],["Mark intersection",0,1,1],["Check coordinates",0,1,1]],
    guide:["Set the coefficients and totals in ax + by = c. Use two points per line to check your sketch.",
      "Predict the coordinates where the solid and dashed lines meet. Mark the point and trace to both axes.",
      "Change only the second total. Then try matching the coefficients too. Explain which systems have zero, one or many solutions."],
    result:v=>crossLines9(v).report
  }
};
export const isCrossing9Model=(m:string):m is Crossing9Model=>Object.hasOwn(crossing9Labs,m);
