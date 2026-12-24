import type {Activity} from "./public-activities";

import {value} from "./public-fractions-tools";
export type SimpleFunctions8Model="s8LinearMachine"|"s8Arrows"|"s8Fees";
export function machinePath([p,q,b,u,d,back]:number[]){
  const start=value(u,d),multiplier=value(p,q);
  const scale="× ("+multiplier+")",shift=(b<0?"− ":"+ ")+Math.abs(b);
  const unshift=(b<0?"+ ":"− ")+Math.abs(b);
  if(!back)return {start,first:scale,middle:value(p*u,q*d),second:shift,end:value(p*u+b*q*d,q*d)};
  const v=u-b*d;
  return {start,first:unshift,middle:value(v,d),second:p?"÷ ("+multiplier+")":"× 0 cannot be undone",
    end:p?value(v*q*Math.sign(p),d*Math.abs(p)):v?"No input":"Any input"};
}
type Arrows={inputs:number[];outputs:number[];links:number[][]};
export const arrowCards:Arrows[]=[
  {inputs:[1,2,4],outputs:[5,8,14],links:[[0],[1],[2]]},
  {inputs:[-2,0,2],outputs:[0,4],links:[[1],[0],[1]]},
  {inputs:[1,3,4],outputs:[2,6,8],links:[[0],[1,2],[2]]},
  {inputs:[2,5,8],outputs:[6,12],links:[[0],[],[1]]},
  {inputs:[-1,0,1],outputs:[1,3,5],links:[[2],[1],[0]]},
  {inputs:[1,2,3],outputs:[7],links:[[0],[0],[0]]}
];
export function testArrows(id:number){
  const {inputs,links}=arrowCards[id-1],problem=links.findIndex(row=>row.length!==1);
  return problem===-1?"Function · each input has one output":"Input "+inputs[problem]+" has "+links[problem].length+" outputs";
}
export function quotes([a,b,c,d,n]:number[]){
  const first=a*n+b,second=c*n+d;
  return {first,second,difference:Math.abs(first-second),cheaper:first===second?"equal":first<second?"A costs less":"B costs less"};
}
export const simpleFunctions8Labs:Record<SimpleFunctions8Model,Activity>={
  s8LinearMachine:{
    title:"Run the function in either direction",
    fields:[["Multiplier numerator",-12,12,1],["Multiplier denominator",1,12,1],["Then add",-40,40,1],["Known value numerator",-250,250,1],["Known value denominator",1,16,1],["Find input from output",0,1,1]],
    guide:["Use the multiplier first and then the signed addition in the forward direction. Predict the intermediate number.",
      "Switch directions. The known value now stands for the output. Reverse the operations and use their inverses. Feed the answer forwards as a check.",
      "Try a zero multiplier. Why might an output have many possible inputs or no input?"],
    result:v=>{
      const {start,middle,end}=machinePath(v);
      return (v[5]?"Output ":"Input ")+start+" · middle "+middle+(v[5]?" · input ":" · output ")+end;
    }
  },
  s8Arrows:{
    title:"Test every input",
    fields:[["Mapping card",1,6,1],["Follow input row (zero for all)",0,3,1],["Show the table",0,1,1]],
    guide:["Follow every arrow leaving one displayed input. Ignore unused possible output values when deciding whether it is a function.",
      "Focus on each input in turn. Open the table. Try a card with two arrows reaching the same output, then one with two arrows leaving the same input.",
      "Explain the difference between sharing an output and assigning two different outputs to one input."],
    result:([id])=>testArrows(id)
  },
  s8Fees:{
    title:"Compare two quotes",
    fields:[["A price per item",0,24,1],["A fixed fee",0,100,1],["B price per item",0,24,1],["B fixed fee",0,100,1],["Number of items",0,100,1]],
    guide:["Predict which quote is cheaper for a small order. The fixed fee is paid once per order, even when using zero items as a mathematical test.",
      "Change the quantity. Compare the fixed and variable parts on each bar. Check the difference for two successive quantities.",
      "Can you choose rates and fees that give a tie at one quantity, at every quantity or at none?"],
    result:v=>{
      const {first,second,difference,cheaper}=quotes(v);
      return "A "+first+" · B "+second+" · "+cheaper+" · gap "+difference;
    }
  }
};
export const isSimpleFunctions8Model=(m:string):m is SimpleFunctions8Model=>Object.hasOwn(simpleFunctions8Labs,m);
