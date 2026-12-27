import type {Activity} from "./public-activities";
import {decimal,expression,polynomial,type Coefficients} from "./public-am-derived-function-tools";
import {gradientRoots} from "./public-p1-tangent-lines-tools";

export type P1StationaryModel="p1GradientIntervals"|"p1StationarySet"|"p1TurningTest"|"p1DomainBreak"|"p1EndpointRange";
type Curve={
  name:string;rule:string;value:(x:number)=>number;slope:(x:number)=>number;second:(x:number)=>number;
  roots:number[];range:[number,number];scale:number;
};
const tex=(v:string)=>v.replaceAll("−","-").replaceAll("²","^2").replaceAll("³","^3");
function cubic(c:Coefficients,lo:number,hi:number,scale:number):Curve{
  const [a,b,d]=c;
  const {value,slope}=polynomial(c);
  return {name:expression(c),rule:tex(expression([0,3*a,2*b,d])),value,slope,second:x=>6*a*x+2*b,
    roots:gradientRoots(3*a,2*b,d)!,range:[lo,hi],scale};
}
const curves:Curve[]=[
  cubic([1,0,-3,1],-2,2,8),cubic([2,-3,-12,4],-1,3,23),cubic([0,-1,4,3],0,3,11),
  cubic([1,-3,3,1],-1,2,9),
  {name:"x⁴−8x²+7",rule:"4x(x^2-4)",value:x=>x**4-8*x*x+7,slope:x=>4*x*(x*x-4),second:x=>12*x*x-16,
    roots:[-2,0,2],range:[-3,3],scale:19},
  cubic([1,0,3,-2],-1,2,16),
  {name:"(x+1)⁴+2",rule:"4(x+1)^3",value:x=>(x+1)**4+2,slope:x=>4*(x+1)**3,second:x=>12*(x+1)**2,
    roots:[-1],range:[-2,0],scale:10},
  {name:"5−x⁴",rule:"-4x^3",value:x=>5-x**4,slope:x=>-4*x**3,second:x=>-12*x*x,
    roots:[0],range:[-2,1],scale:14},
  cubic([0,1,-2,4],0,4,16)
];
const gaps=[[0,4],[1,1],[-1,4],[0,-1],[0,9]];
function reciprocal(h:number,b:number):Curve{
  const base=h===0?"x":h<0?"(x+"+(-h)+")":"(x−"+h+")";
  return {name:"x"+(b<0?"−":"+")+Math.abs(b)+"/"+base,rule:"1-"+(b<0?"("+b+")":b)+"/"+tex(base)+"^2",
    value:x=>x+b/(x-h),slope:x=>1-b/(x-h)**2,second:x=>2*b/(x-h)**3,
    roots:b<0?[]:[h-Math.sqrt(b),h+Math.sqrt(b)],range:[-4,4],scale:11};
}
const sign=(v:number)=>v>0?"+":v<0?"−":"0";
const describe=(v:number)=>v>0?"Positive":v<0?"Negative":"Stationary";
export function stationaryTrial(model:P1StationaryModel,[step,k,control,view]:number[]){
  const chart=model==="p1GradientIntervals",set=model==="p1StationarySet",test=model==="p1TurningTest";
  const broken=model==="p1DomainBreak",range=model==="p1EndpointRange";
  const x=step/2,lift=set?control:0,delta=test?control/8:.25;
  const [h,b]=gaps[k-1]??[0,1];
  const curve=broken?reciprocal(h,b):curves[k-1],{slope,second}=curve;
  const [lo,hi]=curve.range;
  const leftClosed=control===0||control===2,rightClosed=control===0||control===1;
  const allowed=(z:number)=>broken?control===1?z>h:control===2?z<h:z!==h:
    !range||(z>lo||leftClosed&&z===lo)&&(z<hi||rightClosed&&z===hi);
  const value=(z:number)=>curve.value(z)+lift;
  const candidates=[lo,...curve.roots.filter(z=>z>lo&&z<hi),hi];
  const low=Math.min(...candidates.map(value)),high=Math.max(...candidates.map(value));
  const attained=(v:number)=>candidates.some(z=>allowed(z)&&value(z)===v);
  const interval=(attained(low)?"[":"(")+decimal(low)+", "+decimal(high)+(attained(high)?"]":")");
  const roots=curve.roots.filter(allowed);
  const edges=broken?[...roots,h].sort((a,b)=>a-b):range?candidates:roots;
  const samples=Array.from(new Set([-4,...edges,4])).sort((a,b)=>a-b);
  const runs=samples.slice(1).map((v,i)=>{
    const start=samples[i],middle=(v+start)/2;
    return {start,end:v,label:allowed(middle)?sign(slope(middle)):""};
  });
  const valid=allowed(x),y=valid?value(x):null,m=valid?slope(x):null,d2=valid?second(x):null;
  const left=test?slope(x-delta):0,right=test?slope(x+delta):0;
  const type=!valid?"Excluded":m!==0?"Not stationary":left>0&&right<0?"Maximum":left<0&&right>0?"Minimum":"Neither";
  const formula="f'(x)="+curve.rule;
  const title="y = "+curve.name+(lift?" "+(lift>0?"+ ":"− ")+Math.abs(lift):"");
  const caption="Input x = "+decimal(x);
  const condition=range?(leftClosed?"[":"(")+decimal(lo)+", "+decimal(hi)+(rightClosed?"]":")"):
    broken?"x "+["≠",">","<"][control]+" "+decimal(h):"";
  const where=roots.map(decimal).join(", ")||"none";
  const hint=chart?"Mark the zeros of the derivative and read its sign between successive zeros. A positive derivative means the original curve rises there.":
    set?"Solve for every zero of the derivative, then use the original function for each height. A vertical shift changes the heights only.":
    test?"At a stationary point a positive second derivative gives a minimum and a negative one gives a maximum. If it vanishes, examine the signs on either side.":
    broken?"The missing input splits the domain even if the derivative has the same sign on both sides. A gap cannot be a stationary point.":
    "Compare interior stationary heights with both endpoint heights. An excluded endpoint may still give a height attained elsewhere.";
  const report=(valid?"Height "+decimal(y!)+". Slope "+decimal(m!)+". "+describe(m!)+"." : "Excluded input.")+
    (test?" Second "+decimal(d2!)+". Signs "+sign(left)+" to "+sign(right)+". "+type+".":
      range?" Domain "+condition+". Range "+interval+".":" Stationary inputs "+where+".");
  return {step,k,control,view,x,chart,set,test,broken,range,h,curve,lift,delta,lo,hi,allowed,value,slope,second,low,high,
    candidates,attained,interval,roots,runs,valid,y,m,d2,left,right,type,title,caption,formula,condition,where,hint,report};
}
function lab(title:string,model:P1StationaryModel,option:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[["Twice x",-8,8,1],["Case",1,model==="p1DomainBreak"?gaps.length:curves.length,1],option,["View",0,2,1]],
    guide,result:v=>stationaryTrial(model,v).report};
}
export const p1StationaryLabs:Record<P1StationaryModel,Activity>={
  p1GradientIntervals:lab("Compare the curve with its derivative","p1GradientIntervals",["Plot derivative",0,1,1],[
    "Track the sign of the slope as the input moves.","Switch to the derivative graph and find its zeros.","Decide whether each zero separates opposite signs."
  ]),
  p1StationarySet:lab("Find all stationary heights","p1StationarySet",["Vertical shift",-3,3,1],[
    "Move to each marked stationary input.","Read the height from the curve.","Change the vertical shift and check which quantities stay fixed."
  ]),
  p1TurningTest:lab("Check signs near a stationary point","p1TurningTest",["Gap in eighths",1,4,1],[
    "Move to a zero of the derivative.","Read the second derivative and predict the classification.","Compare slopes on both sides and shrink the gap."
  ]),
  p1DomainBreak:lab("Separate the branches","p1DomainBreak",["Domain choice",0,2,1],[
    "Find the excluded input.","Check which stationary points are on each side.","Restrict the domain to one branch and repeat the sign test."
  ]),
  p1EndpointRange:lab("Test endpoint inclusion","p1EndpointRange",["Endpoint choice",0,3,1],[
    "Compare endpoint heights with all interior stationary heights.","Exclude each endpoint separately and then both.","Test whether an excluded height can be reached at another input."
  ])
};
export const isP1StationaryModel=(key:string):key is P1StationaryModel=>Object.hasOwn(p1StationaryLabs,key);
