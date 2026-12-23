import type {Activity} from "./public-activities";
import {commonDivisors,divisors} from "./public-factor-tools";

export type SharedFactorsModel="s7Pairs";
export function pairList(n:number,limit:number){
  return divisors(n).filter(x=>x<=limit&&x*x<=n).map(x=>[x,n/x]);
}
export function visibleFactors(n:number,limit:number){
  return [...new Set(pairList(n,limit).flat())].sort((a,b)=>a-b);
}
export function sharedSoFar(a:number,b:number,k:number){
  const f=visibleFactors(b,k);
  return visibleFactors(a,k).filter(i=>f.includes(i));
}
export const sharedFactorsLabs:Record<SharedFactorsModel,Activity>={
  s7Pairs:{title:"Find both ends of a factor list",fields:[["Number A",1,99,1],["Number B",1,99,1],["Try up to",1,9,1]],
    guide:["Each exact division gives a pair. Read both numbers in every pair.","Try the smaller factors in order. Look for pairs with equal entries. A box marks a factor already found in both columns.","Why is it enough to test the smaller factor up to 9 for numbers below 100? What if the two numbers are equal?"],
    result:([a,b])=>{
      const factors=commonDivisors(a,b);
      return "All common factors · "+factors.join(", ")+" · HCF "+factors.at(-1);
    }}
};
export const isSharedFactorsModel=(m:string):m is SharedFactorsModel=>Object.hasOwn(sharedFactorsLabs,m);
