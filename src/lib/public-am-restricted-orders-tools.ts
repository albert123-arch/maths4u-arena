import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {placementCount} from "./public-am-count-order-tools";

export type AmRestrictedOrdersModel="amSlotBan"|"amRoleCases"|"amZeroLead"|"amLastDigit"|"amFirstDifference";
const field=(label:string,max:number,min=0):Limit=>[label,min,max,1];
const people=field("People",10,2),roles=field("Roles",5,1),view=field("View",2);
const digits=field("Largest digit",9,3),length=field("Length",5,2);
export const slotRules=["Any person","Fix A here","Ban A here","Omit A"];
export const roleRules=["Include A","Omit A","Include both","Exactly one","At least one","Neither"];
export const endingRules=["Even","Odd","Ends in 0","Even, last digit nonzero"];
const perm=(n:number,r:number)=>"{}^{"+n+"}P_{"+r+"}";
const product=(v:number[])=>v.join("\\times ");

export function thresholdCases(max:number,target:string){
  const digits="0123456789".slice(0,max+1);
  let available=digits,possible=true;
  const rows=[...target].map((d,i)=>{
    const larger=possible?[...available].filter(c=>c>d).join(""):"";
    const tails=placementCount(max-i,2-i);
    const prefix=target.slice(0,i);
    const count=larger.length*tails;
    const active=possible;
    if(!available.includes(d))possible=false;
    available=available.replace(d,"");
    return {prefix,larger,count,tails,active};
  });
  return {rows,equal:Number(possible)};
}

export function restrictedExperiment(model:AmRestrictedOrdersModel,values:number[]){
  const [a,b,c,j]=values,mode=values.at(-1)!;
  const slot=model==="amSlotBan",cases=model==="amRoleCases",lead=model==="amZeroLead";
  const end=model==="amLastDigit",threshold=model==="amFirstDifference";
  const n=slot||cases?a:a+1,r=threshold?3:b,valid=r<=n;
  const pool=(slot||cases?"ABCDEFGHIJ":"0123456789").slice(0,n);
  const all=placementCount(n,r);
  const fixed=placementCount(n-1,r-1),without=placementCount(n-1,r);
  const both=r>=2?placementCount(r,2)*placementCount(n-2,r-2):0;
  const only=r*placementCount(n-2,r-1),neither=placementCount(n-2,r);
  const cells=cases?[both,only,only,neither]:[];
  const selected=cases?[[0,1],[2,3],[0],[1,2],[0,1,2],[3]][c]:[];
  const picked=slot?c%r:0;
  const vacant=slot?Array.from({length:r},(_,i)=>(picked+i)%r):[];
  const factors=vacant.map((_,i)=>Math.max(0,i===0?[n,1,n-1,n-1][j]:n-i-Number(j===3)));
  const first=lead?j%n:0;
  const sample=lead&&valid?pool[first]+pool.replace(pool[first],"").slice(0,r-1):"";
  const mid=end?placementCount(n-2,r-2):0;
  const endings=end?["0",[...pool].filter(d=>d!=="0"&&Number(d)%2===0).join(""),
    [...pool].filter(d=>Number(d)%2===1).join("")]:[];
  const amounts=end?endings.map((s,i)=>s.length*(n-(i?2:1))*mid):[];
  const lines=end?[[0,1],[2],[0],[1]][c]:[];
  const target=threshold?""+b+c+j:"";
  const {rows,equal}=threshold?thresholdCases(a,target):{rows:[],equal:0};
  const inclusive=threshold&&!!values[4];
  const reason:string[]=[];
  let title="",note="",total=0;
  if(!valid){
    title="Too few choices";
    note="Every item can be used only once.";
  }else if(slot){
    title=slotRules[j]+" · slot "+(picked+1);
    total=factors.reduce((p,v)=>p*v,1);
    note=j===2&&r>1?"A can still fill a different slot.":j===3?"A is removed from the pool.":"Fill the marked slot first.";
    reason.push(product(factors));
    if(j===2)reason.push(perm(n,r)+"-"+perm(n-1,r-1)+"="+all+"-"+fixed);
  }else if(cases){
    title=roleRules[c]+" · "+r+(r===1?" role":" roles");
    total=selected.reduce((s,i)=>s+cells[i],0);
    note="Each order falls in one cell.";
    if(c===0)reason.push(r+"\\times "+perm(n-1,r-1),all+"-"+without);
    if(c===1)reason.push(r<n?perm(n-1,r):r+">"+(n-1));
    if(c===2)reason.push(r>=2?perm(r,2)+"\\times "+perm(n-2,r-2):"1<2");
    if(c===3)reason.push(r===n?"0":"2\\times "+r+"\\times "+perm(n-2,r-1));
    if(c===4)reason.push(all+"-"+neither);
    if(c===5)reason.push(r>n-2?r+">"+(n-2):perm(n-2,r));
  }else if(lead){
    title=c?"Integer with "+r+" digits":"Code of length "+r;
    total=(n-c)*fixed;
    note=c&&!first?"Leading zero. This example is excluded.":"This example counts.";
    reason.push((n-c)+"\\times "+perm(n-1,r-1));
    if(c)reason.push(all+"-"+fixed);
  }else if(end){
    title=endingRules[c]+" · "+r+" digits";
    total=lines.reduce((s,i)=>s+amounts[i],0);
    note="A zero ending frees every nonzero start.";
    for(const i of lines)reason.push(product([endings[i].length,n-(i?2:1),mid])+"="+amounts[i]);
  }else{
    title="Integer "+(inclusive?"≥ ":"> ")+target;
    total=rows.reduce((s,v)=>s+v.count,0)+(inclusive?equal:0);
    note=equal?(inclusive?"The boundary counts once.":"The boundary itself is excluded."):"The boundary cannot be made.";
    reason.push([...rows.map(v=>v.count),...(inclusive?[equal]:[])].join("+"));
  }
  const report=note+" Total = "+total+".";
  return {mode,slot,cases,lead,end,threshold,n,r,pool,valid,all,fixed,without,cells,selected,picked,vacant,factors,first,sample,
    mid,endings,amounts,lines,target,rows,equal,inclusive,title,note,total,reason,report};
}

export const amRestrictedOrdersLabs:Record<AmRestrictedOrdersModel,Activity>={
  amSlotBan:{
    title:"Restrict a single role",fields:[people,roles,field("Slot shift",4),field("Rule",3),view],
    guide:["Read each numbered place as a different job. Fill the marked place first.",
      "Fix A, then ban A from just that job. Try removing A altogether and compare the factors.",
      "Why do the fixed and banned counts add to all the orders?"],
    result:v=>restrictedExperiment("amSlotBan",v).report
  },
  amRoleCases:{
    title:"Track two named people",fields:[people,roles,field("Rule",5),view],
    guide:["Predict which cells allow A. Ask whether B may also be present.",
      "Try both, exactly one and at least one. See how the highlighted cells change.",
      "Check the totals when only one role is available or when all people must be used."],
    result:v=>restrictedExperiment("amRoleCases",v).report
  },
  amZeroLead:{
    title:"May zero start the string?",fields:[digits,length,field("Integer",1),field("First digit shift",9),view],
    guide:["Use each digit at most once. Predict the count with a leading zero.",
      "Change a code into an integer of the same length. Move the first digit to test a different example.",
      "Why do all allowed first digits have the same number of endings?"],
    result:v=>restrictedExperiment("amZeroLead",v).report
  },
  amLastDigit:{
    title:"Choose the last digit first",fields:[digits,length,field("Rule",3),view],
    guide:["Use distinct digits from zero up to the largest digit. Separate zero from the other even endings.",
      "Choose the ending, then a nonzero start. Change the length to see which factor changes.",
      "Check the even count by subtracting the odd count from all integers of this length."],
    result:v=>restrictedExperiment("amLastDigit",v).report
  },
  amFirstDifference:{
    title:"Find the first larger digit",fields:[digits,field("Hundreds",9,1),field("Tens",9),field("Units",9),field("Include equality",1),view],
    guide:["Read the boundary from left to right. Find choices that beat it immediately.",
      "Match the prefix shown. For each larger digit, count the ways to finish the number. Try a boundary with a repeated digit.",
      "When can allowing equality add one more number? Why can the branches never overlap?"],
    result:v=>restrictedExperiment("amFirstDifference",v).report
  }
};
export const isAmRestrictedOrdersModel=(key:string):key is AmRestrictedOrdersModel=>Object.hasOwn(amRestrictedOrdersLabs,key);
