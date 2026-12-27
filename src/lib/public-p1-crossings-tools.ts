import type {Activity} from "./public-activities";
import {signedSurd} from "./public-am-line-systems-tools";
import {polyText} from "./public-am-polynomial-roots-tools";
import {ratio} from "./public-p1-straights-tools";

export type P1CrossingsModel="p1GraphGap"|"p1MoveIntercept"|"p1PivotTangents"|"p1BuildSecant"|"p1WindowRoots";
type Curve=[a:number,b:number,c:number];
type Pair=[...Curve,m:number,k:number];
const systems:Pair[]=[[1,-2,-3,1,1],[-1,4,1,1,1],[1,1,-2,3,1],[2,-1,2,1,1]];
const moving:Curve[]=[[1,-3,5],[-1,-1,3],[1,2,1],[2,-3,1]];
const pivots:[...Curve,intercept:number][]=[[1,2,4,0],[1,-2,3,-1],[-1,2,-3,1],[1,0,2,2],[1,0,3,4]];
const secants:[...Curve,fixedX:number][]=[[1,0,-1,1],[1,-2,3,-1],[-1,2,4,2],[2,1,-2,0]];
const windows:[...Pair,left:number][]=[
  [1,-2,-3,1,1,-2],[-1,4,1,1,1,0],[1,1,-2,3,1,0],[1,-3,5,1,1,-1],[1,0,-2,0,0,-2]
];

export function crossingTrial(model:P1CrossingsModel,[step,i,j,view]:number[]){
  const sample=model==="p1GraphGap",move=model==="p1MoveIntercept",pivot=model==="p1PivotTangents";
  const secant=model==="p1BuildSecant",restrict=model==="p1WindowRoots",difference=!restrict&&!!j;
  let [a,b,c,m,k]=systems[0],fixed=0,left=0;
  let title="Test a vertical gap",caption="x = "+step/2;
  let hint="Read both heights at the same x. The signed gap is curve minus line. A zero gap means an intersection.";
  if(sample)[a,b,c,m,k]=systems[i-1];
  if(move){
    [a,b,c]=moving[i-1];m=1;k=step/4;
    title="Move the intercept";caption="k = "+ratio(step,4);
    hint="The gradient stays at 1. Watch where the minimum or maximum of the difference first reaches zero.";
  }
  if(pivot){
    [a,b,c,k]=pivots[i-1];m=step;
    title="Rotate about (0, "+k+")";caption="Gradient = "+m;
    hint="The intercept is fixed. Look for two distinct slopes of contact, then test a slope between them and one outside.";
  }
  if(secant){
    [a,b,c,fixed]=secants[i-1];
    // f(x) − line(x) = a(x − fixed)(x − step), even when the two roots coincide.
    m=b+a*(fixed+step);k=c-a*fixed*step;
    title="Fix one intersection";caption="First x = "+fixed+" · second x = "+step;
    hint="The two prescribed x-coordinates are roots of the difference. Bring them together to form a repeated root without dividing by zero.";
  }
  if(restrict){
    [a,b,c,m,k,left]=windows[i-1];
    title="Restrict the line segment";caption=left+" ≤ x "+(j?"≤":"<")+" "+step;
    hint="First solve using the complete line. Count only common points on the highlighted segment. A hollow endpoint is excluded.";
  }
  const B=b-m,C=c-k,D=B*B-4*a*C,sign=Math.sign(a),den=2*Math.abs(a);
  const curve=(x:number)=>(a*x+b)*x+c,line=(x:number)=>m*x+k,gap=(x:number)=>(a*x+B)*x+C;
  const centre=-B/(2*a),level=-D/(4*a);
  const solutions=(D<0?[]:D===0?[0]:[-1,1]).map(s=>{
    const x=(-sign*B+s*Math.sqrt(D))/den,y=line(x);
    const X=signedSurd(-sign*B,s,D,den);
    const Y=signedSurd(4*(k*den-sign*m*B),4*m*s,D,4*den);
    return {x,y,active:!restrict||x>=left&&(j?x<=step:x<step),tex:"("+X+",\\,"+Y+")"};
  });
  const focus=sample?step/2:centre,active=solutions.filter(p=>p.active).length;
  const state=D<0?"No intersection":D===0?"Tangent":"Two intersections";
  const classification=gap(focus)===0?"Equal heights":gap(focus)>0?"Curve above":"Line above";
  const detail=sample?classification+". Gap "+gap(focus)+".":
    restrict?active+" on the segment. "+solutions.length+" on the full line.":
    (a>0?"Minimum":"Maximum")+" gap "+ratio(-D,4*a)+" at x = "+ratio(-B,2*a)+".";
  const edge=Math.ceil(Math.max(3,Math.abs(focus),Math.abs(centre),...solutions.map(p=>Math.abs(p.x)),...(restrict?[step,Math.abs(left)]:[]))+1);
  const heights=difference?[level,C,gap(focus)]:
    [c,k,curve(-b/(2*a)),curve(focus),line(focus),...solutions.map(p=>p.y),...(restrict?[line(left),line(step)]:[])];
  const high=Math.ceil(Math.max(3,...heights.map(Math.abs))*1.18);
  return {a,b,c,m,k,B,C,D,step,i,j,view,sample,move,pivot,secant,restrict,difference,fixed,left,focus,edge,high,level,centre,
    curve,line,gap,solutions,active,title,caption,hint,curveTex:"y="+polyText([a,b,c]),lineTex:"y="+polyText([m,k]),
    gapTex:"y="+polyText([a,B,C]),report:restrict?detail:detail+" "+state+". Discriminant "+D+"."};
}
function lab(model:P1CrossingsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>crossingTrial(model,v).report};
}
const difference:Activity["fields"][number]=["Difference",0,1,1];
export const p1CrossingsLabs:Record<P1CrossingsModel,Activity>={
  p1GraphGap:lab("p1GraphGap","Read a signed vertical gap",[["Half units",-10,10,1],["Pair",1,4,1],difference],[
    "Read both heights on one vertical line.","Move until the gap vanishes.","Switch to the difference graph and match its roots."
  ]),
  p1MoveIntercept:lab("p1MoveIntercept","Translate a line in quarter steps",[["Quarters of a unit",-8,20,1],["Curve",1,4,1],difference],[
    "Predict the intercept at first contact.","Move by one quarter of a unit on either side.","Reverse the opening of the curve and compare the inequalities."
  ]),
  p1PivotTangents:lab("p1PivotTangents","Find all tangent gradients",[["Gradient",-7,7,1],["Pair",1,5,1],difference],[
    "Rotate the line about the fixed point on the vertical axis.","Find the slopes where two intersections merge.","Can a change of curve leave no possible tangent through that point?"
  ]),
  p1BuildSecant:lab("p1BuildSecant","Build the line from its intersections",[["Second x",-4,4,1],["Curve",1,4,1],difference],[
    "Choose the other intersection while the first stays fixed.","Predict the gradient and intercept from the two roots.","Bring the roots together and inspect the difference graph."
  ]),
  p1WindowRoots:lab("p1WindowRoots","Count intersections on a segment",[["Right end",1,6,1],["Pair",1,5,1],["Include end",0,1,1]],[
    "Identify every crossing on the extended line.","Move the right endpoint past an intersection.","Include or exclude the endpoint and recount."
  ])
};
export const isP1CrossingsModel=(key:string):key is P1CrossingsModel=>Object.hasOwn(p1CrossingsLabs,key);
