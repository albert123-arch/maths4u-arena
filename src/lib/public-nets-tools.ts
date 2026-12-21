import type {Activity} from "./public-activities";
import type {Mesh,Point3} from "./public-solid-view";
import {turnField} from "./public-perimeter-tools";

export type NetsModel="netCount"|"netHinge";
export function regularSolid(n:number,pyramid:boolean):Mesh{
  const bottom:Point3[]=Array.from({length:n},(_,i)=>{
    const a=(2*i+1)*Math.PI/n;
    return [Math.sin(a),-.84,Math.cos(a)];
  });
  const base=bottom.map((_,i)=>i);
  const top:Point3[]=pyramid?[[0,.84,0]]:bottom.map(([x,,z])=>[x,.84,z]);
  return {points:[...bottom,...top],faces:[base,...(pyramid?[]:[base.map(i=>n+i)]),
    ...base.map(i=>pyramid?[i,(i+1)%n,n]:[i,(i+1)%n,n+(i+1)%n,n+i])]};
}

export const tiles="ABCDEF";
export const locations=["below B","below D","above D"];
const shift=(p:Point3,v:Point3,t:number):Point3=>[p[0]+t*v[0],p[1]+t*v[1],p[2]+t*v[2]];
type Frame={centre:Point3;right:Point3;up:Point3;normal:Point3};
// Walk across shared edges, folding each new tile towards the interior of the box.
// Carry each local basis with its tile so a flap on D follows the two previous hinges.
export function foldNet(layout:number,degrees:number){
  const cos=Math.cos(degrees*Math.PI/180),sin=Math.sin(degrees*Math.PI/180);
  function hinge(f:Frame,dir:1|-1,vertical=false):Frame{
    const axis=vertical?f.up:f.right;
    const next=shift(shift([0,0,0],axis,cos),f.normal,-dir*sin);
    const normal=shift(shift([0,0,0],f.normal,cos),axis,dir*sin);
    const centre=shift(shift(f.centre,axis,dir/2),next,dir/2);
    return {centre,right:vertical?f.right:next,up:vertical?next:f.up,normal};
  }
  const b:Frame={centre:[0,0,.5],right:[1,0,0],up:[0,1,0],normal:[0,0,1]};
  const c=hinge(b,1),d=hinge(c,1);
  return [hinge(b,-1),b,c,d,hinge(b,1,true),hinge(layout===1?b:d,layout===3?1:-1,true)].map(f=>{
    const vertex=(x:number,y:number)=>shift(shift(f.centre,f.right,x/2),f.up,y/2);
    return {...f,corners:[vertex(-1,1),vertex(1,1),vertex(1,-1),vertex(-1,-1)]};
  });
}
const cornerNames=["top left","top right","bottom right","bottom left"];
const edges=["top","right","bottom","left"];
const same=(a:Point3,b:Point3)=>a.every((x,i)=>Math.abs(x-b[i])<1e-7);
export function netMatch(layout:number,i:number){
  const frames=foldNet(layout,90),face=frames[i];
  const overlap=frames.some((f,j)=>frames.slice(j+1).some(g=>same(f.centre,g.centre)));
  if(overlap)return "E and F overlap. The bottom is open.";
  const opposite=frames.findIndex(f=>same(f.centre,shift(face.centre,face.normal,-1)));
  const corners:string[]=[];
  let edge="";
  for(const [j,f] of frames.entries()){
    if(j===i)continue;
    const k=f.corners.findIndex(p=>same(p,face.corners[0]));
    if(k<0)continue;
    corners.push(tiles[j]+" "+cornerNames[k]);
    if(same(f.corners[(k+3)%4],face.corners[1]))edge=tiles[j]+" "+edges[(k+3)%4];
  }
  return tiles[i]+" is opposite "+tiles[opposite]+". Its top meets "+edge+". Its top left meets "+corners.join(" and ")+".";
}

export const netsLabs:Record<NetsModel,Activity>={
  netCount:{title:"Turn a solid",fields:[["Base sides",3,10,1],["Apex",0,1,1],turnField],
    guide:["Predict the faces hidden behind the nearest one.","Turn the model. Count a shared edge just once.","Add one base side. Compare the changes for a prism and a pyramid."],
    result:([n,p])=>{
      const {points,faces}=regularSolid(n,!!p);
      return faces.length+" faces · "+faces.reduce((s,f)=>s+f.length,0)/2+" edges · "+points.length+" vertices.";
    }},
  netHinge:{title:"Fold and match",fields:[["Layout",1,3,1],["Fold (degrees)",0,90,1],turnField,["Face (1–6)",1,6,1]],
    guide:["Mark the selected square’s top edge and top left corner on a copy of the flat net.","Fold in stages. Turn the model until you see which tiles touch the marks.","Unfold and label both partners of the marked corner. A valid net covers each side once."],
    result:([layout,,,i])=>"At 90° · "+netMatch(layout,i-1)}
};
export const isNetsModel=(m:string):m is NetsModel=>Object.hasOwn(netsLabs,m);
