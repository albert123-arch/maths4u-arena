import type {Activity} from "./public-activities";

export function termSteps9([a,p,b,n,mode]:number[]){
  const terms:number[]=[],gaps:number[]=[];
  for(let i=1;i<=n;i++){
    const last=terms[i-2];
    const x=mode===1?i**p+b:mode===2?a+(i-1)*b:i===1?a:mode===3?last+b+2*(i-2):last**p+b;
    if(Math.abs(x)>99999999)break;
    if(i>1)gaps.push(x-last);
    terms.push(x);
  }
  const add=b===0?"":b>0?" + "+b:" − "+(-b);
  const rule=mode===1?"Position"+["","","²","³"][p]+add:mode===2?"Start at "+a+", add "+b:mode===3?"Start at "+a+", first step "+b+", increase step by 2":"Previous term"+["","","²","³"][p]+add;
  return {terms,gaps,rule,report:terms.length<n?"Term "+n+" beyond display limit":"Term "+n+" = "+terms.at(-1)};
}
export function priorTerm9([out,b,p]:number[]){
  const v=out-b;
  const root=p===2?Math.sqrt(Math.abs(v)):Math.cbrt(v);
  const values=p===3||v===0?[root]:v<0?[]:[-root,root];
  const labels=values.map(n=>Number(n.toFixed(4)));
  return {v,values,labels,report:labels.length?"Previous "+labels.join(" or "):"No real previous term"};
}
export type Step9Model="s9TermRoute"|"s9Previous";
export const step9Labs:Record<Step9Model,Activity>={
  s9TermRoute:{
    title:"Feed back or count positions?",
    fields:[["Starting term",-25,50,1],["Power",1,3,1],["Shift or first step",-24,36,1],["Number of terms",1,10,1],["Feedback, position, fixed or growing step",0,3,1],["Show changes",0,1,1]],
    guide:["Select a method. Feedback raises the previous term to a power, then adds the shift. Position uses the term number instead, starting at 1.",
      "Fixed and growing steps ignore the power. In growing mode the amount added increases by two each time.",
      "Advance one place at a time. When a magnitude exceeds 99,999,999 the display stops. Try to build a cycle by changing the first term."],
    result:v=>termSteps9(v).report
  },
  s9Previous:{
    title:"How many possible predecessors?",
    fields:[["Known output",-50,150,1],["Shift after the power",-20,25,1],["Power",2,3,1],["Reveal inputs",0,1,1]],
    guide:["A term is squared or cubed, then the shift is added. Start at the output and undo the shift.",
      "Which real inputs can produce the intermediate result? Compare positive, negative and zero.",
      "Return each possible input to the original rule. Values are shown to at most four decimal places."],
    result:v=>priorTerm9(v).report
  }
};
export const isStep9Model=(m:string):m is Step9Model=>Object.hasOwn(step9Labs,m);
