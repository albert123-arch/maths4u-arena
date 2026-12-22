import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {value} from "./public-fractions-tools";

export type FormulaModel="qfSigns"|"qfBranches"|"qfCurve"|"qfWindow";
export const pretty=(n:number)=>String(Number(n.toFixed(5))).replace("-","−");
export function branches([a,b,c]:number[]){
  const D=b*b-4*a*c;
  if(!a||D<0)return {D,roots:[],lines:[]};
  const nums=D===0?[-b]:[-b+Math.sqrt(D),-b-Math.sqrt(D)];
  const roots=nums.map(t=>t/(2*a));
  const lines=nums.map((n,i)=>Number.isInteger(n)
    ?"= "+value(n*Math.sign(a),2*Math.abs(a)).replace("-","−")
    :"≈ "+pretty(roots[i]));
  return {D,roots,lines};
}
export const admissible=(x:number,limited:number)=>x>=0&&(!limited||x<=1.23);
export function plot(v:number[]){
  const [a,b]=v,{D,roots}=branches(v);
  if(!a)return null;
  const m=-b/(2*a),k=-D/(4*a);
  // Fit to the gap as well as the roots. A near miss must remain visible at phone widths.
  const radius=D===0?2:Math.sqrt(Math.abs(k/a))*1.5;
  const edge=k+a*radius*radius;
  const Y=(y:number)=>182-127*y/Math.max(Math.abs(k),Math.abs(edge));
  return {m,radius,turn:Y(k),end:Y(edge),dots:roots.map(x=>212+169*(x-m)/radius)};
}
const coeffs:Limit[]=[["Coefficient a",-6,6,1],["Coefficient b",-22,22,1],["Constant c",-45,45,1]];
const notQuadratic="The coefficient a must be non-zero to use this formula.";
const summary=(v:number[])=>{
  const {D,roots,lines}=branches(v);
  if(!v[0])return notQuadratic;
  return "D = "+pretty(D)+" · "+(!roots.length?"no real roots":roots.length===1?"repeated root x "+lines[0]:"x "+lines.join(" and x "));
};
export const formulaLabs:Record<FormulaModel,Activity>={
  qfSigns:{
    title:"Subtract a signed product",fields:[...coeffs,["Show products",0,1,1]],
    guide:["Start at b². Predict the direction of the move when you subtract 4ac.","Show the products and reverse c. Watch the endpoint move relative to zero.","Why can changing the sign of b alone never change D?"],
    result:v=>!v[0]?notQuadratic:"−b = "+pretty(-v[1])+" · D = "+pretty(branches(v).D)+" · 2a = "+pretty(2*v[0])
  },
  qfBranches:{
    title:"Follow the two signs",fields:[...coeffs,["Show roots",0,1,1]],
    guide:["Use the same denominator for each sign.","Follow both paths, then reveal the quotients. Change the signs of all three coefficients in Edit.","When is the plus branch the smaller solution?"],
    result:summary
  },
  qfCurve:{
    title:"Count the intersections",fields:[...coeffs,["Mark roots",0,1,1]],
    guide:["The view follows the turning point. The solid horizontal line is y = 0.","Raise c until the graph touches the line or misses it. Mark any roots.","Which sign of D corresponds to each case?"],
    result:summary
  },
  qfWindow:{
    title:"Filter the solutions",fields:[...coeffs,["Upper bound 1.23",0,1,1]],
    guide:["The tinted interval includes its endpoints. Compare each unrounded root with the bounds.","Toggle the upper bound. Compare a root that rounds to 1.23 with the exact limit.","Why can rounding before testing the interval change your decision?"],
    result:v=>{
      if(!v[0])return notQuadratic;
      const {roots,lines}=branches(v),accepted=lines.filter((_,i)=>admissible(roots[i],v[3]));
      return accepted.length?"Accepted · x "+accepted.join(" and x "):"No real root in the interval.";
    }
  }
};
export const isFormulaModel=(m:string):m is FormulaModel=>Object.hasOwn(formulaLabs,m);
