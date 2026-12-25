import type {Activity} from "./public-activities";
import {shareText8 as fraction} from "./public-s8-sharing-in-a-ratio-tools";

export type CalculateProbabilities8Model="s8EventWheel"|"s8EventScale"|"s8PairGrid"|"s8SumBars"|"s8CoinDie"|"s8FlipPaths"|"s8DigitDraw";
export const countTo8=(n:number)=>Array.from({length:n},(_,i)=>i+1);
export const chances8=(k:number,n:number)=>"Event "+fraction(k,n)+" · complement "+fraction(n-k,n);

export function scores8([rows,cols,rule,target,test]:number[]){
  const name=["sum","product","gap","larger value","first score","second score"][rule];
  const label=name+" "+["=","<",">","divisible by"][test]+" "+target;
  const cells=countTo8(rows).map(a=>countTo8(cols).map(b=>{
    const n=[a+b,a*b,Math.abs(a-b),Math.max(a,b),a,b][rule];
    return {a,b,n,hit:[n===target,n<target,n>target,n%target===0][test]};
  }));
  const hits=cells.flat().filter(c=>c.hit).length;
  return {name,label,cells,hits,total:rows*cols};
}
export function sums8([rows,cols,target]:number[]){
  const counts=countTo8(rows+cols-1).map(i=>{
    const n=i+1;
    return {n,count:Math.max(0,Math.min(rows,n-1)-Math.max(1,n-cols)+1)};
  });
  return {counts,ways:counts.find(c=>c.n===target)?.count??0,total:rows*cols};
}
export function coinDie8([side,low,high]:number[]){
  const cells=["H","T"].map((s,i)=>countTo8(6).map(n=>({code:s+n,hit:(!side||side===i+1)&&n>=low&&n<=high})));
  return {cells,hits:cells.flat().filter(c=>c.hit).length};
}
export function flips8([depth,heads,mode]:number[]){
  let codes=[""];
  for(let i=0;i<depth;i++)codes=codes.flatMap(s=>[s+"H",s+"T"]);
  const paths=codes.map(code=>{
    const k=code.split("H").length-1;
    return {code,hit:[k===heads,k>=heads,code.startsWith("H"),code[0]===code.at(-1),!/(HH|TT)/.test(code)][mode]};
  });
  return {paths,hits:paths.filter(p=>p.hit).length};
}
export function draws8([size,mode,threshold]:number[]){
  const pool=[1,3,4,8];
  let words=[""];
  for(let i=0;i<size;i++)words=words.flatMap(prefix=>pool.filter(x=>!prefix.includes(String(x))).map(x=>prefix+x));
  const draws=words.map(word=>{
    const n=Number(word);
    return {word,hit:[n%2===0,n%3===0,n<threshold,n>threshold,n%4===0,word.includes("1"),word[0]==="4"][mode]};
  });
  return {draws,hits:draws.filter(x=>x.hit).length};
}
const sides=(label:string):[string,number,number,number]=>[label,2,6,1];
export const calculateProbabilities8Labs:Record<CalculateProbabilities8Model,Activity>={
  s8EventWheel:{
    title:"Divide a fair wheel",
    fields:[["Marked sectors",1,12,1],["Plain sectors",1,12,1],["Pointer position",1,24,1]],
    guide:["The sectors have equal angles. Before moving the pointer, predict which region is more likely.",
      "Step around the wheel or use the pointer control. It wraps round after one turn. Count the positions belonging to each region.",
      "Double both counts when possible. Explain what changes on the diagram and what stays the same about the chance."],
    result:([a,b])=>chances8(a,a+b)
  },
  s8EventScale:{
    title:"Complete the probability scale",
    fields:[["Event in thousandths",0,1000,1],["Show the other length first",0,1,1]],
    guide:["Predict the missing length on a scale of one whole. Each small change is one thousandth.",
      "Exchange the two lengths, then move the boundary towards either end.",
      "Look for the only probability that equals its own complement. How do both extremes behave?"],
    result:([a])=>chances8(a,1000)
  },
  s8PairGrid:{
    title:"Mark the ordered pairs",
    fields:[sides("First scores"),sides("Second scores"),["Rule",0,5,1],["Target",1,36,1],["Test",0,3,1]],
    guide:["Each device is fair and independent. Read the first score down the side and the second across the top.",
      "Change the rule between sum, product, absolute gap, maximum and the two separate scores. Try equality, less, greater or divisibility.",
      "Find a target with several marked squares. Explain why the squares have equal chances even if their scores repeat."],
    result:v=>{const {label,hits,total}=scores8(v);return label+" · "+hits+" of "+total+" · "+chances8(hits,total)}
  },
  s8SumBars:{
    title:"How many ways to make a total?",
    fields:[sides("First scores"),sides("Second scores"),["Total to inspect",2,12,1]],
    guide:["Both sets of scores start at 1. Predict the most common sum of two independent fair scores.",
      "Read the heights as counts of pairs. Move from a central total to an extreme. Try two different numbers of faces.",
      "Find a flat top. Explain why increasing the target can gain one pair and lose another at the same time."],
    result:v=>{const {ways,total}=sums8(v);return ways+" of "+total+" · "+chances8(ways,total)}
  },
  s8CoinDie:{
    title:"Cross a coin with a die",
    fields:[["Coin filter",0,2,1],["From face",1,6,1],["Through face",1,6,1]],
    guide:["H means heads and T means tails. Each cell represents one independent coin and die result.",
      "Select either row or both. Change the first and last included face. A reversed interval leaves no cells selected.",
      "Describe every unselected outcome. Does changing both conditions to their opposites give the whole complement?"],
    result:v=>chances8(coinDie8(v).hits,12)
  },
  s8FlipPaths:{
    title:"Trace fair coin paths",
    fields:[["Tosses",2,4,1],["Target heads",0,4,1],["Event",0,4,1]],
    guide:["Every fork splits equally into H above and T below. Predict how many complete paths there are.",
      "Choose exactly or at least the target number of heads, heads first, matching ends or alternating faces. Trace a marked path back.",
      "Explain why a count of heads is usually more likely than a particular order. Compare two and four tosses."],
    result:v=>{const {paths,hits}=flips8(v);return hits+" of "+paths.length+" paths · "+chances8(hits,paths.length)}
  },
  s8DigitDraw:{
    title:"Draw cards without replacement",
    fields:[["Digits to draw",2,3,1],["Property",0,6,1],["Comparison number",10,900,1]],
    guide:["Use the cards 1, 3, 4 and 8. After each draw, choose uniformly from the remaining cards.",
      "Read the groups by first digit. Test even, multiple of 3, below, above, multiple of 4, contains 1 or starts with 4.",
      "Change from two to three digits. Explain why each complete arrangement still has the same chance even though the available digits change."],
    result:v=>{const {draws,hits}=draws8(v);return hits+" of "+draws.length+" numbers · "+chances8(hits,draws.length)}
  }
};
export const isCalculateProbabilities8Model=(m:string):m is CalculateProbabilities8Model=>Object.hasOwn(calculateProbabilities8Labs,m);
