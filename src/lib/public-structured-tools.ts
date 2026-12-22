import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";
import {firstMeeting} from "./public-factor-tools";

export type StructuredModel="drawPairs"|"pulseDelay";
export const conditions=["Two red","Red then blue","Different colours","Same colour","At least one blue","Two blue"];
export function draws([r,b,replace,event]:number[]){
  const n=r+b,labels=Array.from({length:n},(_,i)=>i<r?"R"+(i+1):"B"+(i+1-r));
  const cells=labels.flatMap((_,y)=>labels.map((_,x)=>{
    const first=y<r,second=x<r;
    const possible=!!replace||x!==y;
    const hit=possible&&[first&&second,first&&!second,first!==second,first===second,!first||!second,!first&&!second][event-1];
    return {x,y,possible,hit};
  }));
  return {n,labels,cells,total:cells.filter(c=>c.possible).length,hits:cells.filter(c=>c.hit).length};
}
export function pulses([a,b,delay]:number[]){
  const period=firstMeeting(a,b);
  const times=Array.from({length:period},(_,i)=>i+delay);
  const first=times.find(t=>t%a===0&&(t-delay)%b===0);
  return {first,period};
}
export const structuredLabs:Record<StructuredModel,Activity>={
  drawPairs:{
    title:"Draw twice from one bag",fields:[["Red",1,5,1],["Blue",1,5,1],["Replace",0,1,1],["Event",1,6,1]],
    guide:["Choose the first labelled counter by row and the second by column. A cross means impossible.","Toggle replacement. Keep the event fixed and compare the diagonal cells and the number of possible pairs.","Why are red then blue and blue then red counted separately?"],
    result:v=>{const {total,hits}=draws(v);return hits+" of "+total+" · probability "+value(hits,total);}
  },
  pulseDelay:{
    title:"Can the pulses meet?",fields:[["Period A",2,10,1],["Period B",2,10,1],["B starts at",0,9,1],["Show matches",0,1,1]],
    guide:["A starts at zero. B starts at the marked delay. Read the first 36 seconds including both endpoints.","Change only the delay. Mark common pulses. Compare the first meeting with the interval between meetings.","If there is no match on screen, how can you test whether any meeting is possible?"],
    result:v=>{const {first,period}=pulses(v);return first===undefined?"No meeting · pattern repeats every "+period+" s":"First at "+first+" s · then every "+period+" s";}
  }
};
export const isStructuredModel=(m:string):m is StructuredModel=>Object.hasOwn(structuredLabs,m);
