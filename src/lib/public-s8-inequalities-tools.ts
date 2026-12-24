import type {Activity} from "./public-activities";

export function intervalData([a,b,l,r,x]:number[]){
  const contains=(v:number)=>(l?v>=a:v>a)&&(r?v<=b:v<b);
  const first=Math.ceil(a)+Number(!l&&Number.isInteger(a)),last=Math.floor(b)-Number(!r&&Number.isInteger(b));
  const empty=a>b||(a===b&&(!l||!r));
  const count=Math.max(0,last-first+1);
  const rule=a+(l?" ≤ ":" < ")+"x"+(r?" ≤ ":" < ")+b;
  return {a,b,l,r,x,contains,empty,first,last,count,rule,
    verdict:x+(contains(x)?" belongs":" is outside"),list:Array.from({length:count},(_,i)=>first+i)};
}
export function rayData([edge,greater,include,x]:number[]){
  const sign=greater?(include?"≥":">"):(include?"≤":"<");
  return {edge,greater,include,x,rule:"x "+sign+" "+edge,inside:x===edge?!!include:greater?x>edge:x<edge};
}
export type InequalitySetsModel="s8Range"|"s8Ray"|"s8Both";
const ends:Activity["fields"]=[["Lower bound",-10,10,.25],["Upper bound",-10,10,.25],["Allow lower",0,1,1],["Allow upper",0,1,1],["Test x",-10,10,.25],["Mark integers",0,1,1]];
function read(v:number[]){
  const p=intervalData(v);
  return p.rule+" · "+p.verdict+" · "+p.count+" integer"+(p.count===1?"":"s");
}
export const inequalitySetsLabs:Record<InequalitySetsModel,Activity>={
  s8Ray:{title:"Probe a single boundary",
    fields:[["Boundary",-10,10,.25],["Larger side",0,1,1],["Allow equality",0,1,1],["Test x",-10,10,.25]],
    guide:["The arrow continues beyond the drawing. Test a number on each side, then try the boundary itself.",
      "Switch the ring to a solid point. Which one value changes membership?",
      "Reverse the direction. Does the ray have a least integer, a greatest integer or neither?"],
    result:v=>{const p=rayData(v);return p.rule+" · "+p.x+(p.inside?" belongs":" is outside");}},
  s8Range:{title:"Open and close an interval",fields:ends,
    guide:["A ring excludes an end. A filled point includes it. Move the probe in quarter steps.",
      "Predict the first and last integer before marking them. Try an interval that contains numbers but no integers.",
      "Bring the bounds together. Can a single point satisfy both conditions? Reverse the order and explain the empty result."],result:read},
  s8Both:{title:"Keep the common part",fields:ends,
    guide:["The upper row shows the lower restriction. The next row shows the upper restriction. Decide where both rows allow the same value.",
      "Test a boundary on the third line and toggle equality on just one row. Explain the change.",
      "Set a negative fractional bound. Compare the integer count before and after sliding the bound across a whole number."],result:read}
};
export const isInequalitySetsModel=(m:string):m is InequalitySetsModel=>Object.hasOwn(inequalitySetsLabs,m);
