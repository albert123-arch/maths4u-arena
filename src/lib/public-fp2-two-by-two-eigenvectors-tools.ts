import type {Activity} from "./public-activities";
import {determinant,entry,type Matrix} from "./public-fp1-matrix";
import {planeMap,readPoint,type Point} from "./public-fp1-matrix-plane";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
export type FP2EigenPairsModel="fp2EigenPairsDirection"|"fp2EigenPairsRoot"|"fp2EigenPairsScale"|"fp2EigenPairsNull"|"fp2EigenPairsUnknown";
function pair(M:Matrix,v:Point,title:string,formula:string,guide:string,hint:string,trial?:number):ProofTrial{
  const [x,y]=v,zero=x===0&&y===0;
  const panel=planeMap(M,[v]);
  const [a,b]=panel.after[0],k=trial??(x?a/x:y?b/y:0);
  const fits=a===k*x&&b===k*y;
  const d=determinant([[M[0][0]-k,M[0][1]],[M[1][0],M[1][1]-k]]);
  if(trial!==undefined)panel.guides.push([[0,0],[k*x,k*y]]);
  const status=zero?"Zero input excluded.":fits?"Eigenpair.":trial===undefined?"Direction changes.":"Pair fails.";
  return {title,formula,panel,
    caption:"v "+readPoint(v)+" → "+readPoint([a,b]),
    guide:"The square is v. The ring is Av. "+guide,hint,
    bridge:zero?"\\mathbf v\\ne\\mathbf 0\\text{ required}":"\\lambda="+entry(k)+",\\quad\\det(A-\\lambda I)="+entry(d),
    report:status+(zero?"":" Trial λ = "+entry(k)+". Determinant = "+entry(d)+"."),
    table:valuesTable("Check both coordinates",["Row","Av",zero?"v":"λv"],
      [["1",entry(a),entry(k*x)],["2",entry(b),entry(k*y)]])};
}
export function pairTrial(model:FP2EigenPairsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp2EigenPairsDirection"){
    const c=j?0:2;
    return pair([[c,1],[1,c]],[1,i],"Test a direction",
      "A=\\begin{pmatrix}"+c+"&1\\\\1&"+c+"\\end{pmatrix},\\quad v=(1,m)^T",
      "Vary m. The first coordinate sets a trial scale. Check the second coordinate, then shift the matrix.",
      "Subtracting twice the identity reduces every eigenvalue by two without changing its eigenvectors.");
  }
  if(model==="fp2EigenPairsRoot"){
    return pair([[2,1],[0,-1]],j?[.5,-1.5]:[1,0],"A root and a vector",
      "A=\\begin{pmatrix}2&1\\\\0&-1\\end{pmatrix},\\quad\\lambda="+i,
      "A short dotted ray shows λv when it is non-zero. Find both roots of the determinant. Which works for the selected vector?",
      "A root guarantees some non-zero vector works. The displayed vector must also satisfy both rows.",i);
  }
  if(model==="fp2EigenPairsScale"){
    return pair([[1,2],[2,1]],[i/2,(j?-i:i)/2],"Rescale an eigenvector",
      "A=\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix},\\quad v=\\tfrac{"+i+"}2(1,"+(j?"-1":"1")+")^T",
      "Change the multiplier, including zero. Then try the other diagonal. Compare the direction of each image.",
      "A non-zero multiple has the same eigenvalue. The zero vector satisfies every scale equation and is excluded.");
  }
  if(model==="fp2EigenPairsNull"){
    const c=j?-1:1;
    return pair([[1,c],[c,1]],[1,i],"A zero eigenvalue",
      "A=\\begin{pmatrix}1&"+c+"\\\\"+c+"&1\\end{pmatrix},\\quad v=(1,m)^T",
      "Find the slope for which the image is the origin. Compare it with the slope that doubles the vector.",
      "Zero is allowed as the eigenvalue when a non-zero vector is mapped to zero. Test both components.");
  }
  return pair([[1,i],[0,-1]],[1,j?-1:1],"A missing matrix entry",
    "A=\\begin{pmatrix}1&p\\\\0&-1\\end{pmatrix},\\quad p="+i,
    "The second coordinate requires a scale of −1. Change p until the first coordinate works too.",
    "The diagonal entries are fixed. Varying p changes the eigenvectors even though the eigenvalues stay the same.",-1);
}
function lab(key:FP2EigenPairsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>pairTrial(key,v).report};
}
export const fp2EigenPairsLabs:Record<FP2EigenPairsModel,Activity>={
  fp2EigenPairsDirection:lab("fp2EigenPairsDirection","Keep a direction",[["slope",-2,2,1],["Subtract twice the identity",0,1,1],["View",0,2,1]],[
    "Find the square and its image.","Test a common scale factor.","Check both components in the table."
  ]),
  fp2EigenPairsRoot:lab("fp2EigenPairsRoot","Test a characteristic root",[["trial value",-2,3,1],["Switch vector",0,1,1],["View",0,2,1]],[
    "Find the square and its image.","Test a common scale factor.","Check both components in the table."
  ]),
  fp2EigenPairsScale:lab("fp2EigenPairsScale","Scale a candidate",[["multiplier",-2,2,1],["Use the other diagonal",0,1,1],["View",0,2,1]],[
    "Find the square and its image.","Test a common scale factor.","Check both components in the table."
  ]),
  fp2EigenPairsNull:lab("fp2EigenPairsNull","Map a vector to zero",[["slope",-2,2,1],["Change the off-diagonal signs",0,1,1],["View",0,2,1]],[
    "Find the square and its image.","Test a common scale factor.","Check both components in the table."
  ]),
  fp2EigenPairsUnknown:lab("fp2EigenPairsUnknown","Determine a missing entry",[["entry",-2,2,1],["Reverse the second coordinate",0,1,1],["View",0,2,1]],[
    "Find the square and its image.","Test a common scale factor.","Check both components in the table."
  ])
};
export const isFP2EigenPairsModel=(key:string):key is FP2EigenPairsModel=>Object.hasOwn(fp2EigenPairsLabs,key);
