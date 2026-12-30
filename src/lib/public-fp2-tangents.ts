import {display,type Point} from "./public-fp1-rational";
import {valuesTable} from "./public-fp1-proof";
export type {Point};
export type TangentPlot={
  kind:"tangentPlot";paths:Point[][];point:Point;velocity:Point;
  tangent:Point[];normal?:Point[];local?:Point[];
};
export const clean=(n:number)=>Math.abs(n)<1e-10?0:n;
export const point=(x:number,y:number):Point=>[clean(x),clean(y)];
export function trace(fn:(t:number)=>Point,lo:number,hi:number,n=240){
  return Array.from({length:n+1},(_,i)=>fn(lo+(hi-lo)*i/n));
}
export function gradient([dx,dy]:Point){return dx===0?null:clean(dy/dx)}
export const lineSlope=(v:Point)=>v[0]===0?"Vertical":display(gradient(v));
export function studyCurve(paths:Point[][],p:Point,v:Point,normal=false,second?:number):TangentPlot{
  const [x,y]=p,[dx,dy]=v,L=Math.hypot(dx,dy);
  if(!L)throw new RangeError("Supply a non-zero direction");
  const line=(a:number,b:number)=>[-16,16].map(t=>point(x+t*a/L,y+t*b/L));
  const panel:TangentPlot={kind:"tangentPlot",paths,point:p,velocity:v,tangent:line(dx,dy)};
  if(normal)panel.normal=line(-dy,dx);
  if(second!==undefined&&dx!==0){
    panel.local=trace(h=>point(x+h,y+h*dy/dx+second*h*h/2),-1.25,1.25,80);
  }
  return panel;
}
export const pairLabel=([x,y]:Point)=>"("+display(x)+", "+display(y)+")";
export function lineTable({point:[x,y],velocity:[dx,dy]}:TangentPlot){
  return valuesTable("Along and across the curve",["Object","x","y"],[
    ["Point",display(x),display(y)],["Tangent",display(dx),display(dy)],["Normal",display(-dy),display(dx)]]);
}
