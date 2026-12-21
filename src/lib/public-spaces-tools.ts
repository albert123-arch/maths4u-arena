import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {value} from "./public-fractions-tools";

export type SpacesModel="psGrid"|"psEvent"|"psFaces"|"psSample";
export const dice=[[1,2,3,4,5,6],[1,1,2,2,3,3],[0,1,1,2,2,3],[2,2,4,4,6,6]];
export const operations=["Sum","Product","Gap","Larger"];
export const events=["Sum ≥ k","Product divisible by k","At least one k","Exactly one k","First larger","Double"];
const numbers=(n:number)=>Array.from({length:n},(_,i)=>i+1);
export function score(a:number,b:number,op:number){
  return op===1?a+b:op===2?a*b:op===3?Math.abs(a-b):Math.max(a,b);
}
export function matches(a:number,b:number,rule:number,k:number){
  switch(rule){
    case 1:return a+b>=k;
    case 2:return a*b%k===0;
    case 3:return a===k||b===k;
    case 4:return (a===k)!==(b===k);
    case 5:return a>b;
    default:return a===b;
  }
}
export function diagram(model:SpacesModel,[a,b,op,k]:number[]){
  const rows=model==="psFaces"?dice[a-1]:numbers(a),cols=model==="psFaces"?dice[b-1]:numbers(b);
  const cells=rows.map(r=>cols.map(c=>{
    const n=score(r,c,op);
    return {n,hit:model==="psEvent"?matches(r,c,op,k):n===k};
  }));
  return {rows,cols,cells,total:rows.length*cols.length,hits:cells.flat().filter(cell=>cell.hit).length};
}
export function diceSample([target,n,run]:number[]){
  const expected=Array.from({length:11},(_,i)=>6-Math.abs(5-i));
  const observed=expected.map(()=>0);
  let state=1729*run;
  function roll(){
    state=(Math.imul(state,1664525)+1013904223)>>>0;
    return Math.floor(state*6/4294967296);
  }
  for(let i=0;i<n;i++)observed[roll()+roll()]++;
  return {expected,observed,pairs:expected[target-2],count:observed[target-2]};
}
const sizes:Limit[]=[["Rows",2,6,1],["Columns",2,6,1]];
const op:Limit=["Rule",1,4,1],target:Limit=["Target",0,36,1];
const result=(model:SpacesModel,v:number[])=>{
  const {total,hits}=diagram(model,v);
  return "Selected "+hits+" of "+total+" ordered pairs · probability "+value(hits,total)+".";
};
export const spacesLabs:Record<SpacesModel,Activity>={
  psGrid:{title:"Build a possibility diagram",fields:[...sizes,op,target],
    guide:["Use the first result for the row and the second for the column.","Choose a rule and tap a score. Find every pair that gives this score.","Does a repeated score represent one outcome or several?"],
    result:v=>result("psGrid",v)},
  psEvent:{title:"Test both labels",fields:[...sizes,["Event",1,6,1],["Number k",1,12,1]],
    guide:["Read each pair in row, column order.","Compare at least one k with exactly one k. Find the cell that changes.","Why does knowing a sum alone sometimes fail to settle the event?"],
    result:v=>result("psEvent",v)},
  psFaces:{title:"Change the faces",fields:[["Row die",1,4,1],["Column die",1,4,1],op,target],
    guide:["Every physical face has the same chance. Repeated numbers occupy separate rows or columns.","Choose a target, then change the labels of one die.","Compare the number of favourable cells. Can the same total have a different probability?"],
    result:v=>result("psFaces",v)},
  psSample:{title:"Expected and observed sums",fields:[["Sum",2,12,1],["Throws",1,360,1],["Run",1,30,1]],
    guide:["Predict the most common sum of two fair six-sided dice.","Choose a sum and extend the simulated run. The bars use a shared frequency scale.","Does a taller observed bar in one run change the number of pairs in the model?"],
    result:v=>{
      const {pairs,count}=diceSample(v);
      return "P(sum "+v[0]+") = "+value(pairs,36)+" · expected "+value(pairs*v[1],36)+" · observed "+count+".";
    }}
};
export const isSpacesModel=(m:string):m is SpacesModel=>Object.hasOwn(spacesLabs,m);
