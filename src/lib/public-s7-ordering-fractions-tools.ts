import type {Activity} from "./public-activities";
import {compare,lowest} from "./public-equivalent-tools";

export function digitsOf(n:number,d:number,places:number,round:number){
  const remainders=[n%d],digits:number[]=[];
  for(let i=0;i<places;i++){
    const next=remainders[i]*10;
    digits.push(Math.floor(next/d));
    remainders.push(next%d);
  }
  const scale=10**places;
  const units=Math.floor(n*scale/d)+(round&&2*remainders[places]>=d?1:0);
  const label=Math.floor(units/scale)+"."+String(units%scale).padStart(places,"0");
  const last=remainders[places];
  return {digits,remainders,label,last,cycle:last!==0&&remainders.indexOf(last)<places};
}
export const packs=[
  [[3,4],[2,3],[7,10],[5,8]],[[5,3],[7,4],[3,2],[9,5]],
  [[9,4],[11,6],[13,5],[17,8]],[[11,4],[8,3],[19,7],[5,2]],
  [[7,8],[5,6],[17,20],[4,5]],[[17,10],[8,5],[23,12],[15,8]],
  [[2,7],[3,10],[5,18],[4,15]],[[1,3],[33,100],[17,50],[333,1000]],
  [[21,8],[8,3],[51,20],[13,5]],[[5,12],[41,100],[21,50],[2,5]],
  [[3,7],[43,100],[4,9],[2,5]],[[3,8],[2,5],[7,20],[9,25]]
];
export function ranked(i:number){
  return packs[i-1].map(([n,d],j)=>({id:j+1,n,d})).sort((a,b)=>a.n*b.d-b.n*a.d);
}
export function road([n,a,b,step]:number[]){
  return {first:Math.min(n,a),last:Math.min(n,b),whole:n*step};
}
export type OrderingFractionsModel="s7FractionRoad"|"s7DigitRace"|"s7OrderPack";
export const orderingFractionsLabs:Record<OrderingFractionsModel,Activity>={
  s7FractionRoad:{title:"Two markers on one route",
    fields:[["Equal intervals",2,16,1],["A at interval",0,16,1],["B at interval",0,16,1],["Kilometres per interval",1,15,1]],
    guide:["Count intervals from zero, not posts. A marker past the last interval stays at the finish.","Move one marker or change the length of each interval. Record the fraction of the route and the distance in kilometres.","Which changes affect the fraction reached? Why must you know the whole to compare actual distances?"],
    result:v=>{
      const {first,last,whole}=road(v),share=(x:number)=>x===0?"0":x===v[0]?"1":lowest(x,v[0]);
      return "A "+share(first)+" · B "+share(last)+" · gap "+Math.abs(first-last)*v[3]+" km · full "+whole+" km";
    }},
  s7DigitRace:{title:"Reveal decimal places",
    fields:[["A numerator",0,1000,1],["A denominator",1,1000,1],["B numerator",0,1000,1],["B denominator",1,1000,1],["Places",1,8,1],["Round instead of cutting off",0,1,1]],
    guide:["Start with one decimal place. The table shows each division digit and the remainder after it.","Reveal a digit at a time. Look for a zero or a remainder seen earlier. Switch to rounding and compare the displays.","Why can matching displays hide unequal fractions? Use the exact products to check."],
    result:v=>{
      const [a,b,c,d]=v,{left,right,symbol}=compare(v);
      return a+"/"+b+" "+symbol+" "+c+"/"+d+" · exact products "+left+" and "+right;
    }},
  s7OrderPack:{title:"Follow a fraction card",
    fields:[["Pack",1,packs.length,1],["Card to follow",1,4,1],["Put in order",0,1,1]],
    guide:["Each pack has four numbered cards. Compare one card with each of the others before deciding its position.","Follow the highlighted card as you put the pack in increasing order. For values above one, compare whole parts first.","Can you prove the order of the closest pair using equal denominators instead of rounded decimals?"],
    result:([i])=>"Cards in order of value · "+ranked(i).map(x=>x.id).join(", ")}
};
export const isOrderingFractionsModel=(m:string):m is OrderingFractionsModel=>Object.hasOwn(orderingFractionsLabs,m);
