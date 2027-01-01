// Ratios from a mode keep weights bounded, including when (1-p)^n underflows.
export function binomialMasses(n:number,p:number){
  if(!Number.isInteger(n)||n<0||!(p>=0&&p<=1))throw RangeError("Check n and p");
  const w=Array<number>(n+1).fill(0);
  const mode=Math.min(n,Math.floor((n+1)*p));
  w[mode]=1;
  if(p===0||p===1)return w;
  for(let k=mode;k>0;k--)w[k-1]=w[k]*k/(n-k+1)*((1-p)/p);
  for(let k=mode;k<n;k++)w[k+1]=w[k]*(n-k)/(k+1)*(p/(1-p));
  const sum=w.reduce((a,b)=>a+b,0);
  return w.map(x=>x/sum);
}
