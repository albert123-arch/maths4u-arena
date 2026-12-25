import type {Activity} from "./public-activities";
import {boxMesh,camera,type Mesh,type Point3} from "./public-solid-view";

export function inverseChain9([x,a,b,k]:number[]){
  const power=x**k,product=a*power,y=product+b;
  const back=k===2?Math.abs(x):x;
  return {power,product,y,back,report:"Output "+y+" · "+(k===2&&x?"two possible inputs ±"+back:"input "+back)};
}
export function sheet9([mass,tenths]:number[]){
  const t=tenths/10,score=100*mass/(tenths**2);
  return {t,score,report:"Mass "+mass+" g · thickness "+t+" mm · score "+Number(score.toFixed(4))};
}
export function outlineArea9([kind,a,b,h]:number[]){
  const area=kind===1?(a+b)*h/2:kind===2?2*a*b+Math.PI*b*b:3*Math.sqrt(3)*a*a/2;
  const perimeter=kind===2?2*a+2*Math.PI*b:kind===3?6*a:undefined;
  const label=kind===1?"Parallel sides "+a+" and "+b+" · height "+h:kind===2?"Straight length "+a+" · radius "+b:"Regular hexagon · side "+a;
  return {area,perimeter,label,report:"Area "+Number(area.toFixed(4))+(perimeter?" · perimeter "+Number(perimeter.toFixed(4)):"")};
}
export function cubeStack9([n,side,gap,turn]:number[]){
  const view=camera(turn,23),unit=side*(1+gap/100),mesh=boxMesh(side,side,side);
  const blocks=Array.from({length:n**3},(_,i)=>{
    const shift=[i%n,Math.floor(i/n)%n,Math.floor(i/(n*n))].map(k=>(k-(n-1)/2)*unit) as Point3;
    return {i,shift,z:view(shift)[2]};
  }).sort((a,b)=>a.z-b.z);
  const edge=n*side;
  return {blocks,mesh,unit,edge,report:n**3+" blocks · assembled edge "+edge+" cm · volume "+edge**3+" cm³"};
}
export function shiftedFace9(mesh:Mesh,shift:Point3,turn:number,scale:number){
  const view=camera(turn,23);
  const coords=mesh.points.map(p=>view([p[0]+shift[0],p[1]+shift[1],p[2]+shift[2]]));
  const centre=view(shift);
  return mesh.faces.flatMap(ids=>{
    const front=ids.reduce((sum,j)=>sum+coords[j][2],0)/ids.length>centre[2]+1e-8;
    return front?[ids.map(j=>[260+scale*coords[j][0],131-scale*coords[j][1]].join(",")).join(" ")]:[];
  });
}
export type Reverse9Model="s9UndoFormula"|"s9SheetScore"|"s9FormulaOutline"|"s9BuildCubes";
export const reverse9Labs:Record<Reverse9Model,Activity>={
  s9UndoFormula:{
    title:"Undo a formula in reverse order",
    fields:[["Input x",-12,12,1],["Multiplier a",1,12,1],["Added constant b",-24,24,1],["Power",1,3,1],["Reverse direction",0,1,1],["Reveal values",0,1,1]],
    guide:["Start with x. Raise to the indicated power, multiply by a and add b.",
      "Reverse the arrows and undo one operation at a time. Which step must come first?",
      "For power 2, compare x and −x. If x represents a positive length, which input is admissible?"],
    result:v=>inverseChain9(v).report
  },
  s9SheetScore:{
    title:"Mass and thickness",
    fields:[["Mass m (g)",1,80,1],["Thickness in tenths of a millimetre",1,30,1],["Unknown · score, mass or thickness",1,3,1],["Show missing value",0,1,1]],
    guide:["In this model the score is mass divided by thickness squared. Use grams and millimetres.",
      "Choose the unknown. Start with the two available quantities and decide which inverse operations to apply.",
      "Double the thickness with mass fixed. Explain the effect on the score. Values are shown to four decimal places at most."],
    result:v=>sheet9(v).report
  },
  s9FormulaOutline:{
    title:"Find a length from an area",
    fields:[["Trapezium, stadium or regular hexagon",1,3,1],["First parallel length, straight length or side",1,30,1],["Second parallel length or radius",1,20,1],["Trapezium height",1,16,1],["Division method",0,2,1],["Show check",0,1,1]],
    guide:["Trace the boundary and decide which measurements matter. A stadium uses two straight sections and two semicircular ends.",
      "Mark the trapezium midline or choose two different dissections of the regular hexagon.",
      "Write the area formula and recover a missing dimension. Keep π and square roots exact until the final check."],
    result:v=>outlineArea9(v).report
  },
  s9BuildCubes:{
    title:"Assemble a larger cube",
    fields:[["Blocks per edge",1,4,1],["Small edge (cm)",1,12,1],["Separate blocks (%)",0,60,5],["Turn (°)",0,359,1],["Show results",0,1,1]],
    guide:["Count the blocks along each of the three directions. Pull the blocks apart to inspect the interior.",
      "Ignore the display gaps. Predict the edge of the assembled cube and compare the volumes.",
      "Recover the small edge from a total volume by two methods."],
    result:v=>cubeStack9(v).report
  }
};
export const isReverse9Model=(m:string):m is Reverse9Model=>Object.hasOwn(reverse9Labs,m);
