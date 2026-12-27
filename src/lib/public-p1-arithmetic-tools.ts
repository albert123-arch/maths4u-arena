import type {Activity} from "./public-activities";
import {arithmeticTerm} from "./public-am-arithmetic-terms-tools";
import {sumAP} from "./public-am-arithmetic-sums-tools";

export type P1ArithmeticModel="p1GapSteps"|"p1PinTerms"|"p1FoldSum"|"p1PrefixDifference"|"p1IndexGate";
const patterns=[[-11,4],[24,-2.5],[15,-3],[-1,3],[13,0],[0.75,-0.5],[6,5]];
// Each pair of observations fixes a line. Keep the first point fixed while trying other slopes.
const pins=[[3,16,11,-8],[4,2,10,17],[5,-8,12,-8],[4,13,12,37],[3,15,10,43]];
const folds=[[7,4],[41,-2],[10,2],[9,3],[18,0],[5.5,1.5]];
const totals=[[-2,6],[9,4],[15,-2],[5,4],[13,0],[19,-3]];
const gates=[[6,2,150],[6,3,100],[17,-2,65],[18,-2,90],[6,2,70],[17,-2,72],[17,-2,80]];
export function arithmeticLab(model:P1ArithmeticModel,[n,k,control,view]:number[]){
  const gap=model==="p1GapSteps",pin=model==="p1PinTerms",fold=model==="p1FoldSum";
  const prefix=model==="p1PrefixDifference",gate=model==="p1IndexGate";
  const [i,left,j,right]=pin?pins[k-1]:[1,0,2,0];
  const [initial,step,target=0]=pin?[0,(right-left)/(j-i)]:(gap?patterns:fold?folds:prefix?totals:gates)[k-1];
  const d=step+(gap?control:pin?control/2:0);
  const a=pin?left-(i-1)*d:initial;
  const term=(r:number)=>arithmeticTerm(a,d,r),sum=(r:number)=>sumAP(a,d,r);
  const back=prefix?Math.max(0,n-control):n-1;
  const delta=sum(n)-sum(back),pair=a+term(n),error=term(j)-right;
  const symbol=["≥",">","="][gate?control:0];
  const meets=(s:number)=>control===0?s>=target:control===1?s>target:s===target;
  const points=Array.from({length:16},(_,i)=>({r:i+1,u:term(i+1),total:sum(i+1),pass:gate&&meets(sum(i+1))}));
  const hits=points.filter(t=>t.pass).map(t=>t.r);
  const title=gap?"Count the equal jumps":pin?"Pivot about a known term":fold?"Pair the sequence with its reverse":
    prefix?"Subtract two running totals":"Test whole indices";
  const condition="S(n) "+symbol+" "+target;
  const caption="n = "+n+" · "+(gap?n-1+" jumps":pin?"trial d = "+d:fold?control?"reversed copy on":"one copy":prefix?"from "+(back+1)+" to "+n:condition);
  const info=gap?"A position counts terms. The first term needs no jump. There are n − 1 changes before position n.":
    pin?"Keep the first ring fixed. A common difference that takes the line through the second ring also determines the first term.":
    fold?"Each reversed bar fills its partner to the same height. The rectangle counts every term twice, even for an odd number of columns.":
    prefix?"The earlier total removes all the terms up to its index. Move the two boundaries one step apart to isolate just one term.":
    "Only the dots represent allowed positions. Test equality separately. A falling sequence can have a rising total while its terms are positive.";
  const tex=gap?"u_{"+n+"}="+a+"+"+(n-1)+"("+d+")":
    pin?"d=\\frac{u_{"+j+"}-u_{"+i+"}}{"+j+"-"+i+"}":
    fold?"2S_{"+n+"}="+n+"("+pair+")":
    prefix?"S_{"+n+"}-S_{"+back+"}="+delta:
    "S_n="+(d/2===1?"":d/2===-1?"-":d/2)+"n^2+"+(a-d/2)+"n";
  const report=gap?"Position "+n+" uses "+(n-1)+" jumps. Term "+term(n)+". First "+a+". Difference "+d+".":
    pin?"Trial d = "+d+". First "+a+". At "+j+" the trial gives "+term(j)+". "+(error?"Miss by "+Math.abs(error)+".":"Both points match.")+" Term "+n+" is "+term(n)+".":
    fold?"Pair total "+pair+". Double sum "+2*sum(n)+". Sum "+sum(n)+".":
    prefix?"S("+n+") = "+sum(n)+". S("+back+") = "+sum(back)+". Difference "+delta+". Last term "+term(n)+".":
    "For "+condition+" from 1 to 16, valid indices are "+(hits.join(", ")||"none")+". At "+n+" the sum is "+sum(n)+". "+(meets(sum(n))?"Pass.":"Fail.");
  return {n,k,control,view,gap,pin,fold,prefix,gate,i,j,left,right,a,d,target,pair,error,back,delta,
    points,hits,term,sum,title,condition,caption,info,tex,report};
}

function lab(model:P1ArithmeticModel,title:string,count:number,control:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[["Index n",1,16,1],["Case",1,count,1],control,["View",0,2,1]],guide,result:v=>arithmeticLab(model,v).report};
}
export const p1ArithmeticLabs:Record<P1ArithmeticModel,Activity>={
  p1GapSteps:lab("p1GapSteps","Trace a discrete sequence",patterns.length,["Adjust difference",-2,2,1],[
    "Start at position one. Count the jumps to your chosen term.","Change the difference without moving the first point.","Use a negative or zero step and compare the shape."
  ]),
  p1PinTerms:lab("p1PinTerms","Fit two observations",pins.length,["Trial offset in halves",-4,4,1],[
    "Read both fixed observations.","Adjust the slope until both points meet their rings.","Drag the index back to one to recover the first term."
  ]),
  p1FoldSum:lab("p1FoldSum","Build a double sum",folds.length,["Reverse copy",0,1,1],[
    "Choose the number of bars.","Put a reversed copy above the first set.","Compare the middle pair for odd and even lengths."
  ]),
  p1PrefixDifference:lab("p1PrefixDifference","Take a block out of a total",totals.length,["Block length up to n",1,6,1],[
    "Drag the right boundary to a new total.","Change the block length and track the earlier total, stopping at zero.","Set the length to one to recover a term."
  ]),
  p1IndexGate:lab("p1IndexGate","Check integer thresholds",gates.length,["Comparison",0,2,1],[
    "Read the target and choose the comparison.","Move across the dots and compare neighbouring sums.","Find all qualifying indices from 1 to 16, then justify the result algebraically."
  ])
};
export const isP1ArithmeticModel=(key:string):key is P1ArithmeticModel=>Object.hasOwn(p1ArithmeticLabs,key);
