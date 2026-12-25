import type {Activity} from "./public-activities";
import {boxMesh,camera,type Point3} from "./public-solid-view";

export function diffTable9([n,p,a,b,c]:number[]){
  const term=(i:number)=>a*i**p+b*i+c;
  const terms=Array.from({length:6},(_,i)=>term(i+1));
  const differences=(xs:number[])=>xs.slice(1).map((x,i)=>x-xs[i]);
  const first=differences(terms),second=differences(first);
  return {terms,first,second,answer:term(n),report:"Term "+n+" = "+term(n)+" · second differences "+second.join(", ")};
}
export function frameTiles9([n,mode]:number[]){
  const rows=mode===1?n+1:n,columns=mode===1?n+1:mode===2?n+2:n;
  const fixed=mode===3?4:0;
  const extra=rows*columns+fixed-n*n;
  return {rows,columns,fixed,extra,report:"Square "+n*n+" · orange "+extra+" · total "+(n*n+extra)};
}
export function patternBox9([n,h,stretch,gap,turn]:number[]){
  const view=camera(turn,23),width=n+stretch,unit=1+gap/100;
  const count=width*h*n;
  const cells=Array.from({length:count},(_,i)=>{
    const x=i%width,y=Math.floor(i/width)%h,z=Math.floor(i/(width*h));
    const centre:Point3=[(x-(width-1)/2)*unit,(y-(h-1)/2)*unit,(z-(n-1)/2)*unit];
    return {i,centre,depth:view(centre)[2],extra:x>=n};
  }).sort((a,b)=>a.depth-b.depth);
  return {width,cells,mesh:boxMesh(1,1,1),scale:222/(unit*Math.hypot(width,h,n)),report:width+" × "+n+" × "+h+" · "+count+" unit cubes"};
}
export type Patterns9Model="s9DifferenceTable"|"s9SquareExtras"|"s9CountLayers";
export const patterns9Labs:Record<Patterns9Model,Activity>={
  s9DifferenceTable:{
    title:"First and second differences",
    fields:[["Position n",1,1000,1],["Power p",1,3,1],["Power coefficient a",-5,8,1],["Additional linear coefficient b",-12,12,1],["Constant c",-40,50,1],["Reveal differences",0,2,1],["Test position",0,1,1]],
    guide:["The rule is a times n to the power p, plus b times n, plus c. Compare the first six terms.",
      "Subtract each entry from its neighbour to the right. Repeat with that row. Change c and watch what stays fixed.",
      "Choose any positive position up to 1000. Predict the entry before testing. Can you explain the pattern of differences from a drawing?"],
    result:v=>diffTable9(v).report
  },
  s9SquareExtras:{
    title:"Start with an n by n square",
    fields:[["Stage n",1,10,1],["Outer corner, two strips or four extras",1,3,1],["Mark added tiles",0,1,1],["Show counts",0,1,1]],
    guide:["Trace the original square. Decide how many extra tiles the design needs.",
      "Separate an L-shaped layer into two strips and a corner. Compare with two straight strips or a fixed group of four.",
      "Use the design to justify a rule for every positive integer n. Test the next stage."],
    result:v=>frameTiles9(v).report
  },
  s9CountLayers:{
    title:"Turn a growing cuboid",
    fields:[["Stage n",1,6,1],["Layers",1,4,1],["Extra columns",0,3,1],["Space between blocks (%)",0,50,5],["Turn (°)",0,359,1],["Reveal count",0,1,1]],
    guide:["The base is n units deep. Add the selected number of columns to n for its width. Count the cubes in one layer, including those hidden from view.",
      "Turn the model and separate the unit cubes. The gaps are for viewing only. Find the total as a product.",
      "Grow n but keep the extra columns and height fixed. Check whether the increase stays constant."],
    result:v=>patternBox9(v).report
  }
};
export const isPatterns9Model=(m:string):m is Patterns9Model=>Object.hasOwn(patterns9Labs,m);
