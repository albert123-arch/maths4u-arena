import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";

const sums=["One path","Same type","Different types","Exactly one A","At least one A","No A"];
export function tokenTree9([a,b,c,replace,mode,leaf]:number[]){
  const counts=c?[a,b,c]:[a,b],n=a+b+c,next=n-(replace?0:1);
  const den=n*next,index=(leaf-1)%(counts.length**2);
  const paths=counts.flatMap((amount,i)=>counts.map((second,j)=>{
    const remaining=second-Number(!replace&&i===j);
    const weight=amount*remaining;
    const chosen=[i*counts.length+j===index,i===j,i!==j,(i===0)!==(j===0),i===0||j===0,i!==0&&j!==0][mode];
    return {i,j,word:"ABC"[i]+"ABC"[j],weight,first:value(amount,n),second:value(remaining,next),prob:value(weight,den),chosen};
  }));
  const selected=paths.filter(r=>r.chosen).reduce((s,p)=>s+p.weight,0);
  const label=mode?sums[mode]:paths[index].word;
  return {paths,counts,n,next,den,index,label,selected,report:label+" · "+selected+" of "+den+" · probability "+value(selected,den)};
}
export function splitTree9([a,b,c,i]:number[]){
  const weights=[a*b,a*(100-b),(100-a)*c,(100-a)*(100-c)];
  const names=["AB","A then no B","No A then B","Neither"];
  const totals=[...weights,weights[0]+weights[2],weights[1]+weights[2],10000-weights[3]];
  const event=[...names,"B overall","Exactly one","At least one"][i-1];
  const report=event+" · probability "+value(totals[i-1],10000)+" · "+(b===c?"independent":"dependent");
  return {names,weights,event,report};
}
export function wheels9([a,b,c,d,k]:number[]){
  const m=a+b,n=c+d;
  let seed=5371,hits=0,i=0,j=0;
  const spin=(s:number)=>{seed=48271*seed%2147483647;return Math.floor(seed*s/2147483647)};
  for(let t=0;t<k;t++){i=spin(m);j=spin(n);if((i<a)!==(j<c))hits++}
  return {i,j,hits,report:"Exactly one marked · "+value(a*d+b*c,m*n)+" · observed "+hits+" of "+k};
}
export type Combined9Model="s9TokenTree"|"s9SplitTree"|"s9TwinSpins";
export const combined9Labs:Record<Combined9Model,Activity>={
  s9TokenTree:{
    title:"Return the item or keep it?",
    fields:[["A count",1,25,1],["B count",1,25,1],["C count (0 for two types)",0,25,1],["Replace first item",0,1,1],["Event",0,5,1],["Path number",1,9,1],["Show probabilities",0,1,1]],
    guide:["Choose the counts and decide whether to return the first item. Each remaining item is equally likely on the next draw.",
      "Select one path or a set of paths. The first and second branch labels give the chances to multiply. Path numbers wrap after the last path.",
      "Show probabilities. Compare the two sampling rules. When is a route impossible? Can you check the answer by counting ordered pairs instead?"],
    result:v=>tokenTree9(v).report
  },
  s9SplitTree:{
    title:"Does knowing A change B?",
    fields:[["A chance (%)",1,99,1],["B after A (%)",0,100,1],["B after no A (%)",0,100,1],["Event",1,7,1],["Show joint chances",0,1,1]],
    guide:["Read the two second-stage chances for B. Equal values mean learning whether A happened leaves B’s chance unchanged.",
      "Select B overall. Compare the two ways to reach B and add their path probabilities.",
      "Link the second chances to model independence, then move just one of them. Which conclusions still hold?"],
    result:v=>splitTree9(v).report
  },
  s9TwinSpins:{
    title:"Two independent spinners",
    fields:[["Marked on wheel 1",1,10,1],["Plain on wheel 1",1,10,1],["Marked on wheel 2",1,10,1],["Plain on wheel 2",1,10,1],["Trials",0,500,1]],
    guide:["Both wheels have equally likely sectors. A dot indicates a marked sector. Predict the chance of exactly one marked sector.",
      "Run the repeatable simulation. Moving the trials slider replays the same sequence for the current wheels.",
      "Compare the observed fraction with the two disjoint paths. Why can the observed fraction differ from the exact probability?"],
    result:v=>wheels9(v).report
  }
};
export const isCombined9Model=(m:string):m is Combined9Model=>Object.hasOwn(combined9Labs,m);
