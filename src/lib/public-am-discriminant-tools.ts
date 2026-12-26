import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {crossings,label,polyText} from "./public-completing-tools";

export type AmDiscModel="amDiscriminant"|"amConstant"|"amRescale";
const coefficients:Limit[]=[["Coefficient a",-4,4,1],["Coefficient b",-14,14,1],["Constant c",-24,24,1]];

function analyse(a:number,b:number,c:number){
  const D=a===0?null:b*b-4*a*c;
  const f=(x:number)=>(a*x+b)*x+c;
  const vertex=D===null?null:{x:-b/(2*a),y:-D/(4*a)};
  const roots=vertex&&D!==null?crossings(vertex.x,D/(4*a*a)):b?[-c/b]:[];
  const description=D===null?b?"Linear equation. One solution.":c?"Non-zero constant. No solution.":"Identity. Every real input is a solution.":
    D>0?"Two distinct real roots.":D<0?"No real roots.":"Two equal real roots. One contact point.";
  const rootText=roots.length?" x "+(roots.every(x=>Math.round(x*1000)/1000===x)?"= ":"≈ ")+roots.map(label).join(" and ")+".":"";
  const report=(D===null?"":("D = "+D+". "))+description+rootText;
  return {a,b,c,D,f,vertex,roots,description,report,expression:polyText([a,b,c])};
}

export function discriminantData(model:AmDiscModel,[first,b,c,factor]:number[]){
  const a=model==="amConstant"?(first?-1:1):first;
  const scale=model==="amRescale"?factor:1;
  const initial=analyse(a,b,c),current=scale===1?initial:analyse(a*scale,b*scale,c*scale);
  const contact=model==="amConstant"?b*b/(4*a):null;
  // Keep the same scales when the multiplier changes so the invariant roots stay still.
  const width=Math.ceil(Math.max(2,Math.abs(initial.vertex?.x??0),...initial.roots.map(Math.abs))+0.75);
  const height=Math.ceil(Math.max(1,Math.abs(initial.vertex?.y??0),Math.abs(initial.c))*(model==="amRescale"?4:1)*1.15);
  const report=current.report+(contact===null?"":" Contact when c = "+contact+".");
  return {initial,current,width,height,contact,report};
}

export const amDiscLabs:Record<AmDiscModel,Activity>={
  amDiscriminant:{
    title:"How many contacts?",
    fields:coefficients,
    guide:["Predict how often the curve meets the x-axis. Compare b² with 4ac.",
      "Reflect the graph in the y-axis. Then change the constant by one unit. Which change can affect the number of roots?",
      "Set a to zero. Why must you check the degree of the equation before using the discriminant?"],
    result:v=>discriminantData("amDiscriminant",v).report
  },
  amConstant:{
    title:"Move through a double root",
    fields:[["Open downwards",0,1,1],["Coefficient b",-8,8,1],["Constant c",-18,18,0.25]],
    guide:["Predict the value of c for which the curve just touches the x-axis.",
      "Move to contact. Raise the curve by one unit, then try one unit below contact. Repeat for a downward curve.",
      "How does the sign of the leading coefficient change the side with two real roots?"],
    result:v=>discriminantData("amConstant",v).report
  },
  amRescale:{
    title:"Same zeros, different curve",
    fields:[...coefficients,["Multiplier",-4,4,1]],
    guide:["Multiply the whole equation by a non-zero number. Predict what happens to its zeros and its discriminant.",
      "Compare the solid graph with the dashed original. Try 2, then −2. Record both discriminants.",
      "Try a zero multiplier. Why is that operation different from all the others?"],
    result:v=>discriminantData("amRescale",v).report
  }
};
export const isAmDiscModel=(key:string):key is AmDiscModel=>Object.hasOwn(amDiscLabs,key);
