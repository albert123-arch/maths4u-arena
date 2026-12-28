import type {Activity} from "./public-activities";
import {decimal} from "./public-am-derived-function-tools";

export type P1CurveRecoveryModel="p1PointFit"|"p1BranchFit"|"p1LevelTransfer"|"p1TouchCondition"|"p1GradientParameter";
type Rule={label:string;tex:string;h:number;base:(x:number)=>number;gradient:(x:number)=>number};
const rules:Rule[]=[
  {label:"2x + 3",tex:"x^2+3x",h:1,base:x=>x*x+3*x,gradient:x=>2*x+3},
  {label:"3x² − 4",tex:"x^3-4x",h:-1,base:x=>x**3-4*x,gradient:x=>3*x*x-4},
  {label:"4 − 2x",tex:"4x-x^2",h:2,base:x=>4*x-x*x,gradient:x=>4-2*x},
  {label:"3x² − 6x",tex:"x^3-3x^2",h:1,base:x=>x**3-3*x*x,gradient:x=>3*x*x-6*x},
  {label:"2x − 2",tex:"x^2-2x",h:-2,base:x=>x*x-2*x,gradient:x=>2*x-2}
];
type Restricted=Rule&{condition:string;boundary:number;sign:1|-1;split?:boolean};
const branches:Restricted[]=[
  {label:"1/√(2x+1)",tex:"\\sqrt{2x+1}",h:0,base:x=>Math.sqrt(2*x+1),gradient:x=>1/Math.sqrt(2*x+1),
    condition:"x > −0.5",boundary:-.5,sign:1},
  {label:"2/x²",tex:"-2/x",h:1,base:x=>-2/x,gradient:x=>2/(x*x),
    condition:"x > 0",boundary:0,sign:1,split:true},
  {label:"3√(3x+1)",tex:"\\frac23(3x+1)^{3/2}",h:1,base:x=>2*(3*x+1)**1.5/3,gradient:x=>3*Math.sqrt(3*x+1),
    condition:"x > −1/3",boundary:-1/3,sign:1},
  {label:"1/√(5−2x)",tex:"-\\sqrt{5-2x}",h:2,base:x=>-Math.sqrt(5-2*x),gradient:x=>1/Math.sqrt(5-2*x),
    condition:"x < 2.5",boundary:2.5,sign:-1},
  {label:"1/(1−x)²",tex:"\\frac{1}{1-x}",h:0,base:x=>1/(1-x),gradient:x=>1/(1-x)**2,
    condition:"x < 1",boundary:1,sign:-1,split:true}
];
const anchors=[[1,4],[-1,2],[2,-3],[0,5],[-2,1]];
export const fitLabel=(x:number)=>decimal(+x.toFixed(4));
const f=fitLabel;
export function recoveryTrial(model:P1CurveRecoveryModel,v:number[]){
  const [step,k,c,view]=v;
  const point=model==="p1PointFit",branch=model==="p1BranchFit",move=model==="p1LevelTransfer",
    touch=model==="p1TouchCondition",parameter=model==="p1GradientParameter";
  const constraint=branches[k-1],rule=branch?constraint:rules[k-1];
  const [ax,ay]=anchors[k-1];
  const h=parameter?ax:touch?step/2:rule.h,x=point||touch?h:step/2;
  const a=parameter?c-3*h*h:0;
  const base=parameter?(z:number)=>z**3+a*z:rule.base;
  const slope=parameter?(z:number)=>3*z*z+a:rule.gradient;
  const valid=(z:number)=>!branch||(z-constraint.boundary)*constraint.sign>0;
  const m=slope(h),height=touch?m*h+c:parameter?ay:c;
  const target=height-base(h),constant=point?step:target;
  const value=(z:number)=>base(z)+constant;
  const y=valid(x)?value(x):null,g=valid(x)?slope(x):null;
  const other=branch&&!!constraint.split&&!valid(x)&&x!==constraint.boundary;
  const normal=m===0?null:-1/m;
  const title=parameter?"Gradient 3x² + a":"Gradient "+rule.label;
  const caption=point?"Trial constant "+f(step):touch?"Contact x = "+f(x):"Probe x = "+f(x);
  const anchor="("+f(h)+", "+f(height)+")";
  const equation=parameter?"y=x^3+ax+C":"y="+rule.tex+"+C";
  const formula=parameter?"a=m-3h^2,\\quad C=k-h^3-ah":touch?"y_0=mx_0+b,\\quad C=y_0-F(x_0)":equation;
  const summary="C = "+f(constant)+". ";
  const adjust=step===target?"Exact fit":step>target?"Lower C by "+f(step-target):"Raise C by "+f(target-step);
  const report=point?"Target "+anchor+". Trial height "+f(y!)+". "+adjust+".":
    touch?"Tangent slope "+f(m)+". Contact "+anchor+". "+summary+(normal===null?"Vertical normal.":"Normal slope "+f(normal)+"."):
    (parameter?"a = "+f(a)+". ":"")+summary+(y===null||g===null?other?"Other branch. A separate constant is needed.":"Excluded input.":
    "Height "+f(y)+". Slope "+f(g)+"."+(move?" Change "+f(y-height)+".":""));
  const hint=point?"The ring marks the required point. Vary C to bring the solid graph through it. The dashed graph has C = 0.":
    branch?"The solid curve uses the stated interval. A point on one branch cannot fix the constant on a separate branch.":
    move?"First compare the two heights. Change the starting height and see which differences remain the same.":
    touch?"Choose the contact input. The derivative fixes the tangent slope. Use the tangent intercept to obtain the height and hence the constant.":
    "The gradient at (h, k) is m. Find a first, then use the point to fix C. Move the probe to test the recovered curve.";
  return {step,k,c,view,point,branch,move,touch,parameter,constraint,rule,h,x,a,base,slope,valid,m,height,target,
    constant,value,y,g,other,normal,adjust,title,caption,anchor,equation,formula,report,hint};
}

function lab(title:string,model:P1CurveRecoveryModel,first:Activity["fields"][number],third:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[first,["Case",1,5,1],third,["View",0,2,1]],guide,result:v=>recoveryTrial(model,v).report};
}
export const p1CurveRecoveryLabs:Record<P1CurveRecoveryModel,Activity>={
  p1PointFit:lab("Slide a curve through a target","p1PointFit",["Trial C",-12,12,1],["Target height",-4,7,1],[
    "Read the target and the gradient.","Calculate the height for C equal to zero.","Slide the curve until its height matches the ring."
  ]),
  p1BranchFit:lab("Respect the original interval","p1BranchFit",["Twice x",-8,8,1],["Known height",-4,7,1],[
    "Use the marked point to fix the constant.","Probe an input on the allowed interval.","Test an excluded input and explain what the gradient tells you there."
  ]),
  p1LevelTransfer:lab("Transfer a known height","p1LevelTransfer",["Twice x",-8,8,1],["Initial height",-4,7,1],[
    "Move to a new input.","Compare its height with the initial height.","Shift the initial value and test the change again."
  ]),
  p1TouchCondition:lab("Find a point on a tangent","p1TouchCondition",["Twice contact input",-4,4,1],["Tangent intercept",-5,5,1],[
    "Choose the contact input.","Combine the gradient there with the tangent intercept.","Check the normal slope, including a vertical normal."
  ]),
  p1GradientParameter:lab("Fit a point and a gradient","p1GradientParameter",["Twice x",-6,6,1],["Required slope",-5,6,1],[
    "Read the fixed point and the required slope.","Find the gradient parameter and the constant.","Vary the slope and check that the curve still passes through the point."
  ])
};
export const isP1CurveRecoveryModel=(key:string):key is P1CurveRecoveryModel=>Object.hasOwn(p1CurveRecoveryLabs,key);
