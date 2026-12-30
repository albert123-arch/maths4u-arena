import {display,sketch,type Curve} from "./public-fp1-rational";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
import {ratio} from "./public-fp2-hyperbolic";

type Derivative=number|[number,number];
type Expansion={
  title:string;formula:string;at:Curve;derivatives:Derivative[];
  guide:string;hint:string;bridge:string;step?:number;scale?:number;vertical?:number;
};
const errorText=(d:number)=>d===0?"0":d<.0001?d.toExponential(2):display(d);

// Derivatives are listed in order, including zeros. Keep each factorial exact for the table.
export function approximate(i:number,d:Expansion):ProofTrial{
  let factorial=1;
  const terms=d.derivatives.map((v,n)=>{
    const [a,b]=typeof v==="number"?[v,1]:v;
    factorial*=n||1;
    return {derivative:ratio(a,b),coefficient:ratio(a,b*factorial),value:a/(b*factorial)};
  });
  const degree=terms.length-1,count=terms.filter(t=>t.value!==0).length;
  const poly=(x:number)=>terms.reduceRight((y,t)=>y*x+t.value,0);
  const x=i*(d.step??.25),y=d.at(x),p=poly(x);
  if(y===null||!Number.isFinite(y))throw new RangeError("Check the interval around zero");
  const error=errorText(Math.abs(y-p));
  return {title:d.title,formula:d.formula,bridge:d.bridge,hint:d.hint,
    guide:"Solid curve for the function, dashed for the polynomial. "+d.guide,
    caption:"x = "+display(x)+"   P = "+display(p),
    report:"Through power "+degree+". Terms "+count+". Estimate "+display(p)+". Absolute error "+error+".",
    panel:sketch(d.at,{compare:poly,probe:x,knots:[x],xStep:d.scale??.5,yStep:d.vertical??1}),
    table:valuesTable("Derivatives at zero and coefficients",["Power","Derivative","Coefficient"],
      terms.map((t,n)=>[String(n),t.derivative,t.coefficient]))};
}
