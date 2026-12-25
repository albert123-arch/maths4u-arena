import type {Activity} from "./public-activities";

export function functionMap9([x,p,a,b,h,order]:number[]){
  const forward=(u:number,swap=order)=>swap?(a*u+b)**p:a*u**p+b;
  const t=order?h:(h-b)/a;
  const roots=p===1?[t]:p===3?[Math.cbrt(t)]:t<0?[]:t===0?[0]:[-Math.sqrt(t),Math.sqrt(t)];
  const inputs=roots.map(r=>order?(r-b)/a:r).sort((u,v)=>u-v);
  const sample=[-2,-1,0,1,2].map(i=>({i,y:forward(i)}));
  const outputs=Array.from(new Set(sample.map(r=>r.y)));
  const labels=inputs.map(v=>Number(v.toFixed(4)));
  const report=x+" maps to "+forward(x)+" · inputs for "+h+" · "+(inputs.length?labels.join(" or "):"none");
  const symbol=(k:number)=>k===1?"":k===-1?"−":String(k);
  const shift=(b===0?"":b>0?" + "+b:" − "+(-b));
  const exponent=["","","²","³"][p];
  const formula=order?"("+symbol(a)+"x"+shift+")"+exponent:symbol(a)+"x"+exponent+shift;
  return {forward,formula,sample,outputs,inputs,report};
}
export type Inputs9Model="s9FunctionMap";
export const inputs9Labs:Record<Inputs9Model,Activity>={
  s9FunctionMap:{
    title:"One rule, four representations",
    fields:[["Input x",-5,5,.5],["Power",1,3,1],["Multiplier",1,5,1],["Shift",-30,30,1],["Target output",-125,150,1],["Power last",0,1,1],["Machine, mapping, graph or comparison",1,4,1],["Reveal inputs",0,1,1]],
    guide:["Read the equation. Swap the order of operations and compare the same input through both machines.",
      "The mapping shows five sample inputs. Follow all arrows into a shared output. On the graph follow the horizontal target across the real curve.",
      "The graph window shows x from −5 to 5. A solution can lie outside the window. Reveal all real inputs to at most four decimal places and check by substitution."],
    result:v=>functionMap9(v).report
  }
};
export const isInputs9Model=(m:string):m is Inputs9Model=>Object.hasOwn(inputs9Labs,m);
