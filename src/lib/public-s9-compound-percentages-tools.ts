import type {Activity} from "./public-activities";

export const periods9=[1,2,4,12];
export function repeated9([start,rate,n,k,other,comparison,target]:number[]){
  const m=periods9[k-1],multiplier=1+rate/(100*m);
  const after=(y:number)=>start*multiplier**(m*y);
  const rival=(y:number)=>comparison===1?start*(1+y*other/100):comparison===2?start*(1+other/100)**y:target;
  const rows=Array.from({length:n+1},(_,i)=>({i,a:after(i),b:rival(i)}));
  const hit=rows.find(r=>rate<0?r.a<=target+1e-9:r.a>=target-1e-9)?.i;
  const money=(base:number,change:number,periods:number,count:number)=>{
    const q=BigInt(100*periods)**BigInt(count);
    const p=BigInt(100*base)*BigInt(100*periods+change)**BigInt(count);
    return Number((BigInt(2)*p+q)/(BigInt(2)*q))/100;
  };
  const total=money(start,rate,m,m*n);
  const second=comparison===1?start*(100+n*other)/100:comparison===2?money(start,other,1,n):target;
  const report="After "+n+" · A "+total.toFixed(2)+" · "+(comparison?"B ":"target ")+second.toFixed(2);
  return {rows,hit,total,second,m,multiplier,report};
}
export type Compound9Model="s9CompoundPath";
export const compound9Labs:Record<Compound9Model,Activity>={
  s9CompoundPath:{
    title:"Compound, compare and cross a target",
    fields:[["Initial amount",1,6000,1],["A rate per year (%)",-50,50,1],["Whole years or steps",1,30,1],["Credits per year · 1, 2, 4 or 12",1,4,1],["B rate per year (%)",0,35,1],["Compare target, simple B or compound B",0,2,1],["Target amount",1,20000,1],["Show amounts",0,1,1]],
    guide:["A applies a percentage to its current value. Use a negative rate for decay. With one change per step you can also model periods other than years.",
      "For annual rates split equally across the selected credits, divide the rate by the number of credits and multiply the number of years by it. B always credits annually.",
      "The dots mark complete years. In target mode compare neighbouring values to justify the first year at or beyond the target. Only displayed amounts are rounded to two decimal places."],
    result:v=>repeated9(v).report
  }
};
export const isCompound9Model=(m:string):m is Compound9Model=>Object.hasOwn(compound9Labs,m);
