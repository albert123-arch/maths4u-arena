// Independent samples with a common population variance. The inputs are
// unbiased sample variances. Each sample has estimated its own mean.
export function pool(nA:number,vA:number,nB:number,vB:number){
  if(![nA,nB].every(n=>Number.isInteger(n)&&n>=2)||![vA,vB].every(v=>Number.isFinite(v)&&v>=0))
    throw new RangeError("Use two valid sample sizes and nonnegative sample variances.");
  const df=nA+nB-2,ssA=(nA-1)*vA,ssB=(nB-1)*vB;
  const s2=(ssA+ssB)/df;
  return {df,ssA,ssB,s2,s:Math.sqrt(s2),se:Math.sqrt(s2*(1/nA+1/nB))};
}
