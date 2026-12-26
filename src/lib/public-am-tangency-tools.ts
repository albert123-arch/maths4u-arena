import type {Activity} from "./public-activities";
import {discriminantData} from "./public-am-discriminant-tools";
import {label,polyText} from "./public-completing-tools";
import type {Limit} from "./public-number-tools";

export type AmTangencyModel="amMeet"|"amParallel"|"amPivot";
const shape:Limit[]=[["Open downwards",0,1,1],["Curve b",-4,4,1],["Curve c",-8,8,1],["Gradient m",-6,6,1]];
const gap:Limit=["Difference view",0,1,1];

export function tangencyData(model:AmTangencyModel,values:number[]){
  const [negative,b,c,m,t,u]=values;
  const difference=!!values.at(-1);
  const a=(negative?-1:1)*(model==="amMeet"?u:1);
  const pivot=model==="amPivot"?{x:t,y:u}:null;
  const k=pivot?pivot.y-m*pivot.x:t;
  const f=(x:number)=>(a*x+b)*x+c,line=(x:number)=>m*x+k;
  const B=b-m,C=c-k;
  const delta=discriminantData("amDiscriminant",[a,B,C]).current;
  const {roots}=delta;
  const D=B*B-4*a*C;
  const h=-B/(2*a);
  const threshold=c-B*B/(4*a);
  const onCurve=roots.map(x=>({x,y:line(x)}));
  const width=Math.ceil(Math.max(2,Math.abs(h),Math.abs(b/(2*a)),Math.abs(pivot?.x??0),...roots.map(Math.abs))+0.8);
  const visible=difference?[C,delta.f(h)]:[c,k,f(-b/(2*a)),f(h),line(h),pivot?.y??0,...onCurve.map(p=>p.y)];
  const height=Math.ceil(Math.max(1,...visible.map(Math.abs))*1.17);
  const exact=roots.every(x=>Math.round(x*1000)/1000===x);
  const description=D===0?"Tangent at ("+label(h)+", "+label(line(h))+").":D<0?"No intersection.":
    "Two intersections. x "+(exact?"= ":"≈ ")+roots.map(label).join(" and ")+".";
  const report="D = "+D+". "+description+(model==="amParallel"?" Tangent when k = "+threshold+".":"");
  return {a,b,c,m,k,B,C,D,f,line,delta,roots,onCurve,h,pivot,difference,threshold,width,height,report,
    curveText:polyText([a,b,c]),lineText:polyText([0,m,k])};
}

export const amTangencyLabs:Record<AmTangencyModel,Activity>={
  amMeet:{
    title:"Two graphs or one difference",
    fields:[...shape,["Line intercept k",-12,12,1],["Curve stretch",1,3,1],gap],
    guide:["Predict whether the graphs cross twice, touch or miss. Identify the terms of curve minus line.",
      "Show the difference. Compare the horizontal positions of the dots with the original intersections. Reverse the gradient and repeat.",
      "Why do the heights change when you subtract the line, while the intersection inputs stay fixed?"],
    result:v=>tangencyData("amMeet",v).report
  },
  amParallel:{
    title:"Slide a parallel line",
    fields:[...shape,["Line intercept k",-33,33,0.25],gap],
    guide:["Keep the gradient fixed. Predict the intercept at which two intersections merge.",
      "Move to tangency, then move the line one unit either side of that position. Reverse the opening of the parabola and repeat.",
      "When does raising the line create two crossings? Explain using the sign of the leading coefficient."],
    result:v=>tangencyData("amParallel",v).report
  },
  amPivot:{
    title:"Turn a line about a fixed point",
    fields:[...shape,["Pivot x",-3,3,1],["Pivot y",-8,8,1],gap],
    guide:["The square is the pivot. Predict whether more than one line through this point can be a tangent.",
      "Change the gradient. Watch the intercept adjust so that the line still passes through the square. Try the difference view.",
      "Compare a pivot on the curve with one above it and one below it. Where are two different tangents possible?"],
    result:v=>tangencyData("amPivot",v).report
  }
};
export const isAmTangencyModel=(key:string):key is AmTangencyModel=>Object.hasOwn(amTangencyLabs,key);
