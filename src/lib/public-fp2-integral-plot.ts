import {valuesTable,type ProofTrial} from "./public-fp1-proof";
import {display,type Point} from "./public-fp1-rational";

export type IntegralPlot={
  kind:"integralPlot";variable:string;lo:number;hi:number;a:number;b:number;
  curve:Point[];slice:Point[];value:number;
};
type Study={
  title:string;formula:string;guide:string;hint:string;bridge:string;
  variable?:string;a:number;b:number;lo?:number;hi?:number;
  f:(x:number)=>number;F:(x:number)=>number;
};
function sample(f:Study["f"],lo:number,hi:number){
  return Array.from({length:241},(_,i):Point=>{
    const x=i===240?hi:lo+(hi-lo)*i/240;
    return [x,f(x)];
  });
}
export function integralStudy(d:Study):ProofTrial{
  const {a,b,lo=a,hi=b,f,F}=d;
  if(!(lo<=a&&a<b&&b<=hi))throw new RangeError("Check the limits");
  const value=F(b)-F(a);
  return {title:d.title,formula:d.formula,bridge:d.bridge,hint:d.hint,
    guide:"The shaded interval runs from a to b. "+d.guide,
    caption:"a = "+display(a)+"   b = "+display(b),
    report:"Integral "+display(value)+". Change per unit b "+display(f(b))+".",
    panel:{kind:"integralPlot",variable:d.variable??"x",lo,hi,a,b,value,curve:sample(f,lo,hi),slice:sample(f,a,b)},
    table:valuesTable(d.variable==="u"?"Transformed g and primitive G":"Integrand f and antiderivative F",d.variable==="u"?["Input","g","G"]:["Input","f","F"],[
      ["a",display(f(a)),display(F(a))],["Midpoint",display(f((a+b)/2)),display(F((a+b)/2))],
      ["b",display(f(b)),display(F(b))]])};
}
