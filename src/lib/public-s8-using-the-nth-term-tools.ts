import type {Activity} from "./public-activities";

import {value} from "./public-fractions-tools";
export type NthRules8Model="s8NthTable"|"s8TermMatch"|"s8CompareRules"|"s8SharedRun";
export function termText(a:number,b:number,d=1){
  const term=a===1?"n":a===-1?"−n":a+"n";
  const line=a===0?String(b):term+(b===0?"":b>0?" + "+b:" − "+(-b));
  return d===1?line:"("+line+")/"+d;
}
export function termRow([a,b,d,n]:number[]){
  return Array.from({length:5},(_,i)=>value((n+i)*a+b,d));
}
export function membership([a,b,d,target,n]:number[]){
  const position=a?(target-b)/a:null;
  const hit=position===null?b===target:Number.isInteger(position)&&position>0;
  return {hit,trial:value(n*a+b,d),goal:value(target,d),
    solution:position===null?(hit?"Every positive position":"No position"):"n = "+value((target-b)*Math.sign(a),Math.abs(a))+(hit?" · belongs":" · outside sequence")};
}
export function compared([a,b,c,d,n]:number[]){
  const row=(m:number,k:number)=>Array.from({length:5},(_,i)=>(n+i)*m+k);
  const first=row(a,b),second=row(c,d);
  return {first,second,common:[...new Set(first.filter(x=>second.includes(x)))]};
}
export function commonRun(a:number,b:number){
  let gap=a;
  while(gap%b!==0)gap+=a;
  return {gap,terms:Array.from({length:5},(_,i)=>a+b+i*gap)};
}
export const nthRules8Labs:Record<NthRules8Model,Activity>={
  s8NthTable:{
    title:"Move the position window",
    fields:[["Multiplier a",-15,15,1],["Adjustment b",-100,100,1],["Divide by d",1,20,1],["First position",1,200,1],["Show values",0,1,1]],
    guide:["Use (an + b) divided by d. The position starts at one. Predict the first two values before revealing the row.",
      "Move the starting position. Change the sign of a while keeping the other values fixed. Compare the two lists.",
      "Why is the change a divided by d? What happens if a is zero?"],
    result:v=>"At position "+v[3]+" · "+termRow(v)[0]+" · step "+value(v[0],v[2])
  },
  s8TermMatch:{
    title:"Does the target have a position?",
    fields:[["Multiplier a",-15,15,1],["Adjustment b",-100,100,1],["Shared denominator",1,20,1],["Target numerator",-300,500,1],["Trial position",1,200,1],["Show position test",0,1,1]],
    guide:["The nth term and target share a denominator. A target numerator of 15 and a denominator of 4 mean the target is 15/4.",
      "Choose a trial position and compare its value with the target. Solve the equation and test a nearby integer if needed.",
      "A position must be a positive whole number. What happens if the multiplier is zero?"],
    result:v=>{
      const {goal,trial,solution}=membership(v);
      return "Target "+goal+" · trial "+trial+" · "+solution;
    }
  },
  s8CompareRules:{
    title:"Line up two sequences",
    fields:[["Multiplier A",-12,12,1],["Constant A",-60,60,1],["Multiplier B",-12,12,1],["Constant B",-60,60,1],["Starting position",1,120,1],["Highlight common values",0,1,1]],
    guide:["Read down a column to compare values at the same position. Look along both rows for common values that occur at different positions.",
      "Highlight equal values in the two visible rows. Move the window. Try parallel rules and rules that move in opposite directions.",
      "Can a common value occur without a matching column? Is a match in one column enough to prove the rules are identical?"],
    result:v=>{
      const {first,second,common}=compared(v);
      return "First column "+first[0]+" and "+second[0]+" · shared in view "+(common.join(", ")||"none");
    }
  },
  s8SharedRun:{
    title:"Swap two positive coefficients",
    fields:[["First multiplier",1,9,1],["Second multiplier",1,9,1],["Shared values shown",1,5,1],["Show positions",0,1,1]],
    guide:["Compare an + b with bn + a. Both start at a + b. Predict the next value that occurs in both lists.",
      "Find the smallest positive jump divisible by both a and b. Show the two positions for each common term and test the next jump.",
      "How does the rule for the common sequence change when a and b share a factor?"],
    result:([a,b,n])=>{
      const {terms,gap}=commonRun(a,b);
      return "First "+terms[0]+" · gap "+gap+" · shared term "+n+" = "+terms[n-1];
    }
  }
};
export const isNthRules8Model=(m:string):m is NthRules8Model=>Object.hasOwn(nthRules8Labs,m);
