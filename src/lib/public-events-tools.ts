import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {value} from "./public-fractions-tools";

export type EventsModel="peVenn"|"peTree"|"peTest"|"peRepeat";
export const regionNames=["A only","Both","B only","Neither"];
export const sets=["A or B","Both","Exactly one","Neither","A","B"];
export const paths=["RR","RB","BR","BB"];
export const routes=["Both red","Red then blue","Blue then red","Both blue","Different","Same","At least one red"];
export const runs=["All wins","No wins","At least one","Exactly one"];
const regions=[[0,1,2],[1],[0,2],[3],[0,1],[1,2]];
const branches=[[0],[1],[2],[3],[1,2],[0,3],[0,1,2]];
export function overlap([a,b,c,d,mode]:number[]){
  const n=a+b+c+d,counts=[a,b,c,d],selected=regions[mode-1];
  const product=(a+b)*(b+c),independent=product===n*b;
  return {n,counts,selected,product,independent,hit:selected.reduce((s,i)=>s+counts[i],0)};
}
export function tree([r,b,s,t,mode]:number[]){
  const n=(r+b)*(s+t),counts=[r*s,r*t,b*s,b*t],selected=branches[mode-1];
  return {n,counts,selected,hit:selected.reduce((sum,i)=>sum+counts[i],0)};
}
export function repeat([w,l,k,mode]:number[]){
  const n=(w+l)**k,counts=[w**k,l**k,n-l**k,k*w*l**(k-1)];
  return {n,hit:counts[mode-1],rows:Array.from({length:k},(_,i)=>{
    const j=i+1,total=(w+l)**j;
    return [w**j,l**j,total-l**j,j*w*l**(j-1)][mode-1]/total;
  })};
}
const parts:Limit[]=regionNames.map((label,i)=>[label,i===0?1:0,60,1]);
const show=(label:string,{hit,n}:{hit:number;n:number})=>label+" · probability "+value(hit,n)+".";
export const eventsLabs:Record<EventsModel,Activity>={
  peVenn:{title:"Count each region once",fields:[...parts,["Event",1,6,1]],
    guide:["Enter counts in the four separate regions. A only excludes people in both groups.","Switch between A or B and Exactly one. Watch the overlap.","What must be true if adding the two whole group counts is safe?"],
    result:v=>show(sets[v[4]-1],overlap(v))},
  peTree:{title:"Follow the branches",fields:[["Red 1",1,15,1],["Blue 1",1,15,1],["Red 2",1,15,1],["Blue 2",1,15,1],["Event",1,7,1]],
    guide:["Make independent draws from two bags of red and blue counters. Use identical bags to model replacement.","Choose Different. Trace red then blue and blue then red separately.","Change only the second bag. Which branch probabilities stay fixed?"],
    result:v=>show(routes[v[4]-1],tree(v))},
  peTest:{title:"Does one event affect the other?",fields:parts,
    guide:["Treat every person in the table as equally likely to be chosen.","Compare the actual joint probability with the product of the two single probabilities.","Can the two events overlap but still be independent? Try counts of 1 in every region."],
    result:v=>{
      const {n,product,independent}=overlap([...v,1]);
      return "Both "+value(v[1],n)+" · product "+value(product,n*n)+" · "+(independent?"independent":"dependent")+(v[1]?".":", mutually exclusive.");
    }},
  peRepeat:{title:"Extend an experiment",fields:[["Win sectors",1,12,1],["Loss sectors",1,12,1],["Spins",2,5,1],["Event",1,4,1]],
    guide:["Spin a fair wheel with equal sectors several times independently.","Compare No wins and At least one for the same number of spins.","Can Exactly one get less likely as more spins are added?"],
    result:v=>show(runs[v[3]-1]+" in "+v[2]+" spins",repeat(v))}
};
export const isEventsModel=(m:string):m is EventsModel=>Object.hasOwn(eventsLabs,m);
