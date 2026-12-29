// Use a signed force parallel to the surface, and a non-negative normal reaction.
export function staticFriction(normal:number,mu:number,required:number){
  const limit=normal*mu,margin=limit-Math.abs(required);
  const possible=normal>=0&&margin>=-1e-9;
  const limiting=possible&&Math.abs(margin)<1e-9;
  return {required,limit,possible,limiting,margin,verdict:normal<0?"Contact lost":!possible?"Cannot hold":
    limiting?"At the limit":required===0?"No friction needed":"Below the limit"};
}

export const forceValue=(n:number)=>String(Number(n.toFixed(3)));
