import type {Activity} from "./public-activities";
import {frac} from "./public-lines-tools";
import type {Limit} from "./public-number-tools";
import {polyText,polyValue} from "./public-am-polynomial-roots-tools";

export type AmLongDivisionModel="amDivideLead"|"amDivideRows"|"amDivideScale"|"amDivideRebuild"|"amDivideFactor";
const field=(name:string,size=12):Limit=>[name,-size,size,1];
const coeffs=[field("Cubic coefficient",9),field("Quadratic coefficient",20),field("Linear coefficient",30),field("Constant",40)];
const multiplier:Limit=["Multiplier m",1,3,1],offset=field("Offset n",3);
const step:Limit=["Completed subtractions",0,3,1];
const view:Limit=["View",0,2,1];

export function quotientText(terms:number[],scale:number){
  if(terms.every(n=>n%scale===0))return polyText(terms.map(n=>n/scale));
  let result="";
  terms.forEach((n,i)=>{
    if(!n)return;
    const [a,b]=frac(Math.abs(n),scale).split("/");
    const power=terms.length-i-1,variable=power===2?"x^2":power?"x":"";
    const magnitude=b?"\\frac{"+a+"}{"+b+"}":a==="1"&&power?"":a;
    result+=(n<0?"-":result?"+":"")+magnitude+variable;
  });
  return result||"0";
}

// A common denominator m³ keeps all three divisions exact for a cubic.
export function divideCubic(coeff:number[],m:number,n:number){
  const scale=m**3,initial=coeff.map(v=>v*scale);
  const steps:{term:number;product:number[];after:number[]}[]=[];
  let row=initial;
  for(let i=0;i<3;i++){
    const term=row[i]/m,product=[0,0,0,0];
    product[i]=term*m;
    product[i+1]=term*n;
    const after=row.map((v,j)=>v-product[j]);
    steps.push({term,product,after});
    row=after;
  }
  const show=(v:number)=>frac(v,scale);
  const terms=steps.map(x=>x.term),quotient=terms.map(show),R=show(row[3]);
  const report="Quotient coefficients "+quotient.join(", ")+". Remainder "+R+".";
  return {m,n,initial,scale,show,steps,terms,quotient,R,report,input:polyText(coeff),divisor:polyText([m,n])};
}

export function leadingTrial(values:number[]){
  const [a,b,c,d,m,n,k,view]=values;
  const exact=divideCubic([a,b,c,d],m,n);
  const {initial,scale,show}=exact;
  const chosen=view===1?exact.terms[0]:k*scale;
  const product=[chosen*m,chosen*n,0,0],after=initial.map((v,i)=>v-product[i]);
  const report="First coefficient "+exact.quotient[0]+". Next square coefficient "+show(exact.steps[0].after[1])+".";
  return {...exact,view,product,after,chosen:show(chosen),cancelled:after[0]===0,report};
}

export function divisionRows(model:AmLongDivisionModel,values:number[]){
  const scaled=model==="amDivideScale";
  const m=scaled?values[4]:1,n=values[scaled?5:4],count=values.at(-1)!;
  const data=divideCubic(values.slice(0,4),m,n);
  const visible=data.steps.slice(0,count),partial=data.terms.map((t,i)=>i<count?t:0);
  const pending=visible.at(-1)?.after??data.initial;
  return {...data,count,visible,partial,pending};
}

export function rebuildDivision(values:number[]){
  const [m,n,a,b,c,R,view]=values;
  const linear=[m*a,m*b,m*c,0],constant=[0,n*a,n*b,n*c],remainder=[0,0,0,R];
  const product=linear.map((x,i)=>x+constant[i]),coeff=product.map((x,i)=>x+remainder[i]);
  const input=polyText(coeff),divisor=polyText([m,n]),quotient=polyText([a,b,c]);
  return {m,n,R,view,linear,constant,remainder,product,coeff,input,divisor,quotient,
    report:"Dividend coefficients "+coeff.join(", ")+". Remainder "+R+"."};
}

export function findQuadratic(values:number[]){
  const coeff=values.slice(0,4),r=values[4],view=values[5];
  const data=divideCubic(coeff,1,-r);
  const probes=Array.from({length:9},(_,i)=>({x:i-4,y:polyValue(coeff,i-4)}));
  const height=polyValue(coeff,r),factor=height===0;
  const report="P("+r+") = "+height+". "+(factor?"Exact division. ":"Division leaves a remainder. ")+data.report;
  return {...data,probes,r,view,height,factor,report};
}

export const amLongDivisionLabs:Record<AmLongDivisionModel,Activity>={
  amDivideLead:{
    title:"Cancel the leading power",fields:[...coeffs,multiplier,offset,field("Try coefficient k",9),["View",0,1,1]],
    guide:["Predict k so that subtracting the product of the divisor and kx² cancels the cubic term.",
      "Try a value, inspect the first column, then choose the exact term. Change only the offset in the divisor.",
      "Why does the leading coefficient of the quotient stay fixed when the offset changes?"],
    result:v=>leadingTrial(v).report
  },
  amDivideRows:{
    title:"Follow all three subtractions",fields:[...coeffs,offset,step],
    guide:["Write down the four coefficients of the dividend. Insert zero for any missing power.",
      "Predict the next quotient term. Advance one row at a time and read the new leading coefficient.",
      "When the new square or linear coefficient is zero, what belongs in that quotient position?"],
    result:v=>divisionRows("amDivideRows",v).report
  },
  amDivideScale:{
    title:"Divide by a non-monic linear polynomial",fields:[...coeffs,["Multiplier m",2,3,1],offset,step],
    guide:["Read the leading term of the divisor. Predict the first quotient coefficient as a fraction.",
      "Inspect the exact subtractions. Swap the multiplier between 2 and 3 and keep the offset fixed.",
      "Why must each new leading coefficient be divided by the multiplier? Check the final remainder by substitution."],
    result:v=>divisionRows("amDivideScale",v).report
  },
  amDivideRebuild:{
    title:"Rebuild the dividend",fields:[multiplier,offset,field("Quotient square",6),field("Quotient linear"),field("Quotient constant"),field("Remainder",20),view],
    guide:["Multiply the quadratic quotient by each term of the divisor. Predict which columns can change when R changes.",
      "Combine the products, then restore the remainder. Set the remainder to zero and compare the coefficients.",
      "Which mistakes can you detect by checking only the leading and constant terms? Which could you miss?"],
    result:v=>rebuildDivision(v).report
  },
  amDivideFactor:{
    title:"From a candidate root to a quadratic factor",fields:[...coeffs,field("Candidate r",4),view],
    guide:["Choose an integer r. Estimate the sign of P at that point. Each bar represents one candidate.",
      "Tap a different bar to test its input. Find a zero and inspect the quotient from division by x − r.",
      "When does the quotient give an exact factorisation? Can this small set of inputs rule out all other roots?"],
    result:v=>findQuadratic(v).report
  }
};
export const isAmLongDivisionModel=(key:string):key is AmLongDivisionModel=>Object.hasOwn(amLongDivisionLabs,key);
