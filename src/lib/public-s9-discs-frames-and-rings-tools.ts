import type {Activity} from "./public-activities";

export type DiscsFrames9Model="s9DiscArray"|"s9GrowingArcs";
export function discArray9([width,cols,rows]:number[]){
  const radius=width/(2*cols),height=rows*2*radius;
  const box=width*height,area=cols*rows*Math.PI*radius**2;
  return {box,area,gap:box-area,radius,height,edge:cols*rows*2*Math.PI*radius};
}
export function spiral9([unit,n]:number[]){
  let x=0,coefficient=0;
  const parts=Array.from({length:n},(_,i)=>{
    const r=(i+1)*unit,start=x;
    x+=(i%2?-2:2)*r;
    coefficient+=r;
    return {start,end:x,r};
  });
  return {parts,coefficient};
}
export const discsFrames9Labs:Record<DiscsFrames9Model,Activity>={
  s9DiscArray:{
    title:"Pack one disc in each square",
    fields:[["Tray width",2,100,1],["Columns",1,10,1],["Rows",1,10,1],["Show cells",0,1,1],["Show areas",0,1,1]],
    guide:["Each circle touches its square on four sides. Find the disc diameter by sharing the width between the columns.",
      "Match the row and column counts to keep the tray square. Try one, four and nine discs. Compare the empty area.",
      "Explain why the fraction covered is unchanged. Is the combined circumference also unchanged?"],
    result:v=>{const x=discArray9(v);return "Covered "+x.area.toFixed(2)+" · empty "+x.gap.toFixed(2)+" · total rim "+x.edge.toFixed(2)}
  },
  s9GrowingArcs:{
    title:"Follow a spiral of semicircles",
    fields:[["First radius",1,10,1],["Number of arcs",1,8,1],["Show diameters",0,1,1],["Show running length",0,1,1]],
    guide:["Trace the arcs in order from the starting mark. Each new radius is greater than the previous one by the first radius.",
      "Add one arc at a time. Compare the new length with the previous length. Do any straight diameters belong to the path?",
      "Predict a rule for the length in terms of the sum of the radii. Test it with a different initial radius."],
    result:v=>"Curved path "+spiral9(v).coefficient+"π units"
  }
};
export const isDiscsFrames9Model=(m:string):m is DiscsFrames9Model=>Object.hasOwn(discsFrames9Labs,m);
