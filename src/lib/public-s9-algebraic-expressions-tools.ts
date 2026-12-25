import type {Activity} from "./public-activities";
import {boxMesh,type Mesh,type Point3} from "./public-solid-view";
import {building} from "./public-s8-3d-shapes-tools";

export function wordRoute9([x,m,b,rule,first]:number[]){
  const operation=["square","cube","square root","cube root"][rule-1];
  const transform=(n:number)=>rule===1?n*n:rule===2?n**3:rule===3?Math.sqrt(n):Math.cbrt(n);
  const input=first?x:m*x+b,possible=rule!==3||input>=0;
  const changed=possible?transform(input):0;
  const result=first?m*changed+b:changed;
  const tidy=(n:number)=>Number(n.toFixed(4));
  return {operation,input,possible,changed:tidy(changed),result:tidy(result),
    report:possible?"Input "+x+" · output "+tidy(result):"A negative number has no real square root"};
}
export function mount9([x,m,a,b]:number[]){
  const w=m*x,h=x,W=w+2*a,H=h+2*b,card=W*H,visible=card-w*h;
  return {w,h,W,H,card,visible,report:W+" × "+H+" cm · total "+card+" cm² · visible border "+visible+" cm²"};
}
export function solidWords9([k,x]:number[]){
  const name=["Cube","Gable prism","Regular octahedron"][k-1];
  const length=x/Math.SQRT2;
  const points:Point3[]=[[length,0,0],[0,0,length],[-length,0,0],[0,0,-length],[0,length,0],[0,-length,0]];
  const mesh:Mesh=k===1?boxMesh(x,x,x):k===2?building([2*x,3*x,x,x]):
    {points,faces:[4,5].flatMap(t=>[0,1,2,3].map(i=>[i,(i+1)%4,t]))};
  const report=k===1?"Surface "+6*x*x+" cm² · volume "+x**3+" cm³":
    k===2?"End "+3*x*x+" cm² · volume "+9*x**3+" cm³":"8 triangles · 12 edges · total edge length "+12*x+" cm";
  return {name,mesh,report};
}
export type ModelWords9Model="s9WordRoute"|"s9DisplayMount"|"s9AlgebraSolid";
export const modelWords9Labs:Record<ModelWords9Model,Activity>={
  s9WordRoute:{
    title:"Read the order of a rule",
    fields:[["Input x",-20,150,1],["Multiplier",1,9,1],["Add",-20,25,1],["Square, cube, square root or cube root",1,4,1],["Apply power or root first",0,1,1],["Show values",0,1,1]],
    guide:["Read each instruction in order. A power or root applies to everything in its input box.",
      "Change the order. Predict which inputs will give a different result. Check negatives and zero too.",
      "Readings show up to four decimal places. Keep exact values for the calculation."],
    result:v=>wordRoute9(v).report
  },
  s9DisplayMount:{
    title:"A photograph and its mount",
    fields:[["Photo height x (cm)",1,36,1],["Width as a multiple of x",1,4,1],["Left and right margin (cm)",0,8,1],["Top and bottom margin (cm)",0,8,1],["Draw diagonal",0,1,1],["Show areas",0,1,1]],
    guide:["The photograph is centred. Count each margin twice when finding the card dimensions.",
      "Write the product for the whole card. Subtract the photograph to find the exposed part.",
      "Draw the photo diagonal. Which two lengths enter the sum of squares?"],
    result:v=>mount9(v).report
  },
  s9AlgebraSolid:{
    title:"Read dimensions in three dimensions",
    fields:[["Cube, gable prism or octahedron",1,3,1],["Value of x (cm)",1,20,1],["Turn (°)",0,359,1],["Tilt (°)",-85,85,1],["Show check",0,1,1]],
    guide:["Rotate the solid and choose the quantity you are modelling. Separate lengths, areas and volumes.",
      "For the gable, combine a rectangle and a triangle on one end. For the octahedron count one shared edge only once.",
      "Predict the effect of doubling x before checking the measurements."],
    result:v=>solidWords9(v).report
  }
};
export const isModelWords9Model=(m:string):m is ModelWords9Model=>Object.hasOwn(modelWords9Labs,m);
