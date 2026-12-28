export type Complex=readonly [number,number];
export const conjugate=([a,b]:Complex):Complex=>[a,-b];
export const product=([a,b]:Complex,[c,d]:Complex):Complex=>[a*c-b*d,a*d+b*c];
export const normSquared=([a,b]:Complex)=>a*a+b*b;
export const complexText=(v:number)=>String(Number(v.toFixed(4)));
export function cartesian([u,v]:Complex,tex=false){
  const a=complexText(u),b=complexText(Math.abs(v));
  if(b==="0")return a;
  const before=a==="0"?(v<0?"-":""):a+(v<0?" - ":" + ");
  return before+(b==="1"?"":b)+(tex?"\\mathrm i":"i");
}
