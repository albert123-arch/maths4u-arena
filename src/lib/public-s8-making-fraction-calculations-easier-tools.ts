import type {Activity} from "./public-activities";

import {value} from "./public-fractions-tools";
export type FractionStrategies8Model="s8JoinTerms"|"s8ChangeBrackets"|"s8BrickPath";
export function groupedProducts([a,b,d,n,p]:number[]){
  return {first:value(a*n,d*p),second:value(b*n,d*p),pair:value(a+b,d),total:value((a+b)*n,d*p)};
}
export function bracketValues([a,b,d,k,division]:number[]){
  const den=division?d*k:d,other=division?1:k;
  return {
    inner:value(a+b,d),term:value(b*other,den),
    open:value(a*(division?k:1)+b*other,den),
    closed:value((a+b)*other,den)
  };
}
export function brickTerms([start,step,den,n]:number[]){
  return Array.from({length:n},(_,i)=>value(start+step*i,den));
}
export const fractionStrategies8Labs:Record<FractionStrategies8Model,Activity>={
  s8JoinTerms:{
    title:"Collect a common factor",
    fields:[["First numerator",1,24,1],["Second numerator",1,24,1],["Shared denominator",2,24,1],["Factor numerator",1,36,1],["Factor denominator",1,24,1],["Group first",0,1,1]],
    guide:["Which number is common to both products? Check whether the two coefficients add to a whole.",
      "Change the split. Compare multiplying each piece with combining before multiplying. Use a factor of one to study addition alone.",
      "When does collecting the factor save most work? Explain why the total stays the same."],
    result:v=>{
      const {first,second,pair,total}=groupedProducts(v);
      return "Products "+first+" and "+second+" · coefficient sum "+pair+" · total "+total;
    }
  },
  s8ChangeBrackets:{
    title:"Move the brackets",
    fields:[["First numerator",1,36,1],["Second numerator",1,36,1],["Denominator",2,36,1],["Multiplier or divisor",2,12,1],["Multiply or divide",0,1,1],["Bracket the sum",0,1,1]],
    guide:["Which operation must happen first? Predict which expression is larger.",
      "Compare the two calculation paths. Move the brackets, then switch between multiplication and division.",
      "Which term is affected by the multiplier or divisor in only one of the two paths?"],
    result:v=>{
      const {open,closed}=bracketValues(v);
      return "Without brackets "+open+" · with brackets "+closed;
    }
  },
  s8BrickPath:{
    title:"Follow a fraction path",
    fields:[["Starting numerator",-20,30,1],["Step numerator",-15,15,1],["Shared denominator",2,24,1],["Bricks visible",1,8,1]],
    guide:["Predict the fourth brick from the first. Count jumps, including the sign of the change.",
      "Reveal one more brick. Change the step and compare the new values. Try a path that goes through zero.",
      "How does grouping the jumps into a single multiplication help you find a distant brick?"],
    result:v=>"Last visible brick "+brickTerms(v).at(-1)+" · "+(v[3]-1)+" jumps"
  }
};
export const isFractionStrategies8Model=(m:string):m is FractionStrategies8Model=>Object.hasOwn(fractionStrategies8Labs,m);
