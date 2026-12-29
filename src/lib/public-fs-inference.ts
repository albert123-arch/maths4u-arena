// Numerical helpers for the bounded controls in the Further Statistics lessons.
export function sampleSummary(values:readonly number[]){
  const n=values.length;
  if(n<2)throw new RangeError("A variance estimate needs at least two observations.");
  const mean=values.reduce((a,v)=>a+v,0)/n;
  const ss=values.reduce((s,x)=>s+(x-mean)**2,0);
  const df=n-1,s2=ss/df;
  return {n,mean,ss,df,s2,s:Math.sqrt(s2),se:Math.sqrt(s2/n)};
}

export function normalDensity(x:number,mean=0,sd=1){
  const z=(x-mean)/sd;
  return Math.exp(-z*z/2)/(sd*Math.sqrt(2*Math.PI));
}
