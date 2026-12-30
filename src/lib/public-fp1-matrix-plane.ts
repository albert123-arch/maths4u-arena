import {entry,type Matrix} from "./public-fp1-matrix";
import {valuesTable} from "./public-fp1-proof";

export type Point=[number,number];
export type PlaneMap={
  loci?:{source:Point[];target:Point[]|null};
  kind:"planeMap";matrix:Matrix;before:Point[];after:Point[];guides:Point[][];focus:number;
};
export const unitPair:Point[]=[[1,0],[0,1]];
export const triangle:Point[]=[[1,1],[3,1],[1,2]];
export const degrees=(n:number)=>Math.PI*n/180;
export const tidyMap=(n:number)=>Math.abs(n)<1e-10?0:n;
export function turn(angle:number){
  const a=degrees(angle),c=tidyMap(Math.cos(a)),s=tidyMap(Math.sin(a));
  return [[c,-s],[s,c]];
}
export function reflect(angle:number){
  const [[c],[s]]=turn(2*angle);
  return [[c,s],[s,-c]];
}
export function applyMap(M:Matrix,[x,y]:Point):Point{
  return [tidyMap(M[0][0]*x+M[0][1]*y),tidyMap(M[1][0]*x+M[1][1]*y)];
}
export function mirror(angle:number):Point[]{
  const [x,y]=applyMap(turn(angle),[1,0]),length=5/Math.max(Math.abs(x),Math.abs(y));
  return [[-x*length,-y*length],[x*length,y*length]];
}
export function planeMap(matrix:Matrix,before:Point[],guides:Point[][]=[],focus=0):PlaneMap{
  const after=before.map(P=>applyMap(matrix,P));
  return {kind:"planeMap",matrix,before,after,guides,focus};
}
// Clip the infinite line through a visible point, including a vertical direction.
function clip([x,y]:Point,[u,v]:Point):Point[]{
  let lo=-Infinity,hi=Infinity;
  for(const [a,d] of [[x,u],[y,v]]){
    if(!d)continue;
    const p=(-5-a)/d,q=(5-a)/d;
    lo=Math.max(lo,Math.min(p,q));
    hi=Math.min(hi,Math.max(p,q));
  }
  if(lo>hi||!Number.isFinite(hi)||!Number.isFinite(lo))throw new RangeError("Line misses the plane grid");
  return [lo,hi].map(t=>[x+t*u,y+t*v]);
}
export function mapLine(M:Matrix,P:Point,d:Point){
  const panel=planeMap(M,[P]),Q=panel.after[0],e=applyMap(M,d);
  const collapsed=e[0]===0&&e[1]===0;
  panel.loci={source:clip(P,d),target:collapsed?null:clip(Q,e)};
  const along=([x,y]:Point)=>Math.abs(d[0]*y-d[1]*x)<1e-9;
  const invariant=!collapsed&&along(e)&&along([Q[0]-P[0],Q[1]-P[1]]);
  return {panel,invariant,collapsed,direction:e};
}
export function readPoint(P:Point){
  const s=P.map(v=>entry(v));
  return "("+s.join(", ")+")";
}
export function mapTable(M:Matrix,points:Point[],labels:string[]){
  return valuesTable("Coordinates to three decimals where needed",["Point","Original","Image"],
    points.map((P,i)=>[labels[i],readPoint(P),readPoint(applyMap(M,P))]));
}
export function area2([p,q,r]:Point[]){
  return (q[0]-p[0])*(r[1]-p[1])-(r[0]-p[0])*(q[1]-p[1]);
}
