import type {Activity} from "./public-activities";
import {listFrom,valuesTable,type Matrix2,type ProofTrial} from "./public-fp1-proof";
export type FP1InductionMixedModel="fp1ProofTrialFit"|"fp1ProofUpdateMod"|"fp1ProofLowerEntry"|"fp1ProofSecondProduct"|"fp1ProofGapUpdate";
function rounded(v:number){return String(Number(v.toFixed(5)))}
export function mixedTrial(model:FP1InductionMixedModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1ProofTrialFit"){
    const orders=listFrom(1,8);
    let sum=0;
    const actual=orders.map(n=>sum+=n*2**(n-1));
    const claim=orders.map(n=>1+(n-1)*2**n+j*(n-1)*(n-2)*(n-3));
    return {title:"When do the formulas disagree?",formula:"S_n=\\sum_{r=1}^n r2^{r-1}",
      caption:"Index "+i+" · compare partial sums",
      guide:"Circles show direct addition. Squares show the candidate. Change the candidate by adding the product of the differences from one, two and three.",
      hint:"Both rules fit the first three points. Compare the change in the candidate with the next summand. One disagreement is enough to disprove a rule.",
      bridge:j?"(n-1)2^n+1+(n-1)(n-2)(n-3)":"(n-1)2^n+1",
      report:"Sum = "+actual[i-1]+". Claim = "+claim[i-1]+". Excess = "+(claim[i-1]-actual[i-1])+".",
      panel:{kind:"plot",actual,claim,first:1,focus:i},
      table:valuesTable("Trial values",["Index","Sum","Claim"],orders.map((n,h)=>[String(n),String(actual[h]),String(claim[h])]))};
  }
  if(model==="fp1ProofUpdateMod"){
    const terms=[2+j];
    for(let n=0;n<8;n++)terms.push(3*terms[n]+4);
    return {title:"Remainders after an update",formula:"u_0="+terms[0]+",\\quad u_{n+1}=3u_n+4",
      caption:"Index "+i+" · start at "+terms[0],
      guide:"The horizontal axis shows the index. Each marker shows the remainder of the corresponding term on division by eight.",
      hint:"Starting at two gives remainder two again because ten differs from two by eight. Starting at three gives thirteen, with remainder five.",
      bridge:"3(8m+2)+4=8(3m+1)+2",
      report:"Index "+i+". Term = "+terms[i]+". Remainder = "+terms[i]%8+".",
      panel:{kind:"residues",first:0,focus:i,values:terms,divisor:8},
      table:valuesTable("Division by eight",["Index","Term","Remainder"],terms.map((u,k)=>[String(k),String(u),String(u%8)]))};
  }
  if(model==="fp1ProofLowerEntry"){
    const left:Matrix2=[2**i,0,2**i-(-1)**i,(-1)**i],right:Matrix2=[2,0,3,-1];
    const product:Matrix2=[2*left[0],0,2*left[2]+3*left[3],-left[3]],cell=2+j;
    return {title:"A changing diagonal sign",formula:"A^{"+i+"}A",caption:"Power "+i+" to "+(i+1),
      guide:"A has rows (2, 0) and (3, −1). Move from the identity through the first few powers. Compare the lower left entry with the difference of the diagonal entries.",
      hint:"The new lower left entry is twice the old entry plus three times the old lower right entry. The sign on the diagonal flips.",
      bridge:"2(2^k-(-1)^k)+3(-1)^k=2^{k+1}-(-1)^{k+1}",
      report:"New lower row = "+product[2]+", "+product[3]+". Selected entry = "+product[cell]+".",
      panel:{kind:"matrices",left,right,product,cell},
      table:valuesTable("Powers of A",["Power","Lower left","Lower right"],listFrom(0,9).map(n=>[String(n),String(2**n-(-1)**n),String((-1)**n)]))};
  }
  if(model==="fp1ProofSecondProduct"){
    const poly=(n:number)=>(j-1)**2+2*n*(j-1)+n*(n-1);
    return {title:"The polynomial after each step",formula:"f^{(n)}(x)=P_n(x)e^x,\\quad P_0(x)=(x-1)^2",
      caption:"Evaluate the polynomial at x = "+j,
      guide:"The panels show the polynomial factor only. Differentiate the entire function first, then substitute the chosen x into the polynomial.",
      hint:"The product rule keeps the previous polynomial and adds its derivative. At one, the squared and linear terms in x minus one both vanish.",
      bridge:"P_{k+1}=P_k+P'_k",
      report:"Order "+i+". Polynomial = "+poly(i)+". Change = "+(poly(i+1)-poly(i))+". Next = "+poly(i+1)+".",
      panel:{kind:"compare",left:["Current",String(poly(i)),"order "+i],right:["Next",String(poly(i+1)),"order "+(i+1)],match:true,verdict:"Change = "+(poly(i+1)-poly(i))},
      table:valuesTable("Polynomial values",["Order","Value","Change"],listFrom(0,8).map(n=>[String(n),String(poly(n)),String(poly(n+1)-poly(n))]))};
  }
  const u=[j?2.5:4];
  for(let n=0;n<7;n++)u.push(5-6/u[n]);
  const v=u[i-1];
  return {title:"Above or below three?",formula:"a_1="+(j?"\\tfrac52":"4")+",\\quad a_{n+1}=5-\\frac6{a_n}",
    caption:"Index "+i+" · band from 3 to 4",
    guide:"The shaded band is the proposed interval from three to four. Try both starting values. The table gives signed differences rounded to five decimal places.",
    hint:"Subtract three from the next term. For a positive input, the sign agrees with the sign of the current gap from three.",
    bridge:"a_{k+1}-3=\\frac{2(a_k-3)}{a_k}",
    report:"Term ≈ "+rounded(v)+". Gap ≈ "+rounded(v-3)+". Next ≈ "+rounded(5-6/v)+".",
    panel:{kind:"bounds",first:1,focus:i,lower:3,upper:4,values:u},
    table:valuesTable("Terms and gaps",["Index","Term","Term − 3"],u.map((v,h)=>[String(h+1),rounded(v),rounded(v-3)]))};
}
function lab(key:FP1InductionMixedModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>mixedTrial(key,v).report};
}
export const fp1InductionMixedLabs:Record<FP1InductionMixedModel,Activity>={
  fp1ProofTrialFit:lab("fp1ProofTrialFit","Challenge a candidate sum",[["index",1,8,1],["Add a term vanishing at 1, 2 and 3",0,1,1],["View",0,2,1]],[
    "Compare the first three points.","Test the fourth point.","Work out the increment between successive sums."
  ]),
  fp1ProofUpdateMod:lab("fp1ProofUpdateMod","Check an inherited remainder",[["index",0,8,1],["Change the start to three",0,1,1],["View",0,2,1]],[
    "Track the residue of each term.","Inspect the initial term.","Explain why the same update can give two alternating residues."
  ]),
  fp1ProofLowerEntry:lab("fp1ProofLowerEntry","Test a signed matrix power",[["power",0,8,1],["Track the lower right",0,1,1],["View",0,2,1]],[
    "Start at the identity.","Multiply by one more copy.","Use the sign on the diagonal to explain the new lower left entry."
  ]),
  fp1ProofSecondProduct:lab("fp1ProofSecondProduct","Follow a quadratic times an exponential",[["order",0,8,1],["Evaluate at one",0,1,1],["View",0,2,1]],[
    "Inspect the three polynomial coefficients.","Add the derivative of the polynomial.","Evaluate after the derivative step."
  ]),
  fp1ProofGapUpdate:lab("fp1ProofGapUpdate","Decide which way the sequence moves",[["index",1,8,1],["Start at five halves",0,1,1],["View",0,2,1]],[
    "Locate the initial term relative to three.","Check the signs of successive gaps.","Use the fixed point to explain the direction."
  ])
};
export const isFP1InductionMixedModel=(key:string):key is FP1InductionMixedModel=>Object.hasOwn(fp1InductionMixedLabs,key);
