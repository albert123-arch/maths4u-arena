import type {Activity} from "./public-activities";

export type P2StandardIntegralsModel="p2NetChange";
const read=(v:number)=>Number(v.toFixed(4));

export function netChangeTrial(values:number[]){
  const [probe,initial,plot,view]=values,x=probe/8;
  const f=(u:number)=>Math.PI*Math.cos(Math.PI*u);
  const F=(u:number)=>initial+Math.sin(Math.PI*u);
  const primitive=plot===1,delta=F(x)-initial;
  const label="Change = "+read(delta)+" · F(x) = "+read(F(x));
  const caption="x = "+x+" · F(0) = "+initial;
  const report=caption+". "+label+". Rate = "+read(f(x))+".";
  return {probe,initial,primitive,view,x,f,F,delta,label,caption,report};
}
export const p2StandardIntegralsLabs:Record<P2StandardIntegralsModel,Activity>={
  p2NetChange:{
    title:"Separate net change and final value",
    fields:[["Eighth steps",-8,8,1],["Starting value",0,2,1],["Show primitive",0,1,1],["View",0,2,1]],
    guide:["Measure the change from 0 to one half.","Change the starting value and compare the final heights.","Move to 1. Explain why a zero change can hide movement."],
    result:v=>netChangeTrial(v).report
  }
};
export const isP2StandardIntegralsModel=(key:string):key is P2StandardIntegralsModel=>Object.hasOwn(p2StandardIntegralsLabs,key);
