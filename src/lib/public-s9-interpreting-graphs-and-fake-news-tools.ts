import type {Activity} from "./public-activities";
export const newsFmt9=(n:number)=>Number(n.toFixed(3));
export function newsBars9([a,b,base]:number[]){
  const origin=Math.min(base,a-1,b-1);
  return {origin,change:newsFmt9(100*(b-a)/a),ratio:newsFmt9((b-origin)/(a-origin))};
}
export function newsPoll9([a,b,c,d]:number[]){
  const rows=[[a,b],[c,d]].map(([yes,no])=>({yes,no,n:yes+no,pct:newsFmt9(100*yes/(yes+no))}));
  return {rows,pooled:newsFmt9(100*(a+c)/(a+b+c+d))};
}
export const series9=[
  {name:"Runner · seconds",data:[92,89,86,83,82,84]},
  {name:"Weekly orders",data:[80,94,100,120,105,90]},
  {name:"Book lengths · pages",data:[86,94,120,180,210,270]}
];
export function newsSeries9([series,start,end]:number[]){
  const spec=series9[series-1],a=Math.min(start,end),b=Math.max(start,end);
  const values=spec.data.slice(a-1,b);
  return {spec,a,b,values,change:values[values.length-1]-values[0],mean:newsFmt9(values.reduce((s,x)=>s+x,0)/values.length)};
}
export function carShares9([newA,newB]:number[]){
  return [newA,newB].map((n,i)=>{
    const young=10+5*i,old=30+5*i;
    return {young,old,n,combined:(n*young+(100-n)*old)/100};
  });
}
export type GraphNews9Model="s9NewsBars"|"s9NewsPoll"|"s9NewsSeries"|"s9CarMix";
export const graphNews9Labs:Record<GraphNews9Model,Activity>={
  s9NewsBars:{
    title:"Repair a clipped bar chart",
    fields:[["First count",1,200,1],["Second count",1,200,1],["Requested baseline",0,199,1],["Show ratios",0,1,1]],
    guide:["The horizontal axis is drawn below both values. If needed the baseline stops one unit below the smaller value.",
      "Compare the ratio of visible bar lengths with the ratio of the actual counts. Restore a zero baseline to make heights proportional.",
      "Compute a percentage change from the first count. Can changing the scale change the actual percentage?"],
    result:v=>{const p=newsBars9(v);return "Change "+p.change+"% · visible ratio "+p.ratio}
  },
  s9NewsPoll:{
    title:"Report two survey groups",
    fields:[["A yes",0,120,1],["A other",1,120,1],["B yes",0,120,1],["B other",1,120,1],["Percentage display",0,1,1],["Show results",0,1,1]],
    guide:["Enter a count for each answer. The other column includes every response outside yes. Both groups here have at least one such response.",
      "Compare the heights for the two yes counts. Switch to shares of each group. Can the order reverse?",
      "Combine all responses. Pool the counts before dividing. Check whether simply averaging the two percentages would give the same answer."],
    result:v=>{const p=newsPoll9(v);return "A "+p.rows[0].pct+"% · B "+p.rows[1].pct+"% · pooled "+p.pooled+"%"}
  },
  s9NewsSeries:{
    title:"Change the reporting window",
    fields:[["Runner, orders or books",1,3,1],["First position",1,6,1],["Second position",1,6,1],["Show summary",0,1,1]],
    guide:["The highlighted observations lie between the two selected positions, inclusive. Compare a short window with all six readings.",
      "Only the runner and order series are in time order. The books are arranged by length so an upward sequence is built into the list.",
      "Write a headline for the highlighted data and another for the full set. Name the units, the period and the population."],
    result:v=>{const t=newsSeries9(v);return "Mean "+t.mean+" · last minus first "+t.change}
  },
  s9CarMix:{
    title:"Match the age mix",
    fields:[["Newer cars in A (%)",0,100,5],["Newer cars in B (%)",0,100,5],["Show combined rates",0,1,1]],
    guide:["The model uses illustrative repair rates. In each fleet the remainder consists of older cars.",
      "Combine the two repair rates in proportion to the numbers of cars in each age group. Compare a pooled rate with comparisons inside age groups.",
      "Match the proportions of newer cars. Change the common proportion and test whether the ranking persists."],
    result:v=>carShares9(v).map((r,i)=>"AB"[i]+" "+r.combined+"%").join(" · ")
  }
};
export const isGraphNews9Model=(m:string):m is GraphNews9Model=>Object.hasOwn(graphNews9Labs,m);
