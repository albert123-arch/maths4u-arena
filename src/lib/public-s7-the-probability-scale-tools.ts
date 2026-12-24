import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";

export const chanceWord=(p:number)=>p===0?"impossible":p===100?"certain":p===50?"even chance":p>50?"likely":"unlikely";
export function dieTest([boundary,parity]:number[]){
  const faces=Array.from({length:6},(_,i)=>({n:i+1,inA:i+1>boundary,inB:(i+1)%2===parity}));
  return {faces,A:faces.filter(f=>f.inA).length,B:faces.filter(f=>f.inB).length,both:faces.filter(f=>f.inA&&f.inB).length};
}
export function chanceOrder(v:number[]){
  const points=v.slice(0,3).map((n,i)=>({n,label:"ABC"[i]})).sort((x,y)=>x.n-y.n);
  return points.map(({label,n},i)=>(!i?"":points[i-1].n===n?" = ":" < ")+label).join("");
}
export const ticketCounts=([a,b]:number[])=>({yes:a,no:b,total:a+b,chance:a+b?value(a,a+b):"No tickets"});
export type ChanceMarksModel="s7DieEvents"|"s7RankChance"|"s7TicketBag";
export const chanceMarksLabs:Record<ChanceMarksModel,Activity>={
  s7DieEvents:{title:"Two tests on one roll",
    fields:[["A is greater than",0,6,1],["B even or odd",0,1,1],["Highlight both",0,1,1]],
    guide:["A fair die has six equally likely faces. Read across the top row. A dot marks a face that passes a test.",
      "Change the boundary. Identify the faces that pass both tests, then highlight them to check your prediction.",
      "Can you make A impossible, certain or just as likely as B? Does having the same chance mean the same faces pass?"],
    result:v=>{const r=dieTest(v);return "A "+value(r.A,6)+" · B "+value(r.B,6)+" · both "+value(r.both,6);}
  },
  s7RankChance:{title:"Line up three forecasts",
    fields:[["A (%)",0,100,1],["B (%)",0,100,1],["C (%)",0,100,1],["Scale intervals",2,20,1],["Show equivalents",0,1,1]],
    guide:["Read the scale from zero to one. Predict which arrow points furthest right. Set the interval count to match a denominator.",
      "Line up two arrows and explain what that means. Reveal the same chance as a fraction, decimal and percentage.",
      "Set two chances the same distance either side of an even chance. Defend your ordering using one common representation."],
    result:v=>chanceOrder(v)+" · A "+chanceWord(v[0])+" · B "+chanceWord(v[1])+" · C "+chanceWord(v[2])
  },
  s7TicketBag:{title:"Design a draw",
    fields:[["Star tickets",0,20,1],["Plain tickets",0,20,1],["Show chance",0,1,1]],
    guide:["Each ticket is equally likely to be drawn. Count the stars and the total supply.",
      "Predict the change after trading one plain ticket for a star. Add one star and remove one plain ticket. Compare the chances for the same total.",
      "How many different bags can give a chance of one quarter? What happens when the bag is empty?"],
    result:v=>{const r=ticketCounts(v);return r.total?"Star "+r.chance+" · plain "+value(r.no,r.total):"No draw is possible with an empty bag.";}
  }
};
export const isChanceMarksModel=(m:string):m is ChanceMarksModel=>Object.hasOwn(chanceMarksLabs,m);
