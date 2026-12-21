import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {value} from "./public-fractions-tools";
import {isolate,linear} from "./public-equations-tools";
import {unitTerm} from "./public-simplifying-tools";

export type RearrangementModel="rrRule"|"rrTriangle"|"rrDiv"|"rrCollect"|"rrRoot"|"rrSquare";
const signed=(v:number)=>v<0?"("+v+")":String(v);
export const offset=(b:number)=>b?(b<0?" − ":" + ")+Math.abs(b):"";
export function rule([a,b,y,add]:number[]){
  const formula=add?"y = a(x + b)":"y = ax + b";
  const input=add?unitTerm(a,"("+linear(1,b)+")"):linear(a,b);
  return {formula,input:y+" = "+input,inverse:add?"x = y/a − b":"x = (y − b)/a",
    answer:isolate([a,add?a*b:b,0,y])};
}
export function triangle([base,height,shift,subject]:number[]){
  const area=base*height/2;
  return {area,apex:base*shift/100,solution:subject?"b = 2A/h = "+base:"h = 2A/b = "+height};
}
// In both families the denominator is x + c. Any calculated x must survive that original restriction.
export function rational(model:"rrDiv"|"rrCollect",v:number[]){
  const [a,b,c,y]=model==="rrDiv"?[0,...v]:v;
  const k=y-a,r=b-c*y;
  const excluded=-c;
  const answer=!k&&!r?"All real x except "+excluded:!k||r===k*excluded?"No solution":isolate([k,0,0,r]);
  return {formula:model==="rrDiv"?"y = b / (x + c)":"y = (ax + b) / (x + c)",
    input:y+" = ("+linear(a,b)+") / ("+linear(1,c)+")",
    line:linear(k,0)+" = "+r,excluded,answer};
}
export function root([a,b,y,inside]:number[]){
  const difference=y-b;
  return {formula:inside?"y = √(ax) + b":"y = a√x + b",
    input:y+" = "+(inside?"√("+a+"x)":a+"√x")+offset(b),
    inverse:inside?"x = (y − b)² / a":"x = ((y − b) / a)²",
    line:signed(y)+" − "+signed(b)+" = "+difference,
    answer:difference<0?"No solution":"x = "+value(difference**2,inside?a:a*a)};
}
export function square([b,y,nonnegative]:number[]){
  const delta=y-b,r=Math.sqrt(Math.max(delta,0));
  const magnitude=Number.isInteger(r)?String(r):"√"+delta;
  return {delta,r,answer:delta<0?"No real solution":delta===0?"x = 0":"x = "+(nonnegative?"":"±")+magnitude};
}
const factor:Limit=["a",-12,12,1],constant:Limit=["b",-60,60,1],output:Limit=["y",-120,120,1],shift:Limit=["c",-20,20,1];
export const rearrangementLabs:Record<RearrangementModel,Activity>={
  rrRule:{
    title:"Reverse a formula",fields:[factor,constant,output,["Add first",0,1,1]],
    guide:["What is the final operation on x?","Swap the brackets and compare which operation to undo first. Set a to zero and test two values of y.","Why does the formula for x need a non-zero multiplier?"],
    result:v=>rule(v).answer
  },
  rrTriangle:{
    title:"Choose the unknown length",fields:[["Base",1,24,1],["Height",1,24,1],["Apex %",0,100,1],["Find base",0,1,1]],
    guide:["Which two lengths determine the area?","Move the apex along the top without changing the vertical height. Choose b or h as the subject. Substitute your result back into A = bh/2.","What remains fixed as the sloping sides change?"],
    result:v=>{const r=triangle(v);return "A = "+r.area+" · "+r.solution;}
  },
  rrDiv:{
    title:"Keep the denominator valid",fields:[constant,shift,output],
    guide:["Which value makes the original expression undefined?","First record the forbidden x. Multiply both sides by the denominator. Try b = 0 and then y = 0. Read the original formula each time.","Can a solution of the multiplied equation fail the original?"],
    result:v=>rational("rrDiv",v).answer
  },
  rrCollect:{
    title:"Collect the subject first",fields:[factor,constant,shift,output],
    guide:["Which terms contain x after clearing the denominator?","Collect them and factor out x. Try y = a. Then set b = ac and check the restriction on x.","What happens if the proposed solution makes the denominator zero?"],
    result:v=>rational("rrCollect",v).answer
  },
  rrRoot:{
    title:"Inside or outside the root?",fields:[["a",1,12,1],constant,output,["Inside",0,1,1]],
    guide:["Is the multiplier under the root sign?","Switch the position of the multiplier, holding a, b and y fixed. Check the sign of y − b before squaring. Here a is positive.","Can squaring a negative proposed root give a false answer?"],
    result:v=>root(v).answer
  },
  rrSquare:{
    title:"Count the possible signs",fields:[constant,output,["Non-negative",0,1,1]],
    guide:["How many values of x have the requested square?","Compare y with b in y = x² + b. Count intersections with the horizontal line, then restrict x to non-negative values. Try y = b.","Why does a length use only one of the two signs?"],
    result:v=>square(v).answer
  }
};
export const isRearrangementModel=(m:string):m is RearrangementModel=>Object.hasOwn(rearrangementLabs,m);
