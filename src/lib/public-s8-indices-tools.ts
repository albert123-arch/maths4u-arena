import type {Activity} from "./public-activities";

export function countCopies([base,m,n,operation]:number[]){
  const total=operation===0?m+n:operation===1?m-n:m*n;
  const power=base**Math.abs(total);
  return {total,answer:total<0?"1/"+power:String(power)};
}
export const swapPowers=([a,b]:number[])=>[a**b,b**a];
export type IndexPatternsModel="s8PowerSteps"|"s8Copies"|"s8Swap";
export const indexPatternsLabs:Record<IndexPatternsModel,Activity>={
  s8PowerSteps:{title:"Step down to index zero",
    fields:[["Base",1,10,1],["Covered index",0,6,1],["Show missing value",0,1,1]],
    guide:["Move one step to the right to multiply by the base. Go back one step to divide by the same base.",
      "Hide the value at index zero. Work backwards from index one. Reveal the value and change the base.",
      "Explain why this backwards method requires a non-zero base. What stays fixed for base one?"],
    result:([a,b])=>a+" to power "+b+" = "+a**b},
  s8Copies:{title:"Count copies of one base",
    fields:[["Base",2,10,1],["First index",0,6,1],["Second index",0,6,1],["Multiply, divide or repeat",0,2,1],["Reveal count",0,1,1]],
    guide:["One square means one copy of the base in a product. In a multiplication read both rows together.",
      "Divide by crossing out matching copies. If there are more underneath, the extra factors stay in the denominator.",
      "Repeat the first group as many times as the second index says. Compare this with joining two rows. An empty product is one."],
    result:v=>{const {total,answer}=countCopies(v);return total<0?"Left in denominator "+(-total)+" · value "+answer:"Index "+total+(total<10?" · value "+answer:"");}},
  s8Swap:{title:"Swap the base and index",
    fields:[["First number",1,8,1],["Second number",1,8,1],["Compare values",0,1,1]],
    guide:["Predict which power will be greater. Expand both products before revealing their values.",
      "Bars have one common scale. Test when the numbers differ by one, then try two different numbers that give equal powers.",
      "Can the larger base produce the smaller result? Give an example to convince a partner."],
    result:v=>{const [a,b]=swapPowers(v);return a+" "+(a===b?"=":a<b?"<":">")+" "+b;}}
};
export const isIndexPatternsModel=(m:string):m is IndexPatternsModel=>Object.hasOwn(indexPatternsLabs,m);
