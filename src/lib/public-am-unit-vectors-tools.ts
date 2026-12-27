import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {ratioLabel} from "./public-am-recognise-progressions-tools";
import {signed,pointText,unitText,type XY} from "./public-am-vector-notation-tools";

export type AmUnitVectorsModel="amMoveOrigin"|"amVectorSize"|"amShrinkToOne"|"amScaleDirection"|"amUnitCandidate";
const f=(title:string,n=5):Limit=>[title,-n,n,1];
const view:Limit=["View",0,2,1];
const axis:Limit=["Drag vertically",0,1,1];
const ratio=(n:number,d:number)=>ratioLabel(n,d).replace("-","−");
const across=f("Horizontal component"),up=f("Vertical component");
const reverse:Limit=["Opposite direction",0,1,1];
export const rootLabel=(n:number)=>Number.isInteger(Math.sqrt(n))?String(Math.sqrt(n)):"√"+n;

export function unitTrial(model:AmUnitVectorsModel,v:number[]){
  const [a,b,c,d]=v,control=model==="amScaleDirection"?2:v.at(-2)!,view=v.at(-1)!;
  const tail:XY=model==="amMoveOrigin"?[a,b]:[0,0],head:XY=model==="amMoveOrigin"?[c,d]:[a,b];
  const vector:XY=[head[0]-tail[0],head[1]-tail[1]];
  const [x,y]=vector,square=x*x+y*y,r=Math.sqrt(square);
  const normalise=model==="amShrinkToOne"||model==="amScaleDirection";
  const length=model==="amScaleDirection"?c:1;
  const sense=model==="amScaleDirection"&&d?-1:1;
  const unit:XY|null=r?[x/r,y/r]:null;
  const scaled:XY|null=unit?[unit[0]*sense*length,unit[1]*sense*length]:null;
  const term=(n:number)=>!n?"0":Number.isInteger(r)?ratio(n*sense*length,r):signed(n*sense*length)+"/√"+square;
  const output=scaled?"("+term(x)+", "+term(y)+")":"No direction";
  const zoom=model==="amShrinkToOne"&&!!c;
  const stride=model==="amUnitCandidate"?Math.ceil(Math.max(Math.abs(a),Math.abs(b),c)/5):1;
  let title="Vector  "+unitText(vector),note="Length "+rootLabel(square);
  let explain="Both changes are squared, so reversing the arrow preserves its length.";
  if(model==="amMoveOrigin"){
    title="O "+pointText(tail)+"    P "+pointText(head);
    note="O → P = "+unitText(vector);
    explain="Use O as your reference point. The arrow ends at P. Subtract the map coordinates of O from those of P.";
  }else if(normalise){
    if(zoom)title="Unit circle · radius 1";
    note=r?(sense<0?"Opposite":"Same direction")+" · "+output+" · length "+length:output;
    explain=r?"Divide by "+rootLabel(square)+" to keep the direction and make the length 1. "+(model==="amScaleDirection"?"Multiply by "+signed(sense*length)+" for the required arrow.":"The two right triangles are similar when both components are non-zero."):
      "The zero vector has no direction. You cannot divide by its length.";
  }else if(model==="amUnitCandidate"){
    title="Components   "+ratio(a,c)+", "+ratio(b,c);
    note="Squared length "+ratio(square,c*c)+" · "+(square===c*c?"Unit vector":square<c*c?"Too short":"Too long");
    explain="Each grid step is "+ratio(stride,c)+". The circle has radius 1. Compare the sum of the squared numerators with "+c*c+".";
  }
  return {tail,head,stride,vector,square,r,unit,scaled,length,normalise,zoom,control,view,title,note,explain,report:title+" · "+note};
}

export const amUnitVectorsLabs:Record<AmUnitVectorsModel,Activity>={
  amMoveOrigin:{
    title:"Choose a reference point",fields:[f("Origin x",2),f("Origin y",2),f("Point x",2),f("Point y",2),axis,view],
    guide:["The grid shows fixed map coordinates. The dot O is your chosen origin. P stays fixed as you drag O.",
      "Move O on each axis until the position vector of P points vertically.",
      "What happens to the components if O and P coincide?"],
    result:v=>unitTrial("amMoveOrigin",v).report
  },
  amVectorSize:{
    title:"Read the two legs",fields:[across,up,axis,view],
    guide:["Drag one component through zero. Estimate when the arrow will be shortest.",
      "Reveal the right triangle and compare its legs with the signed components.",
      "Check two arrows in different quadrants that have the same length."],
    result:v=>unitTrial("amVectorSize",v).report
  },
  amShrinkToOne:{
    title:"Shrink a vector to length one",fields:[across,up,["Magnify unit circle",0,1,1],axis,view],
    guide:["Compare the long arrow with the shorter arrow on the unit circle.",
      "Magnify the circle to see the two legs of the unit vector. Predict their ratio.",
      "Try the zero vector. Explain why a direction cannot be chosen."],
    result:v=>unitTrial("amShrinkToOne",v).report
  },
  amScaleDirection:{
    title:"Choose the new length",fields:[across,up,["Required length",1,5,1],reverse,view],
    guide:["The thick arrow fixes the original direction. The second arrow has your chosen length.",
      "Drag the length from 1 to 5. Which ratio of components stays constant when the first component is non-zero?",
      "Reverse only the new arrow and compare both signs."],
    result:v=>unitTrial("amScaleDirection",v).report
  },
  amUnitCandidate:{
    title:"Test a candidate against the circle",fields:[f("First numerator",13),f("Second numerator",13),["Denominator",1,13,1],axis,view],
    guide:["Both components share a denominator. The grid rescales with the arrow and the circle has true radius 1.",
      "Drag both numerators in turn until the arrow ends on the circle. Can two answers differ in sign?",
      "Change the denominator and predict the new squared length before checking."],
    result:v=>unitTrial("amUnitCandidate",v).report
  }
};
export const isAmUnitVectorsModel=(key:string):key is AmUnitVectorsModel=>Object.hasOwn(amUnitVectorsLabs,key);
