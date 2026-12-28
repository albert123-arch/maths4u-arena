import type {Activity} from "./public-activities";
import {slopeRead as read} from "./public-p3-elementary-derivatives-tools";

export type P3BracketsModel="p3SquareCrossing"|"p3GraphGap"|"p3TenthTable"|"p3ExactEnd"|"p3OneOrThree";

export function bracketTrial(model:P3BracketsModel,values:number[]){
  const [probe,i,j,view]=values,square=model==="p3SquareCrossing",gap=model==="p3GraphGap",
    fine=model==="p3TenthTable",end=model==="p3ExactEnd",multi=model==="p3OneOrThree";
  const k=square?5+2*i:gap?3+i:fine?7-2*i:2+i;
  const lo=fine?1:0,hi=fine?2:4;
  const a=fine?(10+probe)/10:probe/(multi?4:2),b=fine?(12+probe-j)/10:multi&&!j?4-a:a+(j?.5:1);
  const left=(x:number)=>square?x*x:gap?2**x:fine?x**3+x:end?(x-k)*(x+1):i?(x-2)**3+(x-2):(x-.5)*(x-2)*(x-3.5);
  const right=(x:number)=>gap?x+k:square||fine?k:0;
  const f=(x:number)=>left(x)-right(x),fa=f(a),fb=f(b);
  const exact=fa===0||fb===0,cross=fa*fb<0;
  const pair=gap&&view>0;
  const curve=pair?left:f;
  const expr=square?"x^2-"+k:gap?"2^x-(x+"+k+")":fine?"x^3+x-"+k:end?"(x-"+k+")(x+1)":
    i?"(x-2)^3+(x-2)":"(x-0.5)(x-2)(x-3.5)";
  const title=square?"Slide an interval":gap?"Which curve is higher?":fine?"Find neighbouring tenths":
    end?"Land on a root":"Does a crossing prove uniqueness?";
  const hint=square?"A negative value puts the point below the axis. Look for the first interval with a point above it too.":
    gap?"The solid exponential and dashed line intersect when their difference is zero. Check which curve is higher at each edge.":
    fine?"The curve is strictly increasing here. A sign change between adjacent tenths locates its only root on this interval.":
    end?"An endpoint with value zero gives a root exactly. A strict change of sign requires two non-zero values.":
    i?"The derivative is positive everywhere. An interval with a sign change contains just one root.":
    "The full graph has three distinct roots. A smaller interval can isolate just one of them.";
  const caption=exact?"Root at an endpoint":cross?"Opposite signs":"Same sign";
  const report="f("+read(a)+") = "+read(fa)+". f("+read(b)+") = "+read(fb)+". "+caption+".";
  return {probe,i,j,view,lo,hi,a,b,fa,fb,f,left,right,curve,exact,cross,pair,expr,title,hint,caption,report};
}
function lab(model:P3BracketsModel,title:string,variant:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Interval position",0,model==="p3TenthTable"?8:6,1],[variant,0,1,1],["Short interval",0,1,1],["View",0,2,1]],guide,
    result:v=>bracketTrial(model,v).report};
}
export const p3BracketsLabs:Record<P3BracketsModel,Activity>={
  p3SquareCrossing:lab("p3SquareCrossing","Find an integer bracket","Subtract 7",[
    "Start at zero and move two ticks at a time.","Find opposite signs.","Try a shorter interval from the same start."
  ]),
  p3GraphGap:lab("p3GraphGap","Compare two graphs","Line intercept 4",[
    "Mark a change in sign of the gap.","Use Explain to see the two curves.","Raise the line and track the crossing."
  ]),
  p3TenthTable:lab("p3TenthTable","Read a finer scale","Subtract 5",[
    "Each tick now moves one tenth.","Try the short interval.","Find neighbouring inputs on opposite sides."
  ]),
  p3ExactEnd:lab("p3ExactEnd","Test the endpoints","Move root to 3",[
    "Place a dot exactly on the axis.","Check the strict sign test.","Move both dots away from the crossing."
  ]),
  p3OneOrThree:lab("p3OneOrThree","Compare one and three crossings","Increasing curve",[
    "Try the widest interval.","Switch to a rising curve.","Compare the root counts and the signs at the ends."
  ])
};
export const isP3BracketsModel=(key:string):key is P3BracketsModel=>Object.hasOwn(p3BracketsLabs,key);
