import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {polyText} from "./public-completing-tools";
import {branches} from "./public-formula-tools";
import {reciprocal,reading} from "./public-reciprocal-tools";

export type IntersectionsModel="ixQuadratic"|"ixReciprocal";
const rules=[[1,0,0],[1,-2,-2],[-1,0,4],[1,0,-3],[-1,2,8],[1,2,-3]] as const;
const constants=[6,12,-6,8,-4,9] as const;
export function system(model:IntersectionsModel,v:number[]){
  const [id,m,c,x]=v,hyper=model==="ixReciprocal",coefficients=[...rules[id-1]],n=constants[id-1];
  const [a,b,k]=coefficients;
  const line=(u:number)=>m*u+c,curve=(u:number)=>hyper?reciprocal(n,u):a*u*u+b*u+k;
  const polynomial=hyper?[m,c,-n]:[a,b-m,k-c];
  const xs=hyper&&m===0?c===0?[]:[n/c]:branches(polynomial).roots.sort((p,q)=>p-q);
  const points=xs.map(x=>({x,y:line(x)}));
  return {line,curve,points,x,hyper,rule:hyper?n+" / x":polyText(coefficients),linear:m===0?String(c):polyText([0,m,c])};
}
export function report(model:IntersectionsModel,v:number[]){
  const {points}=system(model,v);
  return !points.length?"No intersections":points.map(p=>"("+reading(p.x)+", "+reading(p.y)+")").join(" and ");
}
function lab(model:IntersectionsModel,title:string,guide:Activity["guide"]):Activity{
  const fields:Limit[]=[["Curve number",1,6,1],["Line gradient",-4,4,1],["Line intercept",-9,9,1],["Probe x",-12,12,0.1],["Mark meetings",0,1,1]];
  return {title,fields,guide,result:v=>report(model,v)};
}
export const intersectionsLabs:Record<IntersectionsModel,Activity>={
  ixQuadratic:lab("ixQuadratic","A line and a parabola",[
    "Move the vertical probe to compare heights on the solid curve and dashed line. Both coordinates must agree.",
    "Choose a curve, change the line intercept and mark the meetings. The table shows your probe reading. Coordinates use up to four decimal places.",
    "Can a line meet a parabola once, twice or not at all? Test the same gradient at different heights."
  ]),
  ixReciprocal:lab("ixReciprocal","A line and a reciprocal",[
    "Compare the dashed line with both branches of the solid graph. The curve excludes x = 0.",
    "Trace negative and positive inputs. Change the line gradient to zero and check both branches. Coordinates use up to four decimal places.",
    "Can both meetings lie on the same branch? What if the line is horizontal?"
  ])
};
export const isIntersectionsModel=(model:string):model is IntersectionsModel=>Object.hasOwn(intersectionsLabs,model);
