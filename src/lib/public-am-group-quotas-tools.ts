import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {groupCount} from "./public-am-combinations-tools";

export type AmGroupQuotasModel="amReserveSet"|"amExactSplit"|"amRangeSplit"|"amPairPolicy"|"amThreePools";
const field=(label:string,max:number,min=0):Limit=>[label,min,max,1];
const view=field("View",2),size=field("Group size",6,1),people=field("People",12,2);
const pools=[field("Red pool",7,1),field("Blue pool",7,1),size];
const choose=(n:number,k:number)=>"{}^{"+n+"}C_{"+k+"}";
const sum=(xs:number[])=>xs.reduce((s,x)=>s+x,0);
export const memberRules=["Both","Neither","Exactly one","Both or neither","At least one","At most one","A requires B"];
const allowed=[[0],[3],[1,2],[0,3],[0,1,2],[1,2,3],[0,2,3]];

export function positiveSplits(red:number,blue:number,green:number,r:number){
  const splits=[];
  for(let i=1;i<=r-2;i++)for(let j=1;j<r-i;j++){
    const k=r-i-j;
    const factors=[groupCount(red,i),groupCount(blue,j),groupCount(green,k)];
    const count=factors[0]*factors[1]*factors[2];
    splits.push({i,j,k,factors,count});
  }
  return splits;
}

export function quotaExperiment(model:AmGroupQuotasModel,values:number[]){
  const [a,b,c,x,y]=values,mode=values.at(-1)!;
  const reserve=model==="amReserveSet",exact=model==="amExactSplit",range=model==="amRangeSplit";
  const pair=model==="amPairPolicy",three=model==="amThreePools";
  const r=three?x:reserve||pair?b:c,n=reserve||pair?a:a+b+(three?c:0);
  const pool="ABCDEFGHIJKL".slice(0,n),all=groupCount(n,r);
  const free=reserve?n-c-x:0,need=reserve?r-c:0;
  const red=exact?groupCount(a-y,x-y):0,blue=exact?groupCount(b,r-x):0;
  const counts=range?Array.from({length:r+1},(_,i)=>groupCount(a,i)*groupCount(b,r-i)):[];
  const hit=counts.map((_,i)=>i>=x&&i<=y);
  const only=pair?groupCount(n-2,r-1):0;
  const cells=pair?[groupCount(n-2,r-2),only,only,groupCount(n-2,r)]:[];
  const samples=pair?["AB","A","B",""].map((s,i)=>cells[i]?s+pool.slice(2,2+r-s.length):""):[];
  const admit=pair?allowed[c]:[];
  const splits=three?positiveSplits(a,b,c,r):[],focus=three?y%splits.length:0;
  const picked=splits[focus];
  let title="",note="",total=0;
  const reason:string[]=[];
  if(reserve){
    title="Choose "+r+" from "+n;
    total=groupCount(free,need);
    if(free<0)note="Too many named restrictions.";
    else if(need<0)note="More required people than places.";
    else if(need>free)note="Too few eligible people.";
    else{
      note="Choose "+need+" more from "+free+".";
      reason.push(n+"-"+c+"-"+x+"="+free,r+"-"+c+"="+need,choose(free,need));
    }
  }else if(exact){
    total=red*blue;
    title="Choose "+r+" · exactly "+x+" red";
    if(x>r)note="The red quota exceeds the group size.";
    else if(y>x)note="One required red conflicts with zero.";
    else if(!total)note=!red?"Too few red items.":"Too few blue items.";
    else{
      note=y?"One required red fills a red place.":"Any red choice fits any blue choice.";
      reason.push(choose(a-y,x-y)+"\\times "+choose(b,r-x),red+"\\times "+blue);
    }
  }else if(range){
    total=sum(counts.filter((_,i)=>hit[i]));
    title="Choose "+r+" · "+x+" ≤ red ≤ "+y;
    note=x>y?"The minimum is above the maximum.":!total?"No split works.":"Excluded groups = "+(all-total)+".";
    const parts=counts.filter((v,i)=>hit[i]&&v);
    if(parts.length){
      if(parts.length<=4)reason.push(parts.join("+"));
      else reason.push(parts.slice(0,2).join("+")+"+\\cdots+"+parts.at(-1));
      reason.push(choose(n,r)+"-"+(all-total));
    }
  }else if(pair){
    total=sum(admit.map(i=>cells[i]));
    title=memberRules[c]+" · choose "+r+" from "+n;
    note=c===6?"Only A without B is forbidden.":"Each group appears in one row.";
    reason.push(admit.map(i=>cells[i]).join("+"));
    if((c===5||c===6)&&r<=n)reason.push(choose(n,r)+"-"+(all-total));
  }else{
    title="Choose "+r+" · all three colours";
    total=sum(splits.map(s=>s.count));
    note="Selected split = "+picked.count+".";
    if(picked.count)reason.push(choose(a,picked.i)+"\\times "+choose(b,picked.j)+"\\times "+choose(c,picked.k));
    reason.push(picked.factors.join("\\times ")+"="+picked.count);
  }
  const report=note+" Total = "+total+".";
  return {mode,reserve,exact,range,pair,three,a,b,c,x,y,n,r,all,pool,free,need,red,blue,counts,hit,cells,samples,admit,
    splits,focus,picked,title,note,total,reason,report};
}

export const amGroupQuotasLabs:Record<AmGroupQuotasModel,Activity>={
  amReserveSet:{
    title:"Reserve people before choosing",fields:[people,size,field("Required",2),field("Excluded",2),view],
    guide:["Use different names for the required and excluded people. How many people are still available?",
      "Increase the required count by one. Then try excluding one more person instead.",
      "Why does a required name reduce both the pool and the places left?"],
    result:v=>quotaExperiment("amReserveSet",v).report
  },
  amExactSplit:{
    title:"Meet an exact quota",fields:[...pools,field("Red quota",6),field("One required red",1),view],
    guide:["Each item is distinct. Choose the red items and work out how many blue ones are needed.",
      "Make one red item compulsory. Check how the available pool and quota change together.",
      "Why do you multiply the two counts here? Try a quota which cannot be met."],
    result:v=>quotaExperiment("amExactSplit",v).report
  },
  amRangeSplit:{
    title:"Add complete cases",fields:[...pools,field("Minimum red",6),field("Maximum red",6),view],
    guide:["Read the horizontal scale as the number of red items selected. Predict which splits are possible.",
      "Move the two limits and compare the included bars with the whole distribution.",
      "When is it quicker to subtract the excluded groups?"],
    result:v=>quotaExperiment("amRangeSplit",v).report
  },
  amPairPolicy:{
    title:"Test the rule for A and B",fields:[people,size,field("Rule",6),view],
    guide:["Each row represents one membership pattern. Inspect the example group in each row.",
      "Compare both, both or neither, and at most one. Which rows change?",
      "If A requires B, may B join without A? Check the example in the B only row."],
    result:v=>quotaExperiment("amPairPolicy",v).report
  },
  amThreePools:{
    title:"Find every positive split",fields:[field("Red pool",5,1),field("Blue pool",5,1),field("Green pool",5,1),
      field("Group size",6,3),field("Split shift",9),view],
    guide:["Select at least one of each colour. Every item is distinct. Read the three quotas in red, blue, green order.",
      "Step through the splits. Multiply the three counts within a split and look for impossible quotas.",
      "Why can you add the split counts? Check how the total changes when one pool is small."],
    result:v=>quotaExperiment("amThreePools",v).report
  }
};
export const isAmGroupQuotasModel=(key:string):key is AmGroupQuotasModel=>Object.hasOwn(amGroupQuotasLabs,key);
