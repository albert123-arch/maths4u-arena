import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";
export function partition9([a,b,c,rule]:number[]){
  const given=rule===1?[a,3*a,a+10]:rule===2?[a,2*a,2*a+15]:[a,b,c];
  const total=given.reduce((s,x)=>s+x,0);
  return {given,total,missing:100-total,verdict:total>100?"Over by "+(total-100)+"%":total===100?"Complete":"Unassigned "+(100-total)+"%"};
}
// Use integers to round exact halves up, including the upper boundary of a count interval.
export function rounded9(n:number,d:number,dp:number){
  return Math.floor((2*n*10**dp+d)/(2*d));
}
export function compatible9(size:number,hundredths:number){
  return Array.from({length:size+1},(_,i)=>i).filter(i=>rounded9(i,size,2)===hundredths);
}
export function bands9([n,mode,dp]:number[]){
  const cells=Array.from({length:3*n},(_,j)=>{
    const m=j+1;
    let prime=m>1;
    for(let i=2;i*i<=m;i++)if(m%i===0)prime=false;
    return {m,prime,band:Math.floor(j/n)};
  });
  const counts=[0,1,2].map(b=>cells.filter(c=>c.band===b&&(mode===0||c.prime)).length);
  const total=mode===2?counts.reduce((a,b)=>a+b,0):mode===1?n:n*3;
  const entries=counts.map(c=>rounded9(c,total,dp));
  const display=(v:number)=>(v/10**dp).toFixed(dp);
  return {cells,counts,total,exact:counts.map(n=>value(n,total)),rounded:entries.map(display),sum:display(entries.reduce((a,b)=>a+b,0))};
}
export type Exclusive9Model="s9ShareTable"|"s9PrimeBands"|"s9RecoverCount";
export const exclusive9Labs:Record<Exclusive9Model,Activity>={
  s9ShareTable:{
    title:"Make a complete partition",
    fields:[["A or x (%)",0,100,1],["B in free mode (%)",0,100,1],["C in free mode (%)",0,100,1],["Free or linked rule",0,2,1],["Audit total",0,1,1]],
    guide:["Each position belongs to one category. Try to fill the whole bar without going past the 100% line.",
      "Free mode lets you set all three shares. Switch to a linked rule to vary them together using x in percentage points.",
      "If the three categories are exhaustive, the total must be 100%. If a fourth category is missing, it takes the unused share."],
    result:v=>{const p=partition9(v);return "Total "+p.total+"% · "+p.verdict}
  },
  s9PrimeBands:{
    title:"Change the sample space",
    fields:[["Numbers in each band",5,30,1],["All, within band or primes only",0,2,1],["Decimal places",1,3,1],["Mark primes",0,1,1],["Reveal table",0,1,1]],
    guide:["Use three consecutive bands. Test how the equal widths affect a uniformly chosen integer.",
      "Switch to prime counts within each band. The three fractions now refer to different sets. In primes-only mode choose uniformly from all the primes instead.",
      "Compare exact fractions and rounded values. A filled cell marks a prime when the sieve is on. Remember that 1 has just one positive factor."],
    result:v=>{const p=bands9(v);return p.exact.join(", ")+" · "+(v[1]===1?"separate samples":"rounded sum "+p.sum)}
  },
  s9RecoverCount:{
    title:"Which counts fit the display?",
    fields:[["Sample size",1,250,1],["Displayed hundredths",0,100,1],["Candidate count",0,250,1],["Show all matches",0,1,1]],
    guide:["A sample proportion is rounded to two decimal places. Halfway cases round up. Change the candidate count by one.",
      "Find the first and last possible counts. A count above the sample size is impossible.",
      "Increase the sample size. Can the same display now describe several counts? Can a small sample fail to produce it at all?"],
    result:([n,p])=>"Matching counts · "+(compatible9(n,p).join(", ")||"none")
  }
};
export const isExclusive9Model=(m:string):m is Exclusive9Model=>Object.hasOwn(exclusive9Labs,m);
