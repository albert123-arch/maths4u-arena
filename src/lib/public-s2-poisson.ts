// Each term is built from its predecessor. The zero-mean case
// describes a zero-length window, in which the count must be zero.
export function poisson(mean:number,k:number){
  if(!Number.isInteger(k)||k<0)return 0;
  if(mean===0)return k===0?1:0;
  let p=Math.exp(-mean);
  for(let n=1;n<=k;n++)p*=mean/n;
  return p;
}

export function probabilityLabel(p:number){
  if(p===0||p===1)return String(p);
  if(p>0&&p<.00005)return "< 0.0001";
  if(p<1&&p>.99995)return "> 0.9999";
  return p.toFixed(4);
}

export function poissonRange(mean:number,lo:number,hi:number){
  let p=0;
  for(let k=Math.max(0,Math.ceil(lo));k<=hi;k++)p+=poisson(mean,k);
  return Math.min(1,p);
}
