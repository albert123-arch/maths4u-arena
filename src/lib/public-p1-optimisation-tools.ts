import type {Activity} from "./public-activities";
import {decimal} from "./public-am-derived-function-tools";

export type P1OptimisationModel="p1PanelBudget"|"p1FeasiblePeak"|"p1FixedProduct"|"p1MappedTurn"|"p1LinkedCubic";
const panels=[[2,1],[3,1],[4,1],[2,2],[3,2]];
const intervals=[[2,5],[7,10],[2,10],[6,9],[4,6],[3,7]];
const areas=[8,16,18,24,32,36,50];
const transforms=[[1,0,0],[2,1,3],[-1,1,-2],[-2,-1,4],[1,-2,1]];
const targets=[1,2,-1,-2,0];
const f=(u:number)=>u**3-3*u;
export const displaySize=(n:number)=>decimal(+n.toFixed(4));
const show=displaySize,sign=(n:number)=>n===0?"":n>0?"+"+n:String(n);
const factor=(n:number)=>n===1?"":n===-1?"−":show(n);
export function optimumTrial(model:P1OptimisationModel,v:number[]){
  const [step,k,control,view]=v,i=k-1;
  const fence=model==="p1PanelBudget",limit=model==="p1FeasiblePeak",cost=model==="p1FixedProduct",map=model==="p1MappedTurn";
  const [vertical,horizontal]=panels[fence?i:0],budget=fence?12*control:24;
  const [low,high]=intervals[limit?i:0],left=limit&&!!(control&1),right=limit&&!!(control&2);
  const area=cost?areas[i]:1,price=cost?control:1;
  const [b,c,d]=transforms[map?i:0],a=map?control:1;
  const h=targets[map||cost||limit||fence?0:i],height=control;
  // A value and a horizontal tangent determine the two missing coefficients.
  const p=-3*h*h,q=height+2*h**3;
  const x=fence?step*budget/(12*vertical):limit||cost?step:step/2;
  const other=fence?(budget-vertical*x)/horizontal:cost?area/x:0;
  const value=(z:number)=>fence?z*(budget-vertical*z)/horizontal:limit?z*(24-2*z):cost?price*z+2*area/z:
    map?a*f(b*z+c)+d:z**3+p*z+q;
  const slope=(z:number)=>fence?(budget-2*vertical*z)/horizontal:limit?24-4*z:cost?price-2*area/(z*z):
    map?a*b*(3*(b*z+c)**2-3):3*z*z+p;
  const y=value(x),gradient=slope(x),valid=(z:number)=>fence?z>0&&vertical*z<budget:limit?
    (left?z>low:z>=low)&&(right?z<high:z<=high):cost?z>0:true;
  const where=fence?budget/(2*vertical):limit?Math.max(low,Math.min(6,high)):cost?Math.sqrt(2*area/price):0;
  const bound=value(where),attained=valid(where);
  const domain=(left?"(":"[")+low+", "+high+(right?")":"]");
  const stationary=map?a===0?[]:[(-1-c)/b,(1-c)/b].sort((u,w)=>u-w):h===0?[0]:[-Math.abs(h),Math.abs(h)];
  const kind=(z:number)=>{
    const second=map?6*a*b*b*(b*z+c):6*z;
    return second>0?"min":second<0?"max":"neither";
  };
  const turns=stationary.map(z=>kind(z)+" ("+show(z)+", "+show(value(z))+")").join(" · ");
  const title=fence?budget+" m · "+vertical+" depths + "+horizontal+(horizontal===1?" length":" lengths"):
    limit?"A = x(24−2x) · "+domain:cost?"Area "+area+" · C = "+factor(price)+"x + 2y":
    map?"g(x) = "+factor(a)+"f("+factor(b)+"x"+sign(c)+")"+sign(d):"Stationary point ("+show(h)+", "+show(height)+")";
  const formula=fence?"A=\\frac{x("+budget+"-"+vertical+"x)}{"+horizontal+"},\\quad A'=\\frac{"+budget+"-"+2*vertical+"x}{"+horizontal+"}":
    limit?"A'=24-4x,\\quad A''=-4":cost?"C="+factor(price)+"x+\\frac{"+2*area+"}x,\\quad C'="+price+"-\\frac{"+2*area+"}{x^2}":
    map?"g'(x)=ab f'(bx+c),\\quad f'(u)=3u^2-3":"y=x^3+px+q,\\quad y'=3x^2+p";
  const guide=fence?"The top edge needs no fencing when a wall is shown. Count every divider. Compare equal steps either side of the best depth.":
    limit?"The faded curve shows the unrestricted area. The solid section is feasible. Hollow endpoints give limits. Check whether the best height can actually be reached.":
    cost?"Keep the area fixed. The two bars show separate costs. Compare their sum on both sides of the minimum. The rail samples integer widths.":
    map?"Use f(u) = u³ − 3u. Change the inner expression, then vary the outside multiplier. Recheck which turn is higher after a reflection.":
    "Use the slope condition to find p, then the height to find q. Change the target height. Which quantities stay fixed?";
  const caption=(fence?"Depth ":cost?"Width ":"x = ")+show(x)+(fence?" m":"")+(valid(x)?"":" · excluded");
  const point=(valid(x)?"Value "+show(y)+".":"Excluded.")+" Slope "+show(gradient)+". ";
  const report=fence?"Length "+show(other)+" m. "+(valid(x)?"Area "+show(y)+" m².":"Degenerate boundary.")+
    " Maximum "+show(bound)+" m² at depth "+show(where)+" m.":
    limit?point+(attained?"Maximum "+show(bound)+" at "+show(where)+".":"Upper bound "+show(bound)+". No maximum."):
    cost?"Length "+show(other)+". Cost "+show(y)+". Unrestricted minimum "+show(bound)+" at width "+show(where)+".":
    map?point+(a===0?"Constant. All slopes are zero.":turns+"."):
    "p = "+show(p)+", q = "+show(q)+". "+point+turns+".";
  return {step,k,control,view,fence,limit,cost,map,vertical,horizontal,budget,low,high,left,right,area,price,
    a,b,c,d,h,height,p,q,x,other,value,slope,y,gradient,valid,where,bound,attained,domain,stationary,kind,title,formula,guide,caption,report};
}

function lab(title:string,model:P1OptimisationModel,rail:Activity["fields"][number],cases:number,
  option:Activity["fields"][number],guide:Activity["guide"]):Activity{
  return {title,fields:[rail,["Case",1,cases,1],option,["View",0,2,1]],guide,result:v=>optimumTrial(model,v).report};
}
export const p1OptimisationLabs:Record<P1OptimisationModel,Activity>={
  p1PanelBudget:lab("Share a fencing budget","p1PanelBudget",["Depth in twelfths",0,12,1],panels.length,["Twelve-metre rolls",2,4,1],[
    "Count the full depths and lengths in the design.","Drag to the two degenerate boundaries.","Choose a better design and test the depth where the area turns."
  ]),
  p1FeasiblePeak:lab("Is the peak feasible?","p1FeasiblePeak",["Depth",0,12,1],intervals.length,["Open ends",0,3,1],[
    "Find the stationary input on the unrestricted curve.","Check the allowed section and test both ends.","Exclude the better endpoint and decide whether there is still a maximum."
  ]),
  p1FixedProduct:lab("Balance two parts of a cost","p1FixedProduct",["Width",1,12,1],areas.length,["Width price",1,4,1],[
    "Keep the product fixed while moving the width.","Compare the two cost bars and watch the total.","Change the price and see if the same width is still best."
  ]),
  p1MappedTurn:lab("Transform both stationary points","p1MappedTurn",["Twice x",-6,6,1],transforms.length,["Outer factor",-2,2,1],[
    "Map each original stationary input through the inner expression.","Change the sign of the outer factor.","Test the constant case separately."
  ]),
  p1LinkedCubic:lab("Fit a cubic to a stationary point","p1LinkedCubic",["Twice x",-8,8,1],targets.length,["Target height",-5,5,1],[
    "Use the marked stationary point to predict the coefficients.","Move the probe to a second stationary input if one exists.","Vary the height and track the slope at the same input."
  ])
};
export const isP1OptimisationModel=(key:string):key is P1OptimisationModel=>Object.hasOwn(p1OptimisationLabs,key);
