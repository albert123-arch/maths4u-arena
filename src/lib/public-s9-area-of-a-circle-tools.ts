import type {Activity} from "./public-activities";

export type CircleArea9Model="s9Slices"|"s9DiscGrid"|"s9Badge";
export function gridCount9(r:number){
  const cells=Array.from({length:4*r*r},(_,i)=>{
    const x=i%(2*r)-r,y=Math.floor(i/(2*r))-r;
    const far=Math.max(x*x,(x+1)**2)+Math.max(y*y,(y+1)**2);
    const near=Math.min(x*x,(x+1)**2)+Math.min(y*y,(y+1)**2);
    return {x,y,full:far<=r*r,touched:near<r*r};
  });
  const full=cells.filter(c=>c.full).length,part=cells.filter(c=>c.touched&&!c.full).length;
  return {cells,full,part,estimate:full+part/2};
}
export const badgeNames9=["Triangle","Rectangle","Semicircle","Empty"];
export function badge9([side,...parts]:number[]){
  const square=side*side,straight=square*(1+parts.filter(x=>x===1).length/4+parts.filter(x=>x===2).length/2);
  const curved=parts.filter(x=>x===3).length*square/8;
  return {straight,curved,area:straight+curved*Math.PI,frame:4*square};
}
export const circleArea9Labs:Record<CircleArea9Model,Activity>={
  s9Slices:{
    title:"Rearrange a circle",
    fields:[["Radius",1,30,.5],["Pairs of sectors",2,32,1],["Rearrange",0,1,1]],
    guide:["Each colour has half the total arc length. Predict how the pieces might form a shape like a rectangle.",
      "Rearrange the sectors in alternating directions. Increase the number of pairs and observe the wavy edges.",
      "As the slices get thinner the height approaches r and each long edge approaches πr. Explain why the area stays the same."],
    result:([r,n])=>2*n+" sectors · area "+r*r+"π ≈ "+(Math.PI*r*r).toFixed(2)
  },
  s9DiscGrid:{
    title:"Estimate a disc on square paper",
    fields:[["Radius in squares",2,14,1],["Highlight partial cells",0,1,1],["Show counts",0,1,1]],
    guide:["Count whole cells and cells partly covered by the disc. Ignore cells touching only at a point.",
      "Estimate the area by counting two partial cells as one. Compare with π times the radius squared.",
      "Explain why counting only whole cells gives a lower bound. How close is the half-cell estimate for three different radii?"],
    result:([r])=>{const {full,part,estimate}=gridCount9(r);return "Full "+full+" · partial "+part+" · estimate "+estimate}
  },
  s9Badge:{
    title:"Design a badge inside a square",
    fields:[["Central square side",2,20,1],["Top",1,4,1],["Right",1,4,1],["Bottom",1,4,1],["Left",1,4,1],["Show area",0,1,1]],
    guide:["The outside square has twice the side of the centre. Each added piece has the full centre side as its base or diameter and half that as its height.",
      "Change each side separately. Sketch the design and estimate its area as a fraction of the frame. Check by adding the pieces.",
      "Keep the centre fixed. Find two different patterns of equal area and a design covering more than half the frame."],
    result:v=>{const {area,frame}=badge9(v.slice(0,5));return "Badge "+area.toFixed(2)+" · frame "+frame+" square units"}
  }
};
export const isCircleArea9Model=(m:string):m is CircleArea9Model=>Object.hasOwn(circleArea9Labs,m);
