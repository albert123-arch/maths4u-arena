import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type AmPolynomialRootsModel="amPowerSlots"|"amPolyCollect"|"amRootPair"|"amRootTriple"|"amFactorProbe";
const row=(name:string,size=9):Limit[]=>["Cubic","Quadratic","Linear","Constant"].map(
  term=>[name+" · "+term,-size,size,1]);
const root=(name:string):Limit=>[name,-4,4,0.5];
const view:Limit=["View",0,2,1];
const scale:Limit[]=[["Scale magnitude",1,4,1],["Reverse sign",0,1,1],view];

// Coefficients are in descending order. Retain every internal zero.
export function polyText(values:number[]){
  let result="";
  values.forEach((n,i)=>{
    if(!n)return;
    const power=values.length-1-i,letter=power===0?"":power===1?"x":"x^{"+power+"}";
    result+=(n<0?"-":result?"+":"")+(letter&&Math.abs(n)===1?"":Math.abs(n))+letter;
  });
  return result||"0";
}
export function polyValue(values:number[],x:number){
  return values.reduce((value,n)=>value*x+n,0);
}
export function timesFactor(values:number[],root:number){
  return [...values,0].map((n,i)=>n-(i?root*values[i-1]:0));
}
export function degreeLabel(row:number[]){
  const first=row.findIndex(n=>n!==0);
  return first<0?"Zero polynomial · degree undefined":"Degree "+(row.length-1-first)+" · leading coefficient "+row[first];
}
export function powerSlots(values:number[]){
  const [a,b,c,d,extra]=values;
  const original=polyText([a,b,c,d]);
  const term=["","2\\sqrt{x}","2/x","2x^4","-2x^3"][extra];
  const input=term?(original==="0"?"":original+(term.startsWith("-")?"":"+"))+term:original;
  const slots=[extra===3?2:0,extra===4?a-2:a,b,c,d];
  const outside=extra===1||extra===2;
  const report=outside?"The added term has exponent "+(extra===1?"1/2":"−1")+". This expression is not a polynomial.":degreeLabel(slots)+".";
  return {input,slots,outside,report};
}
export function collectPolynomials(values:number[]){
  const first=values.slice(0,4),second=values.slice(4,8),subtract=values[8]===1;
  const signed=second.map(n=>subtract?-n:n),total=first.map((n,i)=>n+signed[i]);
  const report="Coefficients "+total.join(", ")+". "+degreeLabel(total)+".";
  return {first,second,subtract,signed,total,report};
}
export function rootProduct(values:number[]){
  const roots=values.slice(0,-3),[m,flip]=values.slice(-3),k=flip?-m:m;
  const distinct=Array.from(new Set(roots)).sort((a,b)=>a-b);
  const terms=roots.map(r=>"("+polyText([1,-r])+")");
  const product=(k===1?"":k===-1?"-":String(k))+terms.join("");
  const pair=timesFactor(timesFactor([k],roots[0]),roots[1]);
  const total=roots.length===2?pair:timesFactor(pair,roots[2]);
  const report="Roots "+distinct.join(", ")+". Coefficients "+total.join(", ")+".";
  return {roots,k,distinct,product,pair,total,report};
}
export function factorProbe(values:number[]){
  const coeff=values.slice(0,4),x=values[4],value=polyValue(coeff,x);
  const parts=coeff.map((n,i)=>n*x**(3-i));
  const factor=polyText([1,-x]);
  const report="f("+x+") = "+value+". "+factor+(value===0?" is a factor.":" is not a factor.");
  return {coeff,x,value,parts,factor,report};
}

export const amPolynomialRootsLabs:Record<AmPolynomialRootsModel,Activity>={
  amPowerSlots:{
    title:"Sort terms by power",fields:[...row("P"),["Extra term",0,4,1]],
    guide:["Predict the degree after like terms have been collected.",
      "Add a fourth power, a square root or a reciprocal. Try subtracting twice the cube when its coefficient is 2.",
      "Which terms fit the columns? Can two cubic terms combine to leave a quadratic?"],
    result:v=>powerSlots(v).report
  },
  amPolyCollect:{
    title:"Add or subtract a whole row",fields:[...row("P"),...row("Q"),["Subtract Q",0,1,1],view],
    guide:["Predict which columns will vanish if you subtract Q from P.",
      "Line up the powers. Switch between addition and subtraction and compare the signed second row. Combine the rows.",
      "How could two cubics give a constant? Which coefficients must match?"],
    result:v=>collectPolynomials(v).report
  },
  amRootPair:{
    title:"Build a quadratic from two roots",fields:[root("First root"),root("Second root"),...scale],
    guide:["Predict the signs inside the two brackets for the chosen roots.",
      "Expand the product. Bring the roots together, then reverse the sign of the entire expression.",
      "What changes at the x-axis when the two factors become identical?"],
    result:v=>rootProduct(v).report
  },
  amRootTriple:{
    title:"Attach a third linear factor",fields:[root("First root"),root("Second root"),root("Third root"),...scale],
    guide:["Predict the constant term before you multiply out.",
      "Build the quadratic first. Expand the cubic and move only the third root. Try setting it to zero.",
      "Which coefficients change? Why does the constant term disappear when a root is zero?"],
    result:v=>rootProduct(v).report
  },
  amFactorProbe:{
    title:"Test one proposed factor",fields:[...row("P",30),["Test input",-5,5,0.5],view],
    guide:["Choose the input that makes the proposed linear factor zero.",
      "Evaluate the four terms separately and add them. Compare opposite inputs and watch the odd powers change sign.",
      "When does the total certify a factor? Does a horizontal touch still give a factor?"],
    result:v=>factorProbe(v).report
  }
};
export const isAmPolynomialRootsModel=(key:string):key is AmPolynomialRootsModel=>Object.hasOwn(amPolynomialRootsLabs,key);
