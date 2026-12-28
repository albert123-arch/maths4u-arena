import type {Activity} from "./public-activities";

export type P3SeparationModel="p3SeparateSides"|"p3TwoLogIntegrals"|"p3SeparatedShift"|"p3SplitSeparatedRate"|"p3MissingLevels";
export const separateText=(n:number)=>String(Number(n.toFixed(4)));

export function separationTrial(model:P3SeparationModel,values:number[]){
  const [probe,i,j,view]=values,root=model==="p3SeparateSides",logs=model==="p3TwoLogIntegrals",
    shift=model==="p3SeparatedShift",partial=model==="p3SplitSeparatedRate",levels=model==="p3MissingLevels";
  const x=(probe-4)/2,a=i?1:-2,b=a+4,power=i+1,cap=j?3:2,sign=j?-1:1;
  const c=root?(i?4:1):logs?2*sign:shift?i-1:partial?(i?3:1):0;
  const exponent=(v:number)=>j?Math.sin(v):v/2;
  const factor=(v:number)=>j?Math.cos(v):.5;
  const levelRate=(z:number)=>sign*(z-a)*(b-z);
  const f=(v:number)=>root?sign*Math.sqrt(v*v+c):logs?c*((v+3)/3)**power:
    shift?1+c*Math.exp(exponent(v)):partial?cap/(1+c*Math.exp(-cap*v)):a+2+2*v;
  const y=f(x),equilibrium=levels?y===a||y===b:shift&&c===0;
  const m=root?x/y:logs?power*y/(x+3):shift?factor(x)*(y-1):partial?y*(cap-y):levelRate(y);
  const limit=logs?6:4;
  const rate=root?"\\frac{x}{y}":logs?"\\frac{"+(i?"2":"")+"y}{x+3}":shift?(j?"(y-1)\\cos x":"\\frac{y-1}2"):
    partial?"y("+cap+"-y)":(j?"-":"")+"(y"+(i?"-1":"+2")+")("+b+"-y)";
  const separated=root?"y\\,\\mathrm dy=x\\,\\mathrm dx":
    logs?"\\frac{\\mathrm dy}{y}=\\frac{"+power+"}{x+3}\\,\\mathrm dx":
    shift?(equilibrium?"y=1":"\\frac{\\mathrm dy}{y-1}="+(j?"\\cos x":"\\frac12")+"\\,\\mathrm dx"):
    partial?"\\frac1{"+cap+"}\\left(\\frac1y+\\frac1{"+cap+"-y}\\right)\\mathrm dy=\\mathrm dx":
    "y="+a+"\\quad\\text{or}\\quad y="+b;
  const title=root?"Separate the two branches":logs?"Logarithms on both sides":shift?"Keep the constant solution":
    partial?"Split a pair of factors":"Test the missing levels";
  const note=root?"The fixed difference is y² − x² = "+c+". The sign chooses a branch.":
    logs?"This interval lies to the right of −3. The curve has y = "+c+" at x = 0.":
    shift?"The curve has y = "+(1+c)+" at x = 0. The dashed horizontal line is y = 1.":
    partial?"The chosen solution stays between 0 and "+cap+". At x = 0 its value is "+separateText(cap/(1+c))+".":
    "The horizontal lines are possible values of y. Arrows show motion as x increases. A ring indicates zero rate.";
  const hint=root?"The original equation divides by y. Reject zero before multiplying by y.":
    logs?"Divide by y only on a non-zero branch. Try the negative branch and keep the absolute value in the logarithm.":
    shift?"A horizontal solution satisfies the original equation. Do not divide by zero when checking it.":
    partial?"Combine the fractions over one denominator. The second logarithm needs a minus sign after integration.":
    "Test the zeros of the product before dividing. A zero at every x gives a constant solution.";
  const detail=root?"y² − x² = "+c+".":logs?"Power = "+power+". y(0) = "+c+".":
    shift?equilibrium?"Constant solution. Division by y − 1 is invalid.":"Variable solution. The sign of y − 1 stays fixed.":
    partial?"Partial fraction multiplier = 1/"+cap+". Constant solutions are 0 and "+cap+".":
    "Constant solutions are "+a+" and "+b+". "+(equilibrium?"Zero rate.":m>0?"Increasing.":"Decreasing.");
  const caption=(levels?"":"x = "+separateText(x)+" · ")+"y = "+separateText(y);
  const report=caption+". Rate = "+separateText(m)+". "+detail;
  return {probe,i,j,view,root,logs,shift,partial,levels,x,a,b,power,cap,sign,c,levelRate,f,y,m,limit,
    equilibrium,rate,separated,title,note,hint,caption,report};
}
function lab(model:P3SeparationModel,title:string,first:string,max:number,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Position",0,8,1],[first,0,max,1],[second,0,1,1],["View",0,2,1]],guide,
    result:v=>separationTrial(model,v).report};
}
export const p3SeparationLabs:Record<P3SeparationModel,Activity>={
  p3SeparateSides:lab("p3SeparateSides","Check an implicit relation","Larger constant",1,"Negative branch",[
    "Predict the slope at zero.","Compare both branches at the same x.","Change the constant and test the difference of squares."
  ]),
  p3TwoLogIntegrals:lab("p3TwoLogIntegrals","Use absolute values","Double factor",1,"Below zero",[
    "Look at the sign of y.","Change to a negative solution.","Check the new gradient at zero."
  ]),
  p3SeparatedShift:lab("p3SeparatedShift","Test a cancelled factor","Starting value",2,"Cosine factor",[
    "Start on either side of one.","Move the starting value to one.","Explain why division would miss the horizontal solution."
  ]),
  p3SplitSeparatedRate:lab("p3SplitSeparatedRate","Check a partial fraction","Smaller start",1,"Upper level 3",[
    "Predict the two constant solutions.","Change the upper level.","Compare both coefficients in the decomposition."
  ]),
  p3MissingLevels:lab("p3MissingLevels","Find all constant solutions","Shift levels",1,"Reverse rate",[
    "Drag the marker through both rings.","Reverse the rate and compare directions.","Shift both roots and check which levels now have zero rate."
  ])
};
export const isP3SeparationModel=(key:string):key is P3SeparationModel=>Object.hasOwn(p3SeparationLabs,key);
