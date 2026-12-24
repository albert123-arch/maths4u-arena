import type {Activity} from "./public-activities";

export function termAt(kind:number,k:number,n:number){
  return kind===1?k*n:n+(kind===2?k:-k);
}
export function termLabel(kind:number,k:number){
  return kind===1?k+" × n":"n "+(kind===2?"+ ":"− ")+k;
}
export function termLocation([kind,k,target]:number[]){
  if(kind===1&&k===0)return target===0?"Every position":"No position";
  const n=kind===1?target/k:target+(kind===2?-k:k);
  return Number.isInteger(n)&&n>0?"Position "+n:"No position";
}
export function doubleValues(n:number){
  return {position:2*n,previous:2**n};
}
export type UsingNthTermModel="s7PositionRow"|"s7DoubleRule"|"s7TermHunt";
const kind=["Times (1), plus (2), minus (3)",1,3,1] as const;
export const usingNthTermLabs:Record<UsingNthTermModel,Activity>={
  s7PositionRow:{title:"Line up positions and values",
    fields:[[...kind],["Whole number",0,30,1],["Chosen position",1,120,1],["Show the rule",0,1,1]],
    guide:["The top row counts positions from 1. Match each position with the term immediately below it.",
      "Compare the two rows. Is each value a fixed multiple of its position, or is there a fixed difference? Reveal the rule and try another position.",
      "Which rules give the same jump but different first terms? Can a zero term occur without using position zero?"],
    result:([mode,k,n])=>termLabel(mode,k)+" · term "+n+" = "+termAt(mode,k,n)},
  s7DoubleRule:{title:"Double which number?",
    fields:[["Position",1,10,1],["Show both lists",0,1,1]],
    guide:["Both rows start at 2. In the first double the position. In the second double the previous term.",
      "Predict the first position where the lists disagree. Show both rows. Move forward or back to check your prediction.",
      "Why does doubling the position keep a constant difference between neighbours?"],
    result:([n])=>{const {position,previous}=doubleValues(n);return "Position rule "+position+" · previous-term rule "+previous;}},
  s7TermHunt:{title:"Find a place for a target",
    fields:[[...kind],["Whole number",0,30,1],["Target",-30,120,1],["Trial position",1,150,1]],
    guide:["Compare the target with the term at your chosen position. The position must be a positive integer.",
      "Move to a neighbouring position. If the target is skipped, record the two terms on either side. Check the first term too.",
      "What if every term is the same? When could the target occur in more than one place?"],
    result:termLocation}
};
export const isUsingNthTermModel=(m:string):m is UsingNthTermModel=>Object.hasOwn(usingNthTermLabs,m);
