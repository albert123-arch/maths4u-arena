import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {approx,rad} from "./public-right-triangle-ratios-tools";
import {compassPoint} from "./public-scale-drawings-tools";
import {segment} from "./public-bearings-tools";

export type TriangleRulesModel="srPair"|"srSwing"|"srHinge"|"srSides"|"srVoyage";
export const sinD=(x:number)=>Math.sin(x*rad);
const cosD=(x:number)=>Math.cos(x*rad);
export function opposite([A,B,a]:number[]){
  if(A+B>=180)return null;
  const C=180-A-B,q=a/sinD(A);
  return {A,B,C,a,b:q*sinD(B),c:q*sinD(C),q};
}
export function swing([A,a,b]:number[]){
  // C is fixed. Every valid B is an intersection of a circle with the open ray AB.
  const foot=b*cosD(A),height=b*sinD(A);
  const delta=(a-height)*(a+height);
  const eps=1e-10;
  const offsets=delta < -eps?[]:Math.abs(delta)<=eps?[0]:[Math.sqrt(delta),-Math.sqrt(delta)];
  const solutions=offsets.map(t=>foot+t).filter(c=>c>eps).map(c=>{
    const B=Math.atan2(height,c-foot)/rad;
    return {c,B,C:180-A-B};
  });
  return {foot,height,solutions};
}
export function hinge([b,c,A]:number[]){
  const a=Math.hypot(b*cosD(A)-c,b*sinD(A));
  return {A,a,b,c};
}
export function triangle([a,b,c]:number[]){
  if(Math.max(a,b,c)*2>=a+b+c-1e-10)return null;
  const angle=(x:number,y:number,z:number)=>Math.acos(Math.min(1,Math.max(-1,(y*y+z*z-x*x)/(2*y*z))))/rad;
  return {a,b,c,A:angle(a,b,c),B:angle(b,a,c),C:angle(c,a,b)};
}
export function voyage([first,d,second,e]:number[]){
  const a=compassPoint(first,d),leg=compassPoint(second,e),b={x:a.x+leg.x,y:a.y+leg.y};
  const included=Math.abs(180-Math.abs(first-second));
  return {a,b,included,back:segment(b,{x:0,y:0})};
}
const choice=(name:string):Limit=>[name,0,1,1];
const side=(name:string):Limit=>[name,1,100,0.1];
const angle=(name:string):Limit=>[name,1,179,1];
const heading=(name:string):Limit=>[name,0,359,1];
export const triangleRulesLabs:Record<TriangleRulesModel,Activity>={
  srPair:{
    title:"Match the opposite pairs",fields:[angle("Angle A"),angle("Angle B"),side("Side a"),choice("Show lengths")],
    guide:["Find the side opposite each angle. Check that the angles leave room for a third angle.","Change one angle at a time. Repeat with a different value of a while keeping both angles fixed.","Why must the longest side face the largest angle?"],
    result:v=>{const p=opposite(v);return p?"C = "+p.C+"° · b ≈ "+approx(p.b)+" · c ≈ "+approx(p.c):"No triangle · A + B must be below 180°.";}
  },
  srSwing:{
    title:"Swing a side to meet a ray",fields:[angle("Angle A"),side("Side a"),side("Side b"),choice("Mark intersections")],
    guide:["Point C is fixed. B must lie on the ray from A and at distance a from C.","Draw a circle of radius a about C. Change a slowly and count only intersections strictly beyond A.","Why does a second positive intersection give a different angle at B?"],
    result:v=>{const rows=swing(v).solutions;
      return !rows.length?"No triangle · no positive intersection.":rows.length+(rows.length===1?" triangle":" triangles")+" · B ≈ "+rows.map(p=>approx(p.B)+"°").join(" or ");}
  },
  srHinge:{
    title:"Open the included angle",fields:[side("AC = b"),side("AB = c"),angle("Included angle A"),choice("Join B to C")],
    guide:["Fix two lengths. Predict what happens to the opposite side as the hinge opens.","Join the free ends. Try an acute angle, 90° and an obtuse angle.","What happens to the cosine term at 90°?"],
    result:v=>{const p=hinge(v);return "BC ≈ "+approx(p.a)+" · a² ≈ "+approx(p.a*p.a);}
  },
  srSides:{
    title:"Test three sides",fields:[side("BC = a"),side("AC = b"),side("AB = c"),choice("Mark angles")],
    guide:["Check whether the longest side is shorter than the sum of the other two.","Compare the angles after exchanging two side lengths. Try making one side exactly equal to the other two added together.","Which side belongs in the subtracted square when calculating angle A?"],
    result:v=>{const p=triangle(v);return p?"A ≈ "+approx(p.A)+"° · B ≈ "+approx(p.B)+"° · C ≈ "+approx(p.C)+"°":"No triangle · test the longest side.";}
  },
  srVoyage:{
    title:"Close a two-leg voyage",fields:[heading("First bearing"),side("First leg (km)"),heading("Second bearing"),side("Second leg (km)"),choice("Return line")],
    guide:["Before finding the included angle, reverse the direction of the first leg at the turning point.","Add the homeward line. Move one bearing and compare the return direction with the outward bearing.","When can the two legs lead straight back to the start?"],
    result:v=>{const p=voyage(v);return p.back?"Included angle "+p.included+"° · home "+approx(p.back.length)+" km · "+p.back.bearing:"Already home · no return bearing.";}
  }
};
export const isTriangleRulesModel=(m:string):m is TriangleRulesModel=>Object.hasOwn(triangleRulesLabs,m);
