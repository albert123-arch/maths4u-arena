import type {Activity} from "./public-activities";
import {add,enlarge,mirror,reflect,showPoint,turn,turnName,type Point} from "./public-simple-plane-transformations-tools";

const start:Point[]=[[2,1],[5,1],[2,3]];
const records:{middle:Point[];end:Point[]}[]=[
  {middle:[[-1,0],[-1,3],[-3,0]],end:[[3,0],[3,3],[5,0]]},
  {middle:[[3,0],[9,0],[3,4]],end:[[-1,3],[5,3],[-1,7]]}
];
export type DescribeMoves9Model="s9Decode"|"s9Rebuild";
export function decode9(m:DescribeMoves9Model,[h,k,n,a,b]:number[]){
  const rigid=m==="s9Decode",record=records[rigid?0:1],centre:Point=[h,k];
  const middle=start.map(p=>rigid?turn(p,centre,n):enlarge(p,centre,n));
  const follow=(p:Point)=>rigid?reflect(p,a,b):add(p,[a,b]);
  const end=middle.map(follow),fromRecord=record.middle.map(follow);
  const matches=(x:Point[],y:Point[])=>x.filter(([a,b],i)=>a===y[i][0]&&b===y[i][1]).length;
  const trial=(rigid?"Rotate "+turnName(n)+" about ":"Enlarge by factor "+n+" from ")+showPoint(centre);
  const next=rigid?"Reflect in "+mirror(a,b):"Translate by "+showPoint([a,b]);
  const score="First "+matches(middle,record.middle)+"/3 · second alone "+matches(fromRecord,record.end)+"/3 · together "+matches(end,record.end)+"/3";
  return {start,record,centre,trial,next,middle,end,fromRecord,score};
}
const centre:Activity["fields"]=[["Centre x",-5,5,1],["Centre y",-5,5,1]];
const check:Activity["fields"]=[["Test first, second or both",1,3,1],["Show trial",0,1,1]];
export const describeMoves9Labs:Record<DescribeMoves9Model,Activity>={
  s9Decode:{
    title:"Decode a turn and a mirror",
    fields:[...centre,["Anticlockwise quarter turns",1,3,1],["Vertical or horizontal mirror",0,1,1],["Mirror coordinate",-5,5,1],...check],
    guide:["Compare the direction of AB in the first two pictures. Set a centre and angle, then test all three vertices.",
      "Test the reflection on the recorded middle image alone. Where are the midpoints of the joins?",
      "Play both steps together. Could a different turn send A to the same point but miss B?"],
    result:v=>decode9("s9Decode",v).score
  },
  s9Rebuild:{
    title:"Restore a scaled drawing",
    fields:[...centre,["Scale factor",1,4,1],["Move right (negative for left)",-6,6,1],["Move up (negative for down)",-6,6,1],...check],
    guide:["Measure corresponding sides in the original and middle frames. Trace the lines through corresponding vertices to locate a centre.",
      "Use the recorded middle frame to find the translation independently of your enlargement.",
      "Test the pair. A match at the end can conceal an incorrect centre and an offsetting translation. Compare the middle too."],
    result:v=>decode9("s9Rebuild",v).score
  }
};
export const isDescribeMoves9Model=(m:string):m is DescribeMoves9Model=>Object.hasOwn(describeMoves9Labs,m);
