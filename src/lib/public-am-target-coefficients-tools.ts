import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {binomialRow} from "./public-am-binomial-tools";
import {groupCount} from "./public-am-combinations-tools";

export type AmTargetCoefficientsModel="amTermIndex"|"amWeightTarget"|"amReverseTarget"|"amSkippedTarget"|"amCollectTarget";
const field=(label:string,max:number,min=0):Limit=>[label,min,max,1];
const view=field("View",2),power=field("Power n",8,1),small=field("Power n",6,1);
const target=field("Target exponent",8),mult=field("First multiplier",3,1);
const signed=field("Second multiplier",3,-3);
const factor=(v:number)=>v<0?"("+v+")":String(v);
const term=(v:number,name:string)=>Math.abs(v)===1&&name?(v<0?"-":"")+name:v+name;
const pair=(a:number,left:string,b:number,right:string)=>"("+term(a,left)+(b>=0?"+":"")+term(b,right)+")";
const choice=(n:number,r:number)=>"{}^{"+n+"}C_{"+r+"}";

export function targetExperiment(model:AmTargetCoefficientsModel,values:number[]){
  const index=model==="amTermIndex",reverse=model==="amReverseTarget",skip=model==="amSkippedTarget",product=model==="amCollectTarget";
  const [n,k,u,v,w]=values,mode=values.at(-1)!;
  const step=skip?u:1,a=index||skip||product?1:u,b=index?1:product?w:v;
  const exponents=Array.from({length:n+1},(_,i)=>reverse?n-i:step*i);
  const r=exponents.indexOf(k),valid=r>=0;
  const row=binomialRow(n,a,b);
  const ways=valid?groupCount(n,r):0;
  const weights=valid?[ways,a**(n-r),b**r]:[];
  const first=valid?row[r]:0,previous=row[k-1]??0;
  const routes=product?[u*first||0,v*previous||0]:[];
  const value=product?routes[0]+routes[1]:first||0;
  const formula=index?"(a+b)^{"+n+"}":(product?pair(u,"",v,"x"):"")+
    pair(a,reverse?"x":"",b,reverse?"":skip?"x^{"+step+"}":"x")+"^{"+n+"}";
  const reason:string[]=[];
  let report="";
  if(product){
    reason.push(factor(u)+"\\times"+factor(first)+"="+routes[0],
      factor(v)+"\\times"+factor(previous)+"="+routes[1],factor(routes[0])+"+"+factor(routes[1])+"="+value);
    report="Power "+k+" gets "+routes[0]+" and "+routes[1]+". Coefficient = "+value+".";
  }else if(!valid){
    reason.push("0\\le r\\le "+n,skip?step+"r="+k:reverse?n+"-r="+k:"r="+k);
    report=(index?"No such column.":"No matching column. Coefficient = 0.")+" Use integer columns 0 to "+n+".";
  }else if(index){
    reason.push("T_{"+(r+1)+"}="+choice(n,r)+"a^{"+(n-r)+"}b^{"+r+"}",choice(n,r)+"="+ways);
    report="Column "+r+" is term "+(r+1)+". Coefficient = "+ways+".";
  }else{
    reason.push(reverse?n+"-r="+k:skip?step+"r="+k:"r="+r,
      choice(n,r)+"\\times"+a+"^{"+(n-r)+"}\\times"+(r?factor(b)+"^{"+r+"}":"1"),
      weights.map(factor).join("\\times")+"="+value);
    report="Power "+k+" uses column "+r+". Coefficient = "+value+".";
  }
  return {index,reverse,skip,product,n,k,u,v,mode,a,b,step,r,valid,exponents,row,ways,weights,first,previous,routes,value,formula,reason,report};
}

export const amTargetCoefficientsLabs:Record<AmTargetCoefficientsModel,Activity>={
  amTermIndex:{
    title:"Match a column to its term",fields:[power,field("Column r",8),view],
    guide:["Read the expansion in ascending powers of b. Start at the left edge.",
      "Select a column and predict both exponents. Compare the column with the position of the term.",
      "Why is the first term in column zero? What is the final possible column?"],
    result:v=>targetExperiment("amTermIndex",v).report
  },
  amWeightTarget:{
    title:"Weigh a selected power",fields:[power,target,mult,signed,view],
    guide:["Decide how many brackets must supply x. The rest supply the constant.",
      "Change the second multiplier from positive to negative. Move the target by one and compare signs.",
      "Set the second multiplier to zero. Which coefficient survives?"],
    result:v=>targetExperiment("amWeightTarget",v).report
  },
  amReverseTarget:{
    title:"Read the powers in reverse",fields:[power,target,mult,signed,view],
    guide:["The first term inside the bracket now carries x. The column still counts second choices.",
      "Start at power zero and move up. Compare the column number and the target exponent.",
      "How would the column change if you wrote the constant first?"],
    result:v=>targetExperiment("amReverseTarget",v).report
  },
  amSkippedTarget:{
    title:"Hunt for missing powers",fields:[small,field("Target exponent",18),field("Exponent step",3,2),signed,view],
    guide:["One second choice adds two or three to the exponent. Mark the possible powers before calculating.",
      "Move the target through a gap. Then test a multiple of the step above the degree.",
      "How can the exponent equation rule out a term? Can a matching column still have coefficient zero?"],
    result:v=>targetExperiment("amSkippedTarget",v).report
  },
  amCollectTarget:{
    title:"Join two routes to one power",fields:[small,field("Target exponent",7),field("Outside constant",2,1),
      field("Outside x multiplier",2,-2),field("Inside x multiplier",2,-2),view],
    guide:["Look for the target power inside the expansion. Then look one power lower for the route using the outside x.",
      "Vary the outside multiplier. Try to cancel two non-zero contributions.",
      "What happens at power zero or one power above the inner degree? A missing inner term contributes zero."],
    result:v=>targetExperiment("amCollectTarget",v).report
  }
};
export const isAmTargetCoefficientsModel=(key:string):key is AmTargetCoefficientsModel=>Object.hasOwn(amTargetCoefficientsLabs,key);
