import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";

export type TreesReviewModel="prNested"|"prTriple";
export function threeDraws([r,b,path]:number[]){
  const n=r+b,total=n*(n-1)*(n-2);
  const leaves=Array.from({length:8},(_,i)=>{
    const name=i.toString(2).padStart(3,"0").replaceAll("0","R").replaceAll("1","B");
    let count=1,red=r,blue=b;
    const chances=[...name].map((c,j)=>{
      const factor=c==="R"?red--:blue--;
      const label=count?value(factor,n-j):"–";
      count*=Math.max(0,factor);
      return label;
    });
    return {name,chances,count,probability:value(count,total)};
  });
  return {total,leaves,chosen:leaves[path-1]};
}
export const parts=["Inside A","B only","Outside B"];
export const nestedPools=["Everyone","Given A","Given B","Given outside A"];
export function nested([inner,ring,outer,mask,pool]:number[]){
  const counts=[inner,ring,outer],allowed=[7,1,3,6][pool];
  const included=counts.map((_,i)=>!!(allowed&(1<<i)));
  const picked=counts.map((_,i)=>!!(mask&(1<<i)));
  const n=counts.reduce((s,c,i)=>s+(included[i]?c:0),0);
  const k=counts.reduce((s,c,i)=>s+(included[i]&&picked[i]?c:0),0);
  return {counts,included,picked,n,k,probability:n?value(k,n):null};
}
export const treesReviewLabs:Record<TreesReviewModel,Activity>={
  prTriple:{title:"Continue to a third draw",fields:[["Red",2,12,1],["Blue",2,12,1],["Selected path",1,8,1]],
    guide:["Before the last draw, how many tiles of each colour remain?","Choose a path. Check the three factors in order. A branch with zero chance cannot contribute to the total.","Do all paths with two reds have the same weight? Compare their factors."],
    result:v=>{
      const {chosen,total}=threeDraws(v);
      return chosen.name+" · "+chosen.count+" of "+total+" · probability "+chosen.probability;
    }},
  prNested:{title:"One group inside another",fields:[["Inside A",0,100,1],["B only",0,100,1],["Outside B",0,100,1],["Target",0,7,1],["Pool",0,3,1]],
    guide:["Everyone in A is also in B. Which part belongs only to B?","Choose Inside A and compare Everyone with Given B. Change the ring count to zero. Counts determine membership, not the size of a circle.","If A and B have the same number of members, what follows from the inclusion?"],
    result:v=>{
      const {k,n,probability}=nested(v);
      return n?nestedPools[v[4]]+" · "+k+" of "+n+" · probability "+probability:"Empty pool · no probability is defined";
    }}
};
export const isTreesReviewModel=(m:string):m is TreesReviewModel=>m==="prNested"||m==="prTriple";
