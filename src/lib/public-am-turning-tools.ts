import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type AmTurningModel="amPair"|"amBounds";
const parameters:Limit[]=[
  ["Vertex x",-4,4,0.5],["Vertex y",-16,16,0.5],["Stretch",1,4,1],["Open downwards",0,1,1]
];

// The sliders use half-units, so evaluating these squares and comparing heights is exact.
export function turningData(model:AmTurningModel,[h,k,factor,negative,shift,radius=2]:number[]){
  const a=negative?-factor:factor;
  const f=(x:number)=>a*(x-h)**2+k;
  const bounded=model==="amBounds";
  const left=bounded?shift-radius:h-shift,right=bounded?shift+radius:h+shift;
  const nearest=Math.max(left,Math.min(h,right));
  const low=Math.min(f(left),f(right),f(nearest)),high=Math.max(f(left),f(right),f(nearest));
  const kind=a>0?"Minimum":"Maximum";
  const report=bounded?"On ["+left+", "+right+"] the minimum is "+low+" and the maximum is "+high+".":
    kind+" "+k+" at x = "+h+". At x = "+left+" and x = "+right+" the height is "+f(left)+".";
  const bracket=h===0?"x²":"(x "+(h<0?"+ ":"− ")+Math.abs(h)+")²";
  const equation="f(x) = "+(negative?"−":"")+(factor===1?"":factor)+bracket+(k===0?"":(k>0?" + ":" − ")+Math.abs(k));
  return {a,h,k,f,left,right,nearest,low,high,kind,equation,report};
}

export const amTurningLabs:Record<AmTurningModel,Activity>={
  amPair:{
    title:"Two points, one height",
    fields:[...parameters,["Distance from vertex",0,2,0.5]],
    guide:["Predict what happens to the two heights when you double the distance from the vertex.",
      "Move the vertex, then turn the curve over. Compare the points at the same distance on opposite sides.",
      "Can either height cross the height of the vertex without changing the direction of the curve?"],
    result:v=>turningData("amPair",v).report
  },
  amBounds:{
    title:"Move a closed interval",
    fields:[...parameters,["Interval centre",-3,3,0.5],["Half-width",0.5,2,0.5]],
    guide:["Only the solid part of the curve is allowed. Which points can give the greatest and least values?",
      "Move the interval or narrow it until it no longer contains the vertex. Check both endpoints.",
      "When can both ends give the same extreme value?"],
    result:v=>turningData("amBounds",v).report
  }
};
export const isAmTurningModel=(key:string):key is AmTurningModel=>Object.hasOwn(amTurningLabs,key);
