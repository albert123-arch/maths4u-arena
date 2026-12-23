import type {Activity} from "./public-activities";
import {signed} from "./public-directed-tools";

export type IntegerSumsModel="s7Move"|"s7Wall"|"s7Temp";
export function integerMove([start,operand,subtract]:number[]){
  const move=subtract?-operand:operand,end=start+move;
  const span=Math.abs(move),step=[1,2,5,10,20].find(n=>span<=10*n)??20;
  const min=Math.floor(Math.min(start,end)/step)*step-step;
  const max=Math.ceil(Math.max(start,end)/step)*step+step;
  return {start,move,end,step,min,max};
}
export const wallLabels=["Left","Centre","Right","Left sum","Right sum","Top"];
export function sumWall([a,b,c]:number[]){
  return [a,b,c,a+b,b+c,a+2*b+c];
}
export function temperatures([a,b,reverse]:number[]){
  const first=reverse?b:a,last=reverse?a:b;
  return {first,last,change:last-first};
}

export const integerSumsLabs:Record<IntegerSumsModel,Activity>={
  s7Move:{title:"Which way will you move?",fields:[["Start",-100,100,1],["Second number",-100,100,1],["Subtract",0,1,1],["Show finish",0,1,1]],
    guide:["Choose the start, operation and second number. Predict the direction before revealing the arrow.","Try a negative second number. Switch from Add to Subtract without changing either number. Check the value of each tick.","Which two calculations give the same move? What happens when the second number is zero?"],
    result:v=>{
      const {start,move,end}=integerMove(v);
      return "Start "+start+" · move "+signed(move)+" · finish "+end;
    }},
  s7Wall:{title:"Build an addition pyramid",fields:[["Bottom left",-25,25,1],["Bottom centre",-25,25,1],["Bottom right",-25,25,1],["Hidden brick",0,6,1]],
    guide:["Every upper brick is the sum of the two touching bricks below. Which pair can you use first?","Hide a brick and recover its value. Reveal the wall to check, then add 1 to just the bottom centre.","Why does changing the centre by 1 change the top by 2? Compare with a change at the left edge."],
    result:v=>{
      const w=sumWall(v);
      return (v[3]?wallLabels[v[3]-1]+" = "+w[v[3]-1]+" · ":"")+"Middle row "+w[3]+" and "+w[4]+" · top "+w[5];
    }},
  s7Temp:{title:"Read a change in temperature",fields:[["Temperature A",-25,25,1],["Temperature B",-25,25,1],["Read B first",0,1,1]],
    guide:["Choose two temperatures. Predict whether the change is positive, negative or zero.","Read from A to B. Swap the direction and keep the readings fixed. Count the steps to and from zero.","What changes when you reverse the order? What stays the same?"],
    result:v=>{
      const {change}=temperatures(v);
      return "Change "+signed(change)+" °C · gap "+Math.abs(change)+" °C";
    }}
};
export const isIntegerSumsModel=(m:string):m is IntegerSumsModel=>Object.hasOwn(integerSumsLabs,m);
