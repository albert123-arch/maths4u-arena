import type {Activity} from "./public-activities";
import {logStep,ratio} from "./public-fp2-hyperbolic";
import {display,sketch,valuePairs} from "./public-fp1-rational";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP2HyperbolicAdditionModel="fp2AddSinh"|"fp2AddCosh"|"fp2AddTanh"|"fp2AddDouble"|"fp2AddTriple";
const {sinh:s,cosh:c}=Math;
export function additionTrial(model:FP2HyperbolicAdditionModel,values:number[]):ProofTrial{
  const [i,j]=values,k=j?-1:1,sign=j?"-":"+";
  if(model==="fp2AddSinh"||model==="fp2AddCosh"){
    const sine=model==="fp2AddSinh",a=Math.log(2),{x,z,p,q}=logStep(i);
    const first=sine?s:c,other=sine?c:s;
    const fn=(x:number)=>first(x)*c(a)+k*other(x)*s(a);
    const u=j?p:2*p,v=j?2*q:q,result=ratio(u*u+(sine?-1:1)*v*v,2*u*v);
    const op=sine?"\\sinh":"\\cosh";
    return {title:sine?"Find where the sum vanishes":"Track a translated minimum",
      formula:"y="+op+"(x"+sign+"a),\\quad a=\\ln 2",
      guide:"The dotted curve uses x alone. The solid curve includes the shift. At index zero exp(x) is one. To the right it is two then three, to the left the reciprocals. Check the signed terms below.",
      hint:"Here cosh a = 5/4 and sinh a = 3/4. Multiply each by the appropriate function of x. Changing a to its negative only reverses the second term.",
      bridge:sine?"y=\\tfrac54\\sinh x"+sign+"\\tfrac34\\cosh x":"y=\\tfrac54\\cosh x"+sign+"\\tfrac34\\sinh x",
      panel:sketch(fn,{xStep:.5,probe:x,compare:first,knots:[-k*a]}),
      caption:"exp(x) = "+z+" gives "+result,report:(sine?"sinh":"cosh")+" of the "+(j?"difference":"sum")+" = "+result+".",
      table:valuesTable("Add the two signed terms",["exp(x)","First","Second"],[i-1,i,i+1].map(n=>{
        const {z,p,q}=logStep(n),a=p*p-q*q,b=p*p+q*q;
        return [z,ratio(5*(sine?a:b),8*p*q),ratio(k*3*(sine?b:a),8*p*q)];
      }))};
  }
  if(model==="fp2AddTanh"){
    const t=i/4,fn=(u:number)=>Math.abs(u)>=1?null:(3*u+k)/(3+k*u);
    const result=ratio(3*i+4*k,12+k*i);
    return {title:"A ratio of two sums",formula:"x=\\tanh a,\\quad\\tanh b=\\tfrac13",
      guide:"The horizontal axis is the value of tanh a. Set its numerator over four. The vertical value is tanh of the sum or difference. Open circles mark unattainable endpoints.",
      hint:"Divide the sinh and cosh expansions by cosh a times cosh b. Both signs change together. The denominator remains positive because each tanh has magnitude below one.",
      bridge:"\\tanh(a"+sign+"b)=\\frac{3x"+sign+"1}{3"+sign+"x}",
      panel:sketch(fn,{probe:t,xStep:.25,yStep:.25,holes:[[-1,-1],[1,1]]}),
      caption:"x = "+ratio(i,4)+" gives "+result,report:"Result "+result+". Scaled denominator "+ratio(12+k*i,4)+".",
      table:valuesTable("After multiplying by three",["x","Top","Bottom"],[-1,0,1].map(l=>{
        const t=Math.max(-2,Math.min(2,i))+l;
        return [ratio(t,4),ratio(3*t+4*k,4),ratio(12+k*t,4)];
      }))};
  }
  const double=model==="fp2AddDouble",m=double?2:3,x=i/4,F=j?c:s,fn=(u:number)=>F(m*u);
  const rebuild=(u:number)=>double?(j?2*c(u)**2-1:2*s(u)*c(u)):(j?4*c(u)**3-3*c(u):3*s(u)+4*s(u)**3);
  return {title:double?"Twice the input":"Three times the input",
    formula:"y="+(j?"\\cosh":"\\sinh")+"("+m+"x)",
    guide:"Move in quarter steps. The dotted curve is the original function. The solid curve multiplies the input. Compare the direct value with the expression built from the original input.",
    hint:double?"Set the two arguments equal in the addition formula. For cosh remove the sinh square using the difference of squares.":
      "Use the sum of twice the argument and the original argument. Substitute the double formulas and remove one squared function using the fundamental identity.",
    bridge:double?(j?"y=2\\cosh^2x-1":"y=2\\sinh x\\cosh x"):(j?"y=4\\cosh^3x-3\\cosh x":"y=3\\sinh x+4\\sinh^3x"),
    panel:sketch(fn,{probe:x,compare:F,xStep:.25}),caption:"At x = "+x+" get "+display(fn(x)),
    report:(j?"cosh":"sinh")+" at "+m*x+" gives "+display(fn(x))+". Rebuilt "+display(rebuild(x))+".",
    table:valuePairs("Direct and reconstructed values",[x-.25,x,x+.25],fn,rebuild,"Direct","Rebuilt")};
}
function lab(key:FP2HyperbolicAdditionModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>additionTrial(key,v).report};
}
export const fp2HyperbolicAdditionLabs:Record<FP2HyperbolicAdditionModel,Activity>={
  fp2AddSinh:lab("fp2AddSinh","Add logarithmic arguments",[["index",-2,2,1],["Subtract the fixed argument",0,1,1],["View",0,2,1]],[
    "Choose a logarithm.","Compare a shift with two products.","Find a zero by cancellation."
  ]),
  fp2AddCosh:lab("fp2AddCosh","Locate the shifted minimum",[["index",-2,2,1],["Subtract instead of adding",0,1,1],["View",0,2,1]],[
    "Fix the second argument.","Move towards the minimum.","Check how the second product changes sign."
  ]),
  fp2AddTanh:lab("fp2AddTanh","Watch the denominator",[["numerator",-3,3,1],["Use the difference quotient",0,1,1],["View",0,2,1]],[
    "Set the first tanh value.","Read the denominator.","Find the opposite signed inputs."
  ]),
  fp2AddDouble:lab("fp2AddDouble","Double the argument",[["step",-4,4,1],["Use cosh of twice the argument",0,1,1],["View",0,2,1]],[
    "Start on the basic curve.","Double the argument.","Check the reconstructed value."
  ]),
  fp2AddTriple:lab("fp2AddTriple","Build a triple argument",[["step",-3,3,1],["Use the cosh cubic",0,1,1],["View",0,2,1]],[
    "Follow the triple argument.","Compare the cubic with the direct value.","Use symmetry at a negative input."
  ])
};
export const isFP2HyperbolicAdditionModel=(key:string):key is FP2HyperbolicAdditionModel=>Object.hasOwn(fp2HyperbolicAdditionLabs,key);
