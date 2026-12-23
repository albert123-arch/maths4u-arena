import type {Activity} from "./public-activities";

export type SymmetryReviewModel="syStamp";
// Row-major positions in a square five-by-five frame.
export const stamps=[
  [0,4,12,20,24],
  [10,11,12,13,14],
  [0,1,2,3,4,7,12,17,22],
  [0,1,2,3,4,8,12,16,20,21,22,23,24],
  [1,22],
  [1,9,15,23],
  [0,24],
  [0,4,20]
];
export const actions=["Vertical mirror","Horizontal mirror","Rising diagonal","Falling diagonal","Turn 90°","Turn 180°","Turn 270°","Turn 360°"];
export function moveCell(i:number,op:number){
  const x=i%5,y=Math.floor(i/5);
  const [u,v]=[[4-x,y],[x,4-y],[4-y,4-x],[y,x],[4-y,x],[4-x,4-y],[y,4-x],[x,y]][op-1];
  return 5*v+u;
}
export function stampCheck([id,op]:number[]){
  const cells=stamps[id-1],next=cells.map(c=>moveCell(c,op));
  const matches=actions.map((_,i)=>cells.every(c=>cells.includes(moveCell(c,i+1))));
  return {cells,next,match:matches[op-1],mirrors:matches.slice(0,4).filter(Boolean).length,order:matches.slice(4).filter(Boolean).length};
}
export const symmetryReviewLabs:Record<SymmetryReviewModel,Activity>={
  syStamp:{
    title:"Test a square stamp",
    fields:[["Stamp",1,8,1],["Test",1,8,1],["Mark differences",0,1,1]],
    guide:["Read the left stamp first. The square border is part of the design. The copy on the right has been reflected or turned clockwise.","Try four mirror lines and four rotations. Ring the changed cells to find a counterexample. Switch the marks off to compare again.","Which stamp returns after a quarter-turn but changes in every reflection?"],
    result:v=>{const p=stampCheck(v);return (p.match?"Match":"No match")+" · mirrors "+p.mirrors+" · order "+p.order;}
  }
};
export const isSymmetryReviewModel=(m:string):m is SymmetryReviewModel=>m==="syStamp";
