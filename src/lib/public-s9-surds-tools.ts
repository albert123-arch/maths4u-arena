import type {Activity} from "./public-activities";
export function rootBands9([r,p,d]:number[]){
  const x=p===2?Math.sqrt(r):Math.cbrt(r);
  const s=10**d,low=Math.floor(x*s+1e-10)/s,high=Number((low+1/s).toFixed(4));
  const perfect=Math.round(x)**p===r;
  const mid=Number(((low+high)/2).toFixed(4));
  const nearer=mid**p>r?low:high;
  const power=(v:number)=>Number((v**p).toFixed(9));
  const report=perfect?"Exact "+Math.round(x):low+" < root < "+high+" · nearer "+nearer;
  return {x,low,high,perfect,mid,nearer,power,report};
}
export type Estimate9Model="s9RootBands"|"s9RootCube";
export const estimate9Labs:Record<Estimate9Model,Activity>={
  s9RootBands:{
    title:"Test both sides of a root",
    fields:[["Number under root",1,2000,1],["Square or cube root",2,3,1],["Decimal places",0,2,1],["Test midpoint",0,1,1],["Show estimate",0,1,1]],
    guide:["Bracket the number between two consecutive squares or cubes. The large scale shows the interval for the root itself.",
      "Raise the halfway value to the same power. Compare with the number inside the root to find the nearer endpoint.",
      "Magnify by one decimal place. Explain why halfway on the root scale is rarely halfway between the powers."],
    result:v=>rootBands9(v).report
  },
  s9RootCube:{
    title:"Fit an edge to the volume",
    fields:[["Volume (cm³)",1,1500,1],["Whole or tenth steps",0,1,1],["Turn (°)",0,359,1],["Tilt (°)",-80,80,1],["Show bounds",0,1,1]],
    guide:["Rotate the cube and count the square faces. The volume is the edge length cubed. The picture is scaled to fit.",
      "Choose two candidate edges and cube them. For a close estimate choose tenths and compare again.",
      "For a positive edge, squaring the bounds and multiplying by six gives bounds for total surface area."],
    result:v=>rootBands9([v[0],3,v[1]]).report
  }
};
export const isEstimate9Model=(m:string):m is Estimate9Model=>Object.hasOwn(estimate9Labs,m);
