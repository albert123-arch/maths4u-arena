import type {Activity} from "./public-activities";
import {gpTerm} from "./public-am-geometric-terms-tools";
import {finiteGP} from "./public-am-geometric-sums-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";

export type P1GeometricModel="p1MultiplyTerms"|"p1RatioSign"|"p1ShiftSeries"|"p1Convergence"|"p1SignedTail";
const sequences=[[5,-2],[-96,-.5],[11,0],[48,.5],[-3,1.5],[7,1]];
// First observation, last observation and magnitude of the trial ratio.
const clues=[[2,6,6,96,2],[3,20,6,-2.5,.5],[4,-27,7,729,3],[3,8,7,.5,.5]];
const rows=[[3,2],[32,-.5],[7,1],[13,-1],[1,2],[12,0]];
const starts=[9,6,12,36,15,-6];
const tails=[[12,-.5],[18,.5],[9,-.5],[15,-.25],[-6,.5],[24,-.5],[60,-.5],[20,.5],[8,0]];
export const gpLabel=(x:number)=>ratioLabel(x,1);
const tex=(v:string)=>v.includes("/")?"\\frac{"+v.replace("/","}{")+"}":v;
export function geometricLab(model:P1GeometricModel,[n,k,control,view]:number[]){
  const terms=model==="p1MultiplyTerms",sign=model==="p1RatioSign",shift=model==="p1ShiftSeries";
  const limit=model==="p1Convergence",tail=model==="p1SignedTail";
  const [i,left,j,right,magnitude]=sign?clues[k-1]:[1,0,2,0,1];
  const [first,ratio]=sign?[0,control?-magnitude:magnitude]:limit?[starts[k-1],control/4]:(terms?sequences:shift?rows:tails)[k-1];
  const r=ratio,a=sign?left/r**(i-1):first;
  const term=(p:number)=>gpTerm(a,r,p),sum=(p:number)=>finiteGP(a,r,p);
  const value=term(n),total=sum(n),next=term(n+1),match=term(j)===right;
  const converges=Math.abs(r)<1,goal=converges?a/(1-r):null;
  const exact=converges?ratioLabel(a,1-r):"none",remainder=converges?ratioLabel(next,1-r):"none";
  const mode=terms?control===1:limit||tail;
  const points=Array.from({length:10},(_,idx)=>{
    const index=idx+1;
    return {index,u:term(index),s:sum(index),y:mode?sum(index):term(index)};
  });
  const title=terms?"Follow the multiplications":sign?"Compare the two signs":shift?"Slide the second row":
    limit?"Does the sum settle?":"Measure the signed remainder";
  const caption="n = "+n+" · "+(terms?mode?"running totals":"terms":sign?"trial r = "+gpLabel(r):shift?"columns in each row":
    limit?"r = "+gpLabel(r):control?"absolute error":"signed remainder");
  const info=terms?"Move one index at a time. One fixed multiplier can shrink the size and reverse the sign in the same step.":
    sign?"Each sign has its own implied first term. Both trials fit the earlier ring. Test the later ring before accepting a ratio.":
    shift?r===1?"The two rows coincide in value and subtract to zero. Count n equal terms directly.":
      "Multiplying by r moves each term to its successor. Subtract the rows. Only the first term above and the extra term below remain.":
    limit?"With a non-zero first term, the power of r must tend to zero. Test both boundary ratios and a negative ratio strictly between them.":
    "Start at the current sum and move to the limit. A downward move gives a negative remainder. The absolute error records only the size.";
  const f=gpLabel,dist=remainder.replace("-","");
  const formula=terms?n===1?"u_1=a="+tex(f(a)):"u_{"+n+"}="+tex(f(a))+"\\left("+tex(f(r))+"\\right)^{"+(n-1)+"}":
    sign?"r^{"+(j-i)+"}=\\frac{u_{"+j+"}}{u_{"+i+"}}="+tex(ratioLabel(right,left)):
    shift?r===1?"S_{"+n+"}="+n+"\\times "+a:"(1-r)S_{"+n+"}=a-ar^{"+n+"}":
    limit?converges?"S_\\infty=\\frac{a}{1-r}="+tex(exact):"|r|\\ge 1":
    "S_\\infty-S_{"+n+"}=\\frac{ar^{"+n+"}}{1-r}="+tex(remainder);
  const report=terms?"Term "+n+" is "+f(value)+". Partial sum "+f(total)+". Multiplications "+(n-1)+".":
    sign?"Trial r = "+f(r)+". First "+f(a)+". At "+j+" get "+f(term(j))+". "+(match?"Both observations fit.":"Second observation fails."):
    shift?"First "+f(a)+". Extra term "+f(next)+". "+(r===1?"Use n equal terms. ":"Difference "+f(a-next)+". ")+"Sum "+f(total)+".":
    limit?"At "+n+" the sum is "+f(total)+". "+(converges?"Converges to "+exact+".":"No finite limit."):
    "Sum "+f(total)+". Limit "+exact+". Signed remainder "+remainder+". Absolute error "+dist+".";
  return {n,k,control,view,terms,sign,shift,limit,tail,i,left,j,right,r,a,term,sum,value,total,next,match,converges,
    goal,exact,remainder,dist,mode,points,title,caption,info,formula,report};
}

function lab(title:string,model:P1GeometricModel,count:number,option:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[["Index n",1,10,1],["Case",1,count,1],option,["View",0,2,1]],guide,result:v=>geometricLab(model,v).report};
}
export const p1GeometricLabs:Record<P1GeometricModel,Activity>={
  p1MultiplyTerms:lab("Compare terms with partial sums","p1MultiplyTerms",sequences.length,["Show totals",0,1,1],[
    "Step across the positions and read each term.","Predict the effect of a negative multiplier.","Switch to running totals and compare the first two positions."
  ]),
  p1RatioSign:lab("Rebuild from two known terms","p1RatioSign",clues.length,["Negative trial",0,1,1],[
    "Count the jumps between the two rings.","Switch the sign and track the first term.","Check whether the later observation still fits."
  ]),
  p1ShiftSeries:lab("Cancel matching powers","p1ShiftSeries",rows.length,["Cancel overlaps",0,1,1],[
    "Match the powers shared by both rows.","Cross out matching terms and inspect the two ends.","Set r equal to one and explain why division fails."
  ]),
  p1Convergence:lab("Change the common ratio","p1Convergence",starts.length,["Ratio in quarters",-6,6,1],[
    "Change r on both sides of zero.","Compare totals when the magnitude of r crosses one.","Use the condition on r to check any proposed limit."
  ]),
  p1SignedTail:lab("Read a signed gap","p1SignedTail",tails.length,["Show absolute error",0,1,1],[
    "Read the partial sum and the limit.","Track the direction of the correction as n increases.","Switch to absolute error before comparing to a tolerance."
  ])
};
export const isP1GeometricModel=(key:string):key is P1GeometricModel=>Object.hasOwn(p1GeometricLabs,key);
