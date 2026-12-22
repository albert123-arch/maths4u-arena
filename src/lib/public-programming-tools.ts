import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {value} from "./public-fractions-tools";
export type ProgrammingModel="lpPlan"|"lpLevel"|"lpWhole";
export type Site=[number,number];
export const feasible=(n:number,x:number,y:number)=>x>=0&&y>=0&&x+2*y<=8&&2*x+y<=n;
export function candidates(n:number){
  const dots:Site[]=[];
  for(let x=0;x<=5;x++)for(let y=0;y<=4;y++)if(feasible(n,x,y))dots.push([x,y]);
  return dots;
}
// Vertex coordinates in sixths avoid floating point ties.
export function best([n,a,b]:number[],whole:boolean){
  const corners:Site[]=[[0,0],[3*n,0],[4*n-16,32-2*n],[0,24]];
  const points:Site[]=whole?candidates(n).map(([x,y])=>[6*x,6*y]):corners;
  const scores=points.map(([x,y])=>a*x+b*y),top=Math.max(...scores);
  const winners=points.filter((_,i)=>scores[i]===top);
  return {top:value(top,6),winners,places:winners.map(([x,y])=>"("+value(x,6)+", "+value(y,6)+")").join(" and ")};
}
export function level([,a,b,k]:number[]){
  const x=Math.max(0,(k-6*b)/a),z=Math.min(6,k/a);
  return x>z?[]:[[x,(k-a*x)/b],[z,(k-a*z)/b]];
}
const capacity:Limit=["Second limit",9,10,1];
const objective:Limit[]=[capacity,["Value of x",1,5,1],["Value of y",1,5,1]];
export const programmingLabs:Record<ProgrammingModel,Activity>={
  lpPlan:{
    title:"Check the resource limits",fields:[capacity,["Plan x",0,6,1],["Plan y",0,6,1]],
    guide:["Shading marks plans that exceed a limit. Both quantities must be non-negative.","Move the ring to each corner. Change the second limit and check whether the same plan still works.","Which limit is tight at each corner?"],
    result:([n,x,y])=>(feasible(n,x,y)?"Feasible":"Outside")+" · used "+(x+2*y)+" of 8 and "+(2*x+y)+" of "+n
  },
  lpLevel:{
    title:"Slide a line of equal value",fields:[...objective,["Target",1,30,1],["Show corners",0,1,1]],
    guide:["The dashed line joins plans of equal value. The resource limits are solid.","Increase the target until the line leaves the clear region. Compare with the values at the vertices.","When might the last contact be a whole edge?"],
    result:v=>{const p=best(v,false);return "Maximum "+p.top+" · "+(p.winners.length>1?"edge between ":"at ")+p.places;}
  },
  lpWhole:{
    title:"Compare whole batches",fields:[...objective,["Column",0,5,1],["One column",0,1,1]],
    guide:["Each dot is one feasible plan with whole numbers of batches.","Inspect one column at a time. The table lists the highest point in each column since each extra y increases the value.","Does rounding the continuous answer produce the best allowed plan?"],
    result:v=>{const p=best(v,true);return "Integer maximum "+p.top+" at "+p.places;}
  }
};
export const isProgrammingModel=(m:string):m is ProgrammingModel=>Object.hasOwn(programmingLabs,m);
