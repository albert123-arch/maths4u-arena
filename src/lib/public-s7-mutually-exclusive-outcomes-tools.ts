import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";

export function groupOdds([a,b,c]:number[]){
  const total=a+b+c;
  return {total,items:Array.from({length:total},(_,i)=>i<a?"A":i<a+b?"B":"C"),
    odds:[a,b,c].map(n=>value(n,total)),sum:value(a+b,total)};
}
export const pairRules=["Same digits","First greater","Total equals target","At least one target digit","Exactly one target digit"];
export function pairGrid([rule,k]:number[]){
  const hits=Array.from({length:100},(_,i)=>{
    const x=Math.floor(i/10),y=i%10;
    return [x===y,x>y,x+y===k,x===k||y===k,(x===k)!==(y===k)][rule-1];
  });
  const count=hits.filter(Boolean).length;
  return {hits,count,chance:value(count,100)};
}
export function rankGame([first,run,step]:number[]){
  const rest=Array.from({length:13},(_,i)=>i+1).filter(n=>n!==first);
  let x=run;
  for(let i=rest.length-1;i>0;i--){
    x=(48271*x)%2147483647;
    const j=x%(i+1);
    [rest[i],rest[j]]=[rest[j],rest[i]];
  }
  const cards=[first,...rest],face=cards[step-1],seen=cards.slice(0,step),hidden=cards.slice(step);
  const lower=hidden.filter(n=>n<face).length,higher=hidden.length-lower;
  return {seen,hidden,face,lower,higher};
}
export type ExclusiveModel="s7GroupOdds"|"s7PairGrid"|"s7Ranks";
export const exclusiveLabs:Record<ExclusiveModel,Activity>={
  s7GroupOdds:{title:"Equal positions, different labels",
    fields:[["Positions A",1,20,1],["Positions B",0,20,1],["Positions C",0,20,1],["Use wheel",0,1,1],["Pointer position",1,60,1],["Show chances",0,1,1]],
    guide:["Group the equally likely positions into A, B and C. Use tickets or equal sectors on a fair wheel. Each position belongs to just one group.",
      "Move the pointer to inspect a position. After the last position it wraps to the first. Compare the chances of A, B and C before revealing them.",
      "Do three labels always give three equal chances? Change one group size and explain why the sum of the probabilities stays one."],
    result:v=>{const {odds,sum}=groupOdds(v);return "A "+odds[0]+" · B "+odds[1]+" · C "+odds[2]+" · A or B "+sum;}
  },
  s7PairGrid:{title:"One hundred two-digit codes",
    fields:[["Rule",1,5,1],["Target digit",0,9,1],["Show matches",0,1,1]],
    guide:["A code runs from 00 to 99. The row gives the first digit and the column gives the second digit. Every cell has the same chance.",
      "Choose a rule. Count one row by hand, then predict the total and reveal the marked cells. The target digit is used in rules 3 to 5.",
      "Compare at least one with exactly one. Which single cell accounts for the difference? Try another target."],
    result:v=>{const g=pairGrid(v);return g.count+" of 100 · probability "+g.chance;}
  },
  s7Ranks:{title:"Higher or lower?",
    fields:[["First card",1,13,1],["Shuffle number",1,100,1],["Cards turned",1,13,1],["Show chances",0,1,1]],
    guide:["Start with thirteen different ranks, 1 to 13. Pick a first card and a practice shuffle. Crossed cards have left the pack.",
      "Assume every hidden card is equally likely next. Predict higher or lower. Reveal the chances, turn one more card and check your guess.",
      "The shuffle number lets you replay a sequence. Can a 7 give unequal chances after earlier turns? Explain using the ranks still hidden."],
    result:v=>{const g=rankGame(v),n=g.hidden.length;return n?"Lower "+value(g.lower,n)+" · higher "+value(g.higher,n):"All thirteen cards have been turned.";}
  }
};
export const isExclusiveModel=(m:string):m is ExclusiveModel=>Object.hasOwn(exclusiveLabs,m);
