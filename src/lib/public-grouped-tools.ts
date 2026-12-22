import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {value} from "./public-fractions-tools";
import {total} from "./public-organising-tools";

export type GroupedModel="grpEnds"|"grpMean"|"grpSlide"|"grpRange"|"grpDiscrete";
export function classOf(x:number,right:number){
  if(right)return Math.ceil(x/10)-1;
  return Math.floor(x/10);
}
export function bands(f:number[],discrete=false){
  const rows=f.map((count,i)=>{
    const lo=(discrete?5:10)*i,hi=lo+(discrete?4:10),mid=(lo+hi)/2;
    return {lo,hi,mid,count,product:count*mid};
  });
  const n=total(f),sum=total(rows.map(r=>r.product));
  return {rows,n,sum,estimate:n?value(sum,n):"no data"};
}
export function hidden([a,b,c]:number[]){
  const readings=[a,a,b,b,b,c];
  return {readings,sum:total(readings),range:c-a};
}
const frequencies=(step:number):Limit[]=>Array.from({length:4},(_,i)=>["Count from "+i*step,0,12,1]);
const products:Limit=["Show products",0,1,1];
const result=(v:number[],discrete=false)=>{
  const {n,sum,estimate}=bands(v.slice(0,4),discrete);
  return n?"Count "+n+" · estimated total "+sum+" · estimated mean "+estimate:"No data · increase a frequency";
};
export const groupedLabs:Record<GroupedModel,Activity>={
  grpEnds:{
    title:"Who owns the boundary?",fields:[["Reading",0,40,1],["Right closed",0,1,1]],
    guide:["A solid dot includes an endpoint. A ring leaves it out.","Try 10, 20 and 30. Switch the side that contains the boundary.","Why should neighbouring classes never count the same measurement twice?"],
    result:([x,r])=>{
      const i=classOf(x,r);
      return i<0||i>3?"Outside these four classes":x+" belongs to "+10*i+(r?" < x ≤ ":" ≤ x < ")+10*(i+1);
    }
  },
  grpMean:{
    title:"Use one value per class",fields:[...frequencies(10),products],
    guide:["Read the exact counts in classes of width 10.","Use the midpoint for each observation in its class. Compare the product with the frequency.","What would have to be true for the estimated mean to equal the actual mean?"],
    result:v=>result(v)
  },
  grpSlide:{
    title:"Keep every frequency fixed",fields:[["First group",0,9,1],["Middle group",10,19,1],["Last group",20,29,1]],
    guide:["Two readings share the first position, three the second and one the last.","Slide the dots inside their intervals without changing a single count.","Can the same midpoint estimate be both too high and too low for different samples?"],
    result:v=>{
      const {sum,range}=hidden(v);
      return "Actual mean "+value(sum,6)+" · midpoint estimate 40/3 · actual range "+range;
    }
  },
  grpRange:{
    title:"Move the two extremes",fields:[["Smallest",0,9.9,.1],["Largest",30,39.9,.1]],
    guide:["The first and last occupied classes are 0 ≤ x < 10 and 30 ≤ x < 40.","Move the outer readings towards the inner class boundaries.","Can you reach a range of 20 or 40? The slider uses tenths but the data can be continuous."],
    result:([a,b])=>"Actual range "+Number((b-a).toFixed(1))+" · midpoint difference 30"
  },
  grpDiscrete:{
    title:"Whole numbers in groups",fields:[...frequencies(5),products],
    guide:["These groups contain only integer scores.","Compare the midpoint of 0 to 4 inclusive with the midpoint of a continuous interval from 0 to 5.","Why can grouping hide the most frequent individual score?"],
    result:v=>result(v,true)
  }
};
export const isGroupedModel=(m:string):m is GroupedModel=>Object.hasOwn(groupedLabs,m);
