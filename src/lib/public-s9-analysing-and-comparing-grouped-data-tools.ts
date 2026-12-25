import type {Activity} from "./public-activities";
export const sizes9=[34,35,36,36,37,37,38,38,39,39,40,40,40,40,43,44];
export const runs9=[[12,13,13,14,14,14,15,17],[9,10,12,13,15,16,18,19]];
export const climate9=[[5,7,9,13,17,21,23,23,18,14,9,5],[6,8,12,13,19,22,24,24,20,15,10,7]];
const total=(xs:number[])=>xs.reduce((s,x)=>s+x,0);
export const showStat9=(x:number)=>Number(x.toFixed(4));
export function centre9(xs:number[]){
  const sorted=xs.slice().sort((x,y)=>x-y),n=xs.length;
  const median=(sorted[Math.floor((n-1)/2)]+sorted[Math.floor(n/2)])/2;
  const freq=sorted.map(x=>xs.filter(t=>t===x).length),peak=Math.max(...freq);
  const modes=peak===1?[]:Array.from(new Set(sorted.filter((_,i)=>freq[i]===peak)));
  return {median,mean:total(xs)/n,range:sorted[n-1]-sorted[0],modes};
}
export function shoes9([last,width]:number[]){
  const sizes=[...sizes9.slice(0,-1),last],summary=centre9(sizes);
  const rows=Array.from({length:Math.ceil((last-33)/width)},(_,i)=>{
    const lo=34+i*width,hi=lo+width-1,mid=(lo+hi)/2;
    const f=sizes.filter(x=>x>=lo&&x<=hi).length;
    return {lo,hi,mid,f,product:f*mid};
  });
  return {sizes,summary,rows,estimate:total(rows.map(row=>row.product))/sizes.length};
}
export function groupedTable9(values:number[]){
  const frequencies=values.slice(0,4),position=values[4];
  let sum=0;
  const rows=frequencies.map((f,i)=>{
    const mid=10*i+5;
    sum+=f;
    return {mid,f,cumulative:sum,product:f*mid};
  });
  const n=total(frequencies),weighted=total(rows.map(r=>r.product));
  const positions=[...new Set([Math.ceil(n/2),Math.floor(n/2)+1])];
  const middle=positions.map(rank=>rows.findIndex(r=>r.cumulative>=rank)+1);
  const points=frequencies.flatMap((f,i)=>Array<number>(f).fill(10*i+position));
  return {rows,n,weighted,estimate:weighted/n,positions,middle,points,actual:centre9(points)};
}
export type Grouped9Model="s9SizeSurvey"|"s9MedianBand"|"s9TwinSamples";
const label=(xs:number[])=>{const p=centre9(xs);return "Mean "+showStat9(p.mean)+" · median "+p.median+" · range "+p.range};
export const grouped9Labs:Record<Grouped9Model,Activity>={
  s9SizeSurvey:{
    title:"Regroup the shoe sizes",
    fields:[["Largest size",44,54,1],["Class width",2,4,1],["Selected position",1,16,1],["Reveal summaries",0,1,1]],
    guide:["Start with the ordered sizes. Find the two middle positions. Replace just the largest value. What changes in the median and mean?",
      "Change class width without changing the readings. Compare the largest class with the most common individual size.",
      "Use the class midpoint for each size in that class. Can a change within one class affect the true mean without moving the estimate?"],
    result:v=>{const r=shoes9(v);return label(r.sizes)+" · estimate "+r.estimate}
  },
  s9MedianBand:{
    title:"One table, many possible samples",
    fields:[["A frequency",1,15,1],["B frequency",0,15,1],["C frequency",0,15,1],["D frequency",1,15,1],["Offset within each interval",0,9,1],["Show totals",0,1,1]],
    guide:["Group continuous observations into intervals including their lower end only. Read the running count to locate the central positions.",
      "For a possible sample, the lab places each observation the selected distance from the lower end of its class. Move the dots without changing counts.",
      "Look for a case where the two central observations lie in different intervals. Explain why the midpoint estimate need not be the exact mean."],
    result:v=>{const g=groupedTable9(v);return "Total "+g.n+" · weighted sum "+g.weighted+" · estimate "+showStat9(g.estimate)}
  },
  s9TwinSamples:{
    title:"Compare centres, spreads and patterns",
    fields:[["Race times or monthly temperatures",1,2,1],["Read observation",1,12,1],["Show summaries",0,1,1]],
    guide:["The times are ordered samples of eight finishes in seconds. Temperature records are illustrative monthly means in °C in calendar order. In the race, positions above 8 select the last reading.",
      "Use a dot plot for race results. On the line chart compare the same calendar month in both years.",
      "Compare measures of centre and range before predicting a future observation. Means in the lab are shown to at most four decimal places."],
    result:([a])=>(a===1?runs9:climate9).map(label).join(" / ")
  }
};
export const isGrouped9Model=(m:string):m is Grouped9Model=>Object.hasOwn(grouped9Labs,m);
