import type {Activity} from "./public-activities";
import {planeLine9} from "./public-s9-deducing-equations-from-graphs-tools";

export function lensRead9([m,c,n,d,zoom,dx,dy]:number[]){
  const exact=m!==n,step=[1,0.1,0.01][zoom],digits=zoom+1;
  const x=exact?(d-c)/(m-n):0,y=m*x+c;
  const cx=Math.round(x/step)*step,cy=Math.round(y/step)*step;
  const u=cx+dx*step,w=cy+dy*step;
  const label="Solid "+planeLine9(-m,1,c).equation+" · dashed "+planeLine9(-n,1,d).equation;
  const fmt=(a:number)=>Number(a.toFixed(digits)).toString();
  const report=exact?"Point ("+fmt(u)+", "+fmt(w)+") · vertical errors "+fmt(w-m*u-c)+" and "+fmt(w-n*u-d):
    c===d?"Coincident lines":"Distinct parallel lines";
  return {cx,cy,u,w,step,label,report,fmt};
}
export type Lens9Model="s9LineLens";
export const lens9Labs:Record<Lens9Model,Activity>={
  s9LineLens:{
    title:"Magnify the crossing",
    fields:[["First gradient",-8,8,1],["First intercept",-14,14,1],["Second gradient",-8,8,1],["Second intercept",-14,14,1],["Decimal places on grid",0,2,1],["Horizontal steps",-4,4,1],["Vertical steps",-4,4,1],["Test reading",0,1,1]],
    guide:["Each grid centres on a grid point close to the crossing. The edges are scale labels. The origin can be outside the window.",
      "Change the scale to tenths or hundredths. Use horizontal and vertical steps to position the marker.",
      "Test the marker. Each vertical error is the chosen y minus the value from one line at the chosen x. Can a small change in x make a large difference?"],
    result:v=>lensRead9(v).report
  }
};
export const isLens9Model=(m:string):m is Lens9Model=>Object.hasOwn(lens9Labs,m);
