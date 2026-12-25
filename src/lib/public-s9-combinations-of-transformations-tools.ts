import type {Activity} from "./public-activities";
import {add,reflect,shapeAt,showPoint,turn,type Point} from "./public-simple-plane-transformations-tools";

export const moves9:{name:string;act:(p:Point)=>Point}[]=[
  {name:"Move 3 right and 2 up",act:p=>add(p,[3,2])},
  {name:"Reflect in the x-axis",act:p=>reflect(p,1,0)},
  {name:"Reflect in the y-axis",act:p=>reflect(p,0,0)},
  {name:"Reflect in y = x",act:p=>reflect(p,2,0)},
  {name:"Turn 90° anticlockwise about (0, 0)",act:p=>turn(p,[0,0],1)},
  {name:"Turn 90° clockwise about (0, 0)",act:p=>turn(p,[0,0],-1)},
  {name:"Turn 180° about (1, 1)",act:p=>turn(p,[1,1],2)},
  {name:"Reflect in x = 2",act:p=>reflect(p,0,2)},
  {name:"Move 3 left and 2 down",act:p=>add(p,[-3,-2])},
  {name:"Move 4 right",act:p=>add(p,[4,0])},
  {name:"Reflect in y = 2",act:p=>reflect(p,1,2)},
  {name:"Reflect in y = −x",act:p=>reflect(p,3,0)}
];
export function runRoute9([x,y,shape,first,second,swap]:number[]){
  const a=moves9[(swap?second:first)-1],b=moves9[(swap?first:second)-1];
  const start=shapeAt(x,y,shape),middle=start.map(a.act),finish=middle.map(b.act);
  const reverse=start.map(b.act).map(a.act);
  const same=reverse.every(([x,y],i)=>x===finish[i][0]&&y===finish[i][1]);
  return {start,middle,finish,reverse,same,a:a.name,b:b.name};
}
export const docks9:Point[][]=[
  [[4,-3],[8,-3],[4,-5]],
  [[-1,-1],[-1,-5],[-3,-1]],
  [[-1,1],[-1,5],[-3,1]],
  [[5,1],[9,1],[5,3]]
];
export function matchRoute9([dock,a,b]:number[]){
  const path=runRoute9([1,1,1,a,b,0]),target=docks9[dock-1];
  const hits=target.filter(([x,y],i)=>x===path.finish[i][0]&&y===path.finish[i][1]).length;
  return {...path,target,hits};
}
export type Routes9Model="s9Chain"|"s9MatchRoute";
const first:Activity["fields"][number]=["Move A",1,moves9.length,1],second:Activity["fields"][number]=["Move B",1,moves9.length,1];
export const routes9Labs:Record<Routes9Model,Activity>={
  s9Chain:{
    title:"Follow a pair of moves",
    fields:[["Starting x",-6,6,1],["Starting y",-6,6,1],["Point, triangle, rectangle or arrow",0,3,1],first,second,["Reverse order",0,1,1],["Steps shown",0,2,1],["Compare both endings",0,1,1]],
    guide:["Select the two moves. Draw the first image before advancing one step. Use the intermediate coordinates for the next instruction.",
      "Reverse the order and compare matching vertices. A single agreement for one point may hide a difference elsewhere.",
      "Change to the triangle or arrow. Compare distances and angles in the two images even when they finish in different places."],
    result:v=>{const r=runRoute9(v);return "A′ "+showPoint(r.middle[0])+" · A″ "+showPoint(r.finish[0])}
  },
  s9MatchRoute:{
    title:"Land a triangular marker",
    fields:[["Target",1,docks9.length,1],first,second,["Steps shown",0,2,1]],
    guide:["The stationary target is dotted. Match the three labelled vertices in order, starting from the same triangle each time.",
      "Choose two instructions. Step through the intermediate position, then compare all three final points.",
      "Give the instructions to a partner. Ask them to find a second route to the same target or explain a failed attempt."],
    result:v=>matchRoute9(v).hits+" of 3 target vertices match"
  }
};
export const isRoutes9Model=(m:string):m is Routes9Model=>Object.hasOwn(routes9Labs,m);
