import type {Activity} from "./public-activities";

export type P1CompositeModel="p1CompositionOrder"|"p1DomainFit"|"p1InputCut"|"p1RangeTrack"|"p1CancelledHole";
export type Segment={lo:number;hi:number;left:boolean;right:boolean};
const interval=(lo:number,hi:number,left=true,right=true):Segment=>({
  lo,hi,left:Number.isFinite(lo)&&left,right:Number.isFinite(hi)&&right
});
export const insideInterval=(v:number,s:Segment)=>(v>s.lo||v===s.lo&&s.left)&&(v<s.hi||v===s.hi&&s.right);
function limits(s:Segment,v:string){
  const a=Number.isFinite(s.lo)?s.lo+(s.left?" ≤ ":" < "):"";
  const b=Number.isFinite(s.hi)?(s.right?" ≤ ":" < ")+s.hi:"";
  return a+v+b;
}
const except=(a:number)=>[interval(-Infinity,a,true,false),interval(a,Infinity,false)];
const shift=(variable:string,h:number)=>variable+(h>0?"-"+h:h<0?"+"+(-h):"");

function order(x:number,caseNo:number,action:number){
  const pair=[
    [{tex:"2x-1",map:(t:number)=>2*t-1},{tex:"x^2+2",map:(t:number)=>t*t+2}],
    [{tex:"3-x",map:(t:number)=>3-t},{tex:"2x+5",map:(t:number)=>2*t+5}],
    [{tex:"x^2",map:(t:number)=>t*t},{tex:"x+4",map:(t:number)=>t+4}],
    [{tex:"x-2",map:(t:number)=>t-2},{tex:"3x",map:(t:number)=>3*t}]
  ][caseNo-1];
  const label=["gf","fg","ff","gg"][action];
  const middle=pair[label[1]==="f"?0:1].map(x),result=pair[label[0]==="f"?0:1].map(middle);
  return {kind:"order" as const,x,label,middle,result,tex:"f(x)="+pair[0].tex+",\\quad g(x)="+pair[1].tex,
    title:label+" · "+label[1]+" then "+label[0],caption:"Starting value = "+x,
    report:label[1]+"("+x+") = "+middle+". "+label+"("+x+") = "+result+".",
    hint:"The inner input replaces every x in the outer rule. In a repeated function the same rule acts twice."};
}

function fit(b:number,rule:number,open:number){
  const strict=rule===2,missing=rule===3;
  const range=interval(-1,2*b-1,true,!open);
  const accepted=missing?except(5):[interval(-Infinity,5,true,!strict)];
  const valid=missing?!insideInterval(5,range):range.hi<5||range.hi===5&&(!strict||!range.right);
  const tex=missing?"\\dfrac{1}{u-5}":strict?"\\dfrac{1}{\\sqrt{5-u}}":"\\sqrt{5-u}";
  return {kind:"fit" as const,b,rule,open,range,accepted,valid,tex,title:"Range of f against domain of g",
    caption:"Upper input limit b = "+b,report:"Range: "+limits(range,"u")+". "+(valid?"All inputs work.":"Restrict the domain first."),
    hint:"Every value of f must be accepted by g. A missing point inside an interval matters even when both endpoints work."};
}

function restrict(x:number,rule:number,operation:number){
  const [tex,u,a,b]=([
    ["x+2",x+2,-2,Infinity],["4-x",4-x,-Infinity,4],["2x-2",2*x-2,1,Infinity],
    ["x^2-4",x*x-4,-2,2],["9-x^2",9-x*x,-3,3]
  ] as const)[rule-1];
  const allowZero=operation===1,excludeZeros=operation===3;
  const zeros=[a,b].filter(Number.isFinite);
  const permitted=excludeZeros?(zeros.length===1?except(zeros[0]):
    [interval(-Infinity,a,true,false),interval(a,b,false,false),interval(b,Infinity,false)]):
    rule===4?[interval(-Infinity,a,true,allowZero),interval(b,Infinity,allowZero)]:[interval(a,b,allowZero,allowZero)];
  const ok=permitted.some(s=>insideInterval(x,s));
  const value=!ok?null:excludeZeros?1/u:allowZero?Math.sqrt(u):1/Math.sqrt(u);
  const outer=["\\sqrt u","\\dfrac1{\\sqrt u}","\\dfrac1u"][operation-1];
  const description=excludeZeros?"x ≠ "+zeros.join(" and x ≠ "):permitted.map(s=>limits(s,"x")).join(" or ");
  return {kind:"restrict" as const,x,u,tex,outer,permitted,ok,value,description,title:"Test the intermediate value",
    caption:"Trial x = "+x,report:"f("+x+") = "+u+". "+(ok?"Accepted.":"Blocked.")+" Restriction: "+description+".",
    hint:"Start with f on the real numbers. Restrict its inputs so that the result meets the square root or divisor condition in g."};
}

function trace(step:number,h:number,ends:number){
  const x=step/2;
  const domain=interval(-2,2,!(ends&1),!(ends&2));
  const middle=interval(-2-h,2-h,domain.left,domain.right);
  const low=Math.max(Math.abs(h)-2,0)**2,high=(Math.abs(h)+2)**2;
  const reached=(v:number)=>insideInterval(Math.sqrt(v),middle)||insideInterval(-Math.sqrt(v),middle);
  const range=interval(low,high,reached(low),reached(high));
  const ok=insideInterval(x,domain),u=x-h;
  return {kind:"trace" as const,x,h,domain,middle,range,ok,u,y:u*u,tex:shift("x",h),title:limits(domain,"x"),
    caption:"Trial x = "+x,report:(ok?"u = "+u+". y = "+u*u+".":"Input excluded.")+" Range: "+limits(range,"y")+".",
    hint:"Find the interval of u before squaring. Test whether zero occurs, and check both signs before excluding an endpoint height."};
}

function hole(x:number,a:number,c:number){
  const y=2*(x-a)+c;
  return {kind:"hole" as const,x,a,c,y,tex:"\\dfrac{1}{"+shift("x",a)+"}",outer:shift("\\dfrac{2}{u}",-c),
    input:except(a),output:except(c),title:"Track the missing value",caption:"Trial x = "+x,
    report:(x===a?"Undefined.":"gf("+x+") = "+y+".")+" Exclude x = "+a+" and y = "+c+".",
    hint:"A simplified formula inherits the original input restriction. Locate the height the missing input would have produced."};
}

export function compositeTrial(model:P1CompositeModel,[step,index,action,view]:number[]){
  const data=model==="p1CompositionOrder"?order(step,index,action):model==="p1DomainFit"?fit(step,index,action):
    model==="p1InputCut"?restrict(step,index,action):model==="p1RangeTrack"?trace(step,index,action):hole(step,index,action);
  return {...data,step,index,action,view};
}
function lab(model:P1CompositeModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>compositeTrial(model,v).report};
}
export const p1CompositeLabs:Record<P1CompositeModel,Activity>={
  p1CompositionOrder:lab("p1CompositionOrder","Substitute a whole expression",[["Input",-4,4,1],["Rules",1,4,1],["Order",0,3,1]],[
    "Trace the inner function first.","Change the order or repeat a rule.","Explain why a squared expression needs brackets."
  ]),
  p1DomainFit:lab("p1DomainFit","Fit the entire range",[["Upper input bound",1,5,1],["Outer rule",1,3,1],["Open end",0,1,1]],[
    "Compare the arrows' landing interval with the accepted inputs.","Set the upper limit at 3 and open the endpoint.","Explain why a missing value in the middle can also prevent composition."
  ]),
  p1InputCut:lab("p1InputCut","Restrict the original domain",[["Input",-5,5,1],["First rule",1,5,1],["Outer rule",1,3,1]],[
    "Write the condition on the intermediate value.","Solve it for x, then test each marked end.","Explain the difference between a square root and its reciprocal."
  ]),
  p1RangeTrack:lab("p1RangeTrack","Trace both ranges",[["Input in halves",-4,4,1],["Shift",-3,3,1],["Open ends",0,3,1]],[
    "Compare the x and u intervals.","Move the shift so zero enters or leaves the middle interval.","Explain how the two opposite inputs for a square affect the end heights."
  ]),
  p1CancelledHole:lab("p1CancelledHole","Keep a missing input",[["Input",-4,4,1],["Input hole",-2,2,1],["Output shift",-2,2,1]],[
    "Identify the undefined input of the reciprocal.","Change the output shift and locate the new gap.","Explain why cancelling the two reciprocals cannot restore the missing input."
  ])
};
export const isP1CompositeModel=(key:string):key is P1CompositeModel=>Object.hasOwn(p1CompositeLabs,key);
