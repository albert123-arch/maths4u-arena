import type {Activity} from "./public-activities";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
import {polynomialTex as tex,rootMap,substituteRatio,valueAt} from "./public-fp1-roots";
import {fraction,ratio} from "./public-fp1-series";
export type FP1RootsFractionalModel="fp1RootsReverse"|"fp1RootsReciprocalShift"|"fp1RootsFractionMap"|"fp1RootsDegreeLoss"|"fp1RootsExcluded";
const visible=(row:number[])=>row.slice(row.findIndex(c=>c!==0));
const coefficientTable=(p:number[],q:number[])=>valuesTable("Compare equal powers",["Power","Old","New"],
  p.map((c,h)=>[String(p.length-1-h),String(c),String(q[h])]));
export function fractionTrial(model:FP1RootsFractionalModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1RootsReverse"){
    const p=j?[2,0,-1,0,i]:[2,-1,0,i],q=substituteRatio(p,0,1,1,0),d=p.length-1,actual=visible(q);
    return {title:"Reverse the whole row",formula:"P(x)="+tex(p),
      caption:"Old constant = "+i,
      guide:"The bars show the coefficients after replacing x by the reciprocal of y and clearing the denominator. Read each power below its bar, including zero coefficients.",
      hint:"The old constant becomes the leading entry. A zero constant means at least one old root is zero. Only non-zero roots have reciprocals.",
      bridge:"Q(y)="+tex(actual,"y"),
      report:"Reversed = "+q.join(", ")+". Degree = "+(actual.length-1)+". "+(i?"All roots allowed.":"Zero roots excluded."),
      panel:{kind:"bars",values:q,labels:q.map((_,h)=>String(d-h)),mark:0,summary:"New degree = "+(actual.length-1)},
      table:coefficientTable(p,q)};
  }
  if(model==="fp1RootsReciprocalShift"){
    const old=j?[-2,1,1,4]:[-2,1,4],den=old.map(x=>x-i),labels=den.map(d=>d?fraction(ratio(1,d)):"Undefined");
    const images=den.map(d=>d?1/d:null),count=den.filter(d=>!d).length;
    return {title:"Where does the shift fail?",formula:"y=\\frac{1}{"+tex([1,-i])+"}",
      caption:"Excluded input = "+i,
      guide:"Each row starts at an old root. Follow the arrow to its image. A dotted line marks division by zero. Repeated old roots occupy separate positions.",
      hint:"Each copy of a forbidden root is lost from the degree of the cleared equation. Test the old polynomial at the shift before substituting.",
      bridge:i?"x="+i+"+\\frac1y":"x=\\frac1y",
      report:"Undefined positions = "+count+". Finite images = "+(old.length-count)+".",
      panel:rootMap(old,images,labels),table:valuesTable("Subtract the shift first",["Position","Divisor","Image"],
        den.map((v,h)=>["ABCD"[h],String(v),labels[h]]))};
  }
  if(model==="fp1RootsFractionMap"){
    const old=[-3,0,3],d=1+j,top=old.map(x=>2*x+i),bottom=old.map(x=>x+d);
    const images=top.map((v,h)=>v/bottom[h]),labels=top.map((v,h)=>fraction(ratio(v,bottom[h]))),det=2*d-i;
    return {title:"Can we recover the input?",formula:"y=\\frac{"+tex([2,i])+"}{x+"+d+"}",
      caption:"Numerator constant = "+i,
      guide:"The three sample inputs avoid the forbidden value. Look for a setting that sends all three to the same number. Compare the numerator to twice the denominator.",
      hint:"Collect the terms containing x after cross multiplication. When the numerator is twice the denominator, the rule is constant on its domain and cannot be inverted.",
      bridge:det?"x=\\frac{"+tex([-d,i],"y")+"}{y-2}":"y=2\\quad(x\\ne-"+d+")",
      report:"Images = "+labels.join(", ")+". "+(det?"Reversible.":"Constant rule."),
      panel:rootMap(old,images,labels),table:valuesTable("Before cancelling",["Input","Top","Bottom"],
        old.map((x,h)=>[String(x),String(top[h]),String(bottom[h])]))};
  }
  if(model==="fp1RootsDegreeLoss"){
    const p=[1,-i,2],pole=j?-2:1,q=substituteRatio(p,pole,1,1,-1),e=valueAt(p,pole);
    return {title:"Where did the square term go?",formula:"P(x)="+tex(p),
      caption:"Forbidden input = "+pole,
      guide:"Transform each root by dividing x plus one by x minus the forbidden input. Compare the old polynomial at that input with the square coefficient in the cleared equation.",
      hint:"Use the inverse shown. Multiplying the substituted quadratic by the square of y minus one gives a leading coefficient equal to the old polynomial at the forbidden input.",
      bridge:"x=\\frac{"+tex([pole,1],"y")+"}{y-1}",
      report:"Square coefficient = "+q[0]+". Degree = "+(visible(q).length-1)+". "+(e?"Both permitted.":"One input excluded."),
      panel:{kind:"compare",left:["Old value",String(e),"at "+pole],right:["Coefficient",String(q[0]),"square term"],match:!!e,verdict:e?"Degree preserved":"One root lost"},
      table:coefficientTable(p,q)};
  }
  const d=j?4:3,p=j?[1,0,0,0,-1]:[1,0,0,-1],q=substituteRatio(p,2,i-6,1,-3),atThree=valueAt(q,3);
  return {title:"Test the inverse restriction",formula:"P(x)=x^{"+d+"}-1,\\quad y=3+\\frac{"+i+"}{x-2}",
    caption:"Substitute into a degree "+d+" equation",
    guide:"The old input two is forbidden. The inverse also excludes the output three. Evaluate the cleared polynomial at three to test whether clearing the denominator introduced a false root.",
    hint:"Write x as two plus the numerator divided by y minus three. At three the second power term in the cleared expression vanishes, leaving the numerator raised to the degree.",
    bridge:"Q(y)=(2(y-3)+"+i+")^{"+d+"}-(y-3)^{"+d+"}",
    report:"P(2) = "+q[0]+". Q(3) = "+atThree+". Both non-zero.",
    panel:{kind:"compare",left:["Q at three",String(atThree),"substitution"],right:["Power",String(i**d),i+" to power "+d],match:atThree===i**d,verdict:"Three is excluded"},
    table:coefficientTable(p,q)};
}
function lab(key:FP1RootsFractionalModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>fractionTrial(key,v).report};
}
export const fp1RootsFractionalLabs:Record<FP1RootsFractionalModel,Activity>={
  fp1RootsReverse:lab("fp1RootsReverse","Reverse every coefficient",[["constant",0,6,1],["Use a quartic",0,1,1],["View",0,2,1]],[
    "Read the coefficients with a zero in every gap.","Compare with the reverse order.","Set the constant to zero and check the degree."
  ]),
  fp1RootsReciprocalShift:lab("fp1RootsReciprocalShift","Locate undefined images",[["shift",0,6,1],["Repeat the root one",0,1,1],["View",0,2,1]],[
    "Move the forbidden input.","Count the missing images.","Repeat one root and compare the remaining degrees."
  ]),
  fp1RootsFractionMap:lab("fp1RootsFractionMap","Check the inverse of a fraction",[["numerator constant",0,6,1],["Use a larger denominator shift",0,1,1],["View",0,2,1]],[
    "Track three distinct roots.","Make all images equal if possible.","Change the denominator and find the new exceptional case."
  ]),
  fp1RootsDegreeLoss:lab("fp1RootsDegreeLoss","Test the leading coefficient",[["root sum",0,6,1],["Change the denominator to x plus two",0,1,1],["View",0,2,1]],[
    "Find the forbidden input.","Evaluate the original quadratic there.","Compare with the highest power after clearing denominators."
  ]),
  fp1RootsExcluded:lab("fp1RootsExcluded","Check an excluded output",[["numerator",1,6,1],["Use degree four",0,1,1],["View",0,2,1]],[
    "Find the forbidden value in the inverse.","Evaluate the cleared polynomial there.","Explain why it cannot have that root."
  ])
};
export const isFP1RootsFractionalModel=(key:string):key is FP1RootsFractionalModel=>Object.hasOwn(fp1RootsFractionalLabs,key);
