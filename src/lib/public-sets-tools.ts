import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {isPrime} from "./public-prime-tools";
import {expressions,fromThree,fromTwo,validCounts,type VennSets} from "./venn-model";

export type SetsModel="seWindow"|"seRule"|"seShade2"|"seShade3"|"seCounts"|"seTriple"|"seLists"|"seCompare"|"sePoint";
export const labels={
  2:["Neither","A only","B only","Both"],
  3:["None","A only","B only","A and B only","C only","A and C only","B and C only","All three"]
};
export const rules=["Multiples","Factors","Primes","Squares","Cubes","Odd","Even"];
export const types=["Even","Multiples of 3","Squares","Primes","Odd","Multiples of 4","Multiples of 6","All","Empty"];
export const operations=["A ∪ B","A ∩ B","A′","B′","A ∩ B′","A′ ∩ B","(A ∪ B)′","(A ∩ B)′"];
export const elements=(n:number)=>Array.from({length:n},(_,i)=>i+1);
export const list=(items:number[])=>items.length?"{"+items.join(", ")+"}":"∅";
export function windowSet([a,b,left,right]:number[]){
  const start=a+1-left,stop=b-1+right;
  return Array.from({length:Math.max(0,stop-start+1)},(_,i)=>start+i);
}
export function accepts(x:number,rule:number,k:number){
  switch(rule){
    case 1:return x%k===0;
    case 2:return k%x===0;
    case 3:return isPrime(x);
    case 4:return Number.isInteger(Math.sqrt(x));
    case 5:return Math.round(Math.cbrt(x))**3===x;
    case 6:return x%2===1;
    default:return x%2===0;
  }
}
export function ruleSet([n,rule,k]:number[]){
  return elements(n).filter(x=>accepts(x,rule,k));
}
export function shaded(sets:VennSets,task:number){
  return labels[sets].reduce((code,_,i)=>expressions[sets][task-1].test(i)?code+2**i:code,0);
}
export const matches=(code:number,i:number)=>(code&(1<<i))!==0;
export function checkShade(sets:VennSets,[task,code]:number[]){
  const target=shaded(sets,task);
  if(code===target)return "Correct. "+expressions[sets][task-1].reason;
  const mismatch=labels[sets].findIndex((_,i)=>matches(code,i)!==matches(target,i));
  return "Recheck the region labelled "+labels[sets][mismatch]+".";
}
export function counts(v:number[]){
  const [n,a,b,c,ab,ac,bc,abc]=v;
  return v.length===4?fromTwo(n,a,b,c):fromThree(n,a,b,c,ab,ac,bc,abc);
}
function audit(v:number[]){
  const row=counts(v);
  if(!validCounts(row))return "Impossible · "+labels[v.length===4?2:3][row.findIndex(n=>n<0)]+" has a negative count.";
  return "Possible · at least one "+(v[0]-row[0])+" · outside "+row[0]+".";
}
function group(n:number,which:number){
  const [kind,k]=[[7,2],[1,3],[4,2],[3,2],[6,2],[1,4],[1,6],[0,0],[0,0]][which-1];
  return which===8?elements(n):which===9?[]:ruleSet([n,kind,k]);
}
export function compareSets(m:SetsModel,[a,b,op]:number[]){
  const custom=m==="seLists",universe=elements(custom?6:a);
  const left=custom?universe.filter(x=>matches(a,x-1)):group(a,b);
  const right=custom?universe.filter(x=>matches(b,x-1)):group(a,op);
  const outside=left.filter(x=>!right.includes(x)),missing=right.filter(x=>!left.includes(x));
  const result=universe.filter(x=>{
    const l=left.includes(x),r=right.includes(x);
    return [l||r,l&&r,!l,!r,l&&!r,!l&&r,!l&&!r,!l||!r][op-1];
  });
  return {universe,left,right,outside,missing,result};
}
export const shadeLabel=(sets:VennSets,i:number)=>expressions[sets][i-1].math.replace(/\\cup/g," ∪ ").replace(/\\cap/g," ∩ ").replaceAll("'","′").replace(/\s+/g," ");
const groupCount=(label:string):Limit=>[label,0,150,1];
const two:Limit[]=[groupCount("Total"),groupCount("In A"),groupCount("In B")];
const shadeGuide:[string,string,string]=["Choose an expression. Start with the rectangle empty.","Tap the regions you want, using the labelled buttons. Tap again to remove a region.","Test one point in each region. Does it satisfy every part of the expression?"];
export const setsLabs:Record<SetsModel,Activity>={
  seWindow:{title:"Move the boundaries",fields:[["Lower",-12,24,1],["Upper",-12,24,1],["Include left",0,1,1],["Include right",0,1,1]],
    guide:["The number line shows integers between the given endpoints.","Use open circles for excluded endpoints and filled dots for included endpoints. Try equal or reversed bounds.","How does changing one inequality change the count?"],
    result:v=>"Number of integers = "+windowSet(v).length+"."},
  seRule:{title:"Filter a universe",fields:[["Last number",1,36,1],["Rule",1,7,1],["Number k",1,100,1]],
    guide:["Start from the positive integers up to the last number.","Pick a property. Only Multiples and Factors use k. Compare the two for the same value of k.","Can a set lose members when you restrict the universe?"],
    result:v=>"Selected "+ruleSet(v).length+" of "+v[0]+"."},
  seShade2:{title:"Shade two sets",fields:[["Expression",1,8,1],["Selection",0,15,1]],guide:shadeGuide,result:v=>checkShade(2,v)},
  seShade3:{title:"Shade three sets",fields:[["Expression",1,8,1],["Selection",0,255,1]],guide:shadeGuide,result:v=>checkShade(3,v)},
  seCounts:{title:"Check a two-set survey",fields:[...two,groupCount("Both")],
    guide:["Enter the totals for the rectangle and each circle. Both is included in each circle total.","Subtract the overlap to find the two single regions. Check what is left outside.","A negative count means the data cannot all be true. Which total could you change?"],
    result:audit},
  seTriple:{title:"Fill from the centre",fields:[...two,groupCount("In C"),groupCount("A and B"),groupCount("A and C"),groupCount("B and C"),groupCount("All three")],
    guide:["Every pair total includes the people in all three sets.","Start in the centre. Subtract this number from each pair total, then fill the single regions.","Check that all eight regions are non-negative and add to the total."],result:audit},
  seLists:{title:"Build two lists",fields:[["A selection",0,63,1],["B selection",0,63,1],["Operation",1,8,1]],
    guide:["Use the rows of buttons to place numbers 1 to 6 in A or B or both.","Choose a set operation. Compare each number with the two membership rows.","Which numbers belong to neither set? Why does the universal set matter?"],
    result:v=>operations[v[2]-1]+" = "+list(compareSets("seLists",v).result)+"."},
  seCompare:{title:"Look for a counterexample",fields:[["Last number",1,24,1],["Rule A",1,9,1],["Rule B",1,9,1]],
    guide:["Choose two rules for the same universe of positive integers.","Look for one member of A missing from B. Reverse the question for B and A.","How are equality and two-way inclusion connected?"],
    result:v=>{
      const {outside,missing}=compareSets("seCompare",v);
      return outside.length?"A ⊈ B · counterexample "+outside[0]+".":missing.length?"A ⊆ B · B also contains "+missing[0]+".":"A = B · each is a subset of the other.";
    }},
  sePoint:{title:"Test an ordered pair",fields:[["Slope",-3,3,1],["Intercept",-5,5,1],["Input x",-4,4,1],["Test y",-17,17,1]],
    guide:["The set contains integer pairs with x from −4 to 4 that satisfy the displayed rule.","Choose x and y. Compare the candidate square with the dot on the same vertical line.","How does changing the intercept affect all possible pairs?"],
    result:([m,b,x,y])=>"("+x+", "+y+") "+(m*x+b===y?"belongs":"does not belong")+" · required y = "+(m*x+b)+"."}
};
export const isSetsModel=(m:string):m is SetsModel=>Object.hasOwn(setsLabs,m);
