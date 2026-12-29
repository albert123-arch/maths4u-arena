import {dot,from,walk,times,length3,type V,type Scene} from "./public-p3-space";

export function cross([x,y,z]:V,[u,v,w]:V):V{
  return [y*w-z*v,z*u-x*w,x*v-y*u];
}

// The model inputs are exact integer coordinates and non-zero directions.
// The connecting segment between the nearest points is parallel to u × v.
export function linePair(a:V,u:V,b:V,v:V){
  const normal=cross(u,v),square=dot(normal,normal),delta=from(a,b);
  if(!square){
    const kind=cross(delta,u).every(x=>x===0)?"coincident":"parallel";
    return {kind,normal} as const;
  }
  const s=dot(cross(delta,v),normal)/square,t=dot(cross(delta,u),normal)/square;
  const kind=dot(delta,normal)===0?"intersecting":"skew";
  return {kind,normal,s,t,p:walk(a,u,s),q:walk(b,v,t)} as const;
}

// Shade a square in the mathematical plane. The boundary is a viewing aid.
export function planePatch(centre:V,n:V,radius:number):Scene{
  const axis:V=Math.abs(n[0])<Math.abs(n[1])+Math.abs(n[2])?[1,0,0]:[0,1,0];
  const scale=(v:V)=>times(radius/length3(v),v);
  const u=scale(cross(n,axis)),v=scale(cross(n,u));
  const corners=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([s,t])=>walk(walk(centre,u,s),v,t));
  return {points:[],faces:[corners],segments:corners.map((p,i)=>[p,corners[(i+1)%4],"edge"])};
}
