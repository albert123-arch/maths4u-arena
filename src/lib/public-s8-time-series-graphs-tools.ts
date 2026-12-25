import type {Activity} from "./public-activities";

export type TimeSeries8Model="s8SeriesTrace"|"s8SeriesPair"|"s8QuarterTrend";
export const traceSeries8=[
  {unit:"Depth (cm)",time:"Hour",x:[8,10,12,14,16,18],y:[8,12,18,16,22,26]},
  {unit:"Temperature (°C)",time:"Hours since start",x:[0,1,4,6,8,10],y:[14,18,24,24,20,16]},
  {unit:"Stock (kg)",time:"Day",x:[1,2,3,4,5,6],y:[30,36,42,48,54,49]}
];
export const pairSeries8=[
  {name:"Visitors",time:"Day from Monday",a:[18,24,20,26,34,30,22],b:[15,20,22,26,28,32,25]},
  {name:"Kilometres",time:"Week",a:[15,21,18,24,21,27,24],b:[18,19,20,21,22,23,24]}
];
export const quarterSeries8=[16,24,36,20,19,27,39,23,22,30,42,26];
export const tidySeries8=(x:number)=>Number(x.toFixed(3));
export function seriesSegment8([sample,start,percent]:number[]){
  const {x,y}=traceSeries8[sample-1],i=start-1;
  const elapsed=x[i+1]-x[i],change=y[i+1]-y[i];
  return {t:tidySeries8(x[i]+elapsed*percent/100),value:tidySeries8(y[i]+change*percent/100),change,elapsed};
}
export function seriesCompare8([sample,period]:number[]){
  const {a,b}=pairSeries8[sample-1],i=Math.min(period,a.length)-1;
  return {n:i+1,a:a[i],b:b[i],diff:a[i]-b[i]};
}
export const timeSeries8Labs:Record<TimeSeries8Model,Activity>={
  s8SeriesTrace:{
    title:"Trace a change over time",
    fields:[["Series · depth, temperature, stock",1,3,1],["Segment from the left",1,5,1],["Position along segment (%)",0,100,5],["Connect observations",0,1,1],["Reveal final reading",0,1,1]],
    guide:["Read the time axis. Check how many hours or days lie between neighbouring dots. Each dot represents one observation.",
      "Join the points and move the marker to estimate a value between two observations. Select the last segment to see both its ends.",
      "Hide the final reading and predict it. Reveal the measurement and explain any error. A straight join is an assumption about the gap."],
    result:v=>{const p=seriesSegment8(v);return "Time "+p.t+" · value "+p.value+" · change "+p.change+" over "+p.elapsed}
  },
  s8SeriesPair:{
    title:"Track two series together",
    fields:[["Series · visitors or kilometres",1,2,1],["Period",1,7,1],["Show B",0,1,1],["Show difference",0,1,1]],
    guide:["Read the solid line A. Reveal the dashed line B. Use the same horizontal and vertical scales for both.",
      "Move the vertical marker to a recorded time. Look for a tie and for a change in which line is higher. The kilometre record ends in week seven.",
      "Compare A minus B at two times. Explain why a crossing between points need not indicate an observed tie."],
    result:v=>{const p=seriesCompare8(v);return "Period "+p.n+" · A "+p.a+" · B "+p.b+" · A minus B "+p.diff}
  },
  s8QuarterTrend:{
    title:"Check a seasonal prediction",
    fields:[["Quarters shown",4,12,1],["Quarter of the year",1,4,1],["Proposed next count",0,50,1],["Compare matching quarters",0,1,1]],
    guide:["Quarter 1 starts the year. Follow the repeating rise and fall in bookings. Mark the same quarter in different years.",
      "Stop after quarter eight. Set a forecast for the ninth observation and reveal one more quarter.",
      "Explain which parts of the pattern were useful. Discuss why a change of opening hours could make a later forecast unreliable."],
    result:([n,q,guess])=>"Quarter "+q+" counts "+quarterSeries8.slice(0,n).filter((_,i)=>i%4===q-1).join(", ")+(n<12?" · next "+quarterSeries8[n]+" · absolute error "+Math.abs(guess-quarterSeries8[n]):" · no later observation")
  }
};
export const isTimeSeries8Model=(m:string):m is TimeSeries8Model=>Object.hasOwn(timeSeries8Labs,m);
