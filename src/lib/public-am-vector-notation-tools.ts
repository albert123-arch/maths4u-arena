import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type AmVectorNotationModel="amSignedSteps"|"amReverseTrip"|"amCarryArrow"|"amMatchRoute"|"amRouteParameter";
export type XY=[number,number];
const f=(title:string,n=5):Limit=>[title,-n,n,1];
const view:Limit=["View",0,2,1];
const axis:Limit=["Drag vertically",0,1,1];
const flip:Limit=["Reverse journey",0,1,1];
export const signed=(n:number)=>String(n).replace("-","−");
export const pointText=([x,y]:XY)=>"("+signed(x)+", "+signed(y)+")";
export function unitText([x,y]:XY){
  const term=(n:number,letter:string)=>!n?"":(Math.abs(n)===1?"":Math.abs(n))+letter;
  return ((x<0?"−":"")+term(x,"i")+(y<0?(x?" − ":"−"):x&&y?" + ":"")+term(y,"j"))||"0";
}

export function traceTrip(model:AmVectorNotationModel,v:number[]){
  const [a,b,c,d,p]=v,view=v.at(-1)!,axis=v.at(-2)!;
  let A:XY=[0,0],B:XY=[a,b],other:XY|null=null,control=axis;
  let explain="Read the horizontal move first. A negative vertical component points down.";
  if(model==="amReverseTrip"){
    A=p?[c,d]:[a,b];B=p?[a,b]:[c,d];control=2+axis;
    explain="Reverse the arrow. Each difference changes sign, including a move that used to point down.";
  }else if(model==="amCarryArrow"){
    A=[a,b];B=[a+c,b+d];
    explain="Slide the tail without changing either component. The head moves by the same amount.";
  }else if(model==="amMatchRoute"){
    A=[-1,1];B=[a-1,b+1];other=[c,d];control=2+axis;
    explain="Compare the solid journey with the dashed journey from the origin. Check size and sign on both axes.";
  }else if(model==="amRouteParameter"){
    A=[-2,1];B=[a,2-a];other=[b,c];control=0;
    explain="The end point is (t, 2 − t). Match the horizontal change first, then test the vertical change at that same t.";
  }
  const delta:XY=[B[0]-A[0],B[1]-A[1]],zero=delta.every(n=>!n);
  const same=other&&other.every((n,i)=>n===delta[i]);
  const verdict=other?same?"Both components match":"Different displacements":zero?"Zero displacement":"Horizontal then vertical";
  const report=pointText(A)+" → "+pointText(B)+" · "+unitText(delta)+" · "+verdict;
  return {A,B,delta,other,same,zero,verdict,report,explain,view,control};
}

export const amVectorNotationLabs:Record<AmVectorNotationModel,Activity>={
  amSignedSteps:{
    title:"From steps to components",fields:[f("Eastward change"),f("Northward change"),axis,view],
    guide:["Start at the origin. Each square represents one unit. Drag left or right along the scale.",
      "Switch the control to the vertical move. Can one component vanish while the other stays negative?",
      "Check the i and j coefficients, then try a journey that finishes where it started."],
    result:v=>traceTrip("amSignedSteps",v).report
  },
  amReverseTrip:{
    title:"Turn a journey round",fields:[f("Start x"),f("Start y"),f("Finish x"),f("Finish y"),flip,axis,view],
    guide:["Measure the changes along the grid between two points. The dot marks the start.",
      "Reverse the arrow. Write each subtraction again in its new order.",
      "Move the original finish until the start and finish coincide. Predict the reverse."],
    result:v=>traceTrip("amReverseTrip",v).report
  },
  amCarryArrow:{
    title:"Slide a fixed vector",fields:[f("Tail x",2),f("Tail y",2),f("Move across",3),f("Move up",3),axis,view],
    guide:["Set a displacement, then drag the tail along one axis. Watch the position of the head.",
      "Select the other axis. Can you put the head at the origin without changing the arrow?",
      "Check which pairs of coordinates change and which differences stay fixed."],
    result:v=>traceTrip("amCarryArrow",v).report
  },
  amMatchRoute:{
    title:"Match two routes",fields:[f("Solid across",4),f("Solid up",4),f("Dashed across",5),f("Dashed up",5),axis,view],
    guide:["The solid journey starts at (−1, 1). The dashed one starts at the origin.",
      "Drag the components of the dashed journey to reproduce the solid displacement.",
      "Try equal lengths in opposite directions. What needs to match for equality?"],
    result:v=>traceTrip("amMatchRoute",v).report
  },
  amRouteParameter:{
    title:"Can one t do both jobs?",fields:[["Parameter t",-3,5,1],f("Target across"),f("Target up"),view],
    guide:["The start is (−2, 1) and the finish is (t, 2 − t). The dashed vector is a target from the origin.",
      "Drag t until the two horizontal changes agree. Compare vertical changes at this setting.",
      "Change just one target component and decide whether a solution is still possible."],
    result:v=>traceTrip("amRouteParameter",v).report
  }
};
export const isAmVectorNotationModel=(key:string):key is AmVectorNotationModel=>Object.hasOwn(amVectorNotationLabs,key);
