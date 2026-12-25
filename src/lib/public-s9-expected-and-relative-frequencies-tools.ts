import type {Activity} from "./public-activities";

export function expectedTally9([n,a,b,h]:number[]){
  const p=a/b,mean=n*p,f=h/n;
  const report=h>n?"Impossible count":a>b?"Impossible probability":"Expected "+Number(mean.toFixed(3))+" · observed "+h+" · relative frequency "+Number(f.toFixed(4));
  return {n,p,h,mean,f,report};
}
export function trialHistory9([n,run,mode,lo,hi]:number[]){
  let state=run*7933+11;
  const roll=(sides:number)=>{
    state=state*16807%2147483647;
    return 1+Math.floor(sides*state/2147483647);
  };
  const min=Math.min(lo,hi),max=Math.max(lo,hi);
  const wins=(sum:number)=>sum>=min&&sum<=max;
  const pairs=Array.from({length:36},(_,i)=>1+i%6+1+Math.floor(i/6));
  const p=mode===1?pairs.filter(wins).length/36:mode===2?1/3:mode===3?1/2:1/6;
  let hits=0;
  const path=Array.from({length:n},(_,i)=>{
    const a=roll(mode===2?3:mode===3?2:6),b=mode===1?roll(6):0;
    const hit=mode===1?wins(a+b):a===1;
    if(hit)hits++;
    return {a,b,hit,f:hits/(i+1),hits};
  });
  const label=mode===1?"Sum "+min+(min===max?"":" to "+max):mode===2?"Corner A":mode===3?"Blue token":"One spot";
  return {label,n,p,path,hits,pairs,wins,min,max,report:label+" · "+hits+" of "+n+" · relative frequency "+Number((hits/n).toFixed(4))+" · expected count "+Number((n*p).toFixed(3))};
}

export type Trials9Model="s9ExpectedTally"|"s9RunningFraction";
export const trials9Labs:Record<Trials9Model,Activity>={
  s9ExpectedTally:{
    title:"Two counts on the same scale",
    fields:[["Trials",1,600,1],["Probability numerator",0,36,1],["Probability denominator",1,36,1],["Observed hits",0,600,1],["Show calculation",0,1,1]],
    guide:["Use a numerator no larger than the denominator. The upper strip predicts the count.",
      "Enter a whole number of observations in the lower strip. Compare the difference in counts with the difference in proportions.",
      "Double the sample size. What else must double to keep the observed fraction unchanged? Results use at most four decimal places."],
    result:v=>expectedTally9(v).report
  },
  s9RunningFraction:{
    title:"Run an experiment",
    fields:[["Trials so far",1,600,1],["Run number",1,99,1],["Dice pair, spinner, bag or die",1,4,1],["First endpoint of sum range",2,12,1],["Second endpoint of sum range",2,12,1],["Show misses",0,1,1],["Show calculation",0,1,1]],
    guide:["Select an experiment. The dice are fair and independent. For two dice, choose an inclusive range of sums. For the spinner, use equal angles. Replace the token after each draw from a bag with equal numbers of two colours.",
      "Make a prediction before revealing the calculation. Move along the same run or use another run. Each run is a repeatable simulation.",
      "The graph shows the fraction of hits so far. Trace the dashed theoretical level. Compare 12, 60 and 600 trials and describe any reversals."],
    result:v=>trialHistory9(v).report
  }
};
export const isTrials9Model=(m:string):m is Trials9Model=>Object.hasOwn(trials9Labs,m);
