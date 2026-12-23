import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";
import {linear} from "./public-equations-tools";
import {unitTerm} from "./public-simplifying-tools";
import {offset} from "./public-rearrangement-tools";

export type FunctionNotationModel="fnMap"|"fnWindow"|"fnChain"|"fnMirror";
export const powers=[1,2,3,-1];
type Input=[number,number];
export function imageOf(a:number,b:number,c:number,index:number,[n,d]:Input):Input{
  const z=n+b*d,p=powers[index];
  if(!d||p<0&&!z)return [0,0];
  return p<0?[(a*d+c*z)*Math.sign(z),Math.abs(z)]:[a*z**p+c*d**p,d**p];
}
export const display=([n,d]:Input)=>d?value(n,d):"outside domain";
export function ruleLabel(a:number,b:number,c:number,i:number){
  const x=b?"("+linear(1,b)+")":"x";
  if(i===3)return a+" / "+x+offset(c);
  return a?unitTerm(a,x+["","²","³"][i])+offset(c):String(c);
}
export function chain([a,b,c,d,i,x,swap]:number[]){
  const f=(t:Input)=>imageOf(a,0,b,0,t),g=(t:Input)=>imageOf(c,0,d,i,t);
  const input:Input=[x,1],middle=(swap?g:f)(input),last=(swap?f:g)(middle);
  return {steps:[input,middle,last].map(display),labels:swap?["g","f"]:["f","g"],
    rules:[ruleLabel(a,0,b,0),ruleLabel(c,0,d,i)]};
}
export function windowImage([h,k,a,b]:number[]){
  const l=Math.min(a,b),r=Math.max(a,b),f=(x:number)=>(x-h)**2+k;
  const near=Math.min(r,Math.max(l,h)),far=Math.abs(l-h)>Math.abs(r-h)?l:r;
  return {l,r,f,near,far,min:f(near),max:f(far)};
}
const result=([a,b,c,i,n,d]:number[])=>display(imageOf(a,b,c,i,[n,d]));
export const functionNotationLabs:Record<FunctionNotationModel,Activity>={
  fnMap:{title:"Trace a signed input",fields:[["Multiplier",-12,12,1],["Shift inside",-12,12,1],["Shift outside",-20,20,1],["Rule type",0,3,1],["Input numerator",-20,20,1],["Input denominator",1,12,1]],
    guide:["Predict the image of x and of −x.","Compare the two routes. Switch the power and move the shift inside the bracket.","Which inputs give a zero denominator for the reciprocal rule?"],
    result:v=>"Image · "+result(v)},
  fnWindow:{title:"Image of a closed interval",fields:[["Vertex x",-6,6,1],["Vertex y",-6,6,1],["One end",-9,9,1],["Other end",-9,9,1]],
    guide:["Estimate the range of the highlighted arc.","Slide one endpoint across the lowest point. Try an interval entirely to the left of the vertex.","When do two inputs have the same image?"],
    result:v=>{const w=windowImage(v);return "Range "+w.min+" ≤ y ≤ "+w.max;}},
  fnChain:{title:"Trace the inner function",fields:[["f multiplier",-10,10,1],["f offset",-20,20,1],["g multiplier",-20,20,1],["g offset",-20,20,1],["g type",0,3,1],["Start",-16,16,1],["Reverse order",0,1,1]],
    guide:["Read gf(x) from the inside out.","Keep the input fixed and reverse the order. Watch the middle value enter the next rule. Try the reciprocal when the middle value is zero.","Can the two orders agree for one input but differ for all others?"],
    result:v=>chain(v).steps.join(" → ")},
  fnMirror:{title:"Exchange input and image",fields:[["Multiplier",-5,5,1],["Offset",-12,12,1],["Input",-6,6,1],["Square",0,1,1],["Branch",0,2,1],["Swap axes",0,1,1]],
    guide:["Follow a point and its reflection in y = x.","Change a line into a parabola. Compare the full graph with a single branch. Branch 1 allows non-negative x and branch 2 allows non-positive x.","Does every output have exactly one permitted input? What happens for a zero multiplier?"],
    result:([a,b,x,sq,side,swap])=>{
      if(side===1&&x<0||side===2&&x>0)return "Input outside selected branch";
      const y=a*(sq?x*x:x)+b;
      return (swap?y+" → "+x:x+" → "+y)+(a&&(!sq||side)?" · one-to-one":" · no inverse function");
    }}
};
export const isFunctionNotationModel=(m:string):m is FunctionNotationModel=>Object.hasOwn(functionNotationLabs,m);
