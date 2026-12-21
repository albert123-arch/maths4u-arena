// Convex solids centred on an interior point. Orthographic camera looking along −z.
export type Point3=[number,number,number];
export type Mesh={points:Point3[];faces:number[][]};
export function boxMesh(width:number,height:number,depth:number):Mesh{
  const points:Point3[]=[];
  for(const z of [-depth/2,depth/2])for(const y of [-height/2,height/2])for(const x of [-width/2,width/2])points.push([x,y,z]);
  return {points,faces:[[2,3,7,6],[0,1,5,4],[4,5,7,6],[0,1,3,2],[0,2,6,4],[1,3,7,5]]};
}
export function camera(turn:number,tilt:number){
  const yaw=turn*Math.PI/180,pitch=tilt*Math.PI/180;
  return ([x,y,z]:Point3):Point3=>{
    const along=z*Math.cos(yaw)-x*Math.sin(yaw);
    return [x*Math.cos(yaw)+z*Math.sin(yaw),y*Math.cos(pitch)-along*Math.sin(pitch),along*Math.cos(pitch)+y*Math.sin(pitch)];
  };
}
export function projectSolid({points,faces}:Mesh,turn:number,tilt:number){
  const position=camera(turn,tilt);
  const scale=119/Math.max(...points.map(p=>Math.hypot(...p)));
  const view=points.map(position);
  const xy=([x,y]:Point3)=>[260+scale*x,131-scale*y].join(",");
  const visible=faces.map((ids,index)=>{
    const [a,b,c]=ids.map(i=>view[i]);
    const u=b.map((v,i)=>v-a[i]),v=c.map((w,i)=>w-a[i]);
    const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
    const facing=n[2]*Math.sign(n.reduce((s,x,i)=>s+x*a[i],0))/Math.hypot(...n);
    return {index,facing,path:ids.map(id=>xy(view[id])).join(" ")};
  }).filter(f=>f.facing>1e-9);
  return {visible,point:(p:Point3)=>xy(position(p))};
}
