import type {Activity} from "./public-activities";
const kind=(rational:boolean)=>rational?"Rational":"Irrational";
const square=(x:number)=>Number.isInteger(Math.sqrt(x));
export const rootCards9=[2,3,8,12,18];
export const productType9=(x:number,y:number)=>kind(square(x*y));
export function cardGrid9([a,b]:number[]){
  const pairs=rootCards9.flatMap((x,i)=>rootCards9.slice(i+1).map((y,j)=>({i:i+1,j:i+j+2,x,y,whole:square(x*y)})));
  return {pairs,pick:pairs.find(p=>p.i===Math.min(a,b)&&p.j===Math.max(a,b))};
}
export function radicalLaw9([x,y,op,sign]:number[]){
  const a=Math.sqrt(x),b=sign?-Math.sqrt(y):Math.sqrt(y);
  const operator=["+","×","÷"][op],value=[a+b,a*b,a/b][op];
  const exact=op===0?kind((square(x)&&square(y))||(!!sign&&x===y)):productType9(x,y);
  return {a,b,operator,value,exact};
}
export function signedRoot9([n,k]:number[]){
  const answer=n<0?"Outside the real numbers":kind(square(n));
  return {answer,display:n<0?"No real root":Math.sqrt(n).toFixed(k)};
}
export function figureRoot9([m,n,mode]:number[]){
  const squareValue=mode===2?m+n:m*n,divisor=mode===1?2:1;
  return {a:Math.sqrt(m),b:Math.sqrt(n),squareValue,divisor,answer:kind(square(squareValue))};
}
export type RationalTypes9Model="s9RootCards"|"s9RootFigure"|"s9RadicalLaw"|"s9SignedRoot";
const a:Activity["fields"][number]=["First radicand",1,144,1],b:Activity["fields"][number]=["Second radicand",1,144,1];
export const rationalTypes9Labs:Record<RationalTypes9Model,Activity>={
  s9RootCards:{
    title:"Two different root cards",
    fields:[["First card",1,5,1],["Second card",1,5,1],["Reveal all pairs",0,1,1]],
    guide:["Choose two different cards. Multiply the numbers under the root signs. Predict whether the product of the roots is rational.",
      "Use one cell for each unordered pair. Compare a pair with the same cards in reverse order.",
      "Reveal the map after you have listed all the products. R means rational, I means irrational."],
    result:v=>{const {pick:p}=cardGrid9(v);return p?"√"+(p.x*p.y)+" · "+kind(p.whole):"Choose two different cards"}
  },
  s9RootFigure:{
    title:"Area or diagonal?",
    fields:[a,b,["Rectangle, triangle or diagonal",0,2,1],["Reveal exact test",0,1,1]],
    guide:["Each slider gives the square of a side. Use the right angle to interpret the two lengths.",
      "Switch from the rectangle to a triangular half. Does multiplying a positive area by one half change its number type?",
      "Compare area with diagonal. When do you multiply the radicands and when do you add them?"],
    result:v=>{const f=figureRoot9(v);return "√"+f.squareValue+(f.divisor===2?" ÷ 2":"")+" · "+f.answer}
  },
  s9RadicalLaw:{
    title:"Search for a counterexample",
    fields:[a,b,["Add, multiply or divide",0,2,1],["Negate second root",0,1,1],["Reveal type",0,1,1]],
    guide:["Choose two positive whole numbers under the roots. Use perfect squares to supply rational values.",
      "Change the operation. Search for an irrational output, then a rational output with the same types of inputs.",
      "A decimal approximation helps with size. Decide the exact type by simplifying, cancelling or combining radicals."],
    result:v=>"Exact result · "+radicalLaw9(v).exact
  },
  s9SignedRoot:{
    title:"Real roots and display digits",
    fields:[["Radicand",-36,144,1],["Decimal places",0,8,1],["Show classification",0,1,1]],
    guide:["Look for a non-negative input whose square is the target. Track where the target sits relative to whole-number squares.",
      "Change the number of display digits. What stays the same about the exact value?",
      "Move the target below zero. Could the square of a negative real number reach it?"],
    result:v=>signedRoot9(v).answer
  }
};
export const isRationalTypes9Model=(m:string):m is RationalTypes9Model=>Object.hasOwn(rationalTypes9Labs,m);
