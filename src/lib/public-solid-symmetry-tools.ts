import {regularSolid} from "./public-nets-tools";
import {boxMesh,type Mesh,type Point3} from "./public-solid-view";
import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type SolidSymmetryModel="ssPlane"|"ssRotate";
type Solid={name:string;mesh:Mesh;planes:number;vertical:number;round?:boolean};
export const solids:Solid[]=[
  {name:"Unequal cuboid",mesh:boxMesh(2.2,1.6,1.1),planes:3,vertical:2},
  {name:"Square prism",mesh:boxMesh(1.4,2.2,1.4),planes:5,vertical:4},
  {name:"Cube",mesh:boxMesh(1.6,1.6,1.6),planes:9,vertical:4},
  {name:"Equilateral triangular prism",mesh:regularSolid(3,false),planes:4,vertical:3},
  {name:"Regular pentagonal prism",mesh:regularSolid(5,false),planes:6,vertical:5},
  {name:"Regular hexagonal prism",mesh:regularSolid(6,false),planes:7,vertical:6},
  {name:"Square pyramid",mesh:regularSolid(4,true),planes:4,vertical:4},
  {name:"Regular pentagonal pyramid",mesh:regularSolid(5,true),planes:5,vertical:5},
  {name:"Circular cylinder",mesh:regularSolid(72,false),planes:Infinity,vertical:Infinity,round:true},
  {name:"Circular cone",mesh:regularSolid(72,true),planes:Infinity,vertical:Infinity,round:true}
];
const mul=([x,y,z]:Point3,s:number):Point3=>[x*s,y*s,z*s];
const add=([x,y,z]:Point3,[u,v,w]:Point3):Point3=>[x+u,y+v,z+w];
const dot=([x,y,z]:Point3,[u,v,w]:Point3)=>x*u+y*v+z*w;
const cross=([x,y,z]:Point3,[u,v,w]:Point3):Point3=>[y*w-z*v,z*u-x*w,x*v-y*u];
const unit=(p:Point3)=>mul(p,1/Math.hypot(...p));
const up:Point3=[0,1,0];
export const axes=[
  {label:"Vertical",vector:up},
  {label:"Horizontal through centre",vector:[0,0,1] as Point3},
  {label:"Body diagonal direction of a cube",vector:unit([1,1,1])},
  {label:"Opposite edge-midpoint direction of a cube",vector:unit([1,1,0])}
];

export function spin(p:Point3,n:Point3,angle:number){
  const a=angle*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
  return add(add(mul(p,c),mul(cross(n,p),s)),mul(n,(1-c)*dot(n,p)));
}
function aligned(mesh:Mesh,move:(p:Point3)=>Point3){
  return mesh.points.every(p=>{
    const r=move(p);
    return mesh.points.some(q=>Math.hypot(r[0]-q[0],r[1]-q[1],r[2]-q[2])<1e-7);
  });
}
export function axisTest([id,index,angle]:number[]){
  const solid=solids[id-1],{vector,label}=axes[index-1];
  const order=index===1?solid.vertical:index===2?(id===3?4:id<=6||id===9?2:1):id===3?(index===3?3:2):1;
  // A circular surface has continuous axial symmetry even though its drawing uses facets.
  const move=(p:Point3)=>spin(p,vector,order===Infinity?0:angle);
  const hit=order===Infinity||aligned(solid.mesh,move);
  return {solid,order,vector,label,hit,rotated:{...solid.mesh,points:solid.mesh.points.map(move)}};
}
export function trialPlane([id,index,shift]:number[]){
  const solid=solids[id-1];
  const count=solid.round?8:id===1?4:solid.vertical;
  const theta=(index-2)*Math.PI/count;
  const tilted:Point3[]=[[1,1,0],[-1,1,0],[0,1,1],[0,1,-1],[1,1,1]];
  const vertical=index>1&&index<=count+1;
  const n:Point3=index===1?up:vertical?[Math.cos(theta),0,-Math.sin(theta)]:unit(tilted[index-count-2]);
  const label=index===1?"Horizontal":vertical?"Vertical · "+Number((theta*180/Math.PI).toFixed(2))+"° from the first":"Inclined · "+(index-count-1);
  const reflect=(p:Point3)=>add(p,mul(n,2*(shift-dot(n,p))));
  const hit=solid.round?shift===0&&(vertical||id===9):aligned(solid.mesh,reflect);
  // Find the true cross-section by intersecting all face edges with n · p = shift.
  const cuts:Point3[]=[];
  for(const face of solid.mesh.faces)for(const [i,j] of face.entries()){
    const p=solid.mesh.points[j],q=solid.mesh.points[face[(i+1)%face.length]];
    const a=dot(n,p)-shift,b=dot(n,q)-shift;
    if(Math.abs(a-b)<1e-9)continue;
    const t=a/(a-b);
    if(t< -1e-9||t>1+1e-9)continue;
    const r=add(mul(p,1-t),mul(q,t));
    if(!cuts.some(c=>Math.hypot(...add(c,mul(r,-1)))<1e-8))cuts.push(r);
  }
  const u=unit(cross(n,index===1?[1,0,0]:up)),v=cross(n,u);
  const centre=mul(cuts.reduce(add,[0,0,0]),1/cuts.length);
  const phase=(p:Point3)=>Math.atan2(dot(p,v)-dot(centre,v),dot(p,u)-dot(centre,u));
  cuts.sort((p,q)=>phase(p)-phase(q));
  return {solid,n,label,hit,cuts,reflect};
}
const select:Limit=["Solid",1,solids.length,1],turn:Limit=["Camera angle (°)",0,359,1];
export const solidSymmetryLabs:Record<SolidSymmetryModel,Activity>={
  ssPlane:{
    title:"Move a plane through a solid",fields:[select,["Trial plane",1,9,1],["Offset",-0.2,0.2,0.05],turn,["Show section",0,1,1]],
    guide:["The orange polygon is where the plane cuts the solid. Drag to change the view without moving the plane.","Start at offset zero. Test a horizontal plane, then vertical ones. Some solids also have inclined trials. The cylinder and cone use sample orientations only.","Does a cross-section halfway up always give a mirror plane? Think about the apex of a pyramid."],
    result:v=>{const {hit,solid}=trialPlane(v);return (hit?"Mirror plane":"Not a mirror")+" · total "+(solid.round?"infinitely many":solid.planes);}
  },
  ssRotate:{
    title:"Turn about a chosen axis",fields:[select,["Axis",1,4,1],["Solid turn (°)",0,360,1],turn,["Show original",0,1,1]],
    guide:["Dragging changes only the camera. The solid turn rotates the object about the dark line. The dot marks one point for tracking only.","Compare with the dashed original. Axes 3 and 4 use the directions of a cube diagonal and a line through opposite edge midpoints. Circular surfaces are drawn with fine facets.","Why can two axes of the same cube give different orders?"],
    result:v=>{const {hit,order}=axisTest(v);return (hit?"Match":"No match")+" · "+(order===Infinity?"any angle":"order "+order+" · first turn "+360/order+"°");}
  }
};
export const isSolidSymmetryModel=(m:string):m is SolidSymmetryModel=>Object.hasOwn(solidSymmetryLabs,m);
