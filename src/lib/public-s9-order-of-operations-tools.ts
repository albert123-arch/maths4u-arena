import type {Activity} from "./public-activities";

export type Order9Model="s9PowerBranches";
export function powerBranches9([x,m,k,p]:number[]){
  return [m*x**p+k,(m*x)**p+k,m*(x+k)**p];
}
export const order9Labs:Record<Order9Model,Activity>={
  s9PowerBranches:{
    title:"Which part is raised to the power?",
    fields:[["Input x",-10,10,1],["Multiplier",1,6,1],["Constant",-10,10,1],["Power",2,3,1],["Steps shown",0,3,1]],
    guide:["The three paths use the same numbers. Predict which result will be negative for a negative input.",
      "Reveal one level at a time. Check the base of each power before evaluating it. Compare the last actions.",
      "Switch between square and cube. Try to make just two outputs equal and explain why they agree."],
    result:v=>{const [a,b,c]=powerBranches9(v);return "A "+a+" · B "+b+" · C "+c}
  }
};
export const isOrder9Model=(m:string):m is Order9Model=>Object.hasOwn(order9Labs,m);
