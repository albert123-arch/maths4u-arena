import type {Activity} from "./public-activities";
import {listFrom,valuesTable,type ProofTrial} from "./public-fp1-proof";
import {ratio,fraction} from "./public-fp1-series";
export type FP1RootsPowerSumsModel="fp1RootsSecondOrder"|"fp1RootsCountZero"|"fp1RootsSkip"|"fp1RootsBackwards"|"fp1RootsLeading";
function recurrence(initial:number[],coefficients:number[],last:number){
  const a=initial.slice();
  for(let k=initial.length;k<=last;k++)a.push(coefficients.reduce((s,c,h)=>s+c*a[k-1-h],0));
  return a;
}
export function powerTrial(model:FP1RootsPowerSumsModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1RootsSecondOrder"){
    const p=1+j,S=recurrence([2,3],[3,-p],8);
    return {title:"Two earlier sums",formula:"x^2-3x+"+p+"=0",
      caption:"Power "+i+" · sum = "+S[i],
      guide:"Each root satisfies the quadratic. Multiply its equation by the appropriate power, then add the two identities. The bars are the signed contributions to the new sum.",
      hint:"The sum of the roots stays three. The product controls the factor on the older of the two power sums. The starting count is two.",
      bridge:"S_n=3S_{n-1}-"+(j?"2":"")+"S_{n-2}",
      report:"First part = "+3*S[i-1]+". Second part = "+(-p*S[i-2])+". Power sum = "+S[i]+".",
      panel:{kind:"bars",values:[3*S[i-1],-p*S[i-2]],labels:["Recent","Earlier"],mark:1,summary:"Sum = "+S[i]},
      table:valuesTable("Two starting values",["Power","Sum","Source"],S.map((v,n)=>[String(n),String(v),n<2?"Initial":"Recurrence"]))};
  }
  if(model==="fp1RootsCountZero"){
    const actual=recurrence([3,2,6],[2,1,-2],8),claim=recurrence([j?1:3,2,6],[2,1,-2],8);
    return {title:"How many constant terms?",formula:"x^3-2x^2-x+2=0",
      caption:"Power "+i+" · trial starts at "+claim[0],
      guide:"Circles use three root positions at power zero. Squares follow the trial sequence. Change its starting count and compare the first affected cubic update.",
      hint:"Adding the equation at all three roots produces three copies of the constant. Later updates use the earlier power sums in place of that count.",
      bridge:"S_n=2S_{n-1}+S_{n-2}-2S_{n-3}",
      report:"Power "+i+". Actual = "+actual[i]+". Trial = "+claim[i]+". Excess = "+(claim[i]-actual[i])+".",
      panel:{kind:"plot",first:0,focus:i,actual,claim},
      table:valuesTable("Track the initial count",["Power","Actual","Trial"],actual.map((v,k)=>[String(k),String(v),String(claim[k])]))};
  }
  if(model==="fp1RootsSkip"){
    const S=recurrence([4,0,10,0],[0,5,0,-4],13),seq=S.filter((_,h)=>h%2===j);
    const n=2*i+j;
    return {title:"Every second power",formula:"x^4-5x^2+4=0",caption:"Step "+i+" · power "+n,
      guide:"Labels below the bars are the actual powers. The step counts how far along the chosen subsequence you are. The polynomial has two opposite pairs of roots.",
      hint:"Odd powers cancel in each pair. The recurrence skips intermediate powers because the odd coefficients are zero.",
      bridge:"S_{k+4}=5S_{k+2}-4S_k",
      report:"Power "+n+". Sum = "+S[n]+". "+(j?"Odd":"Even")+" subsequence.",
      panel:{kind:"bars",labels:seq.map((_,h)=>String(2*h+j)),values:seq,mark:i,summary:"Selected sum = "+S[n]},
      table:valuesTable("Selected subsequence",["Step","Power","Sum"],seq.map((v,h)=>[String(h),String(2*h+j),String(v)]))};
  }
  if(model==="fp1RootsBackwards"){
    const negative=(h:number)=>j?"Not defined":fraction(ratio(2**h+1,2**h)),positive=(h:number)=>j?1:1+2**h;
    return {title:"Can the recurrence run backwards?",formula:j?"x^2-x=0":"x^2-3x+2=0",
      caption:"Exponents "+i+" and −"+i,
      guide:"Compare sums of powers of the roots one and two. Replace two by zero, changing the polynomial. Check the domain before using a negative exponent.",
      hint:"With a non-zero product, rearrange the recurrence to solve for an earlier sum. Division by a zero root is never valid.",
      bridge:j?"x(x-1)=0":"S_{k-2}=\\frac{3S_{k-1}-S_k}{2}",
      report:"Positive power = "+positive(i)+". Negative power = "+negative(i)+".",
      panel:{kind:"compare",left:["Positive",String(positive(i)),"power "+i],right:["Negative",j?"Blocked":negative(i),"power −"+i],match:!j,verdict:j?"A zero root prevents division":"Both powers exist"},
      table:valuesTable("Check the exponents",["Size","Positive","Negative"],listFrom(1,8).map(k=>[String(k),String(positive(k)),negative(k)]))};
  }
  const S=recurrence([3,1,5],[1,2,-2],8),rhs=2*S[i-1]+4*S[i-2]-4*S[i-3],trial=rhs/(j?1:2);
  return {title:"Isolate the leading term",formula:"2x^3-2x^2-4x+4=0",
    caption:"Power "+i+" · multiplier exponent "+(i-3),
    guide:"Start each trial from the correct earlier power sums. Multiply the equation by the power shown, add over all roots and isolate the required sum.",
    hint:"The equation gives twice the required power sum. Divide the entire right side by two before recording the result.",
    bridge:"2S_n=2S_{n-1}+4S_{n-2}-4S_{n-3}",
    report:"Right side = "+rhs+". Actual = "+S[i]+". Trial = "+trial+".",
    panel:{kind:"compare",left:["Actual",String(S[i]),"power "+i],right:["Trial",String(trial),j?"no division":"divide by 2"],match:!j,verdict:j?"Twice the required sum":"Leading factor removed"},
    table:valuesTable("Use only earlier values",["Power","Sum","Multiplier"],[1,2,3].map(h=>[String(i-h),String(S[i-h]),String([2,4,-4][h-1])]))};
}
function lab(key:FP1RootsPowerSumsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>powerTrial(key,v).report};
}
export const fp1RootsPowerSumsLabs:Record<FP1RootsPowerSumsModel,Activity>={
  fp1RootsSecondOrder:lab("fp1RootsSecondOrder","Generate a quadratic power sum",[["power",2,8,1],["Change the product to two",0,1,1],["View",0,2,1]],[
    "Begin with two starting values.","Compare the contributions from the two earlier powers.","Change the product without changing the sum."
  ]),
  fp1RootsCountZero:lab("fp1RootsCountZero","Count the constant at every root",[["power",3,8,1],["Count the constant only once",0,1,1],["View",0,2,1]],[
    "Look at the first cubic update.","Replace the correct starting count by one.","Track the resulting error at later powers."
  ]),
  fp1RootsSkip:lab("fp1RootsSkip","Separate even and odd subsequences",[["step",0,6,1],["Follow the odd powers",0,1,1],["View",0,2,1]],[
    "Inspect the missing coefficients.","Take every second entry.","Use opposite pairs to explain the odd values."
  ]),
  fp1RootsBackwards:lab("fp1RootsBackwards","Move to negative indices",[["exponent size",1,8,1],["Replace two by a zero root",0,1,1],["View",0,2,1]],[
    "Read the two non-zero roots.","Compare the positive and negative powers.","Check whether it is possible to go backwards with a zero root."
  ]),
  fp1RootsLeading:lab("fp1RootsLeading","Keep the leading coefficient",[["power",3,8,1],["Skip division by two",0,1,1],["View",0,2,1]],[
    "Use the previous exact sums.","Compare the isolated leading term with the next sum.","Check the normalisation for the original equation."
  ])
};
export const isFP1RootsPowerSumsModel=(key:string):key is FP1RootsPowerSumsModel=>Object.hasOwn(fp1RootsPowerSumsLabs,key);
