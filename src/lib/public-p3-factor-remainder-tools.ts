import type {Activity} from "./public-activities";
import {polyTerms} from "./public-p3-polynomial-division-tools";

export type P3FactorRemainderModel="p3RemainderValue"|"p3DivisorRoot"|"p3TestFactor"|"p3MatchConditions"|"p3RootList";
const samples=[[1,-2,-3,6],[2,1,-5,-2],[1,0,-3,2,-1],[2,-3,1],[1,0,-4,3]];
const factors=[[[-2,1],[1,1],[3,1]],[[1,2],[-2,1],[2,1]],[[-1,1],[-1,1],[2,1]],[[-2,1],[-1,1],[1,1],[2,1]],[[-1,2],[1,1],[1,1],[3,1]],[[-2,1]],[[-3,1],[0,1],[3,1]],[[-2,1],[-3,2],[2,1]]];
const pairs:[number[],number,number,number,number][]=[[[1,0,0,0],-1,2,-3,2],[[1,1,0,0],1,-2,2,-4],[[1,0,-2,0,0],-1,1,3,1],[[2,-1,0,0],0,2,-4,3],[[1,0,0,0],-2,3,1,-2]];
const at=(p:number[],x:number)=>p.reduce((sum,c)=>sum*x+c,0);
const fraction=(n:number,d:number)=>{
  const gcd=(a:number,b:number):number=>b?gcd(b,a%b):a;
  const f=gcd(Math.abs(n),d);
  return String(n/f)+(d===f?"":"/"+d/f);
};

export function factorRemainderTrial(model:P3FactorRemainderModel,[probe,k,c,view]:number[]){
  const value=model==="p3RemainderValue",nonmonic=model==="p3DivisorRoot",factor=model==="p3TestFactor",
    match=model==="p3MatchConditions",roots=model==="p3RootList";
  const [base,u,v,w,z]=pairs[match?k:0],a=nonmonic?c:roots?2:1,x=probe/a,label=fraction(probe,a);
  const p=roots?factors[k].reduce((poly,[n,m])=>[...poly,0].map((b,i)=>m*b-(i?n*poly[i-1]:0)),k===5?[c,0,4*c]:[c]):
    match?[...base.slice(0,-2),probe,c]:samples[k].map((b,i,arr)=>b+(i===arr.length-1&&!nonmonic?c:0));
  const lines=match?[u,v].map(r=>{
    const known=at(base,r),target=known+w*r+z,actual=at(p,r);
    return {r,known,target,actual,error:actual-target};
  }):[];
  const exact=lines.filter(item=>item.error===0).length;
  const d=polyTerms([a,-probe]),tex=polyTerms(p);
  let num=0,den=1;
  const rows=p.map((b,i)=>{
    num*=probe;
    if(i)den*=a;
    const product=fraction(num,den);
    num+=b*den;
    return {b,product,total:fraction(num,den)};
  });
  const remainder=rows[rows.length-1].total;
  const hits=roots?factors[k].filter(([n,m])=>n*a===probe*m).length:0;
  const distinct=roots?[...new Set(factors[k].map(([n,m])=>n/m))].sort((a,b)=>a-b):[];
  const title=value?"Evaluate the remainder":nonmonic?"Find the divisor zero":factor?"Move the graph to a factor":
    match?"Fit two remainder conditions":"Count distinct real roots";
  const caption=match?"Trial A = "+probe+" · B = "+c:"Test x = "+label;
  const result=roots?"Multiplicity "+hits+". Distinct roots "+distinct.map(r=>fraction(2*r,2)).join(", ")+".":
    num===0?"Factor confirmed.":"Non-zero remainder.";
  const report=match?"Errors "+lines[0].error+" and "+lines[1].error+". "+exact+" of 2 conditions met.":
    "P("+label+") = "+remainder+". "+result;
  const formula=match?lines.map(l=>polyTerms([l.r,0])+"+B="+(l.target-l.known)).join(",\\quad ").replaceAll("x","A").replace("0+B","B"):
    "P\\left("+label+"\\right)="+remainder;
  const hint=match?"Subtract the known polynomial values. Each condition now gives a linear equation for A and B. Set both errors to zero.":
    roots?"A repeated root still counts once. Remove the confirmed factor by division and solve what remains. Touching the axis can indicate an even multiplicity.":
    factor?"A shift in the constant moves the graph vertically. A linear divisor is a factor exactly when the point at its zero lies on the axis.":
    "Start at the leading coefficient. Multiply the running total by the divisor zero and add the next coefficient. The last total is the remainder.";
  return {value,nonmonic,factor,match,roots,probe,k,c,view,base,p,lines,exact,a,x,label,d,tex,rows,remainder,hits,distinct,
    title,caption,report,formula,hint,point:(r:number)=>at(p,r)};
}
function lab(model:P3FactorRemainderModel,title:string,guide:Activity["guide"]):Activity{
  const match=model==="p3MatchConditions",roots=model==="p3RootList",nonmonic=model==="p3DivisorRoot";
  return {title,fields:[match?["Coefficient A",-5,5,1]:roots?["Twice x",-6,6,1]:["Constant n in ax − n",-4,4,1],["Example",0,roots?factors.length-1:4,1],
    match?["Constant B",-5,5,1]:roots?["Multiplier",1,3,1]:nonmonic?["Coefficient a",2,4,1]:["Vertical shift",-2,2,1],["View",0,2,1]],
    guide,result:v=>factorRemainderTrial(model,v).report};
}
export const p3FactorRemainderLabs:Record<P3FactorRemainderModel,Activity>={
  p3RemainderValue:lab("p3RemainderValue","Evaluate without long division",[
    "Set the divisor to zero.","Use the same input in each row.","Change the constant and compare remainders."
  ]),
  p3DivisorRoot:lab("p3DivisorRoot","Test a fractional input",[
    "Choose the leading coefficient of the divisor.","Keep the divisor zero as an exact fraction.","Check that the final value needs no further scaling."
  ]),
  p3TestFactor:lab("p3TestFactor","Make a divisor a factor",[
    "Select a test input.","Change the constant to move the graph.","Find a zero remainder and check the point on the axis."
  ]),
  p3MatchConditions:lab("p3MatchConditions","Satisfy two conditions",[
    "Test the first equation with a pair of coefficients.","Change A and compensate with B.","Find the pair that clears both errors."
  ]),
  p3RootList:lab("p3RootList","Separate distinct and repeated roots",[
    "Probe crossings and points of contact.","Test the factor at each zero.","Scale the polynomial and compare the distinct roots."
  ])
};
export const isP3FactorRemainderModel=(key:string):key is P3FactorRemainderModel=>Object.hasOwn(p3FactorRemainderLabs,key);
