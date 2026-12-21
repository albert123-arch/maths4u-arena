import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {highestFactor} from "./public-equivalent-tools";
import {combine,unitTerm} from "./public-simplifying-tools";

export type FactorisingModel="facNumber"|"facPower"|"facXY"|"facBracket"|"facPairs"|"facSquares";
const exponent=(n:number)=>n===1?"":"⁰¹²³⁴⁵⁶"[n];
export const mono=(p:number,q=0)=>(p?"x"+exponent(p):"")+(q?"y"+exponent(q):"");
const binomial=(a:number,b:number,y="")=>"("+combine([a,b],["x",y])+")";
const product=(a:number,s:string)=>unitTerm(a,s);
export function takeOut(model:"facNumber"|"facPower"|"facXY",[a,b,negative,p=0,q=0]:number[]){
  const g=highestFactor(a,b),s=negative?-b:b;
  const x=model==="facNumber"?0:p,y=model==="facXY"?q:0;
  const left=unitTerm(a,mono(x+1,y)),right=unitTerm(s,mono(x,y+Number(y>0)));
  const factor=unitTerm(g,mono(x,y));
  const bracket=binomial(a/g,s/g,y?"y":"");
  const trial=model==="facNumber"?p:g;
  return {g,left,right,factor,bracket,answer:product(g,mono(x,y)+bracket),trial,
    possible:a%trial===0&&b%trial===0};
}
export function commonBracket([a,b,m,n,minus]:number[]){
  const k=minus?-b:b,g=highestFactor(a,b),left=binomial(1,m),right=binomial(1,n);
  const outer=binomial(a/g,k/g),match=m===n;
  return {left,right,match,outer,formula:unitTerm(a,"x")+left+(minus?" − ":" + ")+product(b,right),
    answer:match?product(g,outer===left?left+"²":left+outer):"Different brackets"};
}
export function grouping([m,n,negY,negB,way]:number[]){
  const u=negY?-m:m,v=negB?-n:n;
  const xy=binomial(1,u,"y"),ab="("+combine([1,v],["a","b"])+")";
  const factors=way?["x",unitTerm(u,"y")]:["a",unitTerm(v,"b")];
  return {formula:combine([1,u,v,u*v],["ax","ay","bx","by"]),factors,part:way?ab:xy,answer:ab+xy};
}
export function splitSquare([k,p,s]:number[]){
  const outside=unitTerm(k,mono(p)),pair=binomial(1,-s)+binomial(1,s);
  return {outside,formula:combine([k,-k*s*s],[mono(p+2),mono(p)]),middle:"(x²−"+s*s+")",answer:outside+pair};
}
const number=(name:string):Limit=>[name,1,60,1],power=(name:string):Limit=>[name,1,3,1];
const sign:Limit=["Subtract",0,1,1];
const terms=[number("First number"),number("Second number"),sign];
export const factorisingLabs:Record<FactorisingModel,Activity>={
  facNumber:{
    title:"Test a common divisor",fields:[...terms,number("Trial divisor")],
    guide:["Which integers divide both numbers?","Try dividing both coefficients by the same number. Look at the remainders. Select the highest common factor and check by multiplying back.","How can both divisions be exact while the bracket still has a common factor?"],
    result:v=>{const r=takeOut("facNumber",v);return (r.possible?"Both divide exactly":"There is a remainder")+" · HCF "+r.g+" · "+r.answer;}
  },
  facPower:{
    title:"Keep the shared copies of x",fields:[...terms,power("Shared power")],
    guide:["How many copies of x occur in every term?","Change the common power. Match the smaller exponent and check which power remains inside. Compare the numerical coefficients separately.","Why is the smaller exponent the largest power that divides both terms?"],
    result:v=>"Fully factorised · "+takeOut("facPower",v).answer
  },
  facXY:{
    title:"Two letters, two decisions",fields:[...terms,power("Shared x"),power("Shared y")],
    guide:["What does each term contribute to the common factor?","Change the shared powers independently. Trace the x and y factors separately before extracting the common number.","How can the term with fewer copies of x have more copies of y?"],
    result:v=>"Fully factorised · "+takeOut("facXY",v).answer
  },
  facBracket:{
    title:"A whole bracket can be a factor",fields:[["Left number",1,9,1],["Right number",1,9,1],["Left shift",-9,9,1],["Right shift",-9,9,1],sign],
    guide:["Are the two brackets identical?","Change one constant, then match the two brackets. Extract the shared bracket and check the remaining numerical factors.","When do you get a repeated bracket?"],
    result:v=>commonBracket(v).answer
  },
  facPairs:{
    title:"Group four terms",fields:[["y multiplier",1,9,1],["b multiplier",1,9,1],["Negative y",0,1,1],["Negative b",0,1,1],["Group by x",0,1,1]],
    guide:["How could you group the terms in two different ways?","Switch the grouping. Trace the common bracket and identify what multiplies it in each pair. Change a sign and check the last term.","Why do both arrangements produce the same two factors?"],
    result:v=>"Product · "+grouping(v).answer
  },
  facSquares:{
    title:"One more factorisation",fields:[["Number",1,9,1],power("Shared x"),["Root",1,9,1]],
    guide:["What remains after removing the common term?","Extract the number and power of x first. Read the square number inside and form two brackets with opposite constants.","Which two middle terms cancel when the brackets are multiplied?"],
    result:v=>"Fully factorised · "+splitSquare(v).answer
  }
};
export const isFactorisingModel=(m:string):m is FactorisingModel=>Object.hasOwn(factorisingLabs,m);
