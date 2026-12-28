import type {Activity} from "./public-activities";
import {polyTerms} from "./public-p3-polynomial-division-tools";

export type P3LogarithmLawsModel="p3IndexLog"|"p3FractionLog"|"p3LogPair"|"p3LogPower"|"p3LogDomain";
const bases=[2,3,5,10,-2,-3];
const restrictions=[[1,-1,1,2],[1,2,-1,3],[2,-2,1,-3],[-1,2,-1,-2],[1,-1,-1,1],[1,1,1,1]];
const powerOf=(a:number,k:number)=>k<0?"1/"+a**(-k):String(a**k);
const fraction=(n:number,d:number)=>n%d===0?String(n/d):n+"/"+d;
const tex=(s:string)=>s.includes("/")?"\\frac{"+s.replace("/","}{")+"}":s;
const log=(b:string,y:string)=>"\\log_{"+tex(b)+"}\\left("+tex(y)+"\\right)";

export function logarithmLawsTrial(model:P3LogarithmLawsModel,values:number[]){
  const index=model==="p3IndexLog",fractional=model==="p3FractionLog",pair=model==="p3LogPair",
    power=model==="p3LogPower",domain=model==="p3LogDomain";
  const [probe,k,c,op]=values,view=values.at(-1)!,subtract=pair?op===1:domain&&c===1;
  const a=index?bases[k]:domain?2:k,root=Math.abs(a),d=fractional?c:1;
  const number=(u:number)=>powerOf(root,a<0?-u:u);
  const base=number(d),input=number(probe),exponent=fraction(probe,d);
  const end=domain?0:pair?probe+(subtract?-c:c):power?probe*c:probe;
  const result=number(end),operator=subtract?"-":"+";
  const [m,b,p,q]=restrictions[domain?k:0],left=polyTerms([m,b]),right=polyTerms([p,q]);
  const check=(x:number)=>{
    const u=m*x+b,v=p*x+q;
    return {u,v,valid:u>0&&v>0,combined:u*v>0};
  };
  const point=check(probe);
  const bounds=[...new Set([-b/m,-q/p])].sort((a,b)=>a-b);
  const ticks=[-5,...bounds,5];
  const intervals=ticks.slice(1).map((hi,i)=>({lo:ticks[i],hi,...check((ticks[i]+hi)/2)}));
  const answer=intervals.filter(row=>row.valid).map(row=>row.lo===-5?"x < "+row.hi:row.hi===5?"x > "+row.lo:
    row.lo+" < x < "+row.hi).join(" or ")||"no real x";
  const title=index?"Read the exponent":fractional?"Use a root as one step":pair?"Combine two logarithms":power?"Scale an exponent":"Keep both original conditions";
  const caption=domain?"Test x = "+probe:pair||power?"First exponent = "+probe:"Exponent = "+exponent;
  const expression=domain?log(base,left)+operator+log(base,right):pair?log(base,input)+operator+log(base,number(c)):
    power?log(base,"("+tex(input)+")^{"+c+"}"):log(base,input);
  const formula=domain?left+">0,\\quad "+right+">0":pair||power?log(base,result)+"="+end:
    "\\left("+tex(base)+"\\right)^{"+tex(exponent)+"}="+tex(input);
  const report=domain?"At x = "+probe+", arguments "+point.u+" and "+point.v+". "+(point.valid?"Both positive.":point.combined?"False extra input.":"Excluded.")+" Domain · "+answer+".":
    pair||power?"Combined argument "+result+". Logarithm "+end+".":
    "Base "+base+". Argument "+input+". Exponent "+exponent+".";
  const hint=domain?"Both original arguments must be positive. If both are negative, their product or quotient is positive but the original expression has no real value.":
    pair?"The two logarithms use the same base. Multiplying the arguments adds the exponents. Dividing subtracts the second exponent.":
    power?"Raising a positive argument to a power multiplies its logarithm by that power. A negative factor reverses its direction.":
    fractional?"Take the indicated root of the base first. A negative numerator gives the reciprocal of the corresponding positive power.":
    "A logarithm asks which exponent produces the argument. If the base lies between zero and one, increasing the exponent makes the argument smaller.";
  return {index,fractional,pair,power,domain,probe,k,c,view,subtract,base,input,exponent,end,result,d,number,
    left,right,check,point,bounds,intervals,answer,title,caption,expression,formula,report,hint};
}

function lab(model:P3LogarithmLawsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>logarithmLawsTrial(model,v).report};
}
export const p3LogarithmLawsLabs:Record<P3LogarithmLawsModel,Activity>={
  p3IndexLog:lab("p3IndexLog","Convert indices to logarithms",[["Exponent",-3,3,1],["Base index",0,5,1]],[
    "Read the power that gives one.","Compare opposite exponents.","Try a base between zero and one."
  ]),
  p3FractionLog:lab("p3FractionLog","Read a fractional index",[["Numerator",-5,5,1],["Root",2,4,1],["Denominator",2,3,1]],[
    "Use one root step.","Count several equal steps.","Move left of zero to take a reciprocal."
  ]),
  p3LogPair:lab("p3LogPair","Join two signed steps",[["First index",-3,3,1],["Base",2,4,1],["Second index",-3,3,1],["Subtract",0,1,1]],[
    "Follow both steps along the exponent scale.","Change the second exponent to a negative value.","Switch to a quotient and compare endpoints."
  ]),
  p3LogPower:lab("p3LogPower","Scale a logarithm",[["Index",-3,3,1],["Base",2,4,1],["Power",-3,3,1]],[
    "Set the power to one.","Try a zero and a negative power.","Compare the exponent with the logarithm of the new argument."
  ]),
  p3LogDomain:lab("p3LogDomain","Intersect before combining",[["Input",-5,5,1],["Example",0,5,1],["Subtract",0,1,1]],[
    "Check the sign of each argument.","Look for extra inputs after combining.","Use only the overlap of the two original conditions."
  ])
};
export const isP3LogarithmLawsModel=(key:string):key is P3LogarithmLawsModel=>Object.hasOwn(p3LogarithmLawsLabs,key);
