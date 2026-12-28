import type {Activity} from "./public-activities";
import {decimal} from "./public-am-derived-function-tools";

export type P1AccumulationModel="p1TwoConstants"|"p1FixedTurn"|"p1TwoLevels"|"p1IntegralParameter"|"p1RateBalance";
type Fn=(x:number)=>number;
type Curve={d2:string;primitive:string;second:Fn;gradient:Fn;value:Fn;h:number;anchors:[number,number,number]};
const curves:Curve[]=[
  {d2:"6x",primitive:"x^3",second:x=>6*x,gradient:x=>3*x*x,value:x=>x**3,h:1,anchors:[-1,2,2]},
  {d2:"4",primitive:"2x^2",second:()=>4,gradient:x=>4*x,value:x=>2*x*x,h:-1,anchors:[0,1,2]},
  {d2:"−2",primitive:"-x^2",second:()=>-2,gradient:x=>-2*x,value:x=>-x*x,h:2,anchors:[-1,0,1]},
  {d2:"12x²",primitive:"x^4",second:x=>12*x*x,gradient:x=>4*x**3,value:x=>x**4,h:0,anchors:[-1,1,1]},
  {d2:"6x − 6",primitive:"x^3-3x^2",second:x=>6*x-6,gradient:x=>3*x*x-6*x,value:x=>x**3-3*x*x,h:2,anchors:[1,0,3]}
];
type Integral={label:string;lo:number;hi:number;variable:Fn;fixed:Fn};
const functions:Integral[]=[
  {label:"kx + 2",lo:0,hi:2,variable:x=>x*x/2,fixed:x=>2*x},
  {label:"3x² + k",lo:1,hi:3,variable:x=>x,fixed:x=>x**3},
  {label:"k(2x+1)²",lo:0,hi:1,variable:x=>(2*x+1)**3/6,fixed:()=>0},
  {label:"kx + 3",lo:-2,hi:2,variable:x=>x*x/2,fixed:x=>3*x},
  {label:"k/√x",lo:1,hi:4,variable:x=>2*Math.sqrt(x),fixed:()=>0}
];
const changes=[
  {label:"6 − 2t",rate:(x:number)=>6-2*x,F:(x:number)=>6*x-x*x,roots:[3]},
  {label:"2t − 4",rate:(x:number)=>2*x-4,F:(x:number)=>x*x-4*x,roots:[2]},
  {label:"t² − 6t + 8",rate:(x:number)=>x*x-6*x+8,F:(x:number)=>x**3/3-3*x*x+8*x,roots:[2,4]},
  {label:"3 − t",rate:(x:number)=>3-x,F:(x:number)=>3*x-x*x/2,roots:[3]},
  {label:"4",rate:()=>4,F:(x:number)=>4*x,roots:[]}
];
export const levelLabel=(n:number)=>decimal(+n.toFixed(5));
const f=levelLabel;
export function accumulationTrial(model:P1AccumulationModel,v:number[]){
  const [step,k,c,view]=v;
  const initial=model==="p1TwoConstants",turn=model==="p1FixedTurn",pair=model==="p1TwoLevels",
    parameter=model==="p1IntegralParameter",rate=model==="p1RateBalance";
  const curve=curves[initial?0:k-1],{value,gradient,second,h,anchors:[l,y0,r]}=curve;
  const x=step/2;
  // F(0) and F'(0) are zero for the chosen base functions.
  const A=initial?k-5:turn?-gradient(h):((c-value(r))-(y0-value(l)))/(r-l);
  const B=initial?c:turn?c-value(h)-A*h:y0-value(l)-A*l;
  const height=(z:number)=>value(z)+A*z+B,slope=(z:number)=>gradient(z)+A;
  const rule=functions[initial?0:k-1],{lo,hi,variable,fixed}=rule;
  const m=variable(hi)-variable(lo),intercept=fixed(hi)-fixed(lo);
  const total=m*step+intercept,solution=m===0?null:(c-intercept)/m;
  const flux=changes[initial?0:k-1],cuts=[0,...flux.roots.filter(z=>z<x),x];
  const net=flux.F(x),level=c+net;
  const parts=cuts.slice(1).map((z,i)=>flux.F(z)-flux.F(cuts[i]));
  const increase=parts.reduce((a,b)=>a+Math.max(b,0),0),loss=increase-net;
  const title=rate?"Rate "+flux.label:parameter?"Integrate "+rule.label:"Second derivative "+curve.d2;
  const caption=parameter?"Trial k = "+f(step):(rate?"Time t = ":"Input x = ")+f(x);
  const constants="A = "+f(A)+" · B = "+f(B);
  const given=initial?"Initial slope "+f(A)+" · height "+f(B):turn?"Stationary at ("+f(h)+", "+f(c)+")":
    pair?"Points ("+f(l)+", "+f(y0)+") and ("+f(r)+", "+f(c)+")":parameter?"From "+lo+" to "+hi+" · target "+f(c):"Initial amount "+c;
  const equation=parameter?"I(k)="+(m===0?"":(k===3?"(13/3)":f(m))+"k"+(intercept>0?"+":""))+(intercept?intercept:""):"";
  const formula=parameter?"I(k)=k\\int_a^b u(x)\\,dx+\\int_a^b v(x)\\,dx":
    rate?"Q(t)=Q(0)+\\int_0^t R(u)\\,du":"f(x)="+curve.primitive+"+Ax+B";
  const outcome=solution===null?c===intercept?"Every k works":"No solution":"Required k = "+f(solution);
  const report=parameter?"Trial integral "+f(total)+". "+outcome+".":
    rate?"Net "+f(net)+". Amount "+f(level)+". Gain "+f(increase)+". Loss "+f(loss)+".":
    constants+". Height "+f(height(x))+". Slope "+f(slope(x))+". Second derivative "+f(second(x))+".";
  const hint=initial?"Change the initial slope and then the initial height. Which line in the calculation changes each time?":
    turn?"Use the horizontal tangent for the first constant and the specified height for the second.":
    pair?"Subtract the two height equations to eliminate B. Move the probe to each of the two points.":
    parameter?"The target is fixed while k moves. A flat graph can give all solutions or none.":
    "Split the time interval wherever the rate changes sign. Add gains and subtract losses to find the amount.";
  return {initial,turn,pair,parameter,rate,step,k,c,view,x,curve,h,l,y0,r,second,A,B,height,slope,lo,hi,m,
    intercept,total,solution,flux,net,level,increase,loss,title,caption,constants,given,equation,formula,outcome,report,hint};
}
function lab(title:string,model:P1AccumulationModel,option:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[model==="p1RateBalance"?["Twice time",0,12,1]:model==="p1IntegralParameter"?["Trial k",-6,6,1]:["Twice x",-6,6,1],
    model==="p1TwoConstants"?["Slope choice",1,9,1]:["Case",1,5,1],option,["View",0,2,1]],guide,result:v=>accumulationTrial(model,v).report};
}
export const p1AccumulationLabs:Record<P1AccumulationModel,Activity>={
  p1TwoConstants:lab("Keep both constants","p1TwoConstants",["Initial height",-5,5,1],[
    "Move the input and read the second derivative, slope and height.","Change the initial slope.","Compare this with changing only the initial height."
  ]),
  p1FixedTurn:lab("Fit a stationary point","p1FixedTurn",["Stationary height",-5,5,1],[
    "Use zero slope at the required point.","Change the height and check the first constant.","Test the recovered curve on either side."
  ]),
  p1TwoLevels:lab("Fit two heights","p1TwoLevels",["Second height",-5,9,1],[
    "Read the two anchor points.","Change the second height while holding the first fixed.","Move the probe to verify both points."
  ]),
  p1IntegralParameter:lab("Match an integral target","p1IntegralParameter",["Target",0,32,1],[
    "Change k and follow the value of the definite integral.","Compare it with the target.","Try a symmetric interval and change the target."
  ]),
  p1RateBalance:lab("Track accumulated change","p1RateBalance",["Initial amount",5,20,1],[
    "Check the sign of the current rate.","Move through a reversal and inspect total gains and losses.","Distinguish the final amount from the net change."
  ])
};
export const isP1AccumulationModel=(key:string):key is P1AccumulationModel=>Object.hasOwn(p1AccumulationLabs,key);
