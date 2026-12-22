import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";
import {combine} from "./public-simplifying-tools";

export type CompletingModel="csTiles"|"csMatch"|"csVertex"|"csLevel";
export const polyText=([a,b,c]:number[])=>combine([a,b,c],["x²","x",""]);
const signed=(n:number,d:number)=>n===0?"":(n<0?" − ":" + ")+value(Math.abs(n),d);
export function corrected([a,b,c,x]:number[]){
  if(!a)return null;
  const sign=Math.sign(a),den=Math.abs(a),extra=4*a*c-b*b;
  const bracket="(x"+signed(b*sign,2*den)+")²";
  const completed=(Math.abs(a)===1?(a<0?"−":""):String(a))+bracket+signed(extra*sign,4*den);
  const square=(2*a*x+b)**2*sign,offset=extra*sign;
  return {completed,square,offset,divisor:4*den,total:a*x*x+b*x+c};
}
export function crossings(m:number,d:number){
  if(d<0)return [];
  if(d===0)return [m];
  return [m-Math.sqrt(d),m+Math.sqrt(d)];
}
export const label=(x:number)=>String(Math.round(x*1000)/1000).replace("-","−");
export function meet(m:number,d:number){
  const xs=crossings(m,d);
  if(!xs.length)return "No real roots";
  if(xs.length===1)return "One distinct root · "+label(m);
  return "Two roots · x "+(Number.isInteger(Math.sqrt(d)*2)?"=":"≈")+" "+xs.map(label).join(" and ");
}
export const completingLabs:Record<CompletingModel,Activity>={
  csTiles:{
    title:"Two strips, one corner",fields:[["Shift h",-7,7,0.5],["Side x",9,16,1],["Restore corner",0,1,1]],
    guide:["Predict how much two strips change the original area.","Switch from adding strips to cutting them away. Restore the corner to finish the square.","Why is the correction positive in both cases?"],
    result:([h,x,r])=>"Net area · "+(x*x+2*h*x+r*h*h)+" · complete square "+(x+h)**2+" · missing "+((1-r)*h*h)
  },
  csMatch:{
    title:"Compare the two forms",fields:[["Coefficient a",-4,4,1],["Coefficient b",-16,16,1],["Constant c",-25,25,1],["Test input x",-8,8,1]],
    guide:["Predict the shift by matching the x coefficient.","Move the test input. Compare the signed contributions with the same total. Try a negative leading coefficient.","How does the constant outside the square change when b changes sign?"],
    result:v=>{const t=corrected(v);return t?t.completed+" · both give "+label(t.total):"When a = 0 there is no quadratic term.";}
  },
  csVertex:{
    title:"Slide a horizontal line",fields:[["Centre m",-6,6,1],["Turning height k",-16,16,1],["Opens upwards",0,1,1],["Line height",-20,20,1]],
    guide:["Predict how many times the line will meet the parabola.","Move the horizontal line to the turning point. Then reflect the graph in the horizontal line through the turning point.","How does the direction of opening affect the number of intersections?"],
    result:([m,k,up,y])=>meet(m,(up?1:-1)*(y-k))
  },
  csLevel:{
    title:"Two distances from a centre",fields:[["Centre m",-8,8,0.5],["Square d",-9,36,0.25],["Show solutions",0,1,1]],
    guide:["Solve (x − m)² = d. Predict the distance of each root from m.","Show the solutions and bring d down to zero. Now try a negative value.","Why does the midpoint stay fixed while d changes?"],
    result:([m,d])=>meet(m,d)
  }
};
export const isCompletingModel=(model:string):model is CompletingModel=>Object.hasOwn(completingLabs,model);
