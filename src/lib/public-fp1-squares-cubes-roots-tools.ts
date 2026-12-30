import type {Activity} from "./public-activities";
import {valuesTable,type ProofTrial} from "./public-fp1-proof";
import {fromRoots,polynomialTex as tex,realGraph,rootMap} from "./public-fp1-roots";
export type FP1RootsPowersModel="fp1RootsMerged"|"fp1RootsEvenOdd"|"fp1RootsKeepCopies"|"fp1RootsCubicEliminate"|"fp1RootsHighOrder";
export function powersTrial(model:FP1RootsPowersModel,values:number[]):ProofTrial{
  const [i,j]=values;
  if(model==="fp1RootsMerged"){
    const old=[-i,1,i],images=old.map(v=>v**(2+j)),distinct=new Set(images).size;
    return {title:"Do two roots share an image?",formula:"y=x^{"+(2+j)+"}",
      caption:"Opposite roots of size "+i,
      guide:"Each arrow represents a separate root position. Count different output values, then count all positions. Compare the images of the first and last roots.",
      hint:"Use one linear factor for every position. A square can combine two opposite roots at the same value, producing a repeated factor.",
      bridge:tex(fromRoots(images),"y")+"=0",
      report:"Images = "+images.join(", ")+". Distinct = "+distinct+". Degree = 3.",
      panel:rootMap(old,images),
      table:valuesTable("Count each image",["Root","Image","Copies"],old.map((r,h)=>[String(r),String(images[h]),String(images.filter(y=>y===images[h]).length)]))};
  }
  if(model==="fp1RootsEvenOdd"){
    const c=j?2:4,E=c-2*i,O=i-3,L=E*E,R=i*O*O;
    return {title:"Eliminate the old variable",formula:"P(x)="+tex([1,-2,-3,c]),
      caption:"Candidate square = "+i,
      guide:"Try a value for the squared root y. Write the polynomial as an even part E plus x times a second part O. Compare the two sides after moving one part and squaring.",
      hint:"Here E is the constant minus twice y. The other part O is y minus three. The new equation is obtained by equating the two displayed values.",
      bridge:"("+c+"-2y)^2=y(y-3)^2",
      report:"E = "+E+". O = "+O+". Difference = "+(L-R)+". "+(L===R?"Accepted.":"Rejected."),
      panel:{kind:"compare",left:["Even part",String(L),"E squared"],right:["Odd part",String(R),"y times O squared"],match:L===R,verdict:L===R?"Equal sides":"Different values"},
      table:valuesTable("Check the parts",["Part","Value","Square"],[["E",String(E),String(L)],["O",String(O),String(O*O)]])};
  }
  if(model==="fp1RootsKeepCopies"){
    const sq=i*i,roots=j?[1,sq]:[1,1,sq,sq],q=fromRoots(roots);
    return {title:"Touch or cross the axis?",formula:"P(x)=(x^2-1)(x^2-"+sq+")",
      caption:"Trial degree = "+roots.length,
      guide:"Square all four roots. The horizontal axis of the trial graph shows the new root values. A double circle marks a double root. Look at the curve near each intercept.",
      hint:"Both opposite pairs merge on squaring. Discarding the repeated factors leaves the right intercepts but loses two positions and changes both contacts to crossings.",
      bridge:"Q(x)=(x-1)"+(j?"":"^2")+"(x-"+sq+")"+(j?"":"^2"),
      report:"Distinct = 2. Copies at each value = "+(j?1:2)+". "+(j?"Two missing positions.":"All four retained."),
      panel:realGraph(q,roots),
      table:valuesTable("Compare counts",["Value","Needed","Trial"],[1,sq].map(v=>[String(v),"2",String(2-j)]))};
  }
  if(model==="fp1RootsCubicEliminate"){
    const m=j?-2:2,q=[1,-3*i,3*i*i-m**3,-(i**3)];
    return {title:"Cube the isolated term",formula:"x^3="+tex([m,i])+",\\quad y=x^3",
      caption:"Multiplier "+m+" · added constant "+i,
      guide:"Move the constant away from the new variable. Cube the resulting identity and replace the old cube by y. The bars show the new coefficients in descending powers.",
      hint:"Changing the sign of the multiplier changes its cube. It is the linear coefficient of the new polynomial that receives the correction.",
      bridge:"(y-"+i+")^3="+m**3+"y",
      report:"Coefficients = "+q.join(", ")+". Linear correction = "+(-(m**3))+".",
      panel:{kind:"bars",values:q,labels:["3","2","1","0"],mark:2,summary:"Linear coefficient = "+q[2]},
      table:valuesTable("Move the linear term",["Power","Cube","New"],q.map((v,h)=>[String(3-h),String(h===2?3*i*i:v),String(v)]))};
  }
  const old=[-2,1,2],d=j?3:2,images=old.map(v=>v**d),parts=images.map(v=>v**i),n=d*i;
  const total=parts.reduce((a,b)=>a+b,0),direct=old.reduce((a,b)=>a+b**n,0);
  return {title:"Two ways to obtain the same sum",formula:"y=x^{"+d+"},\\quad y^{"+i+"}=x^{"+n+"}",
    caption:"New power "+i+" · original power "+n,
    guide:"The old roots are negative two, one and two. Raise the new roots to the selected power. Compare their sum of powers with the direct calculation at the original exponent.",
    hint:"Multiply the two exponents. Each appearance of an equal transformed value still counts separately. For an odd overall power the opposite pair cancels.",
    bridge:tex(fromRoots(images),"y")+"=0",
    report:"New power = "+i+". Original power = "+n+". Sum = "+total+".",
    panel:{kind:"compare",left:["Transformed",String(total),"power "+i],right:["Direct",String(direct),"power "+n],match:direct===total,verdict:"Exponents multiply"},
    table:valuesTable("Track each contribution",["Root","Image","Term"],old.map((v,h)=>[String(v),String(images[h]),String(parts[h])]))};
}
function lab(key:FP1RootsPowersModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>powersTrial(key,v).report};
}
export const fp1RootsPowersLabs:Record<FP1RootsPowersModel,Activity>={
  fp1RootsMerged:lab("fp1RootsMerged","Track repeated images",[["size",2,6,1],["Cube every root",0,1,1],["View",0,2,1]],[
    "Follow the opposite pair.","Compare the two equal squares.","Switch to cubes and compare the signs."
  ]),
  fp1RootsEvenOdd:lab("fp1RootsEvenOdd","Balance the even and odd parts",[["candidate",0,6,1],["Change the constant to two",0,1,1],["View",0,2,1]],[
    "Identify the terms with even exponents.","Compare the two sides after squaring.","Test the candidate one in both cubics."
  ]),
  fp1RootsKeepCopies:lab("fp1RootsKeepCopies","Keep every copy",[["size",2,6,1],["Discard repeated images",0,1,1],["View",0,2,1]],[
    "Find the two squared values.","Compare where the graph touches or crosses the axis.","Check how many root positions survive."
  ]),
  fp1RootsCubicEliminate:lab("fp1RootsCubicEliminate","Eliminate a cubic root",[["constant magnitude",1,6,1],["Negate the multiplier of x",0,1,1],["View",0,2,1]],[
    "Isolate the linear term.","Cube the rearranged equation.","Track the changed coefficient."
  ]),
  fp1RootsHighOrder:lab("fp1RootsHighOrder","Find a higher power sum",[["new power",1,6,1],["Start from cubed roots",0,1,1],["View",0,2,1]],[
    "Identify each transformed root.","Raise it to a further power.","Compare with the combined exponent."
  ])
};
export const isFP1RootsPowersModel=(key:string):key is FP1RootsPowersModel=>Object.hasOwn(fp1RootsPowersLabs,key);
