import type {Activity} from "./public-activities";

export type P3PolynomialDivisionModel="p3DivisionIdentity"|"p3MonicSteps"|"p3ScaledSteps"|"p3QuadraticSteps"|"p3TransferTerm";
// Descending coefficients of divisor, quotient, remainder and an optional term to transfer.
type Division=[number[],number[],number[],number?];
const examples:Record<P3PolynomialDivisionModel,Division[]>={
  p3DivisionIdentity:[[[1,2],[1,-3],[4]],[[1,-1],[2,0,-1],[0]],[[1,0,2],[1,1],[2,-3]],[[2,1],[1,-2],[3]],[[1,-3],[1,0,2,-1],[-2]]],
  p3MonicSteps:[[[1,-2],[1,3,1],[5]],[[1,2],[1,-2,3],[-4]],[[1,-1],[2,0,3],[0]],[[1,3],[1,-1,3],[-2]],[[1,-3],[2,1,-2],[6]]],
  p3ScaledSteps:[[[2,-1],[3,2,-1],[4]],[[2,3],[1,-2,3],[-2]],[[3,-2],[2,1,0],[5]],[[2,1],[2,-1,1],[0]],[[-2,3],[-1,3,2],[1]]],
  p3QuadraticSteps:[[[1,1,2],[1,-1,3],[2,-1]],[[1,0,-2],[1,2,4],[-1,5]],[[1,-1,1],[2,2,-1],[0,0]],[[2,0,1],[1,-2,3],[3,-4]],[[1,2,-1],[1,-2,5],[0,2]]],
  p3TransferTerm:[[[1,-1,2],[2,1],[3,-2],2],[[1,1],[1,1,-1],[5],-3],[[2,1,-1],[1,0,4],[0,1],1],[[1,-2],[2,3,1],[0],4],[[1,0,3],[1,3],[2,0],-2]]
};
const times=(a:number[],b:number[])=>{
  const p=Array<number>(a.length+b.length-1).fill(0);
  a.forEach((x,i)=>b.forEach((y,j)=>p[i+j]+=x*y));
  return p;
};
const plus=(a:number[],b:number[],scale=1)=>{
  const n=Math.max(a.length,b.length);
  return Array.from({length:n},(_,i)=>(a[i+a.length-n]??0)+scale*(b[i+b.length-n]??0));
};
const evaluate=(p:number[],x:number)=>p.reduce((y,c)=>y*x+c,0);
export const polyTerms=(p:number[])=>p.map((n,i)=>{
  const power=p.length-1-i;
  if(!n)return "";
  const coefficient=power&&Math.abs(n)===1?"":String(Math.abs(n));
  return (n>0?"+":"-")+coefficient+(power===0?"":power===1?"x":"x^"+power);
}).join("").replace(/^\+/,"")||"0";

export function polynomialDivisionTrial(model:P3PolynomialDivisionModel,[probe,k,t,view]:number[]){
  const identity=model==="p3DivisionIdentity",repair=model==="p3TransferTerm";
  const [d,q,r,move=0]=examples[model][k],product=times(d,q),p=plus(product,r);
  const power=identity||repair?0:3-t,x=identity?probe:repair?t:0;
  const previous=repair?plus(q,[-move]):identity?q:q.map((n,i)=>i<t-1?n:0);
  const residual=plus(p,times(d,previous),-1);
  const want=identity?0:repair?move:q[t-1],trial=[probe,...Array<number>(power).fill(0)];
  const change=identity?[t]:times(d,trial);
  const current=identity?previous:plus(previous,trial);
  const rest=identity?plus(residual,change):plus(residual,change,-1);
  const leading=repair?d.length-1:identity?0:power+d.length-1;
  const complete=identity||repair||t===3;
  const valid=identity?t===0:probe===want;
  const delta=identity?t:rest[rest.length-1-leading];
  const title=identity?"Test the division identity":repair?"Transfer a multiple of D":
    model==="p3MonicSteps"?"Divide by a monic linear term":model==="p3ScaledSteps"?"Respect the leading coefficient":"Divide by a quadratic";
  const caption=identity?"Test at x = "+x:repair?"Add "+probe+" to the quotient":"Trial coefficient = "+probe;
  const check=[evaluate(p,x),evaluate(d,x),evaluate(current,x),evaluate(rest,x)];
  const [total,factor,value,remain]=check;
  const numberCheck="At x = "+x+", P = "+total+" and DQ + R = "+(factor*value+remain)+".";
  const result=valid?"Q = "+polyTerms(current)+", R = "+polyTerms(rest)+".":"";
  const status=valid?complete?"Division complete":"Column cleared":identity?"Identity fails":repair?"Reduce the degree":"Column still nonzero";
  const report=identity||repair?numberCheck+" "+status+"."+(result?" "+result:""):
    "Step "+t+". "+status+". "+(complete&&valid?result:"Residual = "+polyTerms(rest)+".");
  const hint=identity?"A single mismatch disproves the identity. Agreement at one input alone cannot prove it. Compare every coefficient.":
    repair?"Adding a constant to Q and subtracting the same multiple of D from R preserves the total. Finish only when the remaining degree is lower than the divisor degree.":
    "Use the highlighted power. Divide its coefficient by the leading coefficient of D. Subtract the entire product, including negative terms. Earlier columns are already cleared.";
  const formula=identity?"P-DQ=R":repair?"D(Q+c)+(R-cD)=DQ+R":
    "\\frac{"+residual[residual.length-1-leading]+"}{"+d[0]+"}="+want;
  const original=identity?[p,times(d,q),plus(times(d,q),rest)]:[residual,change,rest];
  const rows=original.map(line=>plus(Array<number>(5).fill(0),line));
  return {identity,repair,probe,k,t,view,d,q,r,p,x,power,previous,residual,want,current,rest,leading,valid,complete,delta,
    title,caption,check,status,report,hint,formula,rows};
}

function lab(model:P3PolynomialDivisionModel,title:string,guide:Activity["guide"]):Activity{
  const test=model==="p3DivisionIdentity",transfer=model==="p3TransferTerm";
  return {title,fields:[test?["Input",-3,3,1]:[transfer?"Transfer":"Coefficient",-5,5,1],["Example",0,4,1],
    test?["Remainder error",-2,2,1]:transfer?["Input",-3,3,1]:["Step",1,3,1],["View",0,2,1]],
    guide,result:v=>polynomialDivisionTrial(model,v).report};
}
export const p3PolynomialDivisionLabs:Record<P3PolynomialDivisionModel,Activity>={
  p3DivisionIdentity:lab("p3DivisionIdentity","Check a proposed remainder",[
    "Read Q and the proposed R.","Try several inputs, then change the remainder error.","Match every coefficient of P with DQ + R."
  ]),
  p3MonicSteps:lab("p3MonicSteps","Clear one power at a time",[
    "Find the leading term still to remove.","Choose a coefficient to clear its column.","Advance to the next step with earlier columns solved."
  ]),
  p3ScaledSteps:lab("p3ScaledSteps","Compare leading coefficients",[
    "Inspect the first coefficient of D.","Find a trial term whose product clears the highlighted power.","Test a negative leading coefficient."
  ]),
  p3QuadraticSteps:lab("p3QuadraticSteps","Leave a linear remainder",[
    "Align the three divisor coefficients.","Try each step, including a missing power.","Stop after the quadratic column and read the last two entries."
  ]),
  p3TransferTerm:lab("p3TransferTerm","Repair an oversized remainder",[
    "Identify the highest term of the proposed remainder.","Transfer a multiple of D to cancel it.","Test the total and the degree separately."
  ])
};
export const isP3PolynomialDivisionModel=(key:string):key is P3PolynomialDivisionModel=>Object.hasOwn(p3PolynomialDivisionLabs,key);
