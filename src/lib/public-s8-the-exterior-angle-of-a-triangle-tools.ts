import type {Activity} from "./public-activities";

export type TriangleTurnsModel="s8Exterior"|"s8ParallelCut"|"s8TipWalk";

export function starPath([c,d,count]:number[]){
  const positions=[0,72,144+c,216+d,288];
  // At vertex i the two diagonals meet the ends of the gap from i+2 to i+3.
  const gaps=positions.map((x,i)=>(positions[i+1]??360)-x);
  const tips=positions.map((_,i)=>gaps[(i+2)%5]/2);
  const order=[0,2,4,1,3],turned=order.slice(0,count).reduce((sum,i)=>sum+180-tips[i],0);
  return {positions,tips,order,turned};
}

export const triangleTurnsLabs:Record<TriangleTurnsModel,Activity>={
  s8Exterior:{
    title:"Extend the base at C",
    fields:[["Angle A (°)",20,120,1],["Angle B (°)",20,120,1],["Show parallel",0,1,1],["Match the arcs",0,1,1]],
    guide:["Predict what happens to the outside angle if A grows while B stays fixed.",
      "Extend BC to D. Draw the parallel through A and mark the matching arcs. Change the two remote angles in opposite directions.",
      "Can you keep the exterior fixed? Explain why using two different sums of 180°."],
    result:([a,b])=>a+b>=180?"No triangle · A and B must total less than 180°":
      "Interior C = "+(180-a-b)+"° · exterior ACD = "+(a+b)+"° · A + B = "+(a+b)+"°"
  },
  s8ParallelCut:{
    title:"Slide a parallel cut",
    fields:[["Base angle A (°)",35,78,1],["Base angle B (°)",35,78,1],["Cut height (%)",26,60,1],["Add a second cut",0,1,1]],
    guide:["D is on AC and E is on BC. Which angles at the cut correspond to the base angles?",
      "Move DE without changing its direction. Add a second cut and compare all the smaller triangles at the top.",
      "Find a change that affects the size of the small triangle but leaves its exterior angles fixed."],
    result:([a,b])=>"Angles CDE and DEC · "+a+"°, "+b+"° · exterior turns "+(180-a)+"°, "+(180-b)+"°"
  },
  s8TipWalk:{
    title:"Walk around five tips",
    fields:[["Move C clockwise (°)",-18,18,2],["Move D clockwise (°)",-18,18,2],["Turns completed",0,5,1],["Mark triangle ALR",0,1,1]],
    guide:["Trace A, C, E, B, D and back to A. Only turn at a tip. How many times will your direction rotate?",
      "Step through the turns. Move C and D to make the tips unequal and repeat the walk.",
      "At each tip the turn and the inside angle add to 180°. How can the total turn tell you the sum of the tips?"],
    result:v=>{
      const {tips,turned}=starPath(v);
      return "Tips A to E · "+tips.join("°, ")+"° · tip sum "+tips.reduce((a,b)=>a+b,0)+"° · turned "+turned+"°";
    }
  }
};
export const isTriangleTurnsModel=(m:string):m is TriangleTurnsModel=>Object.hasOwn(triangleTurnsLabs,m);
