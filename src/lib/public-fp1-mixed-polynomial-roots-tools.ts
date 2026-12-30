import type {Activity} from "./public-activities";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
import {fromRoots,polynomialTex as tex,realGraph,rootMap,substituteRatio} from "./public-fp1-roots";
import {ratio,fraction,exactSum} from "./public-fp1-series";
export type FP1RootsMixedModel="fp1RootsSpacing"|"fp1RootsComplement"|"fp1RootsLogRatio"|"fp1RootsSquareShift"|"fp1RootsParameter";
const sum=(values:number[])=>values.reduce((a,b)=>a+b,0);
const newEquation=(z:number[])=>tex(fromRoots(z),"y")+"=0";
export function mixedTrial(model:FP1RootsMixedModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1RootsSpacing"){
    const gap=2+j,old=[i-gap,i,i+gap],q=fromRoots(old);
    return {title:"Roots in arithmetic progression",formula:tex(q)+"=0",
      caption:"Middle "+i+" · gap "+gap,
      guide:"Move the middle root while keeping both outside roots equally far away. Then change the gap. Which coefficient tells you the middle root without knowing the gap?",
      hint:"The sum is three times the middle root. The sum of pair products is three times its square minus the square of the gap.",
      bridge:"(x-"+i+")\\big((x-"+i+")^2-"+gap**2+"\\big)=0",
      report:"Sum = "+sum(old)+". Pair sum = "+q[2]+". Product = "+(-q[3])+".",
      panel:realGraph(q,old),
      table:valuesTable("Distances from the mean",["Position","Root","Offset"],old.map((v,k)=>["ABC"[k],String(v),String(v-i)]))};
  }
  if(model==="fp1RootsComplement"){
    const old=[-2,1,i],other=old.map((_,h)=>old.filter((_,k)=>k!==h)),images=other.map(([a,b])=>j?a*b:a+b);
    return {title:"Use the omitted root",formula:tex(fromRoots(old))+"=0",
      caption:j?"Product of the other two":"Sum of the other two",
      guide:"The input on the left is the omitted root. Each arrow gives a result from the other two positions. Read the three outputs as roots of a new cubic.",
      hint:j?"The product of all three divided by the omitted root gives the other product here. If any root is zero, calculate the pairs directly.":"Subtract each omitted root from the total sum. Every old root occurs twice in the new sum.",
      bridge:newEquation(images),report:"Images = "+images.join(", ")+". New sum = "+sum(images)+".",
      panel:rootMap(old,images),table:valuesTable("Follow each omission",["Omit","Use","Result"],
        old.map((v,h)=>[String(v),other[h].join(", "),String(images[h])]))};
  }
  if(model==="fp1RootsLogRatio"){
    const old=[-1,2,5],den=old.map(x=>j?i-x:x-i),product=den.reduce((v,d)=>v*d,1);
    const pair=den[0]*den[1]+den[0]*den[2]+den[1]*den[2];
    const direct=product?fraction(exactSum(den.map(d=>ratio(1,d)))):"Blocked",combined=product?fraction(ratio(pair,product)):"Blocked";
    return {title:"Test the common denominator",formula:j?"y=\\frac1{"+i+"-x}":"y=\\frac1{"+tex([1,-i])+"}",
      caption:"Shift "+i+" · old roots −1, 2, 5",
      guide:"Subtract in the indicated order. Compare the direct sum of the three reciprocals with the pair sum of their divisors divided by the product of those divisors.",
      hint:"Reversing each difference changes the signs of three factors in the product but two in each pair. At a zero divisor the original sum cannot be formed.",
      bridge:product?"\\frac{"+pair+"}{"+product+"}="+combined:"\\text{A divisor is zero}",
      report:"Pair sum = "+pair+". Product = "+product+". Sum = "+direct+".",
      panel:{kind:"compare",left:["Direct",direct,"three fractions"],right:["Combined",combined,"one fraction"],match:!!product,verdict:product?"Equal sums":"A divisor is zero"},
      table:valuesTable("Check every divisor",["Root","Divisor","Term"],den.map((d,k)=>[String(old[k]),String(d),d?fraction(ratio(1,d)):"Blocked"]))};
  }
  if(model==="fp1RootsSquareShift"){
    const old=[-3,1,2],images=old.map(x=>j?x*x-i:(x-i)**2);
    return {title:"A square and a shift",formula:j?"y="+tex([1,0,-i]):"y=("+tex([1,-i])+")^2",
      caption:j?"Square, then subtract "+i:"Subtract "+i+", then square",
      guide:"The old roots have sum zero. Compare the new sums when the shift comes inside and outside the square. Check whether an output can become negative.",
      hint:"Expanding the shifted square gives a cross term whose sum vanishes here. The constant contribution is the square of the shift at each position.",
      bridge:newEquation(images),report:"Images = "+images.join(", ")+". New sum = "+sum(images)+".",
      panel:rootMap(old,images),table:valuesTable("Order of operations",["Root","First step","Final"],
        old.map((v,k)=>[String(v),String(j?v*v:v-i),String(images[k])]))};
  }
  const h=j+1,p=[1,-4,i,2],q=substituteRatio(p,h,1,1,0);
  const total=q[0]?fraction(ratio(-q[1],q[0])):"Blocked";
  return {title:"Recover the missing coefficient",formula:tex(p)+"=0",
    caption:"Linear coefficient "+i+" · shift "+h,
    guide:"Take the reciprocal of each root minus the chosen shift, with the subtraction performed first. Look for a zero sum of three finite values. Inspect the leading coefficient first.",
    hint:"A zero square coefficient gives zero sum only if the cubic coefficient is non-zero. At a forbidden input one of the three reciprocals does not exist.",
    bridge:"y=\\frac1{x-"+h+"}",
    report:"Leading = "+q[0]+". Square coefficient = "+q[1]+". Full sum = "+total+".",
    panel:{kind:"bars",values:q,labels:["3","2","1","0"],mark:0,summary:"Full sum = "+total},
    table:valuesTable("Use the transformed equation",["Power","Old","New"],p.map((a,k)=>[String(3-k),String(a),String(q[k])]))};
}
function lab(key:FP1RootsMixedModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>mixedTrial(key,v).report};
}
export const fp1RootsMixedLabs:Record<FP1RootsMixedModel,Activity>={
  fp1RootsSpacing:lab("fp1RootsSpacing","Reconstruct a progression",[["middle root",0,6,1],["Use a gap of three",0,1,1],["View",0,2,1]],[
    "Use the mean to locate the middle root.","Predict the effect of a larger gap.","Watch which coefficient is unchanged."
  ]),
  fp1RootsComplement:lab("fp1RootsComplement","Build an equation for pairs",[["largest root",2,6,1],["Multiply the other two roots",0,1,1],["View",0,2,1]],[
    "Omit one root at a time.","Add the other two and compare with the total.","Repeat with pair products."
  ]),
  fp1RootsLogRatio:lab("fp1RootsLogRatio","Sum three shifted reciprocals",[["shift",0,6,1],["Reverse every difference",0,1,1],["View",0,2,1]],[
    "Check for a forbidden shift.","Combine the three fractions over one denominator.","Compare the two possible signs."
  ]),
  fp1RootsSquareShift:lab("fp1RootsSquareShift","Decide which operation came first",[["shift",0,6,1],["Square before subtracting",0,1,1],["View",0,2,1]],[
    "Trace each original root.","Reverse the order of the two operations.","Check the new sum and multiplicities."
  ]),
  fp1RootsParameter:lab("fp1RootsParameter","Recover a coefficient from a sum",[["coefficient",0,6,1],["Use a shift of two",0,1,1],["View",0,2,1]],[
    "Form the shifted reciprocal equation.","Inspect the leading term before using a ratio.","Find the coefficient that makes the full sum zero."
  ])
};
export const isFP1RootsMixedModel=(key:string):key is FP1RootsMixedModel=>Object.hasOwn(fp1RootsMixedLabs,key);
