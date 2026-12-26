import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {gpTerm} from "./public-am-geometric-terms-tools";
import {sumAP} from "./public-am-arithmetic-sums-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";

export type AmGeometricSumsModel="amShiftSeries"|"amSumSigns"|"amSumLength"|"amTermSumGP"|"amGrowingTotals";
const field=(name:string,min:number,max:number,step=1):Limit=>[name,min,max,step];
const view=field("View",0,2),size=field("Terms",1,8);
const wrap=(x:number)=>x<0?"("+x+")":String(x);

export const finitePatterns=[[3,2],[64,.5],[2,-3],[6,-1],[-8,-.5],[12,0],[4,-2],[8,1.5],[7,1]];
// First term, ratio and target for the sum.
export const lengthGoals=[[5,2,315],[64,.5,124],[7,3,500],[4,-1,4],[10,1.5,200],[9,2,279],[3,2,93]];
// Second term and sum of the first three terms.
export const gpClues=[[6,21],[-4,6],[5,15],[8,20],[4,-6],[3,13],[8,28],[-6,9]];
export const sumPlans=[
  {name:"Training minutes",a:16,r:1.5,limit:6},
  {name:"Strips in cm",a:128,r:.5,limit:6},
  {name:"Rebound heights in m",a:8,r:.5,limit:5,drop:16},
  {name:"Tokens",a:2,r:2,limit:6,ap:[3,3]},
  {name:"Pattern sizes",a:4,r:2,limit:6,ap:[4,4]},
  {name:"Tiles",a:5,r:2,limit:6}
];

export function finiteGP(a:number,r:number,n:number){
  return r===1?n*a:a*(1-r**n)/(1-r)||0;
}

export function finiteExperiment(model:AmGeometricSumsModel,values:number[]){
  const shift=model==="amShiftSeries",signs=model==="amSumSigns",find=model==="amSumLength";
  const pair=model==="amTermSumGP",story=model==="amGrowingTotals";
  const [u,v,w]=values,mode=values.at(-1)!;
  const [middle,required]=pair?gpClues[u-1]:[0,0];
  const outer=required-middle,lastTrial=outer-v;
  const disc=outer**2-4*middle**2;
  const starts=pair&&disc>=0?[...new Set([(outer-Math.sqrt(disc))/2,(outer+Math.sqrt(disc))/2])]:[];
  const rates=starts.map(x=>ratioLabel(middle,x));
  const fits=pair&&v*lastTrial===middle**2;
  const plan=story?sumPlans[u-1]:undefined;
  const [base,ratio,goal=0]=find?lengthGoals[u-1]:signs?finitePatterns[u-1]:[0,0,0];
  const a=shift?u:plan?plan.a:base;
  const r=shift?v:plan?plan.r:ratio;
  const n=shift?w:pair?3:v,limit=find?8:plan?plan.limit:n;
  const valid=n<=limit;
  const terms=pair?[v,middle,lastTrial]:Array.from({length:limit},(_,i)=>gpTerm(a,r,i+1));
  const sums=pair?[]:terms.map((_,i)=>finiteGP(a,r,i+1));
  const matches=find?sums.flatMap((s,i)=>s===goal?[i+1]:[]):[];
  const alt=plan?.ap?terms.map((_,i)=>sumAP(plan.ap![0],plan.ap![1],i+1)):[];
  const value=pair||!valid?null:sums[n-1];
  const distance=plan?.drop&&value!==null?plan.drop+2*value:null;
  const extra=shift?gpTerm(a,r,n+1):0;
  const reason:string[]=[];
  let report="";
  if(pair){
    reason.push("a+c="+required+"-"+wrap(middle)+"="+outer,"ac="+wrap(middle)+"^2="+middle**2);
    if(mode===2)reason.push("a^2-"+wrap(outer)+"a+"+middle**2+"=0");
    report=starts.length?starts.map((x,i)=>"First term "+x+" gives ratio "+rates[i]+".").join(" "):
      "No real first term. The discriminant is "+disc+".";
  }else if(!valid){
    report="Use at most "+limit+" "+(plan?.drop?"rebounds.":"terms.");
  }else{
    const sub="S_{"+n+"}";
    if(shift)reason.push("(1-"+wrap(r)+")"+sub+"="+a+"-"+wrap(extra));
    if(r===1){
      reason.push(sub+"="+n+"\\times "+wrap(a));
    }else{
      const power=wrap(r)+"^{"+n+"}";
      const other=signs&&w===1;
      const fraction=other?"\\frac{"+power+"-1}{"+wrap(r)+"-1}":"\\frac{1-"+power+"}{1-"+wrap(r)+"}";
      reason.push(sub+"="+a+"\\times "+fraction);
    }
    if(distance!==null)reason.push("D="+plan!.drop+"+2"+sub);
    if(alt.length)reason.push("A_{"+n+"}=\\frac{"+n+"}{2}\\left["+2*plan!.ap![0]+"+"+(n-1)+"\\times "+plan!.ap![1]+"\\right]");
    report="Sum = "+value+"."+(find?(value===goal?" Target met.":value! < goal?" Below target.":" Above target."):"")+
      (distance===null?"":" Travel = "+distance+" m.")+(alt.length?" Arithmetic total = "+alt[n-1]+".":"");
  }
  return {shift,signs,find,pair,story,u,v,w,mode,middle,required,outer,lastTrial,disc,starts,rates,fits,
    plan,goal,a,r,n,limit,valid,terms,sums,matches,alt,value,distance,extra,reason,report};
}

const recipe=field("Progression",1,finitePatterns.length);
export const amGeometricSumsLabs:Record<AmGeometricSumsModel,Activity>={
  amShiftSeries:{
    title:"Shift a copy by one place",fields:[field("First term",-3,5),field("Ratio",-2,3),field("Terms",2,5),view],
    guide:["Read the first row. Multiplying a copy by the ratio shifts each entry one place along.",
      "Align the two rows. Subtract them and identify the terms that cancel. Look one step beyond the original last term.",
      "If the ratio is one, what prevents you from dividing to find the total?"],
    result:v=>finiteExperiment("amShiftSeries",v).report
  },
  amSumSigns:{
    title:"Change both signs",fields:[recipe,size,field("Formula",0,1),view],
    guide:["The bars show individual signed contributions. Predict the sign of their sum.",
      "Try each version of the formula. Change the number of terms by one. Check the change against the new term.",
      "Why does switching both signs preserve a quotient? What should you do for a constant progression?"],
    result:v=>finiteExperiment("amSumSigns",v).report
  },
  amSumLength:{
    title:"Find a target total",fields:[field("Target case",1,lengthGoals.length),size,view],
    guide:["Each dot is the sum up to that positive integer position. The dashed line marks the target.",
      "Change the position to test an exact match. Find a target between two totals and a case with several matches.",
      "Which conclusions rely on every contribution being positive?"],
    result:v=>finiteExperiment("amSumLength",v).report
  },
  amTermSumGP:{
    title:"Hold the sum and middle fixed",fields:[field("Clue pair",1,gpClues.length),field("Trial first term",-12,18),view],
    guide:["The first and third terms share a fixed total. Changing one moves the other in the opposite direction.",
      "Keep the given middle term fixed. Compare its square with the product of the two outer terms.",
      "What happens to the common ratio when the outer terms exchange places?"],
    result:v=>finiteExperiment("amTermSumGP",v).report
  },
  amGrowingTotals:{
    title:"Count contributions in a model",fields:[field("Situation",1,sumPlans.length),field("Count",1,6),view],
    guide:["For each situation identify one contribution and the number included. Dots represent totals, except on the rebound path.",
      "In the travel model, count the initial drop once and every full rebound twice. For two patterns compare their totals at the same count.",
      "Can two totals be equal even when the contributions in the last step differ?"],
    result:v=>finiteExperiment("amGrowingTotals",v).report
  }
};
export const isAmGeometricSumsModel=(key:string):key is AmGeometricSumsModel=>Object.hasOwn(amGeometricSumsLabs,key);
