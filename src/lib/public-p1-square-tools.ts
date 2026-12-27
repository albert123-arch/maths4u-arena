import type {Activity} from "./public-activities";

export type P1SquareModel="p1Mirror"|"p1Repair"|"p1Trace"|"p1Cut"|"p1Window";
type Polynomial=[a:number,b:number,c:number];
// Store only the expanded coefficients. The graph and both forms use the same polynomial.
const sets:Record<P1SquareModel,Polynomial[]>={
  p1Mirror:[[1,-6,4],[1,5,-2],[3,-9,10],[-2,-12,5],[4,8,9]],
  p1Repair:[[3,12,5],[-4,12,8],[2,-10,9],[.5,3,2],[-3,-6,4],[8,-2,6],[-2,-6,7]],
  p1Trace:[[2,8,5],[-3,6,2],[-2,8,10],[1,-3,-4],[-3,-6,4],[2,-4,-16]],
  p1Cut:[[2,-8,5],[-2,-4,6],[3,-6,-2],[-1,6,7],[4,12,13],[-2,8,4]],
  p1Window:[[2,-12,19],[-1,-4,5],[1,-5,1],[-2,4,16],[1,-2,4],[-1,8,0],[-2,8,4]]
};

const factor=(a:number)=>a===1?"":a===-1?"-":String(a);
const term=(n:number,x="")=>n?(n>0?"+":"-")+(x?factor(Math.abs(n)):Math.abs(n))+x:"";
export function squareData(model:P1SquareModel,[step,card,view]:number[]){
  const [a,b,c]=sets[model][card-1];
  const f=(x:number)=>a*x*x+b*x+c;
  const h=-b/(2*a),k=f(h);
  const expanded=factor(a)+"x^2"+term(b,"x")+term(c);
  const square=(height:number)=>factor(a)+"(x"+term(-h)+")^2"+term(height);
  const mirror=model==="p1Mirror",repair=model==="p1Repair",trace=model==="p1Trace",cut=model==="p1Cut",windowed=model==="p1Window";
  const centre=mirror?step/2:h;
  const error=step-[5,2,7,4,6,1,3][card-1];
  const trial=k+error*(card===3?-1.25:1);
  const ratio=(step-k)/a;
  const roots=ratio<0?[]:ratio===0?[h]:[h-Math.sqrt(ratio),h+Math.sqrt(ratio)];
  const left=windowed?step:centre-(mirror?1:step/2);
  const right=windowed?step+3:centre+(mirror?1:step/2);
  const included=left<=h&&h<=right;
  const extrema=[f(left),f(right),...(included?[k]:[])];
  const low=Math.min(...extrema),high=Math.max(...extrema);
  const size=(v:number)=>Number.isInteger(8*v)?"= "+v:"≈ "+v.toFixed(3);
  const report=mirror?"At x = "+left+" and "+right+" the heights are "+f(left)+" and "+f(right)+". "+(h===centre?"Axis found.":"Move the centre."):
    repair?"Trial constant "+trial+". "+(trial===k?"Exact match.":"Add "+(k-trial)+" to match the curve."):
    trace?"Vertex ("+h+", "+k+"). At distance "+step/2+" the height is "+f(right)+".":
    cut?"Level "+step+": "+(!roots.length?"no real intersection.":roots.map(x=>"x "+size(x)).join(" and ")+"."):
    "On ["+left+", "+right+"] the minimum is "+low+" and the maximum is "+high+".";
  const hint=mirror?"Slide the centre until the two points one unit either side have equal heights.":
    repair?"Slide the trial curve vertically. Compare the two y-intercepts, then check the whole curve.":
    trace?"Double the distance from the axis. What happens to the change in height from the vertex?":
    cut?"Move the level across the vertex. Count intersections and compare the two distances to the axis.":
    "Slide the interval. Compare the endpoints and count the vertex only when it is inside the window.";
  const caption=mirror?"Trial centre "+centre:repair?"Trial constant "+trial:trace?"Distance "+step/2:
    cut?"Level "+step:"Interval ["+left+", "+right+"]";
  return {step,card,view,a,b,c,h,k,f,expanded,square,centre,trial,roots,left,right,included,low,high,
    mirror,repair,trace,cut,windowed,report,hint,caption,count:sets[model].length};
}

const lab=(model:P1SquareModel,title:string,label:string,lo:number,hi:number,guide:Activity["guide"]):Activity=>({
  title,fields:[[label,lo,hi,1],["Curve",1,sets[model].length,1],["View",0,2,1]],guide,
  result:v=>squareData(model,v).report
});
export const p1SquareLabs:Record<P1SquareModel,Activity>={
  p1Mirror:lab("p1Mirror","Find the mirror line","Twice the trial centre",-8,8,[
    "Predict the axis from the middle coefficient.","Drag the slider until the two marked heights agree.","Explain why the vertical line now bisects every horizontal chord."
  ]),
  p1Repair:lab("p1Repair","Repair a completed square","Vertical step",0,8,[
    "Expand the trial square.","Move the dashed curve to match the solid one.","Explain why comparing the constants is enough once both other coefficients agree."
  ]),
  p1Trace:lab("p1Trace","Sketch a pair of arms","Half-unit steps",0,6,[
    "Locate the turning point.","Plot a mirrored pair at distances 1 and then 2 from the axis.","Explain why the change in height grows by a factor of four."
  ]),
  p1Cut:lab("p1Cut","Cut the curve with a level","Height",-6,18,[
    "Choose a level on the other side of the vertex.","Drag it through the vertex and count the intersections.","Explain the count using the sign of the isolated square."
  ]),
  p1Window:lab("p1Window","Slide a restricted domain","Left endpoint",-4,4,[
    "Locate the vertex on the whole curve.","Move the highlighted three-unit interval.","Explain how to find both extreme values when the vertex leaves the interval."
  ])
};
export const isP1SquareModel=(key:string):key is P1SquareModel=>Object.hasOwn(p1SquareLabs,key);
