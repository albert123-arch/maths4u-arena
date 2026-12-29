import type {Activity} from "./public-activities";
import {valuesTable,type Matrix2,type ProofTrial} from "./public-fp1-proof";
export type FP1InductionMatricesModel="fp1ProofShear"|"fp1ProofUnequal"|"fp1ProofRepeated"|"fp1ProofScalar"|"fp1ProofOrder";
function dot(a:Matrix2,b:Matrix2,h:number){
  const r=h-h%2,c=h%2;
  return a[r]*b[c]+a[r+1]*b[c+2];
}
function multiply(a:Matrix2,b:Matrix2):Matrix2{
  return [dot(a,b,0),dot(a,b,1),dot(a,b,2),dot(a,b,3)];
}
function power(a:Matrix2,n:number){
  let p:Matrix2=[1,0,0,1];
  for(let k=0;k<n;k++)p=multiply(p,a);
  return p;
}
export function matrixTrial(model:FP1InductionMatricesModel,values:number[]):ProofTrial{
  const [i,j]=values;
  const shear=model==="fp1ProofShear",mixed=model==="fp1ProofOrder",unequal=model==="fp1ProofUnequal";
  const repeated=model==="fp1ProofRepeated";
  const a:Matrix2=shear?[1,3,0,1]:mixed?[1,1,0,1]:unequal?[2,1,0,1]:repeated?[2,1,0,2]:[1,2,2,4];
  const p=power(a,i),b:Matrix2=mixed?[2,0,0,3]:a;
  const swap=(mixed||unequal)&&j===1,left=swap?b:p,right=swap?p:b;
  const product=multiply(left,right),cell=shear?(j?3:1):repeated?(j?0:1):mixed||unequal?1:(j?2:0);
  const symbol=mixed?"U":shear?"A":unequal?"B":repeated?"C":"D";
  const label=mixed?"H":symbol,powerTex=symbol+"^{"+i+"}",formula=swap?label+powerTex:powerTex+label;
  const title=shear?"A shear with step three":mixed?"Does order matter?":unequal?"Unequal diagonal entries":repeated?"Two equal diagonal entries":"A scalar multiple of the base";
  const guide=shear?"The base matrix has rows (1, 3) and (0, 1). The zeroth power is the identity. Follow the selected entry of the product.":
    mixed?"U has rows (1, 1) and (0, 1). H is diagonal with entries two and three. Compare the products in both orders.":
    unequal?"B has rows (2, 1) and (0, 1). A matrix commutes with its own powers. Compare the two dot products for the same entry.":
    repeated?"C has rows (2, 1) and (0, 2). The off-diagonal term receives two contributions at every new power.":
    "D has rows (1, 2) and (2, 4). Compare every entry of the product with the corresponding entry of D.";
  const hint=shear?"The upper right entry rises by three each step. The diagonal remains one and the lower left remains zero.":
    mixed?"Right multiplication by H scales the second column by three. Left multiplication scales the first row by two.":
    unequal?"The upper right entry is one less than the leading diagonal entry. Both orders give this same result by different calculations.":
    repeated?"The upper right entry of the kth power is k times two to the power k minus one. The next product adds two to the power k to twice the old entry.":
    "The square equals five times the base. Replace the square by that multiple in every induction step.";
  const bridge=shear?"3k+3=3(k+1)":mixed?"(U^kH)_{12}=3k,\\quad(HU^k)_{12}=2k":
    unequal?"2^k+(2^k-1)=2^{k+1}-1":repeated?"2^k+2k\\cdot2^{k-1}=(k+1)2^k":"D^kD=5^{k-1}D^2=5^kD";
  return {title,formula,guide,hint,bridge,
    caption:mixed?"k = "+i+" · "+(swap?"diagonal first":"diagonal last"):"k = "+i+" · new power = "+(i+1),
    report:"Selected entry = "+product[cell]+". Top row = "+product[0]+", "+product[1]+". Bottom row = "+product[2]+", "+product[3]+".",
    panel:{kind:"matrices",left,right,product,cell},
    table:valuesTable("Every product entry",["Entry","Row × column","Value"],product.map((v,h)=>{
      const r=h-h%2,c=h%2;
      return [(r/2+1)+", "+(c+1),left[r]+" × "+right[c]+" + "+left[r+1]+" × "+right[c+2],String(v)];
    }))};
}
function lab(key:FP1InductionMatricesModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>matrixTrial(key,v).report};
}
export const fp1InductionMatricesLabs:Record<FP1InductionMatricesModel,Activity>={
  fp1ProofShear:lab("fp1ProofShear","Build a shear one step at a time",[["power",0,8,1],["Highlight the lower right",0,1,1],["View",0,2,1]],[
    "Start with the identity.","Follow the highlighted row and column.","Check how the new upper right entry changes."
  ]),
  fp1ProofUnequal:lab("fp1ProofUnequal","Multiply on either side",[["power",1,8,1],["Place the base matrix first",0,1,1],["View",0,2,1]],[
    "Trace the two diagonal powers.","Swap a matrix with its own power.","Compare the two calculations for the upper right entry."
  ]),
  fp1ProofRepeated:lab("fp1ProofRepeated","Track a repeated diagonal",[["power",1,8,1],["Highlight the upper left",0,1,1],["View",0,2,1]],[
    "Compute a small power.","Check both contributions to the upper right entry.","Factor out the shared power of two."
  ]),
  fp1ProofScalar:lab("fp1ProofScalar","Take out a common multiple",[["power",1,6,1],["Highlight the lower left",0,1,1],["View",0,2,1]],[
    "Compute the square.","Inspect the scale factor at each step.","Track a second entry to confirm the pattern."
  ]),
  fp1ProofOrder:lab("fp1ProofOrder","Test a different factor",[["power",0,8,1],["Put the diagonal matrix first",0,1,1],["View",0,2,1]],[
    "Choose a power of the shear.","Multiply by a different matrix.","Swap the order and identify which entry changes."
  ])
};
export const isFP1InductionMatricesModel=(key:string):key is FP1InductionMatricesModel=>Object.hasOwn(fp1InductionMatricesLabs,key);
