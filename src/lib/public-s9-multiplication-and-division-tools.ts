import type {Activity} from "./public-activities";
import {align,value} from "./public-fractions-tools";

export function sumPower9([a,b,c,d,k]:number[]){
  const {den,left,right}=align([a,b,c,d]);
  const group=value((left+right)**k,den**k),split=value(left**k+right**k,den**k);
  return {left,right,den,k,group,split,report:"Sum raised to power "+group+" · separate powers "+split};
}
export function roverGap9([head,a,b,t]:number[]){
  const distA=a*t,distB=b*t,x=distA,y=head+distB,gap=Math.abs(x-y);
  return {distA,distB,x,y,gap,report:"A at "+x/100+" m · B at "+y/100+" m · gap "+gap/100+" m"};
}
export function parcel9([n,m,p,order]:number[]){
  const total=n*m,left=total%p,count=Math.floor(total/p),inspected=Math.min(n,order)*m;
  return {total,left,count,inspected,report:total/100+" kg · "+count+" full packs · "+left/100+" kg left"};
}
export type Inverse9Model="s9PowerPair"|"s9Rovers"|"s9Parcel";
export const inverse9Labs:Record<Inverse9Model,Activity>={
  s9PowerPair:{
    title:"What does the index cover?",
    fields:[["A numerator",1,25,1],["A denominator",1,24,1],["B numerator",0,24,1],["B denominator",1,24,1],["Power",2,3,1],["Show comparison",0,1,1]],
    guide:["Start with B equal to zero. Find the square or cube of A.",
      "Increase B. Compare the two marked squares with the entire square. The remaining rectangles each have area AB.",
      "Switch to cubes. Imagine the two marked squares as bases with heights A and B respectively. What is missed if only the separate cubes are counted?"],
    result:v=>sumPower9(v).report
  },
  s9Rovers:{
    title:"Measure two moving positions",
    fields:[["B head start (cm)",0,600,5],["A speed (cm/s)",1,150,1],["B speed (cm/s)",1,150,1],["Elapsed seconds",0,40,1],["Show readings",0,1,1]],
    guide:["Both rovers travel in the same direction. Set the time to zero and read the initial gap.",
      "Advance one second at a time. Compare distances travelled with positions measured from the same origin.",
      "Find the moment the lead changes. The gap is a distance, so use the positive difference."],
    result:v=>roverGap9(v).report
  },
  s9Parcel:{
    title:"Repack a delivery",
    fields:[["Bags",1,24,1],["Mass per bag in hundredths of a kg",1,500,1],["Pack size in hundredths of a kg",1,300,1],["Inspect bag",1,24,1],["Reveal counts",0,1,1]],
    guide:["Estimate the total mass and the number of complete packs before measuring.",
      "Inspect the running mass after each bag. Each division on the lower strip marks a pack or a group of packs.",
      "Check that the mass of all complete packs plus the unused mass equals the original delivery."],
    result:v=>parcel9(v).report
  }
};
export const isInverse9Model=(m:string):m is Inverse9Model=>Object.hasOwn(inverse9Labs,m);
