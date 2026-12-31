import {impactState} from "./public-m1-impact";
import {motionValue as f} from "./public-m1-motion";

type Collision={m:number;M:number;u:number;U:number;e:number};

// A is to the left of B. The external impulse along this line is negligible.
export function directImpact({m,M,u,U,e}:Collision,values:number[],guide:string,hint:string){
  if(m<=0||M<=0||u<=U||e<0||e>1)throw new RangeError("Expected approaching bodies, positive masses and 0 ≤ e ≤ 1");
  const approach=u-U,separation=e*approach;
  const total=m*u+M*U,v=(total-M*separation)/(m+M),V=v+separation;
  const initial=(m*u*u+M*U*U)/2,remaining=(m*v*v+M*V*V)/2;
  const loss=initial-remaining,impulse=m*(v-u);
  const answer="e = "+f(e)+". A leaves at "+f(v)+" m/s and B at "+f(V)+" m/s. Energy lost = "+f(loss)+" J.";
  const state=impactState({m,M,u,U,v,V},values,"Right is positive. e = "+f(e)+". "+guide,hint,answer);
  return {...state,e,approach,separation,initial,remaining,loss,impulse};
}
export type DirectImpact=ReturnType<typeof directImpact>;
