import type {Activity} from "./public-activities";
import {highestFactor} from "./public-equivalent-tools";

export function trailCheck([a,d,b,e]:number[]){
  const gap=Math.abs(a-b),repeat=d*e/highestFactor(d,e);
  // A common marker must repeat within one full cycle beyond the later start.
  const start=Math.max(a,b);
  let common:number|null=null;
  for(let x=start;x<start+repeat;x++){
    if((x-a)%d===0&&(x-b)%e===0){common=x;break;}
  }
  const turn=d===e?null:(b-a)/(d-e);
  const sync=turn!==null&&turn>=0&&Number.isInteger(turn)?turn+1:null;
  return {common,gap,repeat,sync,always:a===b&&d===e};
}
export function trails([a,d,b,e,n]:number[]){
  const numbers=(x:number,jump:number)=>Array.from({length:n},(_,i)=>x+jump*i);
  const mole=numbers(a,d),goose=numbers(b,e);
  return {mole,goose,both:mole.filter(x=>goose.includes(x))};
}
export type MoleGooseModel="s7TrailMarks"|"s7SameRound";
const fields:Activity["fields"]=[["Mole start",0,12,1],["Mole step",1,9,1],["Goose start",0,12,1],["Goose step",1,9,1],["Round",1,24,1]];
export const moleGooseLabs:Record<MoleGooseModel,Activity>={
  s7TrailMarks:{title:"Follow two trails",
    fields:[...fields,["Link common marks",0,1,1]],
    guide:["Each start is a mark in round 1. Predict the next two marks on each trail before extending them.",
      "Link common marks. A link needs a visit by both animals, possibly in different rounds. Change just one starting point and repeat.",
      "Why does an empty display of links not prove there will never be one? Find a reason using odd and even numbers or equal jumps."],
    result:v=>{
      const {common,repeat}=trailCheck(v);
      return common===null?"No shared mark":"First shared mark "+common+" · next "+(common+repeat)+" · gap "+repeat;
    }},
  s7SameRound:{title:"Compare in the same round",
    fields:[...fields,["Show the gap",0,1,1]],
    guide:["The animals move once each between rounds. Compare only the pair of marks from the same round.",
      "Track the distance between the animals before and after they change order. Try two equal steps and different starting marks.",
      "When will the faster animal jump past the other one without finishing a round together? Explain using the size of the closing step."],
    result:v=>{
      const {sync,always}=trailCheck(v);
      return always?"Together every round":sync===null?"No same-round meeting":"Together in round "+sync+" · mark "+(v[0]+v[1]*(sync-1));
    }}
};
export const isMoleGooseModel=(m:string):m is MoleGooseModel=>Object.hasOwn(moleGooseLabs,m);
