import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {standardForm} from "./public-am-circle-equations-tools";

export type AmLineCircleModel="amAxisCuts"|"amSlopeCuts"|"amMeetCount"|"amChordFoot"|"amMovingLine";
export const sectionCircles:[number,number,number][]=[
  [-1,2,25],[3,-2,16],[0,0,25],[2,-1,10],[-2,1,8],[1,2,20],[0,0,10],
  [1,-2,5],[0,0,8],[0,0,20],[2,1,13],[1,1,2],[-2,0,5],[0,0,9]
];
export const parallelLines:[number,number][]=[[5,1],[8,2],[4,3],[6,-2],[12,-1],[13,2],[9,1],[10,2]];
const field=(s:string,lo:number,hi:number):Limit=>[s,lo,hi,1];
const view=field("View",0,2),card=field("Circle card",1,sectionCircles.length),level=field("Line constant",-8,8);
const slope=[card,field("Gradient",-3,3),level,view];
type Point=[number,number];
export function lineCut(a:number,b:number,s:number,m:number,k:number,vertical=false){
  // Use t=x on y=mx+k. A vertical line needs t=y instead.
  const A=vertical?1:1+m*m;
  const B=vertical?-2*b:2*(m*(k-b)-a);
  const C=vertical?(k-a)**2+b*b-s:a*a+(k-b)**2-s;
  const delta=B*B-4*A*C;
  const t=-B/(2*A),offset=Math.sqrt(Math.max(delta,0))/(2*A);
  const at=(v:number):Point=>vertical?[k,v]:[v,m*v+k];
  const foot=at(t);
  const points=delta<0?[]:delta===0?[foot]:[at(t-offset),at(t+offset)];
  const distance2=(foot[0]-a)**2+(foot[1]-b)**2;
  const length=delta>0?Math.sqrt(delta/A):0;
  return {A,B,C,delta,t,foot,points,distance2,length};
}
const coeff=(n:number)=>n===1?"":n===-1?"-":String(n);
const sign=(n:number)=>n>0?"+"+n:n<0?String(n):"";
const show=(x:number)=>Number(x.toFixed(3));
function pretty([x,y]:Point){
  const rounded=Math.abs(show(x)-x)>1e-9||Math.abs(show(y)-y)>1e-9;
  return (rounded?"≈ ":"")+"("+show(x)+", "+show(y)+")";
}
export function sectionTrial(model:AmLineCircleModel,values:number[]){
  const axis=model==="amAxisCuts",meet=model==="amMeetCount",footMode=model==="amChordFoot",moving=model==="amMovingLine";
  const [i,u,v]=values,mode=values.at(-1)!;
  const [index,m]=moving?parallelLines[i-1]:[i,axis?0:u];
  const k=moving?u:v,vertical=axis&&u===1;
  const [a,b,s]=sectionCircles[index-1];
  const data=lineCut(a,b,s,m,k,vertical);
  const {A,B,C,delta,points,foot,length}=data;
  const variable=vertical?"y":"x";
  const line=vertical?"x = "+k:"y = "+(m?coeff(m)+"x"+sign(k):k);
  const label=standardForm(a,b,s);
  const count=points.length,kind=["No intersection","Tangent","Two intersections"][count];
  const central=b-m*a,reach=Math.sqrt((1+m*m)*s);
  const lower=central-reach,upper=central+reach;
  const reason:string[]=[];
  if(footMode){
    reason.push("M=\\text{foot of the perpendicular}",count===2?"AM^2=r^2-OM^2":count===1?"OM=r":"OM>r");
  }else if(moving){
    reason.push("(k"+sign(m*a-b)+")^2="+s+"\\times "+ (1+m*m),"k="+central+"\\pm"+reach);
  }else{
    reason.push(coeff(A)+variable+"^2"+(B?(B>0?"+":"")+coeff(B)+variable:"")+sign(C)+"=0");
    if(meet||!axis)reason.push("\\Delta=("+B+")^2-4("+A+")("+C+")");
  }
  const question=axis?"Which coordinate is fixed?":meet?"How many zeros do you see?":
    footMode?"Does M bisect a chord?":moving?"Find both limiting intercepts":"Which points satisfy both equations?";
  const summary=moving?"Tangent at k = "+lower+" or "+upper:meet?"Δ = "+delta+" · "+kind:
    footMode&&count===2?"Midpoint "+pretty(foot)+" · AB ≈ "+show(length):kind;
  const report=kind+". "+(count===2?"Points "+points.map(pretty).join(" and ")+". ":count===1?"Contact "+pretty(foot)+". ":"")+
    (moving?"Tangent intercepts "+lower+" and "+upper+".":footMode?
      "Foot "+pretty(foot)+"."+(count===2?" Chord length ≈ "+show(length)+".":""):"Discriminant = "+delta+".");
  return {...data,axis,meet,footMode,moving,vertical,a,b,s,m,k,mode,line,label,count,kind,lower,upper,central,
    question,summary,reason,report};
}

export const amLineCircleLabs:Record<AmLineCircleModel,Activity>={
  amAxisCuts:{
    title:"Sweep a horizontal or vertical line",fields:[card,field("Vertical line",0,1),level,view],
    guide:["Drag the line up or down. For a vertical line, drag left or right. Each square is one unit wide.",
      "Read the equation above the grid. Hold one coordinate fixed and solve for the other.",
      "How far is the line from the centre when only one point remains?"],
    result:v=>sectionTrial("amAxisCuts",v).report
  },
  amSlopeCuts:{
    title:"Pair the roots with the right heights",fields:slope,
    guide:["Move the intercept vertically. Keep the gradient fixed and predict the two meeting points.",
      "Use the line equation to eliminate y. Match each solution for x to its own value of y.",
      "What happens to the order of the two heights when the gradient is negative?"],
    result:v=>sectionTrial("amSlopeCuts",v).report
  },
  amMeetCount:{
    title:"Read the discriminant on two graphs",fields:slope,
    guide:["The lower graph shows the substituted quadratic near its minimum. Its scales follow the chosen circle and line.",
      "Move the line until the lower curve touches its horizontal axis. Compare this with the upper diagram.",
      "Can the quadratic have no real roots when the line passes through the centre?"],
    result:v=>sectionTrial("amMeetCount",v).report
  },
  amChordFoot:{
    title:"Drop a perpendicular",fields:slope,
    guide:["The square marker M is the nearest point on the line to the centre O. The dashed segment is OM.",
      "When the line cuts the circle twice, use the right triangle formed by O, M and one endpoint A.",
      "Compare the chord with the diameter when M reaches O."],
    result:v=>sectionTrial("amChordFoot",v).report
  },
  amMovingLine:{
    title:"Find the two tangent boundaries",fields:[field("Parallel family",1,parallelLines.length),field("Intercept k",-18,18),view],
    guide:["Slide the intercept k. The circle and the gradient stay fixed within each family.",
      "Compare the central line with the two limiting lines. Between them a chord is cut out.",
      "How do the possible values of k change if you exclude tangents?"],
    result:v=>sectionTrial("amMovingLine",v).report
  }
};
export const isAmLineCircleModel=(key:string):key is AmLineCircleModel=>Object.hasOwn(amLineCircleLabs,key);
