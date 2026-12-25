import type {Activity} from "./public-activities";

const fmt=(n:number)=>Number(n.toFixed(3));
export function jobPlan9([x,t,n,multiplier]:number[]){
  const work=x*t,target=work*multiplier,time=target/n;
  return {work,target,time,report:"Initial product "+work+" · new product "+target+" · time "+fmt(time)};
}
export function deadline9([people,days,length,goal,limit,strict]:number[]){
  const numerator=people*days*goal,denominator=limit*length;
  const count=strict?Math.floor(numerator/denominator)+1:Math.ceil(numerator/denominator);
  const duration=numerator/(length*count),previous=count>1?numerator/(length*(count-1)):null;
  const report="At least "+count+" workers · time "+fmt(duration)+" days";
  return {count,duration,previous,report};
}
export type FixedWork9Model="s9FixedJob"|"s9Deadline";
export const fixedWork9Labs:Record<FixedWork9Model,Activity>={
  s9FixedJob:{
    title:"Preserve the area of work",
    fields:[["Original rate or team",1,150,1],["Original time",1,150,1],["New rate or team",1,150,1],["Size of job as a multiple",1,5,1],["Reveal time",0,1,1]],
    guide:["Width represents the rate or team size. Height represents time. Each area is the product. The dashed rectangle is the new plan.",
      "Leave the job multiplier at 1. Double the width and predict the height. Check that the area stays fixed.",
      "Double the size of the job. Explain why a fixed team now needs twice as long. Times are shown to at most three decimal places."],
    result:v=>jobPlan9(v).report
  },
  s9Deadline:{
    title:"Meet a bridge deadline",
    fields:[["Initial painters",1,40,1],["Initial days",1,120,1],["Initial rail (m)",1,2000,1],["New rail (m)",1,4000,1],["Deadline (days)",1,100,1],["Strictly before",0,1,1],["Test staffing",0,1,1]],
    guide:["Work is proportional to rail length and the workers have equal constant rates. Assume no time is lost when the team changes.",
      "Calculate the minimum whole team. Compare its time with one fewer painter. The dashed mark shows the deadline.",
      "Switch between by the deadline and strictly before. Decide which exact cases change. Times are displayed to at most three decimals."],
    result:v=>deadline9(v).report
  }
};
export const isFixedWork9Model=(m:string):m is FixedWork9Model=>Object.hasOwn(fixedWork9Labs,m);
