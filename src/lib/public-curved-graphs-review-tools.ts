import type {Activity} from "./public-activities";

export type CurvedReviewModel="rvFour"|"rvTangent";
export const four=[
  {name:"A",rule:"x² − 4",at:(x:number)=>x*x-4},
  {name:"B",rule:"4 − x²",at:(x:number)=>4-x*x},
  {name:"C",rule:"x + 2",at:(x:number)=>x+2},
  {name:"D",rule:"2 − x",at:(x:number)=>2-x}
];
const profiles=[
  {name:"y = x³ − 4x",at:(x:number)=>x**3-4*x,slope:(x:number)=>3*x*x-4,units:""},
  {name:"Mass (g) against time (h)",at:(x:number)=>80*2**(-x),slope:(x:number)=>-80*Math.LN2*2**(-x),units:" g/h"},
  {name:"y = x³ − 3x + 2",at:(x:number)=>x**3-3*x+2,slope:(x:number)=>3*x*x-3,units:""},
  {name:"y = 6 / x, positive branch",at:(x:number)=>6/x,slope:(x:number)=>-6/x**2,units:""}
];
export function localLine([id,x,step]:number[]){
  const src=profiles[id-1],y=src.at(x),m=src.slope(x),line=(t:number)=>y+m*(t-x);
  const a=Math.max(id===4?0.25:id===2?0:-1,x-step),b=x+step;
  return {...src,x,y,m,line,a,b};
}
export const curvedReviewLabs:Record<CurvedReviewModel,Activity>={
  rvFour:{
    title:"Compare four sketches",fields:[["Graph",1,4,1],["Trace x",-3,3,0.25],["Show equations",0,1,1]],
    guide:["All four graphs use the same scale. Look at their direction and vertical intercepts.","Trace the same input across all four. Predict the rule for the selected graph before revealing the equations.","Which pairs of graphs share an intercept? Is it the only point they share?"],
    result:([i,x])=>four[i-1].name+" at ("+x+", "+four[i-1].at(x)+")"
  },
  rvTangent:{
    title:"Read a tangent from the scale",fields:[["Graph",1,4,1],["Contact input",0.5,4,0.25],["Reach",0.5,2,0.25],["Show tangent",0,1,1]],
    guide:["Start with the solid curve. Choose a point and predict whether the rate of change is positive, negative or zero.","Show the tangent and use two readings on it. Mass readings use one decimal place. Check model uses the unrounded slope. The triangle stops at the left edge of the domain shown.","Why might rounding a pair of readings matter more on a short triangle?"],
    result:v=>{const d=localLine(v);return "Gradient ≈ "+Number(d.m.toFixed(3))+d.units;}
  }
};
export const isCurvedReviewModel=(m:string):m is CurvedReviewModel=>Object.hasOwn(curvedReviewLabs,m);
