import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type QuadsModel="quadFamily"|"quadCross"|"quadSum"|"quadShear"|"quadTrap";
export type Point=[number,number];
export type Quad=[Point,Point,Point,Point];
const rad=Math.PI/180;
export const distance=([x,y]:Point,[u,v]:Point)=>Math.hypot(u-x,v-y);
export const near=(x:number,y:number)=>Math.abs(x-y)<1e-7;
export const display=(n:number)=>Math.round(n*10)/10;
const cot=(angle:number)=>1/Math.tan(angle*rad);
const directions=(u:Point,v:Point):Point=>[v[0]-u[0],v[1]-u[1]];
const cross=(u:Point,v:Point)=>u[0]*v[1]-u[1]*v[0];
const dot=(u:Point,v:Point)=>u[0]*v[0]+u[1]*v[1];
function intersect([a,b,c,d]:Quad):Point{
  const ac=directions(a,c),bd=directions(b,d);
  const k=cross(directions(a,b),bd)/cross(ac,bd);
  return [a[0]+k*ac[0],a[1]+k*ac[1]];
}
export const samples:Quad[]=[
  [[0,6],[6,6],[6,0],[0,0]],
  [[0,6],[10,6],[10,0],[0,0]],
  [[-7,0],[0,-4],[7,0],[0,4]],
  [[0,5],[9,5],[12,0],[3,0]],
  [[-8,0],[0,-5],[4,0],[0,5]],
  [[0,6],[12,6],[8,0],[1,0]],
  [[0,6],[12,6],[9,0],[3,0]],
  [[0,7],[12,6],[8,0],[2,2]]
];
export function vertices(model:QuadsModel,v:number[]):Quad{
  const [p,q,r,s,t]=v;
  if(model==="quadFamily")return samples[p-1];
  if(model==="quadCross"){
    const cos=Math.cos(t*rad),sin=Math.sin(t*rad);
    return [[-p,0],[r*cos,-r*sin],[q,0],[-s*cos,s*sin]];
  }
  if(model==="quadSum"){
    // The two triangles share AC of length 1. Each pair of base angles determines its altitude.
    const h=1/(cot(p)+cot(q)),k=1/(cot(r)+cot(s));
    return [[0,0],[h*cot(p),-h],[1,0],[k*cot(r),k]];
  }
  if(model==="quadShear"){
    const x=q*Math.cos(p*rad),y=q*Math.sin(p*rad);
    return [[0,0],[10,0],[10+x,-y],[x,-y]];
  }
  return [[0,0],[4,0],[4-cot(q),-1],[cot(p),-1]];
}
export function facts(points:Quad){
  const [a,b,c,d]=points,o=intersect(points);
  const edges=points.map((p,i)=>directions(p,points[(i+1)%4]));
  const sides=points.map((p,i)=>distance(p,points[(i+1)%4]));
  const parallels=edges.slice(0,2).map((edge,i)=>near(cross(edge,edges[i+2]),0));
  const pairs=parallels.filter(Boolean).length;
  const angles=points.map((p,i)=>{
    const prev=directions(p,points[(i+3)%4]),next=edges[i];
    return Math.atan2(Math.abs(cross(prev,next)),dot(prev,next))/rad;
  });
  const equal=near(distance(a,c),distance(b,d));
  const perpendicular=near(dot(directions(a,c),directions(b,d)),0);
  const bisectAC=near(distance(a,o),distance(c,o)),bisectBD=near(distance(b,o),distance(d,o));
  const name=pairs===2?(equal?(perpendicular?"Square":"Rectangle"):(perpendicular?"Rhombus":"Parallelogram")):
    perpendicular&&(bisectAC||bisectBD)?"Kite":pairs===1?(equal?"Isosceles trapezium":"Trapezium"):"Other quadrilateral";
  return {name,o,sides,angles,parallels,pairs,equal,perpendicular,bisectAC,bisectBD};
}
export function fitQuad(points:Quad):Quad{
  const limits=(k:number)=>[Math.min(...points.map(p=>p[k])),Math.max(...points.map(p=>p[k]))];
  const [l,r]=limits(0),[t,b]=limits(1);
  const scale=Math.min(394/(r-l),196/(b-t));
  return points.map(([x,y])=>[260+(x-(l+r)/2)*scale,142+(y-(t+b)/2)*scale]) as Quad;
}
function summary(model:QuadsModel,values:number[]){
  const {name,angles,pairs,bisectAC,bisectBD,perpendicular,equal}=facts(vertices(model,values));
  if(model==="quadFamily")return name+" · "+pairs+" parallel "+(pairs===1?"pair":"pairs");
  if(model==="quadCross")return name+" · "+(equal?"equal lengths":"unequal lengths")+" · "+(perpendicular?"perpendicular":"not perpendicular")+" · "+
    (bisectAC&&bisectBD?"both bisected":bisectAC?"only AC bisected":bisectBD?"only BD bisected":"neither bisected");
  return name+" · "+angles.map((a,i)=>"ABCD"[i]+" "+display(a)+"°").join(" · ")+" · sum 360°";
}
const arm=(name:string):Limit=>[name,2,10,1];
const part=(name:string):Limit=>[name,20,75,1];
const base=(name:string):Limit=>[name,32,132,1];
function lab(model:QuadsModel,title:string,fields:Limit[],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>summary(model,v)};
}
export const quadsLabs:Record<QuadsModel,Activity>={
  quadFamily:lab("quadFamily","Inspect a shape",[["Shape",1,8,1],["View",1,3,1]],
    ["Which marks are enough to name this shape?","Keep the same shape and switch between equal sides, parallel pairs and diagonals. Compare shapes 2 and 7.","Can you have equal diagonals without two parallel pairs?"]),
  quadCross:lab("quadCross","Four arms around O",[arm("OA"),arm("OC"),arm("OB"),arm("OD"),["Angle COB",45,135,1]],
    ["What would make O the midpoint of both diagonals?","Set OA = OC and OB = OD. Change the angle at O. Then change the length of only one arm.","Which conditions force a rectangle, a rhombus or a square?"]),
  quadSum:lab("quadSum","Split along AC",[part("BAC"),part("BCA"),part("CAD"),part("ACD"),["Show split",0,1,1]],
    ["How many triangles does AC make?","Show the split. Change one of the four angles touching AC. Compare the two triangle sums.","Why do the four original corners add to 360°?"]),
  quadShear:lab("quadShear","A hinged parallelogram",[["Angle A",35,145,1],["Length AD",5,14,1],["Diagonals",0,1,1]],
    ["AB is 10 units. Which pairs of angles stay equal as you tilt AD?","Make a rectangle, then a rhombus. Look for a setting that gives both.","How did each change affect the diagonals?"]),
  quadTrap:lab("quadTrap","Parallel bases",[base("Angle A"),base("Angle B")],
    ["AB is parallel to DC. Which angles sit at the ends of AD?","Change A while keeping B fixed. Compare A + D with B + C. Set A and B equal.","When is a second parallel pair possible?"])
};
export const isQuadsModel=(model:string):model is QuadsModel=>Object.hasOwn(quadsLabs,model);
