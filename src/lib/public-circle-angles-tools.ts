import type {Activity} from "./public-activities";
import {onCircle,type XY} from "./public-circles-tools";

export type CircleAnglesModel="caArc"|"caCyclic"|"caSimilar"|"caAlternate";
export const radius=125;
const at=(angle:number)=>onCircle(angle,radius);
export function arcPoints([alpha,turn,side]:number[]){
  return {a:at(-alpha),b:at(alpha),c:at(turn),d:at(side?0:108)};
}
export function cyclicPoints([a,b]:number[]){
  // Choose two opposite arc endpoints first. The four positive arc gaps sum to a full turn.
  return [0,270-a-b,360-2*b,270+a-b].map(at);
}
export function similarPoints([ab,cd]:number[]){
  const k=radius*0.8/Math.max(ab,cd),a=k*ab,b=k*cd;
  const p=Math.sqrt(radius**2-a**2),q=Math.sqrt(radius**2-b**2);
  const points:XY[]=[[-a,-p],[a,-p],[b,q],[-b,q]];
  const meet:XY=[0,(a*q-b*p)/(a+b)];
  return {points,meet,scale:cd/ab};
}
export function alternatePoints([alpha,offset]:number[]){
  return {a:at(-90),b:at(2*alpha-90),c:at(90+alpha+offset),t:[150,radius] as XY};
}
export const circleAnglesLabs:Record<CircleAnglesModel,Activity>={
  caArc:{
    title:"Follow the same chord",fields:[["Half minor arc (°)",24,78,1],["Position of C (°)",140,220,1],["D across chord",0,1,1],["Show D",0,1,1],["Show centre",0,1,1]],
    guide:["A and B are fixed while you move C. The highlighted short arc runs from A to B. An angle at the rim sees the arc that leaves its own vertex out.","Move C along the far arc. Add D and switch it to the opposite side of AB. Choose the matching central turn for each angle.","Why does D see a reflex central angle when it moves onto the shorter arc?"],
    result:([a,,other])=>"ACB "+a+"° · ADB "+(other?180-a:a)+"° · smaller AOB "+2*a+"°"
  },
  caCyclic:{
    title:"Compare opposite angles",fields:[["Angle A (°)",55,125,1],["Angle B (°)",55,125,1],["Highlight B and D",0,1,1],["Show diagonals",0,1,1]],
    guide:["A, B, C and D appear in order on the same circle. The highlighted angles are opposite one another.","Change one input and track both opposite pairs. Draw the diagonals to compare angles that stand on the same chord.","Which parallelograms can also be cyclic? Compare equal opposite angles with a sum of 180°."],
    result:([a,b])=>"C "+(180-a)+"° · D "+(180-b)+"° · each opposite sum 180°"
  },
  caSimilar:{
    title:"Match two triangles",fields:[["Length AB",4,18,1],["Length CD",4,18,1],["Shade triangles",0,1,1],["Mark equal angles",0,1,1]],
    guide:["AC and BD intersect at X. Trace the top triangle ABX and the bottom triangle DCX. This drawing uses parallel chords, but the angle argument works more generally.","Use equal angles standing on BC or AD. Change a length and compare the triangles in the same order each time.","Why does AB correspond to DC, while AX corresponds to DX?"],
    result:([a,b])=>"DC / AB = DX / AX = CX / BX ≈ "+Number((b/a).toFixed(4))
  },
  caAlternate:{
    title:"Compare a tangent and a chord",fields:[["Angle TAB (°)",22,80,1],["Move C (°)",-40,40,1],["Draw radii",0,1,1],["Mark angle at C",0,1,1]],
    guide:["AT is tangent at A. C lies on the arc opposite the angle between AT and chord AB.","Move C without changing AB. Draw the radii and compare the angle at C with half the smaller angle at O.","How can a right angle at A and two equal radii prove the alternate segment theorem?"],
    result:([a])=>"ACB "+a+"° · OAB "+(90-a)+"° · smaller AOB "+2*a+"°"
  }
};
export const isCircleAnglesModel=(m:string):m is CircleAnglesModel=>Object.hasOwn(circleAnglesLabs,m);
