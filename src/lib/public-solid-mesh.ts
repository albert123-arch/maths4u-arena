import {boxMesh,type Mesh,type Point3} from "./public-solid-view";
import type {SolidsModel} from "./public-solids-tools";

type Band=[y:number,r:number];
export type Surface=Mesh & {accent:number[];seams:number[][];trace:number[];axis?:Point3[]};

// Revolve an axial profile about y. End points on the axis are single poles.
// Use one index per ring vertex so cap and curved surface share the same rim.
function revolve(profile:Band[],rimHeights:number[],steps=36):Surface{
  const points:Point3[]=[],faces:number[][]=[],seams:number[][]=[],accent:number[]=[];
  const layers=profile.map(([y,r])=>{
    const ring=Array.from({length:r?steps:1},(_,i)=>{
      const angle=i*2*Math.PI/steps;
      return points.push([r*Math.sin(angle),y,r*Math.cos(angle)])-1;
    });
    if(r&&rimHeights.includes(y))seams.push(ring);
    return ring;
  });
  for(const [j,lo] of layers.slice(0,-1).entries()){
    const hi=layers[j+1];
    for(let i=0;i<steps;i++){
      const k=(i+1)%steps;
      faces.push(lo.length===1?[lo[0],hi[i],hi[k]]:hi.length===1?[lo[i],lo[k],hi[0]]:[lo[i],lo[k],hi[k],hi[i]]);
    }
  }
  for(const layer of [layers[0],layers[layers.length-1]])if(layer.length>1)accent.push(faces.push(layer)-1);
  return {points,faces,seams,accent,trace:layers.map(layer=>layer[0])};
}
function dome(radius:number,y:number,direction:number):Band[]{
  const arc:Band[]=Array.from({length:8},(_,i)=>{
    const angle=(i+1)*Math.PI/18;
    return [y+direction*radius*Math.sin(angle),radius*Math.cos(angle)];
  });
  return [...arc,[y+direction*radius,0]];
}
export function surfaceMesh(model:SolidsModel,[a,b,c,d]:number[]):Surface{
  const flat={seams:[],trace:[]};
  if(model==="svBox"){
    const box=boxMesh(a,c,b);
    return {...box,...flat,accent:[0],seams:d?[[2,3,7,6]]:[]};
  }
  if(model==="svPrism"){
    const end:Point3[]=[[-a/3,-b/3,c/2],[2*a/3,-b/3,c/2],[-a/3,2*b/3,c/2]];
    const rear:Point3[]=end.map(([x,y])=>[x,y,-c/2]);
    return {...flat,points:[...end,...rear],accent:[0,1],faces:[[0,1,2],[3,4,5],[0,1,4,3],[1,2,5,4],[2,0,3,5]]};
  }
  if(model==="svChannel"){
    const end:Point3[]=[[-a/2,-c/2,d/2],[a/2,-c/2,d/2],[b/2,c/2,d/2],[-b/2,c/2,d/2]];
    const rear:Point3[]=end.map(([x,y])=>[x,y,-d/2]);
    return {...flat,points:[...end,...rear],accent:[0,1],faces:[[0,1,2,3],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]]};
  }
  const l=a/2,h=b/2;
  if(model==="svPyramid"){
    return {...flat,points:[[-l,-h,-l],[l,-h,-l],[l,-h,l],[-l,-h,l],[0,h,0]],
      faces:[[0,1,2,3],[0,1,4],[1,2,4],[2,3,4],[3,0,4]],accent:[2],
      axis:[[0,h,0],[0,-h,0],[0,-h,l],[0,h,0]]};
  }
  if(model==="svCylinder")return revolve([[-h,a],[h,a]],[-h,h]);
  if(model==="svCone")return {...revolve([[-h,a],[h,0]],[-h]),axis:[[0,h,0],[0,-h,0],[0,-h,a]]};
  if(model==="svSphere"){
    if(!b)return revolve([...dome(a,0,-1).reverse(),[0,a],...dome(a,0,1)],[0]);
    return revolve([[-a/2,a],...dome(a,-a/2,1)],[-a/2]);
  }
  if(model==="svJoin"){
    const y=-h-(c===1?a/2:0),z=y+b;
    return revolve([...(c===2?dome(a,y,-1).reverse():[]),[y,a],[z,a],...dome(a,z,1)],[y,z]);
  }
  return revolve([[-c/2,a+b],[c/2,a]],[-c/2,c/2]);
}
