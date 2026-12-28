import type {Point3} from "./public-solid-view";
export type V=Point3;
export type Segment=[V,V,"arrow"|"second"|"line"|"guide"|"edge"|"axis"];
export type Scene={points:[string,V][],segments:Segment[],faces?:V[][]};
export const origin:V=[0,0,0];
export function plus([a,b,c]:V,[x,y,z]:V):V{return [a+x,b+y,c+z]}
export function times(k:number,[x,y,z]:V):V{return [k*x,k*y,k*z]}
export function from(a:V,b:V):V{return plus(b,times(-1,a))}
export const dot=([a,b,c]:V,[x,y,z]:V)=>a*x+b*y+c*z;
export const length3=(a:V)=>Math.hypot(...a);
export const display=(n:number)=>String(Number(n.toFixed(4)));
export const point=(a:V)=>"("+a.map(display).join(", ")+")";
export const col=([x,y,z]:V)=>"\\begin{pmatrix}"+x+"\\\\"+y+"\\\\"+z+"\\end{pmatrix}";
export function walk(a:V,d:V,t:number){return plus(a,times(t,d))}
export function midpoint(a:V,b:V){return times(.5,plus(a,b))}
