import type {Activity} from "./public-activities";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
import {fromRoots,polynomialTex as tex,realGraph,rootMap,substituteRatio} from "./public-fp1-roots";
export type FP1RootsLinearModel="fp1RootsAffine"|"fp1RootsShiftTest"|"fp1RootsScalePowers"|"fp1RootsDepress"|"fp1RootsComposition";
const mapping=(roots:number[],images:number[])=>valuesTable("Match by position",["Position","Old","New"],
  roots.map((x,h)=>["ABCD"[h],String(x),String(images[h])]));
const equation=(q:number[])=>tex(q,"y")+"=0";
export function linearTrial(model:FP1RootsLinearModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1RootsAffine"){
    const m=j?-2:2,old=[-2,1,3],images=old.map(x=>m*x+i);
    return {title:"Order after the transformation",formula:"y="+tex([m,i]),
      caption:"Scale "+m+" · shift "+i,
      guide:"Follow each old root into the sorted column on the right. Reversing the sign of the scale reverses the order. A shift alone leaves the order unchanged.",
      hint:"Solve for the old root x in terms of the new root y. Check the inverse by applying it to each new value.",
      bridge:"x=\\frac{"+tex([1,-i],"y")+"}{"+m+"}",
      report:"Images in the original order = "+images.join(", ")+". Sum = "+images.reduce((a,b)=>a+b,0)+".",
      panel:rootMap(old,images),table:mapping(old,images)};
  }
  if(model==="fp1RootsShiftTest"){
    const old=[-1,4],h=j?-i:i,q=substituteRatio(fromRoots(old),1,-h,0,1),actual=old.map(x=>x+h);
    return {title:"Check a right shift",formula:"P(x)=x^2-3x-4",
      caption:"Requested shift to the right = "+i,
      guide:"The graph shows the trial polynomial with horizontal coordinate x. Check its intercepts against the two requested new roots. The original roots are negative one and four.",
      hint:"For a right shift, subtract the distance in the input of the old polynomial. The two choices agree only for a shift of zero.",
      bridge:"P("+tex([1,-h],"x")+")="+tex(q),
      report:"Requested = "+old.map(x=>x+i).join(", ")+". Trial = "+actual.join(", ")+". "+(h===i?"Correct.":"Wrong direction."),
      panel:realGraph(q,actual),
      table:valuesTable("Compare the intercepts",["Old","Required","Trial"],old.map((x,k)=>[String(x),String(x+i),String(actual[k])]))};
  }
  if(model==="fp1RootsScalePowers"){
    const m=j?-i:i,old=[-2,1,2],p=fromRoots(old),q=substituteRatio(p,1,0,0,m);
    return {title:"One multiplier for each coefficient",formula:"P(x)="+tex(p),
      caption:"Multiply every root by "+m,
      guide:"The bars give the new coefficients from the cubic term down to the constant. The labels are the powers of the new variable. Watch which terms change sign.",
      hint:"Use x equal to y divided by the scale. Multiply by the cube of that scale. The constant receives three factors of the scale.",
      bridge:equation(q),
      report:"Scale = "+m+". Coefficients = "+q.join(", ")+".",
      panel:{kind:"bars",values:q,labels:["3","2","1","0"],mark:3,summary:"Constant = "+q[3]},
      table:valuesTable("Clear the cubic denominator",["Power","Old","New"],q.map((a,h)=>[String(3-h),String(p[h]),String(a)]))};
  }
  if(model==="fp1RootsDepress"){
    const old=j?[0,3,9]:[1,2,6],p=fromRoots(old),images=old.map(x=>x-i),q=substituteRatio(p,1,i,0,1);
    const total=images.reduce((a,b)=>a+b,0);
    return {title:"Shift the mean to zero",formula:tex(p)+"=0",
      caption:"Subtract "+i+" from every root",
      guide:"Choose how far to move the roots to the left. Watch the sum and the coefficient of the square in the new monic cubic. Find the shift that makes both zero.",
      hint:"Subtract one third of the old sum from each of three roots. The new sum is zero and the square term disappears.",
      bridge:equation(q),
      report:"New sum = "+total+". Square coefficient = "+q[1]+". "+(total?"Adjust the shift.":"Centred."),
      panel:{kind:"compare",left:["New sum",String(total),"three roots"],right:["Coefficient",String(q[1]),"square term"],match:!total,verdict:total?"Opposite signs":"Both vanish"},
      table:mapping(old,images)};
  }
  const old=[-2,0,3],h=j?2*i:i,images=old.map(x=>2*x+h),q=substituteRatio(fromRoots(old),1,-h,0,2);
  return {title:"Which operation comes first?",formula:j?"y=2("+tex([1,i])+")":"y="+tex([2,i]),
    caption:j?"Add "+i+", then double":"Double, then add "+i,
    guide:"Keep the original roots fixed. Change the order of addition and doubling. Compare the two columns and decide which transformation doubles the shift.",
    hint:"Write the rule as twice the old root plus a single constant. Subtract that constant and divide by two before substitution.",
    bridge:equation(q),report:"Effective shift = "+h+". New sum = "+(-q[1])+". Constant = "+q[3]+".",
    panel:rootMap(old,images),table:mapping(old,images)};
}
function lab(key:FP1RootsLinearModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>linearTrial(key,v).report};
}
export const fp1RootsLinearLabs:Record<FP1RootsLinearModel,Activity>={
  fp1RootsAffine:lab("fp1RootsAffine","Match root positions",[["shift",0,6,1],["Use a negative scale",0,1,1],["View",0,2,1]],[
    "Choose an additive shift.","Follow the arrows in order.","Negate the scale and find which order reverses."
  ]),
  fp1RootsShiftTest:lab("fp1RootsShiftTest","Check a translated equation",[["distance",0,6,1],["Use the forward substitution",0,1,1],["View",0,2,1]],[
    "Move both roots to the right.","Look where the graph crosses its axis.","Try the other sign in the substitution."
  ]),
  fp1RootsScalePowers:lab("fp1RootsScalePowers","Scale different coefficients",[["factor size",1,6,1],["Negate the factor",0,1,1],["View",0,2,1]],[
    "Use one common denominator for the cubic.","Compare its four coefficients.","Predict the signs when the factor becomes negative."
  ]),
  fp1RootsDepress:lab("fp1RootsDepress","Remove the square term",[["distance",0,6,1],["Use a second cubic",0,1,1],["View",0,2,1]],[
    "Move each root to the left.","Compare the new sum with the square coefficient.","Find where both values vanish."
  ]),
  fp1RootsComposition:lab("fp1RootsComposition","Test the order of two operations",[["shift",0,6,1],["Add before doubling",0,1,1],["View",0,2,1]],[
    "Apply two operations to each root.","Change their order.","Use the sum to detect a difference."
  ])
};
export const isFP1RootsLinearModel=(key:string):key is FP1RootsLinearModel=>Object.hasOwn(fp1RootsLinearLabs,key);
