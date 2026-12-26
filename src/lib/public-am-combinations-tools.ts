import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {placementCount} from "./public-am-count-order-tools";
import {factorial} from "./public-am-factorials-tools";
import {highestFactor} from "./public-equivalent-tools";

export type AmCombinationsModel="amChoiceBlocks"|"amChoiceReduce"|"amChoiceFlip"|"amChoiceBars"|"amChoiceSplit";
const field=(name:string,max:number,min=0):Limit=>[name,min,max,1];
const pool=(max:number)=>[field("Available n",max,1),field("Selected r",max)];
const view=field("View",2);
const symbol=(n:number,r:number)=>"{}^{"+n+"}C_{"+r+"}";
const reverse=(s:string)=>[...s].reverse().join("");
const letters="ABCDEFGHIJKLMNOP";

export function groupCount(n:number,r:number){
  if(r<0||r>n)return 0;
  const k=Math.min(r,n-r);
  return placementCount(n,k)/factorial(k);
}

// Each step cancels one denominator factor, possibly across several tiles.
export function reduceChoice(n:number,k:number,steps:number){
  const top=Array.from({length:k},(_,i)=>n-i);
  const bottom=Array.from({length:k},(_,i)=>i+1);
  for(let i=1;i<=steps&&i<k;i++){
    for(let j=0;j<k&&bottom[i]>1;j++){
      const common=highestFactor(top[j],bottom[i]);
      top[j]/=common;
      bottom[i]/=common;
    }
  }
  return {top,bottom};
}

export function choiceExperiment(model:AmCombinationsModel,values:number[]){
  const blocks=model==="amChoiceBlocks",reduce=model==="amChoiceReduce",flip=model==="amChoiceFlip";
  const bars=model==="amChoiceBars",split=model==="amChoiceSplit";
  const [n,size,move]=values,mode=values.at(-1)!,valid=size<=n;
  const inverse=valid&&flip&&!!values[3];
  const r=inverse?n-size:size,left=n-r,k=valid?Math.min(r,left):0;
  const pool=letters.slice(0,n),offset=flip?move%n:0;
  const line=pool.slice(offset)+pool.slice(0,offset);
  const first=line.slice(0,size),last=line.slice(size);
  let kept=inverse?last:first,out=inverse?first:last;
  if(blocks&&valid){
    if(move===1)kept=reverse(first);
    if(move===2)out=reverse(last);
    if(move===3&&first&&last){
      kept=first.slice(0,-1)+last[0];
      out=first.slice(-1)+last.slice(1);
    }
  }
  const changed=blocks&&valid&&[...kept].sort().join("")!==first;
  const copies=valid?factorial(r)*factorial(left):0,total=groupCount(n,r);
  const limit=Math.max(0,k-1),steps=reduce?Math.min(move,limit):0;
  const {top,bottom}=reduceChoice(n,k,steps);
  const counts=bars?Array.from({length:n+1},(_,i)=>groupCount(n,i)):[];
  const include=groupCount(n-1,r-1),omit=groupCount(n-1,r);
  const title=symbol(n,r),reason:string[]=[];
  let report="";
  if(!valid){
    reason.push(r+">"+n);
    report="Too few objects. No selections. The factorial formula requires r ≤ n.";
  }else if(blocks){
    reason.push(r+"!\\times "+left+"!="+copies,title+"=\\frac{"+n+"!}{"+r+"!\\,"+left+"!}");
    report=(changed?"Different group. ":"Same group. ")+copies+" full "+(copies===1?"row":"rows")+" per selection.";
  }else if(reduce){
    reason.push(title+"=\\frac{"+n+"!}{"+r+"!\\,"+left+"!}");
    if(k<r)reason.push(title+"="+symbol(n,k));
    if(k>0)reason.push("\\frac{"+n+"!}{"+(n-k)+"!\\,"+k+"!}=\\frac{"+placementCount(n,k)+"}{"+factorial(k)+"}");
    report=steps===limit?"All denominator factors are 1.":"Cancel the next denominator factor.";
  }else if(flip){
    reason.push(title+"="+symbol(n,left),"\\frac{"+n+"!}{"+r+"!\\,"+left+"!}=\\frac{"+n+"!}{"+left+"!\\,"+r+"!}");
    report="Choose "+r+" or leave out "+left+". The counts match.";
  }else if(bars){
    if(r<n){
      reason.push("\\frac{"+symbol(n,r+1)+"}{"+title+"}=\\frac{"+left+"}{"+(r+1)+"}",
        symbol(n,r+1)+"="+total+"\\times\\frac{"+left+"}{"+(r+1)+"}="+counts[r+1]);
      report="Next size gives "+counts[r+1]+". The count "+(left>r+1?"increases.":left===r+1?"stays equal.":"decreases.");
    }else{
      reason.push(title+"=\\frac{"+n+"!}{"+n+"!\\,0!}=1");
      report="All objects selected. There is no next size.";
    }
  }else{
    if(r>0)reason.push(symbol(n-1,r-1)+"="+include);
    if(r<n)reason.push(symbol(n-1,r)+"="+omit);
    reason.push(title+"="+include+"+"+omit);
    report="Include the new card in "+include+". Omit it in "+omit+".";
  }
  if(valid)report+=" Total = "+total+".";
  return {model,mode,blocks,reduce,flip,bars,split,n,size,r,left,k,valid,pool,line,first,last,kept,out,changed,
    copies,total,limit,steps,top,bottom,counts,include,omit,title,reason,report};
}

export const amCombinationsLabs:Record<AmCombinationsModel,Activity>={
  amChoiceBlocks:{
    title:"Which full rows give the same membership?",fields:[...pool(8),field("Move",3),view],
    guide:["Read the first r cards as the chosen group. Predict what will happen if only their order changes.",
      "Reverse either block, then exchange one member across the boundary. Compare the chosen letters.",
      "Why do both the chosen and unused cards supply factorials when you start with all full rows?"],
    result:v=>choiceExperiment("amChoiceBlocks",v).report
  },
  amChoiceReduce:{
    title:"Reduce before multiplying",fields:[...pool(16),field("Cancellation steps",7),view],
    guide:["Predict whether it is shorter to choose the group or to choose those left out.",
      "Cancel one denominator factor at a time. Watch which numerator tiles change.",
      "Why is the value unchanged when one factor is cancelled across several tiles?"],
    result:v=>choiceExperiment("amChoiceReduce",v).report
  },
  amChoiceFlip:{
    title:"Exchange selected and omitted cards",fields:[...pool(14),field("Shift",13),field("Exchange",1),view],
    guide:["Imagine recording the omitted letters instead of the selected ones.",
      "Exchange the groups twice. Rotate the cards and repeat for another selection.",
      "Why does a group of size r determine exactly one complementary group?"],
    result:v=>choiceExperiment("amChoiceFlip",v).report
  },
  amChoiceBars:{
    title:"Compare neighbouring counts",fields:[...pool(12),view],
    guide:["Predict where the tallest bar or bars should be. Compare two adjacent sizes.",
      "Move right one step. Watch how the unused count and the new group size affect the ratio.",
      "Explain why an odd number of cards gives two equal central bars."],
    result:v=>choiceExperiment("amChoiceBars",v).report
  },
  amChoiceSplit:{
    title:"Check by adding a new card",fields:[...pool(12),view],
    guide:["Treat the last card as new. Can a selection both contain it and omit it?",
      "Keep the group size fixed and increase the pool. Predict which two smaller counts add to the new total.",
      "Try choosing everything or nothing. Which branch becomes impossible?"],
    result:v=>choiceExperiment("amChoiceSplit",v).report
  }
};
export const isAmCombinationsModel=(key:string):key is AmCombinationsModel=>Object.hasOwn(amCombinationsLabs,key);
