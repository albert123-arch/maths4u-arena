import type {V} from "./public-p3-space";

export function cross([x,y,z]:V,[u,v,w]:V):V{
  return [y*w-z*v,z*u-x*w,x*v-y*u];
}
