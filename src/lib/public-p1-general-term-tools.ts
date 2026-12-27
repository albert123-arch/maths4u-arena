import type {Activity} from "./public-activities";
import {binomialRow} from "./public-am-binomial-tools";
import {groupCount} from "./public-am-combinations-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";

export type P1GeneralTermModel="p1OrdinalTerm"|"p1PowerLattice"|"p1ConstantMatch"|"p1LaurentSteps"|"p1ReciprocalDomain";
// Each case is (a x^p + b x^q)^n. The outer power always stays a positive integer.
const positions=[[6,2,0,-1,1],[5,1,1,3,0],[7,1,0,-2,2],[4,3,1,-2,0],[8,1,0,1,1]];
const grids=[[5,1,0,2,3],[6,2,1,1,3],[4,1,3,-2,1],[5,1,2,3,0],[6,1,0,-1,2]];
const balance=[[1,1,-2,-1],[2,2,1,-1],[1,1,-1,-2],[1,2,2,-3],[3,1,-1,-1]];
const powers=[[5,1,2,-2,-1],[6,2,1,1,-2],[4,1,1,-3,-1],[5,2,2,-1,-2],[7,1,1,2,-1],[6,1,3,-1,-1]];
const domains=[[4,1,1,1,-1],[3,1,2,2,-1],[6,1,1,-1,-2],[5,1,1,1,-1],[4,2,1,-1,-1]];
const raised=(p:number)=>p===0?"":p===1?"x":"x"+String(p).split("").map(c=>c==="-"?"⁻":"⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)]).join("");
const term=(a:number,p:number)=>p===0?String(a):(a===1?"":a===-1?"−":String(a))+raised(p);
const exact=(c:number,x:number,p:number)=>p<0?ratioLabel(c,x**(-p)):String(c*x**p);
export function powerTrial(model:P1GeneralTermModel,[step,k,control,view]:number[]){
  const ordinal=model==="p1OrdinalTerm",grid=model==="p1PowerLattice",constant=model==="p1ConstantMatch";
  const signed=model==="p1LaurentSteps",domain=model==="p1ReciprocalDomain";
  const [n,A,P,B,Q]=constant?[step,...balance[k-1]]:(ordinal?positions:grid?grids:signed?powers:domains)[k-1];
  const reverse=(ordinal||grid)&&control===1;
  const [a,p,b,q]=reverse?[B,Q,A,P]:[A,P,control&&(signed||constant)?-B:B,Q];
  const row=binomialRow(n,a,b);
  const list=row.map((coefficient,i)=>({i,coefficient,exponent:p*(n-i)+q*i}));
  const target=ordinal?p*(n-step+1)+q*(step-1):domain?p*(n-control)+q*control:constant?0:step;
  const candidate=target===p*n?0:(target-p*n)/(q-p);
  const r=ordinal?step-1:domain?control:candidate;
  const valid=Number.isInteger(r)&&r>=0&&r<=n;
  const chosen=valid?list[r]:null;
  const coefficient=chosen?.coefficient??0;
  const up=valid?p*(n-r):0,down=valid?q*r:0;
  const reason=!Number.isInteger(r)?"Fractional index":r<0||r>n?"Index outside row":"Valid index";
  const restricted=p<0||q<0,allowed=!domain||!restricted||step!==0;
  const result=domain&&valid&&allowed?exact(coefficient,step,target):"";
  const label="("+term(a,p)+(b<0?" − ":" + ")+term(Math.abs(b),q)+")"+(n===1?"¹":raised(n).slice(1));
  const title=ordinal?"Convert position into index":grid?"Reach a target power":constant?"Balance the powers":
    signed?"Find a signed power":"Keep the original domain";
  const caption=ordinal?"Term "+step+" · r = "+r:constant?"Power n = "+n:domain?"Test x = "+step+" · r = "+r:"Target power "+step;
  const hint=ordinal?"The first term chooses the second entry zero times. Reversing the bracket reverses the order of its expansion.":
    grid?"Read the first exponent and the change at each step. A power between two dots can be missing.":
    constant?"Match the positive contribution with the magnitude of the negative contribution. The difference must be exactly zero at an integer index.":
    signed?"Adding a negative power can make the exponent pass through zero. Test the target index before working out its coefficient.":
    "Every original reciprocal requires a non-zero input. A selected term may simplify to a constant without changing that restriction.";
  const indexText=ratioLabel(target-p*n,q-p);
  const formula=domain&&!allowed?"x\\ne0":
    valid?"T_{"+(r+1)+"}=\\binom{"+n+"}{"+r+"}("+a+")^{"+(n-r)+"}("+b+")^{"+r+"}x^{"+target+"}":
    "r=\\frac{"+(target-p*n)+"}{"+(q-p)+"},\\quad 0\\le r\\le "+n;
  const report=!valid?reason+". r = "+indexText+". No term.":domain&&!allowed?"Excluded input. The original bracket contains a reciprocal.":
    "Term "+(r+1)+". Index "+r+". Exponent "+target+". Choices "+groupCount(n,r)+". Coefficient "+coefficient+"."+
      (domain?" Value "+result+".":"");
  return {step,k,control,view,ordinal,grid,constant,signed,domain,n,a,p,b,q,list,row,target,r,valid,chosen,
    coefficient,up,down,reason,restricted,allowed,result,label,title,caption,hint,indexText,formula,report};
}

function lab(title:string,model:P1GeneralTermModel,field:Activity["fields"][number],cases:number,option:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[field,["Case",1,cases,1],option,["View",0,2,1]],guide,result:v=>powerTrial(model,v).report};
}
export const p1GeneralTermLabs:Record<P1GeneralTermModel,Activity>={
  p1OrdinalTerm:lab("Count positions from one","p1OrdinalTerm",["Term number",1,10,1],positions.length,["Reverse bracket",0,1,1],[
    "Move to the first term and read r.","Choose a later term, then try a position outside the row.","Reverse the entries and locate the same monomial."
  ]),
  p1PowerLattice:lab("Find the admissible indices","p1PowerLattice",["Requested power",0,16,1],grids.length,["Reverse bracket",0,1,1],[
    "Compare the exponents above the dots with the indices along the base.","Try a missing power between two nearby exponents.","Reverse the bracket and compare coefficients."
  ]),
  p1ConstantMatch:lab("Search for a constant term","p1ConstantMatch",["Outer power n",1,10,1],balance.length,["Reverse second sign",0,1,1],[
    "Look for equally tall bars at an integer index.","Change the outer power to move the crossing.","Reverse a sign and check the exponent and coefficient separately."
  ]),
  p1LaurentSteps:lab("Explore positive and negative exponents","p1LaurentSteps",["Requested power",-10,10,1],powers.length,["Reverse second sign",0,1,1],[
    "Track the change in power at every step.","Find a negative power that occurs and one that does not.","Change the sign and check the effect of parity."
  ]),
  p1ReciprocalDomain:lab("Evaluate one selected term","p1ReciprocalDomain",["Input x",-3,3,1],domains.length,["Index r",0,6,1],[
    "Choose an index and read its two exponents.","Use the same term at positive and negative inputs.","Set x to zero and check the original bracket."
  ])
};
export const isP1GeneralTermModel=(key:string):key is P1GeneralTermModel=>Object.hasOwn(p1GeneralTermLabs,key);
