import type {Activity} from "./public-activities";
import {combine,entry,identity,inverse,multiply,power,productBoard,scale,type Matrix} from "./public-fp1-matrix";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP2EigenPropertiesModel="fp2EigenPropertiesShift"|"fp2EigenPropertiesPower"|"fp2EigenPropertiesInverse"|"fp2EigenPropertiesPolynomial"|"fp2EigenPropertiesCommon";

const A=[[0,-2],[-1,-1]],I=identity(2),ones=[[1],[1]];
function compare(M:Matrix,v:Matrix,factor:number,label:string,title:string,formula:string,guide:string,hint:string):ProofTrial{
  const image=multiply(M,v),expected=scale(factor,v);
  const mismatch=image.findIndex(([x],r)=>Math.abs(x-expected[r][0])>1e-9);
  return {title,formula,bridge:"A=\\begin{pmatrix}0&-2\\\\-1&-1\\end{pmatrix}",guide,hint,
    panel:productBoard(M,v,Math.max(0,mismatch),[label,"v","Image"]),caption:"Predicted scale "+entry(factor),
    report:"Scale "+entry(factor)+(mismatch<0?" verified.":" fails in row "+(mismatch+1)+"."),
    table:valuesTable("Compare each component",["Row","Actual","Predicted"],
      image.map(([x],k)=>[String(k+1),entry(x),entry(expected[k][0])]))};
}
export function propertyTrial(model:FP2EigenPropertiesModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp2EigenPropertiesShift"){
    const k=j+1;
    return compare(combine(scale(k,A),scale(i,I)),ones,-2*k+i,"New matrix","Translate a scale",
      (j?"2":"")+"A+"+i+"I",
      "Increase the diagonal shift. Find the shift that sends the vector of ones to zero. Double A and repeat.",
      "Both rows of A sum to −2. The new row sums are the same as the new scale.");
  }
  if(model==="fp2EigenPropertiesPower"){
    return compare(power(A,i),j?[[-2],[1]]:ones,(j?1:-2)**i,"Power","Track the sign",
      "A^{"+i+"}\\,\\quad \\lambda="+(j?"1":"-2"),
      "Try successive powers on the vector of ones. Change to the vector fixed by A and repeat.",
      "Each multiplication contributes another factor of the original eigenvalue.");
  }
  if(model==="fp2EigenPropertiesInverse"){
    return compare(power(j?A:inverse(A)!,i),ones,(-2)**(j?i:-i),"Power","Reverse the scale",
      "A^{"+(j?i:-i)+"}\\,\\quad \\det A=-2",
      "Compare the effect of equal numbers of forward and inverse steps on the same vector.",
      "One inverse step divides each component by −2. The determinant is non-zero, so the inverse exists.");
  }
  if(model==="fp2EigenPropertiesPolynomial"){
    return compare(combine(combine(power(A,2),scale(i,A)),scale(-2*j,I)),ones,4-2*i-2*j,"p(A)","Find a root of the scale",
      "p(t)=t^2+"+i+"t"+(j?"-2":""),
      "Substitute −2 into the displayed polynomial. Change the coefficient of t until the image vanishes.",
      "The constant term contributes a multiple of I. A zero prediction here makes p(A) singular.");
  }
  const B=[[3,j],[i,3-i]];
  return compare(multiply(A,B),ones,-6,"AB","Can the scales be multiplied?",
    "B=\\begin{pmatrix}3&"+j+"\\\\"+i+"&"+(3-i)+"\\end{pmatrix}",
    "Test the prediction (−2) × 3 for AB. Change the lower row of B, then raise the top right entry by one.",
    "Both rows of B must sum to 3 for this vector to have scale 3 under B. Watch the second entry of the final image.");
}
function lab(key:FP2EigenPropertiesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>propertyTrial(key,v).report};
}
export const fp2EigenPropertiesLabs:Record<FP2EigenPropertiesModel,Activity>={
  fp2EigenPropertiesShift:lab("fp2EigenPropertiesShift","Change the diagonal",[["shift",0,5,1],["Double A",0,1,1],["View",0,2,1]],[
    "Use the vector of ones.","Add the shift to the diagonal.","Compare both entries with the new scale."
  ]),
  fp2EigenPropertiesPower:lab("fp2EigenPropertiesPower","Repeat the transformation",[["exponent",1,6,1],["Use the other vector",0,1,1],["View",0,2,1]],[
    "Try odd and even powers.","Switch the input direction.","Check both coordinates."
  ]),
  fp2EigenPropertiesInverse:lab("fp2EigenPropertiesInverse","Undo repeated applications",[["inverse power",1,4,1],["Use forward powers",0,1,1],["View",0,2,1]],[
    "Apply the inverse repeatedly.","Switch to forward powers.","Compare reciprocal scales."
  ]),
  fp2EigenPropertiesPolynomial:lab("fp2EigenPropertiesPolynomial","Force a zero image",[["coefficient",0,5,1],["Subtract two identities",0,1,1],["View",0,2,1]],[
    "Change one coefficient.","Look for a zero output.","Compare the two constants."
  ]),
  fp2EigenPropertiesCommon:lab("fp2EigenPropertiesCommon","Test a shared direction",[["lower entry",1,4,1],["Break the common direction",0,1,1],["View",0,2,1]],[
    "Follow the row sums of B.","Change the first row of B.","Test the predicted product in both rows."
  ])
};
export const isFP2EigenPropertiesModel=(key:string):key is FP2EigenPropertiesModel=>Object.hasOwn(fp2EigenPropertiesLabs,key);
