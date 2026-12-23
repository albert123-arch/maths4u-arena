import type {Activity} from "./public-activities";
export type CircleSymmetryModel="csChord"|"csDepth"|"csTangent"|"csAngle";
export const roundLength=(n:number)=>Number(n.toFixed(3));
export const chord=(radius:number,distance:number)=>distance>=radius?null:Math.sqrt((radius-distance)*(radius+distance));
export function chordDepth([half,depth]:number[]){
  const r=(half**2+depth**2)/(2*depth);
  return {half,depth,r,offset:r-depth};
}
export function touchPair(model:"csTangent"|"csAngle",v:number[]){
  const r=model==="csTangent"?v[0]:10;
  const angle=model==="csTangent"?Math.atan2(r,v[1]):v[0]*Math.PI/360;
  const length=model==="csTangent"?v[1]:r/Math.tan(angle),op=Math.hypot(r,length);
  const x=r*r/op,y=r*length/op;
  return {r,op,x,y,length,half:angle*180/Math.PI};
}
const report=(r:number,d:number)=>{
  const h=chord(r,d);
  return h===null?d===r?"tangent":"outside":"length "+roundLength(2*h);
};
export const circleSymmetryLabs:Record<CircleSymmetryModel,Activity>={
  csChord:{
    title:"Move two chords",fields:[["Radius",5,30,1],["Distance to AB",0,26,1],["Distance to CD",0,26,1],["Compare",0,1,1],["Show radii",0,1,1]],
    guide:["AB lies above the centre O. M is the foot of the perpendicular from O. Show CD for a second line on the other side.","Compare the two distances, then the two lengths. Set a distance equal to the radius and see why a chord needs two distinct endpoints.","What happens to the chord length when its distance from the centre decreases?"],
    result:([r,a,b,compare])=>"AB "+report(r,a)+(compare?" · CD "+report(r,b):"")
  },
  csDepth:{
    title:"Recover the circle",fields:[["Half-chord",3,24,1],["Depth to arc",1,12,1],["Show centre",0,1,1]],
    guide:["M is the midpoint of chord AB. S is the top of the arc on the perpendicular through M. Depth means MS.","Keep the chord fixed. Change the depth. Reveal O and compare the right triangle with the measured depth. The circle rescales to fit.","How is the centre positioned when the depth equals the half-chord?"],
    result:v=>{const {r,offset}=chordDepth(v);return "Radius "+roundLength(r)+" · diameter "+roundLength(2*r)+" · OM "+roundLength(Math.abs(offset));}
  },
  csTangent:{
    title:"Reflect two tangents",fields:[["Radius",4,25,1],["Tangent PA",3,30,1],["Show radii",0,1,1],["Join contacts",0,1,1]],
    guide:["P is outside the circle. PA and PB touch the circle at A and B. Only one tangent length is set.","Join the radii and inspect both right angles. Add the chord AB. Compare what happens on opposite sides of OP.","Why is OP the hypotenuse of both right triangles?"],
    result:v=>{const p=touchPair("csTangent",v);return "PB "+p.length+" · OP "+roundLength(p.op)+" · AB "+roundLength(2*p.y);}
  },
  csAngle:{
    title:"Bisect a tangent angle",fields:[["Angle APB (°)",30,130,2],["Show radii",0,1,1],["Join contacts",0,1,1]],
    guide:["OP runs from the centre O to the point P outside. A and B are the contact points.","Change the angle at P. Reflect in OP and compare the triangles. Join the contacts to look for a perpendicular bisector.","How are the angle between the tangents and the smaller angle at O connected?"],
    result:([a])=>"APO "+a/2+"° · AOP "+(90-a/2)+"° · AOB "+(180-a)+"°"
  }
};
export const isCircleSymmetryModel=(m:string):m is CircleSymmetryModel=>Object.hasOwn(circleSymmetryLabs,m);
