import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";
import {pointText,unitText,type XY} from "./public-am-vector-notation-tools";

export type AmVectorLinesModel="amDirectionPair"|"amCollinearCheck"|"amLineStepper"|"amTwoParameters"|"amFinitePaths";
const f=(title:string,n=5):Limit=>[title,-n,n,1];
const view:Limit=["View",0,2,1];
const axis:Limit=["Drag vertically",0,1,1];
const ratio=(n:number,d:number)=>ratioLabel(n,d).replace("-","−");

const scenario:Limit=["Line pair",1,8,1];
const pairs:[XY,XY,XY,XY][]=[
  [[-2,0],[2,1],[1,0],[-1,1]],
  [[-2,-1],[2,1],[1,3],[1,-2]],
  [[-1,1],[4,2],[3,0],[-4,4]],
  [[0,-2],[1,2],[-3,-3],[2,-1]],
  [[1,-2],[0,2],[-1,1],[2,0]],
  [[-1,-2],[1,1],[-2,1],[2,2]],
  [[-1,-2],[1,1],[1,0],[-2,-2]],
  [[-2,2],[2,-1],[4,-2],[-1,1]]
];
const det=(a:XY,b:XY)=>a[0]*b[1]-a[1]*b[0];
const delta=(a:XY,b:XY):XY=>[b[0]-a[0],b[1]-a[1]];
const at=(a:XY,u:XY,t:number):XY=>[a[0]+u[0]*t,a[1]+u[1]*t];
const zero=(u:XY)=>u[0]===0&&u[1]===0;
export function meetLines(a:XY,u:XY,b:XY,w:XY){
  if(zero(u)||zero(w))return {kind:"Missing direction"} as const;
  const step=delta(a,b),d=det(u,w);
  if(!d)return {kind:det(step,u)?"Distinct parallel lines":"Same line"} as const;
  const s=det(step,w)/d,t=det(step,u)/d;
  return {kind:"One crossing",s,t,point:at(a,u,s),rays:s>=0&&t>=0,segments:s>=0&&t>=0&&s<=1&&t<=1} as const;
}
export function clipRoute(a:XY,u:XY,limit:number,mode:number):[XY,XY]{
  if(zero(u))return [a,a];
  let lo=mode===0?-Infinity:0,hi=mode===2?1:Infinity;
  for(const i of [0,1]){
    if(!u[i])continue;
    const t=(-limit-a[i])/u[i],v=(limit-a[i])/u[i];
    lo=Math.max(lo,Math.min(t,v));hi=Math.min(hi,Math.max(t,v));
  }
  return [at(a,u,lo),at(a,u,hi)];
}

export function lineTrial(model:AmVectorLinesModel,v:number[]){
  const [x,y,c,d,h]=v,view=v.at(-1)!;
  const match=model==="amDirectionPair",col=model==="amCollinearCheck",one=model==="amLineStepper",two=model==="amTwoParameters";
  const control=match||col?2+h:one?4:two?1+v[3]:0;
  if(match||col){
    const A:XY=match?[0,0]:[-2,-1],B:XY=[x,y],C:XY=[c,d],u=delta(A,B),w=delta(A,C);
    const title=match?"a = "+unitText(u)+", b = "+unitText(w):"B "+pointText(B)+", C "+pointText(C);
    const factor=zero(u)||det(u,w)?null:u[0]?ratio(w[0],u[0]):ratio(w[1],u[1]);
    const verdict=match?zero(u)||zero(w)?"Zero vector has no direction":factor===null?"Different directions":"Parallel · b = "+factor+" times a":
      zero(u)?"A and B coincide":factor===null?"C lies off AB":"C lies on the line · multiplier "+factor;
    const explain=match?"A single non-zero multiplier must work in both components. Check zero entries separately.":
      "The start A is fixed at (−2, −1). Compare the two journeys from A, including their signs.";
    return {kind:match?"compare":"collinear",A,B,C,u,w,control,view,title,explain,report:title+" · "+verdict} as const;
  }
  if(one){
    const A:XY=[x,y],u:XY=[c,d],P=at(A,u,h);
    const title="A "+pointText(A)+", step "+unitText(u);
    const note=zero(u)?"No line · fixed point":"P "+pointText(P);
    const explain="Add a multiple of the step vector to A. A negative parameter takes you along the line in reverse.";
    return {kind:"trace",A,u,P,control,view,title,explain,report:title+" · "+note} as const;
  }
  const [A,u,B,w]=pairs[x-1],meet=meetLines(A,u,B,w);
  const s=two?y/2:1,t=two?c/2:1,P=at(A,u,s),Q=at(B,w,t);
  const mode=two?0:y;
  const title="Pair "+x+" · "+(two?"s = "+ratio(y,2)+", t = "+ratio(c,2):["Lines","Rays","Segments"][y]);
  const formula="A "+pointText(A)+" with step "+unitText(u)+". B "+pointText(B)+" with step "+unitText(w)+".";
  let note:string=meet.kind;
  if(meet.kind==="One crossing"){
    const included=mode===0||mode===1&&meet.rays||mode===2&&meet.segments;
    note=pointText(meet.point)+" at s = "+meet.s+", t = "+meet.t+" · "+
      (two?s===meet.s&&t===meet.t?"Markers meet":"Adjust the markers":included?"Included":"Outside the paths");
  }else if(meet.kind==="Same line")note+=mode?" · paths overlap":" · infinitely many crossings";
  const explain=two?"The solid and dashed paths use independent parameters. Make both marker coordinates agree.":
    "A ray uses non-negative parameters. Each segment uses only the interval from 0 to 1 including its endpoints.";
  return {kind:"pair",A,u,B,w,P,Q,meet,mode,two,control,view,title,formula,explain,report:title+" · "+note} as const;
}

export const amVectorLinesLabs:Record<AmVectorLinesModel,Activity>={
  amDirectionPair:{
    title:"Find one scale factor",fields:[f("First x",4),f("First y",4),f("Second x",4),f("Second y",4),axis,view],
    guide:["Use the solid arrow as a reference. Drag one component of the dashed arrow.",
      "Make both arrows parallel. Can you reverse one while keeping them parallel?",
      "Test a vertical arrow and a zero arrow separately."],
    result:v=>lineTrial("amDirectionPair",v).report
  },
  amCollinearCheck:{
    title:"Keep three points on one line",fields:[f("B horizontal",4),f("B vertical",4),f("C horizontal",4),f("C vertical",4),axis,view],
    guide:["A is fixed at (−2, −1). The line through A and B extends in both directions.",
      "Drag C towards the line and test whether the two signed components have one common multiplier.",
      "Place C beyond B, between A and B, then beyond A."],
    result:v=>lineTrial("amCollinearCheck",v).report
  },
  amLineStepper:{
    title:"Walk a parameter along a line",fields:[f("Start x",2),f("Start y",2),f("Step x",2),f("Step y",2),f("Parameter",3),view],
    guide:["The arrow gives one step. Drag the number of steps to move the marker.",
      "Write both coordinates as functions of the parameter. Predict the position at zero and at a negative setting.",
      "Try a vertical step with no horizontal change."],
    result:v=>lineTrial("amLineStepper",v).report
  },
  amTwoParameters:{
    title:"Bring two markers together",fields:[scenario,["Twice s",-4,6,1],["Twice t",-4,6,1],["Drag t",0,1,1],view],
    guide:["Use s for the solid line and t for the dashed line. Each tick advances one parameter by a half.",
      "Choose a pair and try to bring the two markers together. Compare the two parameter values.",
      "Pairs 6 and 7 have parallel directions. Explain what changes between them."],
    result:v=>lineTrial("amTwoParameters",v).report
  },
  amFinitePaths:{
    title:"Does the crossing belong?",fields:[scenario,["Path type",0,2,1],view],
    guide:["Select a pair of lines. Compare the two origins with the crossing.",
      "Change the paths into rays, then into segments of one step each.",
      "Use the parameters to decide whether a crossing survives and test the two boundary cases."],
    result:v=>lineTrial("amFinitePaths",v).report
  }
};
export const isAmVectorLinesModel=(key:string):key is AmVectorLinesModel=>Object.hasOwn(amVectorLinesLabs,key);
