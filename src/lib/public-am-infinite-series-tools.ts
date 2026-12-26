import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {gpTerm} from "./public-am-geometric-terms-tools";
import {finiteGP} from "./public-am-geometric-sums-tools";
import {arithmeticTerm} from "./public-am-arithmetic-terms-tools";
import {sumAP} from "./public-am-arithmetic-sums-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";

export type AmInfiniteSeriesModel="amLimitPlot"|"amLimitTest"|"amSectorSum"|"amSumTail"|"amLimitClues";
const field=(name:string,min:number,max:number,step=1):Limit=>[name,min,max,step];
const view=field("View",0,2),count=field("Terms",1,10);
const wrap=(x:number)=>x<0?"("+x+")":String(x);
export const exactNumber=(x:number)=>ratioLabel(x,1);

// Non-zero starts. For an arithmetic progression the last entry is the difference.
export const sumExamples=[
  ["AP",2,2],["AP",-1,-2],["GP",2,2],["GP",2,.5],["GP",9,-.5],
  ["GP",5,-1],["GP",-4,.5],["GP",6,0],["GP",4,1],["GP",3,-1.5]
] as const;
export const tailExamples=[[18,-.5],[-9,.25],[8,.5],[14,-.75],[12,-.5],[5,0],[3,.75]];
export const infiniteClues=[
  ["First term",16,12],["Second term",16,3],["Second term",12,3],
  ["Second term",16,-5],["Second term",12,4],["First two terms total",20,15],
  ["Second term",32,6],["Second term",24,-18],["First term",10,20]
] as const;
type Clue=typeof infiniteClues[number];

export function clueAmount([name,total]:Clue,r:number){
  const first=total*(1-r);
  if(name==="First term")return first;
  return name==="Second term"?first*r:first*(1+r);
}

export function solveLimitClue([name,total,given]:Clue){
  const fraction=given/total;
  const square=name==="First two terms total"?1-fraction:.25-fraction;
  const centre=name==="First two terms total"?0:.5;
  const candidates=name==="First term"?[1-fraction]:square<0?[]:
    [...new Set([centre-Math.sqrt(square),centre+Math.sqrt(square)])];
  const ratios=candidates.filter(x=>Math.abs(x)<1);
  return {candidates,ratios,starts:ratios.map(x=>total*(1-x))};
}

export function limitExperiment(model:AmInfiniteSeriesModel,values:number[]){
  const plot=model==="amLimitPlot",test=model==="amLimitTest",disc=model==="amSectorSum";
  const tail=model==="amSumTail",inverse=model==="amLimitClues";
  const [u,v,w]=values,mode=values.at(-1)!;
  const [kind,first,step]=plot?sumExamples[u-1]:sumExamples[0];
  const ap=plot&&kind==="AP";
  const [base,ratio]=tail?tailExamples[u-1]:[0,0];
  const clue=inverse?infiniteClues[u-1]:infiniteClues[0];
  const [name,total,given]=clue;
  const {candidates,ratios,starts}=solveLimitClue(clue);
  const trial=clueAmount(clue,v);
  const a=plot?first:test?6:disc?u:tail?base:total*(1-v);
  const r=plot?step:test?u:disc?v:tail?ratio:v;
  const n=disc?w:inverse?2:v;
  const converges=!ap&&Math.abs(r)<1;
  const limit=converges?a/(1-r):null;
  const label=converges?ratioLabel(a,1-r):"none";
  const terms=Array.from({length:n},(_,i)=>ap?arithmeticTerm(a,r,i+1):gpTerm(a,r,i+1));
  const sums=terms.map((_,i)=>ap?sumAP(a,r,i+1):finiteGP(a,r,i+1));
  const value=sums.at(-1)!;
  const remainder=limit===null?null:limit-value||0;
  const fits=inverse&&converges&&given===trial;
  const reason:string[]=[];
  let report="";
  if(inverse){
    reason.push("a="+total+"(1-r)");
    const expr=name==="First term"?"(1-r)":name==="Second term"?"r(1-r)":"(1-r^2)";
    reason.push(total+expr+"="+given);
    if(mode===2&&candidates.length)reason.push("r="+candidates.map(exactNumber).join("\\quad\\text{or}\\quad "));
    report=ratios.length?ratios.map((x,i)=>"Ratio "+exactNumber(x)+" gives first term "+starts[i]+".").join(" "):
      candidates.length?"Every candidate fails the strict convergence test.":"No real ratio satisfies the equation.";
  }else if(ap){
    reason.push("S_{"+n+"}=\\frac{"+n+"}{2}\\left[2\\times "+wrap(a)+"+"+(n-1)+"\\times "+wrap(r)+"\\right]");
    report="Sum = "+value+". The totals "+(r>0?"increase":"decrease")+" without bound.";
  }else{
    if(r===1)reason.push("S_{"+n+"}="+n+"\\times "+wrap(a));
    else reason.push("S_{"+n+"}="+wrap(a)+"\\frac{1-"+wrap(r)+"^{"+n+"}}{1-"+wrap(r)+"}");
    if(converges){
      reason.push("S_{\\infty}=\\frac{"+a+"}{1-"+wrap(r)+"}");
      if(disc||tail)reason.push("S_{\\infty}-S_{"+n+"}="+label+"\\times "+wrap(r)+"^{"+n+"}");
      report="Sum = "+exactNumber(value)+". Limit = "+label+".";
      if(disc||tail)report+=(disc?" Unfilled = ":" Signed remainder = ")+exactNumber(remainder!)+".";
    }else{
      report="Sum = "+exactNumber(value)+". "+(r===1?"Each term stays at "+a+".":
        r===-1?"The totals alternate between "+a+" and 0.":"The terms grow in magnitude.")+" No finite limit.";
    }
  }
  return {plot,test,disc,tail,inverse,u,v,w,mode,ap,a,r,n,clue,name,total,given,trial,candidates,ratios,starts,
    fits,terms,sums,converges,limit,label,value,remainder,reason,report};
}

export const amInfiniteSeriesLabs:Record<AmInfiniteSeriesModel,Activity>={
  amLimitPlot:{
    title:"Where do the totals go?",fields:[field("Sequence",1,sumExamples.length),count,view],
    guide:["Each dot is a running total, starting at the first term. Predict how the next few dots will move.",
      "Add more terms. Compare increasing and decreasing arithmetic totals with geometric totals that settle or alternate.",
      "Does a sequence of totals have to rise steadily to approach a limit?"],
    result:v=>limitExperiment("amLimitPlot",v).report
  },
  amLimitTest:{
    title:"Test the open interval",fields:[field("Ratio",-2,2,.25),count,view],
    guide:["Move the ratio between the two open endpoints. The first term stays at 6.",
      "Inspect successive powers. Try both endpoints, zero and ratios on either side of the interval.",
      "Why must the power of the ratio approach zero for the geometric sum to settle?"],
    result:v=>limitExperiment("amLimitTest",v).report
  },
  amSectorSum:{
    title:"Fill a disc in stages",fields:[field("First area",3,18,3),field("Ratio",.25,.75,.25),field("Sectors",1,8),view],
    guide:["Each coloured sector has an area equal to one term. The pale gap is all the area still to be filled.",
      "Keep the first area fixed and change the ratio. The drawing shows each whole disc at the same scale on screen.",
      "Which fraction of the previous gap remains after each sector? Can a finite number fill the disc?"],
    result:v=>limitExperiment("amSectorSum",v).report
  },
  amSumTail:{
    title:"Measure the signed remainder",fields:[field("Series",1,tailExamples.length),count,view],
    guide:["The dashed line is the limiting sum. Each bar points from a partial sum towards that line.",
      "Compare odd and even counts for a negative ratio. Look for a partial sum above the limit.",
      "What is the difference between a signed remainder and the distance to the limit?"],
    result:v=>limitExperiment("amSumTail",v).report
  },
  amLimitClues:{
    title:"Find ratios from a limit",fields:[field("Clue pair",1,infiniteClues.length),field("Trial ratio",-1.5,1.5,.25),view],
    guide:["The shaded band shows the allowed ratios. The curve gives the trial expression and the dashed line marks the given value.",
      "Look for every intersection and check its position relative to the two open boundaries. A trial can match the equation outside the band.",
      "Can two valid ratios have the same second term and the same limiting sum?"],
    result:v=>limitExperiment("amLimitClues",v).report
  }
};
export const isAmInfiniteSeriesModel=(key:string):key is AmInfiniteSeriesModel=>Object.hasOwn(amInfiniteSeriesLabs,key);
