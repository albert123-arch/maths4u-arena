import type {Activity} from "./public-activities";
import {binomialRow} from "./public-am-binomial-tools";

export type P1BinomialApproximationsModel="p1SmallInput"|"p1TruncateRow"|"p1TailBound"|"p1RoundingTest"|"p1CoupledRange";
// n, constant, coefficient of x, preset cut for a rounding experiment.
// An input tick is one hundredth. All contributions use integer units of 10^(-2n).
const samples=[[5,1,2,2],[4,1,-3,2],[4,2,1,2],[3,3,-2,1],[6,1,-1,2],[4,1,1,2],[3,1,1,1],[5,1,1,3]];
// k+b, left end, right end, inclusion of each end.
const ranges=[[2,-1,3,0,0],[4,0,3,1,0],[0,-2,1,0,1],[3,2,4,1,0],[-2,-3,-1,0,0],[1,-1,2,1,1]];
const raised=(n:number)=>"⁰¹²³⁴⁵⁶"[n];
const sum=(numbers:number[])=>numbers.reduce((a,b)=>a+b,0);
export function scaledText(units:number,places:number,fixed=false){
  const s=String(Math.abs(units)).padStart(places+1,"0");
  const tail=places?s.slice(-places):"";
  const digits=fixed?tail:tail.replace(/0+$/,"");
  return (units<0?"-":"")+(places?s.slice(0,-places):s)+(digits?"."+digits:"");
}
function rounded(units:number,places:number,dp:number){
  const block=10**(places-dp);
  const magnitude=Math.abs(units);
  const value=Math.floor(magnitude/block)+(2*(magnitude%block)>=block?1:0);
  return scaledText(Math.sign(units)*value,dp,true);
}
function combined(step:number,k:number,product:boolean){
  const [s,lo,hi,l,r]=ranges[k-1],point=step/2,b=s-point;
  const value=(x:number)=>x*x+(s-x)**2+(product?4*x*(s-x):0);
  const allowed=(x:number)=>(x>lo||!!l&&x===lo)&&(x<hi||!!r&&x===hi);
  const vertex=s/2;
  const points=[lo,hi,...(vertex>lo&&vertex<hi?[vertex]:[])];
  const low=Math.min(...points.map(value)),high=Math.max(...points.map(value));
  const included=(v:number)=>points.some(x=>allowed(x)&&value(x)===v);
  const range=(included(low)?"[":"(")+low+", "+high+(included(high)?"]":")");
  const label=lo+(l?" ≤ ":" < ")+"k"+(r?" ≤ ":" < ")+hi;
  const operation=product?"Product":"Sum";
  const formula="c_2=k^2+b^2"+(product?"+4kb":"")+",\\quad b="+s+"-k";
  const report=operation+". k = "+point+". b = "+b+". Quadratic "+value(point)+". "+
    (allowed(point)?"Allowed.":"Excluded.")+" Range "+range+".";
  return {s,lo,hi,l,r,point,b,value,allowed,vertex,low,high,range,label,operation,report,formula};
}
export function approximationTrial(model:P1BinomialApproximationsModel,[step,k,control,view]:number[]){
  const input=model==="p1SmallInput",cut=model==="p1TruncateRow",bound=model==="p1TailBound";
  const rounding=model==="p1RoundingTest",pair=model==="p1CoupledRange";
  if(pair){
    const t=combined(step,k,!!control);
    return {pair:true as const,step,k,control,view,...t,title:"Match the allowed range",caption:"k = "+t.point+" · b = "+t.b,
      hint:"The two squares have linear coefficient 2(k + b) when added or multiplied. The product gains the cross term 4kb. A hollow end is excluded."};
  }
  const [n,a,b,preset]=samples[k-1];
  const places=2*n,tick=cut?control:step;
  const degree=Math.min(n,cut?step:rounding?preset:control);
  const parts=binomialRow(n,100*a,b*tick).map(v=>v||0);
  const base=100*a+b*tick;
  const exact=base**n,estimate=sum(parts.slice(0,degree+1));
  const tail=parts.slice(degree+1),rest=sum(tail);
  const cap=sum(tail.map(Math.abs)),error=Math.abs(rest);
  const show=(v:number)=>scaledText(v,places);
  const dp=rounding?control:2;
  const exactResult=rounded(exact,places,dp),estimateResult=rounded(estimate,places,dp);
  const agree=exactResult===estimateResult;
  const baseText=scaledText(base,2),xText=scaledText(tick,2);
  const label="("+a+(b<0?" − ":" + ")+(Math.abs(b)===1?"":Math.abs(b))+"x)"+raised(n);
  const title=input?"Match the base":cut?"Choose the last retained term":bound?"Measure the omitted part":"Check the rounded result";
  const caption=cut?"Keep through degree "+step:"Input x = "+xText;
  const hint=input?"Solve for x inside the bracket. The size of x and the size of the whole base are different quantities.":
    cut?"The constant is always included. Each additional degree moves a signed contribution from the tail into the estimate.":
    bound?"The remainder is exact minus estimate. Its magnitude cannot exceed the sum of the magnitudes of all omitted contributions.":
    "Round each result only once. At an exact halfway point round away from zero. A small error can still cross a rounding boundary.";
  const formula=bound?"|R_{"+degree+"}|="+show(error)+"\\le "+show(cap):
    "P_{"+degree+"}="+show(estimate)+",\\quad R_{"+degree+"}="+show(rest);
  const report="Base "+baseText+". Estimate "+show(estimate)+". Exact "+show(exact)+". Remainder "+show(rest)+"."+
    (bound?" Bound "+show(cap)+".":"")+(rounding?" Rounded "+estimateResult+" and "+exactResult+". "+(agree?"Agree.":"Differ."):"");
  return {pair:false as const,input,cut,bound,rounding,step,k,control,view,n,a,b,places,tick,degree,parts,base,exact,estimate,tail,rest,cap,error,
    show,dp,exactResult,estimateResult,agree,baseText,xText,label,title,caption,hint,formula,report};
}

function lab(title:string,model:P1BinomialApproximationsModel,probe:Activity["fields"][number],
  option:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[probe,["Case",1,model==="p1CoupledRange"?ranges.length:samples.length,1],option,["View",0,2,1]],guide,
    result:v=>approximationTrial(model,v).report};
}
const input:Activity["fields"][number]=["Input in hundredths",-10,10,1];
const degree:Activity["fields"][number]=["Cut after degree",0,6,1];
export const p1BinomialApproximationsLabs:Record<P1BinomialApproximationsModel,Activity>={
  p1SmallInput:lab("Choose the correct increment","p1SmallInput",input,degree,[
    "Match the expression inside the bracket to the desired base.","Test a negative input, then a positive one.","Increase the cut until the complete polynomial is included."
  ]),
  p1TruncateRow:lab("Move the cut through the expansion","p1TruncateRow",degree,input,[
    "Set the input in hundredths.","Inspect the signs of the terms after the constant.","Change the cut and compare the estimate with the exact value."
  ]),
  p1TailBound:lab("Bound a signed remainder","p1TailBound",input,degree,[
    "Compare the signed remainder with the absolute error.","Reverse the sign of the input.","Test when the bound equals the error and when it is larger."
  ]),
  p1RoundingTest:lab("Test a requested precision","p1RoundingTest",input,["Decimal places",0,5,1],[
    "Read the preset last degree.","Compare the rounded estimate and rounded exact value.","Change precision and test whether agreement persists."
  ]),
  p1CoupledRange:lab("Link two squares by their linear coefficient","p1CoupledRange",["Twice k",-8,10,1],["Use product",0,1,1],[
    "The two squares are (1 + kx)² and (1 + bx)². Keep their combined linear coefficient fixed.","Track the vertex and check whether each endpoint is included.","Switch from the sum to the product and compare the attainable ranges."
  ])
};
export const isP1BinomialApproximationsModel=(key:string):key is P1BinomialApproximationsModel=>Object.hasOwn(p1BinomialApproximationsLabs,key);
