import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {value} from "./public-fractions-tools";
import {median,sorted,total} from "./public-organising-tools";

export type AveragesModel="avShare"|"avOrder"|"avVotes"|"avStem"|"avExtreme"|"avChange"|"avGap"|"avPool";
const entry=(label:string):Limit=>[label,0,24,1];
const firstFive=Array.from({length:5},(_,i)=>entry("Value "+(i+1)));
export function central(v:number[]){
  const order=sorted(v),sum=total(v);
  const counts=order.map(x=>order.filter(y=>y===x).length);
  const high=Math.max(...counts);
  const modes=high===1?[]:[...new Set(order.filter((_,i)=>counts[i]===high))];
  return {order,sum,mean:sum/order.length,middle:median(order),modes};
}
const summary=(v:number[])=>{
  const {sum,middle,modes}=central(v);
  return "Mean "+value(sum,v.length)+" · median "+middle+" · "+(modes.length?(modes.length===1?"mode ":"modes ")+modes.join(" and "):"no mode");
};
export const sixth=(v:number[])=>v.slice(0,v[5]===-1?5:6);
export const sports=["Swim","Cycle","Run"];
export const stemList=(n:number)=>sorted([12,14,17,18,21,21,26,32,n]);
export const changed=(m:number,d:number)=>[1,3,3,5,8].map(a=>a*m+d);
export const extreme=(n:number)=>[4,5,5,6,n];
export const missing=(n:number,m:number,known:number)=>n*m-(n-1)*known;
export function pool([a,x,b,y]:number[]){
  const sum=a*x+b*y;
  return {sum,n:a+b,mean:sum/(a+b)};
}

export const averagesLabs:Record<AveragesModel,Activity>={
  avShare:{
    title:"Share the total",fields:[...firstFive,["Level bars",0,1,1]],
    guide:["Each bar is one observation. Predict a common height.","Level all bars without changing the total. Increase one observation by 5 and level again.","How can the mean be a value that nobody recorded?"],
    result:v=>"Total "+total(v.slice(0,5))+" · mean "+total(v.slice(0,5))/5
  },
  avOrder:{
    title:"Find the middle",fields:[...firstFive.map(([label]):Limit=>[label,0,99,1]),["Sixth (−1 omits)",-1,99,1],["Sort",0,1,1]],
    guide:["Arrange the cards before choosing the middle.","Try five cards, then include the sixth. Keep all repeats when you count.","Why can the median of six whole numbers end in .5?"],
    result:v=>summary(sixth(v))
  },
  avVotes:{
    title:"A vote for an activity",fields:[entry("Swim"),entry("Cycle"),entry("Run")],
    guide:["Each person chooses one category.","Make two categories share the top frequency. Then change just one vote count.","Should the answer be the frequency or the name of the activity?"],
    result:v=>!total(v)?"No votes yet":Math.min(...v)===Math.max(...v)?"Three-way tie · no single favourite":
      "Highest count "+Math.max(...v)+" · "+sports.filter((_,i)=>v[i]===Math.max(...v)).join(" and ")
  },
  avStem:{
    title:"Nine leaves",fields:[["New reading",10,39,1],["Decimal key",0,1,1]],
    guide:["Use the key before reading the stems. A dot represents one observation.","Switch from units to tenths. Follow the new reading to its ordered place.","How does the key affect the median and the modal values?"],
    result:([n,decimal])=>{
      const {middle,modes}=central(stemList(n)),k=decimal?10:1;
      return "Median "+middle/k+" · "+(modes.length===1?"mode ":"modes ")+modes.map(x=>x/k).join(" and ");
    }
  },
  avExtreme:{
    title:"Move one observation",fields:[["Last value",0,80,1],["Show centres",0,1,1]],
    guide:["Hold 4, 5, 5 and 6 fixed. The last reading can move.","Try 5, then 10 and finally 80. Compare the mean and median each time.","Which average best represents an ordinary day if a special event occurs once?"],
    result:([n])=>summary(extreme(n))
  },
  avChange:{
    title:"Change every reading",fields:[["Multiply by",1,5,1],["Then add",-10,10,1]],
    guide:["Start with the same five measurements each time.","Change units by multiplying, then add an adjustment. Track the position of each point.","What happens to the three averages when the same amount is added to every reading?"],
    result:([m,d])=>summary(changed(m,d))
  },
  avGap:{
    title:"Recover the last value",fields:[["Final count",2,12,1],["Target mean",0,25,1],["Earlier mean",0,25,1]],
    guide:["Compare the total needed with the total already recorded.","Move the target mean one unit. Watch how much the last value must change.","When would a negative answer be impossible in the context of a question?"],
    result:([n,m,u])=>"Required total "+n*m+" · earlier total "+(n-1)*u+" · missing value "+missing(n,m,u)
  },
  avPool:{
    title:"Join two groups",fields:[["Count A",1,40,1],["Mean A",0,50,1],["Count B",1,40,1],["Mean B",0,50,1]],
    guide:["Each rectangle has width equal to the group size and height equal to its mean.","Keep both means fixed. Change one group size and watch the pooled level move.","When is it safe to take the simple average of the two means?"],
    result:v=>{
      const {sum,n}=pool(v);
      return "Total "+sum+" · count "+n+" · combined mean "+value(sum,n);
    }
  }
};
export const isAveragesModel=(m:string):m is AveragesModel=>Object.hasOwn(averagesLabs,m);
