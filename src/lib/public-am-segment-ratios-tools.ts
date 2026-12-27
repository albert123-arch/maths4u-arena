import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";
import {pointText,type XY} from "./public-am-vector-notation-tools";

export type AmSegmentRatiosModel="amSegmentMid"|"amInternalParts"|"amHiddenEndpoint"|"amExtendedRoute"|"amTriangleSection";
const f=(title:string,n=5):Limit=>[title,-n,n,1];
const view:Limit=["View",0,2,1];
const axis:Limit=["Drag vertically",0,1,1];
const ratio=(n:number,d:number)=>ratioLabel(n,d).replace("-","−");
const coords=[f("A horizontal",4),f("A vertical",4)];
const end=[f("B horizontal",4),f("B vertical",4)];
const split:Limit[]=[["AP parts",1,5,1],["PB parts",1,5,1],["Drag PB parts",0,1,1]];
const pair=(u:XY,d:number)=>"("+ratio(u[0],d)+", "+ratio(u[1],d)+")";
export function along(a:XY,b:XY,m:number,n:number):XY{
  return [(n-m)*a[0]+m*b[0],(n-m)*a[1]+m*b[1]];
}
const divide=([x,y]:XY,n:number):XY=>[x/n,y/n];

export function segmentTrial(model:AmSegmentRatiosModel,v:number[]){
  const [x,y,u,w,k,l]=v,A:XY=[x,y],given:XY=[u,w],view=v.at(-1)!;
  const triangle=model==="amTriangleSection",reverse=model==="amHiddenEndpoint",mid=model==="amSegmentMid",extend=model==="amExtendedRoute";
  const control=mid?2+v[4]:extend?4:4+v[6];
  const m=mid?1:k,n=mid?2:extend||triangle?4:k+l;
  const top=along(A,given,reverse?n:m,reverse?m:n);
  const P=reverse?given:divide(top,n),B=reverse?divide(top,m):given;
  const distinct=A[0]!==B[0]||A[1]!==B[1];
  const stride=Math.max(1,Math.ceil(Math.max(...[...A,...B,...P].map(Math.abs))/5));
  const state=!distinct?"One point":m===0?"At A":m===n?"At B":m<0?"Before A":m>n?"Beyond B":"Between A and B";
  let title="A "+pointText(A)+(reverse?", P ":", B ")+pointText(given);
  let note="P "+pair(top,n)+" · "+state;
  let explain="Start at A. Multiply the displacement to B by "+ratio(m,n)+". Add the result to the position vector of A.";
  if(reverse){
    note="B "+pair(top,m);
    explain="From A to P you covered "+m+" parts. Scale this displacement by "+ratio(n,m)+" to reach B from A.";
  }
  const origin:XY=[0,0];
  let S:XY|null=null,T:XY|null=null;
  if(triangle){
    S=divide(along(origin,A,k,4),4);T=divide(along(origin,B,l,4),4);
    const valid=A[0]*B[1]!==A[1]*B[0];
    note=!valid?"No triangle":!k&&!l?"S and T both at O":k===l?"ST parallel to AB · factor "+ratio(k,4):"ST is not parallel to AB";
    title="OS along OA "+ratio(k,4)+", OT along OB "+ratio(l,4);
    explain="S lies on OA and T on OB. Compare the two fractions from O. Equal positive fractions scale the joining vector by that same factor.";
    if(k===4&&l===4&&valid)note="ST coincides with AB · factor 1";
  }else if(!distinct){
    note=mid||extend?"A = P = B":"No unique division ratio";
    explain="The arrow has zero length. Coincident endpoints give no positive segment lengths to compare.";
  }
  const report=title+" · "+note;
  return {A,B,P,S,T,m,n,stride,control,view,title,explain,report,triangle,mid,extend,reverse};
}

export const amSegmentRatiosLabs:Record<AmSegmentRatiosModel,Activity>={
  amSegmentMid:{
    title:"Follow the midpoint",fields:[...coords,...end,axis,view],
    guide:["Move B along one axis and predict how far the central dot will move.",
      "Switch axes. Can the midpoint be at the origin when neither endpoint is there?",
      "Use the two equal halves to recover a missing coordinate."],
    result:v=>segmentTrial("amSegmentMid",v).report
  },
  amInternalParts:{
    title:"Count equal parts",fields:[...coords,...end,...split,view],
    guide:["P is the marked point. The little ticks split AB into equal parts.",
      "Drag the number of parts on each side of P. Predict which endpoint P approaches.",
      "Double both counts and check whether the position changes."],
    result:v=>segmentTrial("amInternalParts",v).report
  },
  amHiddenEndpoint:{
    title:"Rebuild the missing endpoint",fields:[...coords,f("P horizontal",4),f("P vertical",4),...split,view],
    guide:["Keep A and P fixed. The open circle marks B.",
      "Drag the number of parts from P to B. Compare the new endpoint with P.",
      "Now vary the AP count. Check your prediction using the length of one part."],
    result:v=>segmentTrial("amHiddenEndpoint",v).report
  },
  amExtendedRoute:{
    title:"Continue past an endpoint",fields:[...coords,...end,["Quarter steps",-4,8,1],view],
    guide:["Each drag step adds one quarter of the directed journey from A to B.",
      "Find A and B on the scale. Which settings lie outside the segment?",
      "Try negative settings and explain the direction of the new journey."],
    result:v=>segmentTrial("amExtendedRoute",v).report
  },
  amTriangleSection:{
    title:"Join two sides of a triangle",fields:[...coords,...end,["OS in quarters",0,4,1],["OT in quarters",0,4,1],["Drag OT",0,1,1],view],
    guide:["O is the origin. S lies on OA, T lies on OB and the dashed line joins A and B.",
      "Move S and T to the same fraction of each side. Compare the arrows ST and AB.",
      "Move just one of the two points. When does the short arrow change direction?"],
    result:v=>segmentTrial("amTriangleSection",v).report
  }
};
export const isAmSegmentRatiosModel=(key:string):key is AmSegmentRatiosModel=>Object.hasOwn(amSegmentRatiosLabs,key);
