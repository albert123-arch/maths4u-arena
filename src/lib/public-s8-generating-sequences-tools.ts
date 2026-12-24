import type {Activity} from "./public-activities";

import {value} from "./public-fractions-tools";
export type SequenceSteps8Model="s8StepStrip"|"s8FeedBack"|"s8PairPattern";
export function stepValues([a,b,d,n]:number[]){
  return Array.from({length:n},(_,i)=>value(a+i*b,d));
}
export function nextTerms([start,m,d,b,n]:number[]){
  let p=start,q=1;
  const terms=[value(p,q)];
  for(let i=1;i<n;i++){
    p=m*p+b*q*d;
    q*=d;
    terms.push(value(p,q));
  }
  return terms;
}
export function patternSize(n:number,mode:number){
  return mode?n*(n+1)/2:2*n+1;
}
export const sequenceSteps8Labs:Record<SequenceSteps8Model,Activity>={
  s8StepStrip:{
    title:"Count the gaps between terms",
    fields:[["First numerator",-120,180,1],["Change numerator",-60,60,1],["Shared denominator",1,100,1],["Number of terms",2,10,1],["Cover inner terms",0,1,1],["Show decimals",0,1,1]],
    guide:["Predict the next value. The common denominator applies to the first term and the change. Compare a positive step with a negative one.",
      "Hide the middle values. Count the gaps between the two ends. Divide the difference by the number of gaps and reveal the terms to check.",
      "Try fractional changes and switch to decimals. When might rounded displays disguise the exact step?"],
    result:v=>{
      const terms=stepValues(v);
      return "Step "+value(v[1],v[2])+" · "+(terms.length-1)+" gaps · last term "+terms.at(-1);
    }
  },
  s8FeedBack:{
    title:"Feed the answer back in",
    fields:[["First term",-30,40,1],["Multiply by",-3,4,1],["Divide by",1,4,1],["Then add",-20,20,1],["Terms visible",1,7,1]],
    guide:["Predict two terms. Start with an integer, multiply, divide and finally add the signed amount. Multiplying or dividing by one leaves the value alone.",
      "Use the last output as the next input. Reveal one term at a time. Try doubling and then subtracting five, starting just below, at and just above five.",
      "Can you choose a first term that never changes? Can two different rules agree for the first two terms and disagree later?"],
    result:v=>{
      const terms=nextTerms(v);
      return "Term "+v[4]+" = "+terms.at(-1)+(terms.length>1&&terms[0]===terms[1]?" · constant sequence":"");
    }
  },
  s8PairPattern:{
    title:"Grow the pattern by one stage",
    fields:[["Stage",1,12,1],["Pairs (0) or triangle (1)",0,1,1],["Mark the newest pieces",0,1,1]],
    guide:["Start with a fixed square and one pair at stage one, or one dot in a triangle. Sketch the next stage.",
      "Mark the newest pieces. Count how many appear at each step in the two designs.",
      "Which pattern has a constant increase? Explain how to count stage ten without redrawing the earlier stages."],
    result:([n,m])=>"Stage "+n+" · total "+patternSize(n,m)+" · next increase "+(m?n+1:2)
  }
};
export const isSequenceSteps8Model=(m:string):m is SequenceSteps8Model=>Object.hasOwn(sequenceSteps8Labs,m);
