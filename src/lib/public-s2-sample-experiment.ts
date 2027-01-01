import {normalCdf} from "./s1-normal-model";

export type ParentShape="normal"|"uniform"|"exponential"|"binary";
export function sampleExperiment(shape:ParentShape,size:number,seed:number,mu:number,sigma:number,binWidth:number){
  let state=seed;
  const uniform=()=>{
    state=state*16807%2147483647;
    return state/2147483647;
  };
  // Each generator below has population mean 0 and variance 1.
  const next=()=>shape==="normal"?Math.sqrt(-2*Math.log(uniform()))*Math.cos(2*Math.PI*uniform()):
    shape==="uniform"?Math.sqrt(12)*(uniform()-.5):shape==="binary"?(uniform()<.2?2:-.5):-Math.log(uniform())-1;
  const se=sigma/Math.sqrt(size),runs=600;
  const counts=Array<number>(21).fill(0);
  let sum=0,sum2=0;
  for(let r=0;r<runs;r++){
    let z=0;
    for(let k=0;k<size;k++)z+=next();
    const gap=sigma*z/size;
    counts[Math.max(0,Math.min(20,10+Math.floor(gap/binWidth+.5)))]++;
    sum+=gap;sum2+=gap*gap;
  }
  const empiricalMean=mu+sum/runs;
  const empiricalSD=Math.sqrt(Math.max(0,sum2/runs-(sum/runs)**2));
  const bars=counts.map(c=>c/runs);
  const edges=counts.slice(1).map((_,k)=>(k-9.5)*binWidth);
  const below=[0,...edges.map(t=>normalCdf(t/se)),1];
  const compare=counts.map((_,k)=>below[k+1]-below[k]);
  return {shape,size,mu,se,runs,empiricalMean,empiricalSD,counts,bars,edges,compare,binWidth};
}
