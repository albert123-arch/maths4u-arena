import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {arithmeticTerm} from "./public-am-arithmetic-terms-tools";

export type AmArithmeticSumsModel="amReversePairs"|"amChooseSum"|"amPartSum"|"amTermAndSum"|"amTotalTarget";
const field=(name:string,min:number,max:number,step=1):Limit=>[name,min,max,step];
const view=field("View",0,2);
const wrap=(v:number)=>v<0?"("+v+")":String(v);

// First term and common difference. Some examples deliberately cross zero.
export const sumPatterns=[
  [5,4],[38,-3],[3.5,1.5],[45,-4],[-9,2],[6,4],[8,-2],
  [9,3],[14,-2],[2.5,1.5],[1,6],[15.5,-1.5],[40,-3],[8,0],[7,2]
];
// Position, known term, number of terms in the sum, known sum.
export const sumClues=[
  [3,11,8,124],[7,2,10,65],[4,2,9,31.5],[5,13,9,117],
  [4,-2,7,14],[8,27,10,220],[2,9,6,90],[5,9,8,72],[15,62,15,510]
];
export const totalPlans=[
  {title:"Badges made",a:12,d:2,limit:16,goal:210},
  {title:"Training minutes",a:4,d:3,limit:16,goal:150},
  {title:"Boxes moved",a:18,d:-2,limit:10,goal:90},
  {title:"Panels fitted",a:15,d:-2,limit:8,goal:63},
  {title:"Net points",a:9,d:-2,limit:14,goal:21},
  {title:"Hire cost in credits",a:6,d:2,limit:16,goal:17,perDay:true},
  {title:"Tiles laid",a:5,d:2,limit:16,goal:96}
];

export function sumAP(a:number,d:number,n:number){
  return n===0?0:n*(a+arithmeticTerm(a,d,n))/2||0;
}

export function sumExperiment(model:AmArithmeticSumsModel,values:number[]){
  const mirror=model==="amReversePairs",choose=model==="amChooseSum",part=model==="amPartSum";
  const clues=model==="amTermAndSum",target=model==="amTotalTarget";
  const [u,v,w]=values,mode=values.at(-1)!;
  const [k,term,length,total]=clues?sumClues[u-1]:[1,0,2,0];
  const plan=target?totalPlans[u-1]:undefined;
  const [first,diff]=choose||part?sumPatterns[u-1]:[0,0];
  const skip=part?v:0;
  const a=mirror?u:clues?term-(k-1)*v:plan?plan.a:first;
  const d=mirror||clues?v:plan?plan.d:diff;
  const n=mirror?w:clues?length:part?skip+w:v;
  const last=arithmeticTerm(a,d,n),full=sumAP(a,d,n),removed=sumAP(a,d,skip);
  const value=full-removed,valid=!plan||n<=plan.limit;
  const goal=plan?plan.goal*(plan.perDay?n:1):0;
  const terms=Array.from({length:plan?plan.limit:n},(_,i)=>arithmeticTerm(a,d,i+1));
  const running=terms.map((_,i)=>sumAP(a,d,i+1));
  const gap=2*k-n-1,rhs=2*term-2*total/n;
  const unique=clues&&gap!==0;
  const solution=unique?rhs/gap||0:null;
  const initial=solution===null?null:term-(k-1)*solution;
  const state=unique?"unique":rhs===0?"many":"none";
  const reason:string[]=[];
  let report="";
  if(clues){
    reason.push("a+"+(k-1)+"d="+term,"2a+"+(n-1)+"d=\\frac{2\\times "+total+"}{"+n+"}="+2*total/n);
    if(mode===2)reason.push(gap+"d="+rhs);
    report=unique?"First term = "+initial+". Difference = "+solution+".":
      state==="many"?"Many solutions. Every trial difference works.":"No solution. The two conditions disagree.";
  }else if(!valid){
    report="The plan ends at position "+plan!.limit+".";
  }else{
    if(mirror){
      reason.push("2S_{"+n+"}="+n+"\\left("+a+"+"+wrap(last)+"\\right)");
    }else if((choose&&w===1)||target){
      reason.push("S_{"+n+"}=\\frac{"+n+"}{2}\\left[2\\times "+wrap(a)+"+"+(n-1)+"\\times "+wrap(d)+"\\right]");
    }else{
      reason.push("S_{"+n+"}=\\frac{"+n+"}{2}\\left("+a+"+"+wrap(last)+"\\right)");
    }
    if(part&&skip){
      reason.push("S_{"+skip+"}=\\frac{"+skip+"}{2}\\left("+a+"+"+wrap(terms[skip-1])+"\\right)",
        "S_{"+n+"}-S_{"+skip+"}="+full+"-"+wrap(removed));
    }
    if(plan?.perDay)reason.push("17\\times "+n+"="+goal);
    report=part?"Positions "+(skip+1)+" to "+n+" total "+value+".":
      plan?"Total = "+full+". "+(value===goal?"Target met exactly.":value>goal?(value-goal)+" above target.":(goal-value)+" below target."):
      "Last term = "+last+". Sum = "+full+".";
  }
  return {mirror,choose,part,clues,target,u,v,w,mode,a,d,n,skip,last,full,removed,value,terms,running,plan,valid,goal,
    k,term,total,gap,rhs,state,solution,initial,reason,report};
}

const pattern=field("Progression",1,sumPatterns.length);
export const amArithmeticSumsLabs:Record<AmArithmeticSumsModel,Activity>={
  amReversePairs:{
    title:"Add a reversed copy",fields:[field("First term a",-5,10),field("Difference d",-3,4),field("Terms",2,8),view],
    guide:["Imagine writing the same terms in reverse order below the first row. Predict each column total.",
      "Pair the rows. Compare the sums at the two ends and at the centre. Switch between an even and an odd number of terms.",
      "How many copies did you add? What happens to the middle term when the count is odd?"],
    result:v=>sumExperiment("amReversePairs",v).report
  },
  amChooseSum:{
    title:"Two formulas for one total",fields:[pattern,field("Terms",1,18),field("Formula",0,1),view],
    guide:["The bars are individual terms. Predict their average from the first and last bars.",
      "Switch between endpoints and common difference. Add one term and explain how much the total changes.",
      "When the last term is negative, which quantities should keep their signs?"],
    result:v=>sumExperiment("amChooseSum",v).report
  },
  amPartSum:{
    title:"Keep a block of terms",fields:[pattern,field("Skip first",0,9),field("Keep",1,10),view],
    guide:["The vertical cut separates the prefix to remove from the terms to keep.",
      "Change how many terms you skip. Keep only one term and compare the two running totals.",
      "Why do you subtract the total up to the position before the block?"],
    result:v=>sumExperiment("amPartSum",v).report
  },
  amTermAndSum:{
    title:"Hold one term fixed",fields:[field("Clue pair",1,sumClues.length),field("Trial difference",-5,5,0.5),view],
    guide:["The marked term stays fixed. Each new trial difference changes the first term to keep that clue true.",
      "Try to match the required sum as well. Use the two equations to test whether the difference is unique.",
      "If the marked term is the middle term, can changing the difference change the total?"],
    result:v=>sumExperiment("amTermAndSum",v).report
  },
  amTotalTarget:{
    title:"Track the running total",fields:[field("Plan",1,totalPlans.length),field("Position",1,16),view],
    guide:["Each dot counts everything up to that position. Compare the dots with the dashed target line.",
      "Find the first total that reaches the target. Check the previous total. Explore a plan with losses.",
      "Can the same total occur twice? Which positions are allowed in this plan?"],
    result:v=>sumExperiment("amTotalTarget",v).report
  }
};
export const isAmArithmeticSumsModel=(key:string):key is AmArithmeticSumsModel=>Object.hasOwn(amArithmeticSumsLabs,key);
