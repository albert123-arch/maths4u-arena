import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {isPrime} from "./public-prime-tools";
import {value} from "./public-fractions-tools";

export type TheoryModel="thCards"|"thBag"|"thWheel";
export function chooseCards([n,choice,k,other]:number[]){
  const rule=choice-1;
  const title=["Multiples of "+k,"Primes","Square numbers","Factors of "+k][rule];
  const selected=Array.from({length:n},(_,i)=>{
    const x=i+1;
    const hit=rule===0?x%k===0:rule===1?isPrime(x):rule===2?Number.isInteger(Math.sqrt(x)):k%x===0;
    return other?!hit:hit;
  });
  return {title,selected,count:selected.filter(Boolean).length};
}
// Each of the twelve equal sectors has its own index. A repeated letter still counts each time.
export function wheel([a,b,spins]:number[]){
  const marks=Array.from({length:12},(_,i)=>i<a?"A":i<a+b?"B":"C");
  const totals={A:0,B:0,C:0};
  let state=9401,pointer=0;
  for(let i=0;i<spins;i++){
    state=(Math.imul(state,1664525)+1013904223)>>>0;
    pointer=Math.floor(12*state/4294967296);
    totals[marks[pointer]]++;
  }
  return {marks,pointer,totals};
}
const counters=(label:string):Limit=>[label,0,10,1];
export const theoryLabs:Record<TheoryModel,Activity>={
  thCards:{title:"One card each",fields:[["Last card",1,24,1],["Rule",1,4,1],["Number k",2,24,1],["Other cards",0,1,1]],
    guide:["Choose a rule for a set of consecutive cards.","Change k for multiples and factors. List the selected values before counting.","Switch to the other cards. Explain why the two counts add to the total."],
    result:v=>{
      const n=v[0],{count}=chooseCards(v);
      return "Selected "+count+" out of "+n+" · probability "+value(count,n)+".";
    }},
  thBag:{title:"Count objects, then labels",fields:[counters("Circles"),counters("Triangles"),counters("Squares")],
    guide:["Every counter has the same chance of being taken.","Add a counter with a repeated symbol. Compare its effect on the numerator and denominator.","Remove a symbol entirely. What happens to its probability?"],
    result:([a,b,c])=>{
      const n=a+b+c;
      return n?"Circle "+value(a,n)+" · triangle "+value(b,n)+" · square "+value(c,n)+".":"The bag is empty. Add a counter before drawing.";
    }},
  thWheel:{title:"Repeat a label",fields:[["A sectors",0,6,1],["B sectors",0,6,1],["Spins",0,120,1]],
    guide:["The twelve positions are equally likely. Count the sectors marked A, B and C.","Run a simulated spin or extend the sequence. Compare the count of A with its expectation.","Keep the same positions but change the labels. Do the three letters have equal chances now?"],
    result:v=>{
      const [a,b,n]=v;
      return "P(A) = "+value(a,12)+" · P(B) = "+value(b,12)+" · P(C) = "+value(12-a-b,12)+" · expected A "+value(a*n,12)+" · observed A "+wheel(v).totals.A+".";
    }}
};
export const isTheoryModel=(m:string):m is TheoryModel=>Object.hasOwn(theoryLabs,m);
