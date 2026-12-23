import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {add,subtract,times,type Point} from "./public-simple-plane-transformations-tools";

export type VectorsModel="dvSegment"|"dvCircle"|"dvScale"|"dvPath"|"dvRatio"|"dvLength"|"dvProof";
export const pair=([x,y]:Point)=>"("+[x,y].map(n=>Number(n.toFixed(4))).join(", ")+")";
export function segments([a,b,c,d,back]:number[]){
  const A:Point=[a,b],B:Point=[c,d],start=back?B:A,end=back?A:B;
  return {start,end,step:subtract(end,start)};
}
export function paths([a,b,c,d,m,n,swap]:number[]){
  const u:Point=[a,b],v:Point=[c,d],p=times(u,m),q=times(v,n);
  return {p,q,first:swap?q:p,last:swap?p:q,sum:add(p,q)};
}
export function split([a,b,c,d,m,n]:number[]){
  const A:Point=[a,b],B:Point=[c,d],P=times(add(times(A,n),times(B,m)),1/(m+n));
  return {A,B,P,AP:subtract(P,A),PB:subtract(B,P)};
}
export function geometry([a,b,c,d]:number[]){
  const A:Point=[a,b],B:Point=[c,d],C=add(A,B),U=times(A,.5),V=times(B,.5),M=times(C,.5),G=times(C,1/3);
  return {A,B,C,U,V,M,G};
}
const field=(title:string):Limit=>[title,-20,20,.5],toggle=(title:string):Limit=>[title,0,1,1];
const AB=[field("A x"),field("A y"),field("B x"),field("B y")];
const step=[field("Horizontal"),field("Vertical")],k=(title:string):Limit=>[title,-5,5,.5];
export const vectorsLabs:Record<VectorsModel,Activity>={
  dvSegment:{title:"Read a directed segment",fields:[...AB,toggle("Reverse")],
    guide:["Read the horizontal and vertical changes from tail to tip.","Reverse the direction, then move both endpoints by the same amount.","What changes when the arrow reverses? What stays fixed after a translation?"],
    result:v=>"Displacement "+pair(segments(v).step)},
  dvCircle:{title:"Move a whole circle",fields:[field("Centre x"),field("Centre y"),...step,["Radius",1,6,1]],
    guide:["Predict the new centre.","Move the circle, following its centre and its rightmost point. Compare their displacements.","Why does every radius have the same length as before?"],
    result:([a,b,x,y,r])=>"Centre "+pair([a+x,b+y])+" · radius "+r},
  dvScale:{title:"Multiply an arrow",fields:[...step,k("Scalar"),toggle("Show blocks")],
    guide:["Predict the direction and length of the new arrow.","Compare the original arrow with its multiple. Mark blocks one original length apart, then try a negative or fractional factor.","How is the zero vector different from the other multiples?"],
    result:([x,y,t])=>"Multiple "+pair([x*t,y*t])+" · length factor "+Math.abs(t)},
  dvPath:{title:"Head to tail",fields:[field("u horizontal"),field("u vertical"),field("v horizontal"),field("v vertical"),k("Copies of u"),k("Copies of v"),toggle("Swap steps")],
    guide:["Predict the result of two signed steps.","Set the second multiplier to −1. Interchange the order of the two signed steps and trace both paths.","What would you change to reverse the entire route?"],
    result:v=>"Resultant "+pair(paths(v).sum)},
  dvRatio:{title:"Divide AB in a ratio",fields:[...AB,["AP parts",1,9,1],["PB parts",1,9,1]],
    guide:["Predict which end P is closer to.","Slide the ratio by changing one part count. Compare the path OA then AP with the direct path OP. Coordinates are rounded to four decimal places if needed.","Which weight belongs to A in the weighted mean?"],
    result:v=>{const {P,AP,PB}=split(v);return "P "+pair(P)+" · AP "+pair(AP)+" · PB "+pair(PB);}},
  dvLength:{title:"Components and magnitude",fields:[field("Start x"),field("Start y"),field("Horizontal"),["Vertical",-25,25,.5],toggle("Right triangle")],
    guide:["Predict the two leg lengths.","Show the horizontal and vertical steps. Reverse just one sign, then move the start.","Which changes preserve the magnitude?"],
    result:([,,x,y])=>{const r=x*x+y*y;return "Length² = "+r+" · length "+(Number.isInteger(Math.sqrt(r))?"= "+Math.sqrt(r):"≈ "+Math.sqrt(r).toFixed(3));}},
  dvProof:{title:"Compare two paths",fields:[...AB,["Construction",0,2,1]],
    guide:["Take O as the origin, OA as a and OB as b.","Compare midpoint segments, the diagonals of OACB and the three medians of OAB. Change both vectors and watch the common point.","Which equality proves the result for all non-collinear choices?"],
    result:v=>{const {M,G,U,V}=geometry(v);return v[4]===2?"Centroid ≈ "+pair(G):v[4]?"Midpoint "+pair(M):"UV "+pair(subtract(V,U));}}
};
export const isVectorsModel=(m:string):m is VectorsModel=>Object.hasOwn(vectorsLabs,m);
