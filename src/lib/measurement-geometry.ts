import type { Experiment } from "./measurement-index";
import { setups } from "./measurement-labs";
import { prismVertices, type Vertex } from "./shape-labs";

export type Face = {corners:Vertex[];tone:number;wire?:boolean; winding?:1|-1};
export type Projection = "Rotate"|"Front"|"Side"|"Top"|"Below";

export function project(view:Projection,degrees:number) {
  const yaw=(view==="Rotate"?degrees:view==="Side"?90:0)*Math.PI/180;
  const pitch=(view==="Rotate"?24:view==="Top"?90:view==="Below"?-64:0)*Math.PI/180;
  const c=Math.cos(yaw),s=Math.sin(yaw),u=Math.sin(pitch),v=Math.cos(pitch);
  return ([x,y,z]:Vertex):Vertex=>{
    const d=x*s+z*c;
    return [x*c-z*s,d*u-y*v,d*v+y*u];
  };
}

// Central panel is four centimetres wide. The other two panels keep their
// widths as they rotate about the long edges. The end triangles hinge on z.
export function foldingPrism(length:number,fraction:number):Face[] {
  const a=fraction*Math.PI/2, b=fraction*Math.atan2(3,-4), z=length/2;
  const L=(z:number):Vertex=>[-3*Math.cos(a),3*Math.sin(a),z];
  const R=(z:number):Vertex=>[4+5*Math.cos(b),5*Math.sin(b),z];
  const end=(sign:number):Face=>({tone:3,corners:[[0,0,sign*z],[4,0,sign*z],
    [0,3*Math.sin(a),sign*(z+3*Math.cos(a))]]});
  return [
    {tone:0,corners:[[0,0,-z],[4,0,-z],[4,0,z],[0,0,z]]},
    {tone:1,corners:[L(-z),[0,0,-z],[0,0,z],L(z)]},
    {tone:2,corners:[R(-z),[4,0,-z],[4,0,z],R(z)]},
    end(-1),end(1),
  ];
}

function extrusion(vertices:Vertex[],sides:number):Face[] {
  const faces:Face[]=[{corners:vertices.slice(0,sides),tone:3},{corners:vertices.slice(sides),tone:3}];
  for(let i=0;i<sides;i++){
    const j=(i+1)%sides;
    faces.push({corners:[vertices[i],vertices[j],vertices[j+sides],vertices[i+sides]],tone:i%3});
  }
  return faces;
}

// Horizontal circular sections, from bottom to top. Exposed end discs
// are separate faces so an open dome has no hidden cap.
function lathe(rings: [number,number][],bottom:boolean,top:boolean,tone:number):Face[] {
  const mesh:Face[]=[], segments=32;
  const rows=rings.map(([r,y])=>Array.from({length:segments},(_,i):Vertex=>{
    const a=2*Math.PI*i/segments;
    return [r*Math.cos(a),y,r*Math.sin(a)];
  }));
  if(bottom)mesh.push({corners:rows[0],tone:3,winding:1});
  if(top)mesh.push({corners:rows.at(-1)!,tone:3,winding:-1});
  for(let j=1;j<rows.length;j++){
    for(let i=0;i<segments;i++){
      const next=(i+1)%segments;
      mesh.push({corners:[rows[j-1][i],rows[j-1][next],rows[j][next],rows[j][i]],tone,wire:true,winding:-1});
    }
  }
  return mesh;
}

function sphere(radius:number,offset:number,half:boolean,disc:boolean) {
  const rows=half?8:16;
  return lathe(Array.from({length:rows+1},(_,j):[number,number]=>{
    const t=(j-rows+8)*Math.PI/16;
    return [radius*Math.cos(t),offset+radius*Math.sin(t)];
  }),disc,false,1);
}

export function solidFaces(key:Experiment,i:number,length:number,fold:number,tip:boolean):Face[] {
  const n=Number(setups[key].options[i]);
  switch(key){
    case "units": {
      const faces:Face[]=[];
      for(let a=0;a<10;a++)for(let b=0;b<10;b++){
        const square:Vertex[]=[[a,b,0],[a+1,b,0],[a+1,b+1,0],[a,b+1,0]];
        if(i===1) faces.push({corners:square,tone:0});
        if(i===2)for(const c of [0,10]){
          faces.push({corners:square.map(([x,y])=>[x,y,c]),tone:0},
            {corners:square.map(([x,y])=>[x,c,y]),tone:1},
            {corners:square.map(([x,y])=>[c,y,x]),tone:2});
        }
      }
      return faces;
    }
    case "prisms": return i ? extrusion(prismVertices(6,4,length),3) :
      extrusion([0,length].flatMap((z):Vertex[]=>[[0,0,z],[6,0,z],[6,4,z],[0,4,z]]),4);
    case "prism-surface": return foldingPrism(n,fold);
    case "spheres": return sphere(6,0,i>0,i===2);
    case "solids": return [...lathe([[3,0],[3,8]],true,i===0,0),...sphere(3,i===0?11:8,true,i===0)];
    case "frustum": return [...lathe([[8,0],[n,6]],true,!tip,0),
      ...(tip?lathe([[n,6],[0,48/(8-n)]],false,false,2):[])];
    case "pyramid": {
      const r=n/2, base:Vertex[]=[[-r,0,-r],[r,0,-r],[r,0,r],[-r,0,r]];
      return [{tone:3,corners:base},...base.map((point,j):Face=>({
        tone:j%3,corners:[point,base[(j+1)%4],[0,n*2/3,0]],
      }))];
    }
    default: return [];
  }
}

// Convex surfaces are viewed from the outside. Remove the backs before
// sorting: a wide end disc must never paint over the nearer visible wall.
export function projectedFaces(faces:Face[],projection:ReturnType<typeof project>,twoSided:boolean) {
  const centre=(points:Vertex[],axis:number)=>points.reduce((s,p)=>s+p[axis],0)/points.length;
  const points=faces.flatMap(f=>f.corners);
  const offsets=[0,1,2].map(a=>centre(points,a));
  return faces.flatMap(({corners,...face})=>{
    const screen=corners.map(projection);
    const [a,b]=screen;
    const c=screen.at(-1)!;
    const cross=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1]);
    // A pole can collapse the first edge of a lathe panel.
    const signed=screen.reduce((sum,p,j)=>{const q=screen[(j+1)%screen.length];return sum+p[0]*q[1]-p[1]*q[0];},0);
    if(Math.abs(signed)<1e-8)return [];
    if(!twoSided && face.winding) {
      if(signed*face.winding>0)return [];
    } else if(!twoSided) {
      const [v,w]=corners, t=corners.at(-1)!;
      const u=w.map((x,j)=>x-v[j]), f=t.map((x,j)=>x-v[j]);
      const normal=[u[1]*f[2]-u[2]*f[1],u[2]*f[0]-u[0]*f[2],u[0]*f[1]-u[1]*f[0]];
      const outward=normal.reduce((sum,x,j)=>sum+x*(v[j]-offsets[j]),0);
      if(cross*outward>1e-10)return [];
    }
    return [{...face,points:screen,depth:centre(screen,2)}];
  }).sort((a,b)=>a.depth-b.depth);
}
