import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {value} from "./public-fractions-tools";

export type InequalitiesModel="iqRay"|"iqBetween"|"iqMove"|"iqSolve"|"iqChain";
export const symbol=(right:number,closed:number)=>right?(closed?"≥":">"):(closed?"≤":"<");
export const holds=(a:number,b:number,right:number,inclusive:number)=>a===b?!!inclusive:right?a>b:a<b;
export function expr(a:number,b:number){
  return a?(a===1?"":a===-1?"−":String(a))+"x"+(b>0?" + "+b:b<0?" − "+(-b):""):String(b);
}
export const quotient=(n:number,d:number)=>value(n*Math.sign(d),Math.abs(d));
export function interval([a,b,l,r]:number[]){
  const lo=a/2,hi=b/2;
  const list=Array.from({length:21},(_,k)=>k-10).filter(k=>holds(k,lo,1,l)&&holds(k,hi,0,r));
  return {lo,hi,list,notation:lo+" "+symbol(0,l)+" x "+symbol(0,r)+" "+hi};
}
export function transform([a,b,k,shift]:number[]){
  const u=k*a+shift,v=k*b+shift;
  return {u,v,order:u===v?"=":u<v?"<":">"};
}
// a x + b compared with c x + d. The last two entries select direction and inclusion.
export const examples:number[][]=[
  [1,4,0,10,0,0],
  [1,-6,0,-9,1,1],
  [3,0,0,15,0,1],
  [2,5,0,13,1,0],
  [-2,0,0,8,0,0],
  [-3,7,0,1,1,1],
  [-4,-5,0,3,0,1],
  [5,2,0,9,1,0],
  [5,2,2,14,0,0],
  [2,9,5,-3,1,1],
  [1,-4,3,6,0,1],
  [-2,7,1,1,1,0],
  [4,-5,1,3,1,1],
  [-3,2,-1,9,0,0],
  [7,2,7,6,0,0],
  [4,1,4,1,1,0],
  [3,-6,0,12,0,1],
  [-2,6,0,15,1,0],
  [3,6,2,-4,0,0],
  [2,-1,0,9,1,1],
  [3,2,0,-8,0,1],
  [4,9,0,52,0,1],
  [3,11,0,40,1,1],
  [-6,80,0,25,1,0],
  [2,7,0,18,0,0],
  [-5,3,0,18,0,1]
];
export function solve(i:number){
  const [a,b,c,d,gt,closed]=examples[i-1],m=a-c,n=d-b;
  const right=m<0?1-gt:gt,all=m===0&&holds(0,n,gt,closed);
  const statement=expr(a,b)+" "+symbol(gt,closed)+" "+expr(c,d);
  const answer=m===0?(all?"All real numbers":"No solution"):"x "+symbol(right,closed)+" "+quotient(n,m);
  return {statement,answer,m,n,right,closed,all,boundary:m===0?null:n/m};
}
export function testInput(i:number,x:number){
  const [a,b,c,d,gt,closed]=examples[i-1],left=a*x+b,right=c*x+d;
  return {left,right,ok:holds(left,right,gt,closed)};
}
// Lower constant, x coefficient, offset, upper constant, two inclusion flags.
export const chains:number[][]=[[-5,2,1,9,0,1],[2,3,-1,11,1,0],[-2,-2,4,10,0,1],[1,-3,7,16,1,0],[-7,4,1,9,1,1],[0,2,-3,8,0,1]];
export function chain(i:number){
  const [p,a,b,q,l,r]=chains[i-1];
  const start=p+" "+symbol(0,l)+" "+expr(a,b)+" "+symbol(0,r)+" "+q;
  const [u,v,left,right]=a>0?[p-b,q-b,l,r]:[q-b,p-b,r,l];
  const answer=quotient(u,a)+" "+symbol(0,left)+" x "+symbol(0,right)+" "+quotient(v,a);
  return {start,answer,lo:u/a,hi:v/a,left,right};
}
const toggle=(k:string):Limit=>[k,0,1,1];
const probe:Limit=["Trial × 2",-32,32,1];
export const inequalitiesLabs:Record<InequalitiesModel,Activity>={
  iqRay:{
    title:"Choose the endpoint",fields:[["Boundary",-8,8,1],toggle("Shade right"),toggle("Include end"),probe],
    guide:["The coloured ray shows the allowed side. The triangle marks a trial value.","Change only the circle. Try the boundary itself, then a point half a step away.","Can a strict inequality have a least real solution if its arrow points right?"],
    result:([b,g,c,x])=>"x "+symbol(g,c)+" "+b+" · "+x/2+(holds(x/2,b,g,c)?" belongs":" outside")
  },
  iqBetween:{
    title:"Catch the integers",fields:[["Lower × 2",-20,20,1],["Upper × 2",-20,20,1],toggle("Include left"),toggle("Include right"),toggle("Mark integers")],
    guide:["Both endpoint controls use half steps. The lower condition and the upper condition must hold at once.","Test each boundary separately, then reveal the integer marks, including negative values.","When can a real interval contain no integers?"],
    result:v=>{const p=interval(v);return p.notation+" · "+(p.list.length?"integers "+p.list.join(", "):"no integers");}
  },
  iqMove:{
    title:"Transform both numbers",fields:[["First",-8,8,1],["Second",-8,8,1],["Factor",-5,5,1],["Add",-6,6,1]],
    guide:["Compare a circle and a square before and after the same transformation.","Multiply both values by the factor, then add the same offset. Try positive, negative and zero factors.","Why does multiplying by zero lose the original order?"],
    result:v=>{const p=transform(v);return p.u+" "+p.order+" "+p.v;}
  },
  iqSolve:{
    title:"Test the solution ray",fields:[["Inequality",1,examples.length,1],probe,toggle("Reveal ray")],
    guide:["The two expressions use the same trial value. Check their numerical order before revealing the solution.","Move the trial across the boundary. Look for a reversal when the remaining coefficient is negative.","What is left to compare when the x terms cancel?"],
    result:([i,x])=>solve(i).answer+" · "+x/2+(testInput(i,x/2).ok?" belongs":" outside")
  },
  iqChain:{
    title:"Two conditions at once",fields:[["Chain",1,chains.length,1],probe,toggle("Show intersection")],
    guide:["The top and bottom conditions must both be true. Watch each at the same trial value.","Test an endpoint and a point between the ends. Reveal the interval where both comparisons hold.","What changes when you divide all three parts by a negative number?"],
    result:([i,x])=>{const p=chain(i);return p.answer+" · "+x/2+(holds(x/2,p.lo,1,p.left)&&holds(x/2,p.hi,0,p.right)?" belongs":" outside");}
  }
};
export const isInequalitiesModel=(m:string):m is InequalitiesModel=>Object.hasOwn(inequalitiesLabs,m);
