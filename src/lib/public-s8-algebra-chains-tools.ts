import type {Activity} from "./public-activities";

import {value} from "./public-fractions-tools";

export function followCards([x,m,b,d]:number[]){
  return {first:x*m,second:x*m+b,out:value(x*m+b,d)};
}
export function compareCards([x,m,b,c]:number[]){
  const left=(x+b)*m,right=x*m+c;
  return {left,right,gap:left-right,same:b*m===c};
}
export function powerCards([x,b,p]:number[]){
  const left=(x+b)**p,right=x**p+b;
  return {left,right,gap:left-right};
}
export type AlgebraChainsModel="s8Chain"|"s8ChainOrder"|"s8ChainPower";
export const algebraChainsLabs:Record<AlgebraChainsModel,Activity>={
  s8Chain:{title:"Reveal the missing cards",
    fields:[["Start",-20,20,1],["Multiplier",1,10,1],["Change",-50,50,1],["Divisor",1,12,1],["Mask pattern",0,3,1]],
    guide:["Read down the arrows. A question mark hides a number card. Work forwards from the start or backwards from the bottom.",
      "Explain which operation you would undo first. Reveal the cards and check every arrow.",
      "Keep the output fixed by changing two controls. Can you describe a rule for the changes?"],
    result:v=>{const a=followCards(v);return [v[0],a.first,a.second,a.out].join(" → ");}},
  s8ChainOrder:{title:"Match two different chains",
    fields:[["Start",-15,15,1],["Multiplier",1,9,1],["Change before",-9,9,1],["Change after",-81,81,1],["Show comparison",0,1,1]],
    guide:["The first chain makes the change before multiplying. The second makes a different change afterwards.",
      "Vary the final card to match the outputs. Try three different starting values, including a negative number.",
      "Replace the input with a letter and expand the first expression. Explain why your match holds or fails for every input."],
    result:v=>{const a=compareCards(v);return "First "+a.left+" · second "+a.right+" · difference "+a.gap;}},
  s8ChainPower:{title:"Move the power card",
    fields:[["Start",-9,9,1],["Change",-9,9,1],["Power",2,3,1],["Show comparison",0,1,1]],
    guide:["Try adding a number before and after a square or cube. Record both outputs.",
      "Look for an input where the outputs agree. Test the claim with a different number.",
      "Try two opposite inputs. Explain which changes preserve the output of a square and which change a cube."],
    result:v=>{const a=powerCards(v);return "Change first "+a.left+" · power first "+a.right;}}
};
export const isAlgebraChainsModel=(m:string):m is AlgebraChainsModel=>Object.hasOwn(algebraChainsLabs,m);
