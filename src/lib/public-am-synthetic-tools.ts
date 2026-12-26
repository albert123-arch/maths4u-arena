import type {Activity} from "./public-activities";
import {frac} from "./public-lines-tools";
import type {Limit} from "./public-number-tools";
import {polyText,timesFactor} from "./public-am-polynomial-roots-tools";

export type AmSyntheticModel="amMatchProduct"|"amMatchSystem"|"amSyntheticRow"|"amSyntheticScale"|"amFactorOrder";
const field=(name:string,size:number):Limit=>[name,-size,size,1];
const coeffs=[field("Cubic coefficient",9),field("Quadratic coefficient",24),field("Linear coefficient",36),field("Constant",48)];
const multiplier:Limit=["Multiplier m",1,3,1],offset=field("Offset n",5);
const stage:Limit=["Steps",0,4,1],root=field("Root of divisor",4);

export function matchProduct(values:number[]){
  const [m,n,a,c,B,k,view]=values;
  const top=[m*a,m*k,m*c],bottom=[n*a,n*k,n*c],actual=top[1]+bottom[0];
  const coeff=[top[0],actual,top[2]+bottom[1],bottom[2]];
  const b=frac(B-n*a,m),gap=B-actual;
  return {m,n,a,c,B,k,view,top,bottom,coeff,b,gap,actual,divisor:polyText([m,n]),trial:polyText([a,k,c]),
    report:"Target square coefficient "+B+". b = "+b+". Trial gives "+actual+"."};
}

// Compare descending powers in P = (mx+n)(ax²+bx+c) + R.
export function coefficientSystem(values:number[]){
  const [A,B,C,D,m,n,step]=values;
  const scale=m**3,coeff=[A,B,C,D];
  const a=A*m*m,b=(B*scale-n*a)/m,c=(C*scale-n*b)/m;
  const terms=[a,b,c],remainder=D*scale-n*c;
  const known=[0,n*a,n*b,n*c],needed=coeff.map((v,i)=>v*scale-known[i]);
  const show=(v:number)=>frac(v,scale);
  const answers=[a,b,c,remainder].map(show);
  return {m,n,step,scale,coeff,terms,remainder,known,needed,answers,show,input:polyText(coeff),divisor:polyText([m,n]),
    report:"a = "+answers[0]+", b = "+answers[1]+", c = "+answers[2]+". Remainder "+answers[3]+"."};
}

// Multiply by the zero of the divisor. The first three entries give the
// quotient for x − r, so divide these by m for mx + n. R stays unchanged.
export function syntheticRow(model:AmSyntheticModel,values:number[]){
  const scaled=model==="amSyntheticScale";
  const coeff=values.slice(0,4),m=scaled?values[4]:1,n=scaled?values[5]:-values[4];
  const scale=m**3,step=values.at(-1)!;
  const products=[0],row=[coeff[0]*scale];
  for(let i=1;i<=3;i++){
    products[i]=-n*row[i-1]/m;
    row[i]=coeff[i]*scale+products[i];
  }
  const show=(v:number)=>frac(v,scale);
  const terms=row.slice(0,3).map(v=>v/m),R=show(row[3]),root=frac(-n,m);
  const output=terms.map(show);
  return {coeff,m,n,step,scale,products,row,terms,show,R,root,output,scaled,input:polyText(coeff),divisor:polyText([m,n]),
    report:"Use "+root+". Quotient coefficients "+output.join(", ")+". Remainder "+R+"."};
}

export function factorOrder(values:number[]){
  const [m,n,r,s,swap,step]=values;
  const first=swap?s:r,second=swap?r:s;
  const last=[m,n],quad=timesFactor(last,second),other=timesFactor(last,first);
  const coeff=timesFactor(quad,first);
  const name=(x:number)=>polyText([1,-x]);
  return {m,n,r,s,first,second,swap,step,quad,other,coeff,input:polyText(coeff),one:name(first),two:name(second),
    quotient:polyText(quad),linear:polyText(last),
    report:"First root "+first+". Quadratic coefficients "+quad.join(", ")+". Last factor "+polyText(last)+"."};
}

export const amSyntheticLabs:Record<AmSyntheticModel,Activity>={
  amMatchProduct:{
    title:"Match a coefficient in the product grid",
    fields:[multiplier,offset,field("Quotient square a",6),field("Quotient constant c",12),field("Target square B",30),
      field("Trial b",12),["View",0,2,1]],
    guide:["Which two products contribute to the square term? Predict the effect of raising b by one.",
      "Change the trial b and compare its square coefficient with the target. Reveal the equation for the exact b.",
      "Why is the constant c irrelevant here? When might an integer trial miss the target?"],
    result:v=>matchProduct(v).report
  },
  amMatchSystem:{
    title:"Solve a coefficient at a time",fields:[...coeffs,multiplier,offset,stage],
    guide:["Write the quotient as ax² + bx + c. Which power fixes a first?",
      "Reveal the coefficients in order. At each step subtract the contribution from the previous coefficient.",
      "Does the constant match? Try changing only the constant in P and predict which answers change."],
    result:v=>coefficientSystem(v).report
  },
  amSyntheticRow:{
    title:"Multiply by the root and add",fields:[...coeffs,root,stage],
    guide:["Set the divisor equal to zero. Write all four coefficients, including zeros.",
      "Bring down the leading coefficient. Predict each new product and add it to the next column.",
      "Which entry tests the factor? Reverse the sign of the input and compare the two divisions."],
    result:v=>syntheticRow("amSyntheticRow",v).report
  },
  amSyntheticScale:{
    title:"Scale the quotient after synthetic division",fields:[...coeffs,["Multiplier m",2,3,1],offset,stage],
    guide:["Find the root of mx + n. The synthetic row first divides by x minus that root.",
      "Complete the row. Compare its first three entries with the quotient for the original divisor.",
      "Change m while keeping n at zero. Why does the quotient change while the remainder stays fixed?"],
    result:v=>syntheticRow("amSyntheticScale",v).report
  },
  amFactorOrder:{
    title:"Choose which factor to remove first",fields:[multiplier,offset,field("Root r",4),field("Root s",4),["Reverse order",0,1,1],["View",0,2,1]],
    guide:["Two roots are known. Predict the quadratic left when the first factor is removed.",
      "Reveal the quadratic. Swap the order and compare. Then divide out the other factor and inspect the last bracket.",
      "When do the two intermediate quadratics coincide? Can a zero root or a repeated root change the final factor?"],
    result:v=>factorOrder(v).report
  }
};
export const isAmSyntheticModel=(key:string):key is AmSyntheticModel=>Object.hasOwn(amSyntheticLabs,key);
