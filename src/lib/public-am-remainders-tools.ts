import type {Activity} from "./public-activities";
import {missingCoefficient,scaledInput} from "./public-am-known-factors-tools";
import {polyText,polyValue,timesFactor} from "./public-am-polynomial-roots-tools";
import {frac} from "./public-lines-tools";
import type {Limit} from "./public-number-tools";

export type AmRemaindersModel="amRemainderIdentity"|"amRemainderValue"|"amRemainderFraction"|"amRemainderTarget"|"amRemainderPair";
const field=(name:string,size=16):Limit=>[name,-size,size,1];
const coefficients=[field("Cubic coefficient",10),field("Quadratic coefficient"),field("Linear coefficient"),field("Constant",30)];
const view:Limit=["View",0,2,1];
const divisor=[field("Offset n",5)];
const r=field("Divisor root",4),target=field("Remainder",30);

export function remainderIdentity(values:number[]){
  const [a,b,c,r,R,t,view]=values,quotient=[a,b,c];
  const product=timesFactor(quotient,r),coeff=product.slice();
  coeff[3]+=R;
  const signed=R>0?"+"+R:R<0?String(R):"";
  const factor=polyText([1,-r]),input="("+factor+")("+polyText(quotient)+")"+signed;
  const x=view===0?t:r,base=polyValue(product,x),height=base+R;
  const trialFactor=polyText([1,-t]);
  const report="At x = "+r+", the product is 0. Remainder for "+factor+" is "+R+"."
    +(r===t?"":" Remainder for "+trialFactor+" is "+polyValue(coeff,t)+".");
  return {r,R,x,view,product,coeff,input,factor,trialFactor,base,height,report};
}

export function remainderAt(model:AmRemaindersModel,values:number[]){
  const fractional=model==="amRemainderFraction",m=fractional?values[4]:1,n=fractional?values[5]:-values[4];
  const coeff=values.slice(0,4),d=scaledInput(coeff,m,n);
  const report="P("+d.root+") = "+d.exact+". "+(d.numerator===0?"Exact division.":"Remainder "+d.exact+".");
  return {...d,m,n,coeff,x:-n/m,view:values.at(-1)!,fractional,report};
}

export function remainderTarget(values:number[]){
  const [a,b,c,j,m,n,R,k,view]=values;
  const data=missingCoefficient("amFactorFraction",[a,b,c,j,m,n,k,view]);
  const {weight,numerator,denominator,root}=data;
  const right=denominator*R-numerator;
  const solution=weight?right/weight:null;
  const answer=weight?frac(right,weight):right?"No real k":"Every real k";
  const equation=polyText([weight,numerator]).replace("x","k")+"="+denominator*R;
  const report="P("+root+") must equal "+R+". "+(weight?"k = ":"")+answer+".";
  return {...data,view,R,right,solution,answer,equation,report};
}

// Subtract the known terms. What remains must lie on one line y = px + q.
export function remainderPair(values:number[]){
  const [a,b,r,u,s,v,t,view]=values;
  const known=(x:number)=>polyValue([a,b,0,0],x);
  const left=u-known(r),right=v-known(s);
  const width=s-r,rise=right-left,intercept=s*left-r*right;
  const same=width===0,conflict=same&&rise!==0;
  const line=(x:number)=>same?null:(rise*x+intercept)/width;
  const p=same?null:frac(rise,width),q=same?null:frac(intercept,width);
  const prediction=same?(!conflict&&t===r?String(u):null):frac(known(t)*width+rise*t+intercept,width);
  const prefix=polyText([a,b,0,0]),input=(prefix==="0"?"":prefix+"+")+"px+q";
  const report=conflict?"No polynomial fits both values.":same?"One condition repeated. Infinitely many pairs.":"p = "+p+", q = "+q+".";
  const next=prediction===null?"":" P("+t+") = "+prediction+".";
  return {r,u,s,v,t,view,known,left,right,same,conflict,line,p,q,prediction,input,report:report+next};
}

export const amRemaindersLabs:Record<AmRemaindersModel,Activity>={
  amRemainderIdentity:{
    title:"Separate the product and the remainder",
    fields:[field("Quotient square",4),field("Quotient linear",8),field("Quotient constant",10),r,target,field("Trial input",4),view],
    guide:["The dashed curve is the product of divisor and quotient. Predict the vertical change when R is added.",
      "Compare the curves at a trial input. Move to the divisor root. Change the quotient while keeping R fixed.",
      "Why is the height of the solid curve at the divisor root independent of the quotient?"],
    result:v=>remainderIdentity(v).report
  },
  amRemainderValue:{
    title:"Read a signed remainder on the curve",fields:[...coefficients,r,view],
    guide:["Locate the zero of the divisor. Predict the sign of the polynomial at that input.",
      "Read the height, then use the opposite input. Compare the results with the constant term at zero.",
      "Which height would prove exact division? How does changing the constant affect every remainder?"],
    result:v=>remainderAt("amRemainderValue",v).report
  },
  amRemainderFraction:{
    title:"Use the exact zero of a non-monic divisor",fields:[...coefficients,["Multiplier m",2,4,1],...divisor,view],
    guide:["For mx + n, predict the input as a fraction before estimating the height.",
      "Mark the input and read the remainder. Compare the scaled term values and their sum. Reverse the offset.",
      "After clearing denominators, why must you divide the sum by the scale factor?"],
    result:v=>remainderAt("amRemainderFraction",v).report
  },
  amRemainderTarget:{
    title:"Match a prescribed remainder",
    fields:[field("First known coefficient"),field("Second known coefficient"),field("Third known coefficient"),
      ["Power with k",0,3,1],["Multiplier m",1,4,1],...divisor,target,["Try k",-16,16,0.25],view],
    guide:["Keep the divisor fixed. The horizontal axis shows k. Which height must P reach at the divisor root?",
      "Change the target remainder, then compare with the factor case at zero. Reveal the equation and solve it.",
      "If the test height is constant, when can several values of k work?"],
    result:v=>remainderTarget(v).report
  },
  amRemainderPair:{
    title:"Predict a third remainder from two readings",
    fields:[field("Cubic coefficient",4),field("Quadratic coefficient",10),field("First input",4),field("First remainder",30),
      field("Second input",4),field("Second remainder",30),field("New input",4),view],
    guide:["Subtract the known cubic and quadratic terms from each remainder. Which two coefficients still matter?",
      "Fit the line through the adjusted readings, then predict a third remainder. Move only the new input.",
      "Which terms must you restore? What if the same input is assigned two different remainders?"],
    result:v=>remainderPair(v).report
  }
};
export const isAmRemaindersModel=(key:string):key is AmRemaindersModel=>Object.hasOwn(amRemaindersLabs,key);
