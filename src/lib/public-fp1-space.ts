import {dot,from,walk,type V} from "./public-p3-space";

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
