import type {Activity} from "./public-activities";
import {frac} from "./public-lines-tools";
import type {Limit} from "./public-number-tools";
import {polyText,polyValue} from "./public-am-polynomial-roots-tools";

export type AmKnownFactorsModel="amFactorInput"|"amFactorShift"|"amFactorSlope"|"amFactorFraction"|"amPairKnown";
const field=(name:string,size=16):Limit=>[name,-size,size,1];
const coeffs=[field("Cubic coefficient"),field("Quadratic coefficient"),field("Linear coefficient")];
const known=[field("First known term"),field("Second known term"),field("Third known term")];
const power:Limit=["Power with k",0,3,1],trial:Limit=["Try k",-16,16,0.25],stage:Limit=["View",0,2,1];
const root=field("Required root",4);

// For r = −n/m, m³ P(r) is an integer for every integer-coefficient cubic.
export function scaledInput(row:number[],m:number,n:number){
  const terms=row.map((v,i)=>v*m**i);
  const numerator=polyValue(terms,-n),denominator=m**(row.length-1);
  return {factor:polyText([m,n]),root:frac(-n,m),numerator,denominator,
    exact:frac(numerator,denominator),terms:terms.map((t,i)=>t*(-n)**(row.length-1-i))};
}
export function testKnownInput(values:number[]){
  const [m,n]=values.slice(4),coeff=values.slice(0,4);
  const data=scaledInput(coeff,m,n),factor=data.numerator===0;
  const report="Root of the bracket "+data.root+". P("+data.root+") = "+data.exact+". "+(factor?"Factor confirmed.":"Factor rejected.");
  return {...data,m,n,coeff,report};
}

function symbolic(coeff:number[],letters:Record<number,string>){
  let text="";
  coeff.forEach((v,i)=>{
    const letter=letters[i],deg=coeff.length-1-i;
    if(!letter&&!v)return;
    const variable=deg>1?"x^{"+deg+"}":deg?"x":"";
    const sign=!letter&&v<0?"-":text?"+":"";
    text+=sign+(letter||(deg&&Math.abs(v)===1?"":Math.abs(v)))+variable;
  });
  return text;
}

export function missingCoefficient(model:AmKnownFactorsModel,values:number[]){
  const shift=model==="amFactorShift",fraction=model==="amFactorFraction";
  const power=shift?0:values[3],slot=3-power;
  const m=fraction?values[4]:1,n=fraction?values[5]:-values[shift?3:4];
  const k=values.at(-2)!,coeff=values.slice(0,3);
  coeff.splice(slot,0,0);
  const data=scaledInput(coeff,m,n),{numerator,denominator}=data;
  const weight=(-n)**power*m**slot;
  const trial=weight*k+numerator,trialHeight=frac(4*trial,4*denominator);
  const answer=weight?frac(-numerator,weight):numerator?"No real k":"Every real k";
  const solution=weight?-numerator/weight:null;
  const at=(u:number)=>(weight*u+numerator)/denominator;
  const equation=polyText([weight,numerator]).replace("x","k")+"=0";
  const report="Root "+data.root+". "+(solution===null?answer:"k = "+answer)+". P("+data.root+") at k = "+k+" is "+trialHeight+".";
  return {...data,m,n,power,slot,k,weight,at,answer,solution,trial,coeff,equation,report,
    input:symbolic(coeff,{[slot]:"k"}),trialHeight};
}

export function factorPair(values:number[]){
  const [a,b,r,s,trial]=values,same=r===s;
  const known=(x:number)=>polyValue([a,b,0,0],x);
  const qFor=(x:number,p:number)=>-known(x)-x*p;
  const p=same?null:(known(s)-known(r))/(r-s);
  const q=p===null?null:qFor(r,p);
  const factors=[r,s].map(x=>polyText([1,-x]));
  const equations=[r,s].map(x=>"q="+polyText([-x,-known(x)]).replace("x","p"));
  const report=same?"One condition repeated. Infinitely many pairs.":"p = "+p+", q = "+q+".";
  return {r,s,trial,same,p,q,qFor,factors,equations,report,input:symbolic([a,b,0,0],{2:"p",3:"q"})};
}

export const amKnownFactorsLabs:Record<AmKnownFactorsModel,Activity>={
  amFactorInput:{
    title:"Find the zero of the proposed bracket",fields:[...coeffs,field("Constant",30),["Multiplier m",1,4,1],field("Offset n",6),stage],
    guide:["Predict the intercept of the line y = mx + n. This is the input to test in P.",
      "Mark the intercept and evaluate P there. Change the sign of n and repeat.",
      "Why does the linear bracket vanish at the chosen input even when P does not?"],
    result:v=>testKnownInput(v).report
  },
  amFactorShift:{
    title:"Move the constant until the test gives zero",fields:[...coeffs,root,trial,stage],
    guide:["Fix the required root r. Predict how adding 1 to the constant changes P(r).",
      "Change Try k and watch the marked height. Find the intercept. Compare with a different required root.",
      "Why is there always exactly one possible constant for a given root?"],
    result:v=>missingCoefficient("amFactorShift",v).report
  },
  amFactorSlope:{
    title:"Change the power attached to k",fields:[...known,power,root,trial,stage],
    guide:["Predict how much P(r) changes when k increases by one.",
      "Compare kx with kx² at a negative root. Try r = 0 with the unknown on different powers.",
      "When can a known factor leave the coefficient undetermined? When is it impossible?"],
    result:v=>missingCoefficient("amFactorSlope",v).report
  },
  amFactorFraction:{
    title:"Clear a fractional input exactly",fields:[...known,power,["Multiplier m",2,4,1],field("Offset n",5),trial,stage],
    guide:["Set mx + n equal to zero. Predict which power of m will clear the fractions in the cubic.",
      "Reveal the integer equation, then find k. Compare the same root written with a different multiple of the factor.",
      "Why does multiplying P(r) by a non-zero number preserve the zero condition?"],
    result:v=>missingCoefficient("amFactorFraction",v).report
  },
  amPairKnown:{
    title:"Meet two factor conditions",fields:[field("Cubic coefficient",4),field("Quadratic coefficient",12),
      field("First root",4),field("Second root",4),field("Try p",20),stage],
    guide:["Each factor gives a line of possible coefficient pairs. Predict the meaning of the intersection.",
      "Compare the two values of q for your trial p. Solve the pair, then make the second input equal to the first.",
      "Why does repeating one test give less information than requiring a squared factor?"],
    result:v=>factorPair(v).report
  }
};
export const isAmKnownFactorsModel=(key:string):key is AmKnownFactorsModel=>Object.hasOwn(amKnownFactorsLabs,key);
