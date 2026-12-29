import type {Chart,GraphTrial} from "./public-fs-graph";

export type Direction="upper"|"lower"|"two";
export function signWeights(n:number){
  if(!Number.isInteger(n)||n<1||n>50)throw new RangeError("Choose a sign sample of size 1 to 50.");
  const w=[1];
  for(let k=1;k<=n;k++)w.push(w[k-1]*(n+1-k)/k);
  return w;
}
export function signTail(n:number,s:number,direction:Direction){
  if(!Number.isInteger(s)||s<0||s>n)throw new RangeError("Check the positive sign count.");
  const w=signWeights(n),total=2**n;
  const chosen=w.map((_,v)=>direction==="upper"?v>=s:direction==="lower"?v<=s:
    Math.min(v,n-v)<=Math.min(s,n-s));
  const count=w.reduce((a,x,k)=>a+(chosen[k]?x:0),0);
  return {w,total,chosen,count,p:count/total};
}

export function signPlot(w:number[],chosen:boolean[]):Pick<GraphTrial,"chart"|"table">{
  const n=w.length-1,total=2**n;
  if(n<6||n>16||chosen.length!==n+1)throw new RangeError("Check the displayed sign range.");
  const curves=w.map((v,k)=>({lo:k-.35,hi:k+.35,value:()=>v/total,second:!chosen[k]}));
  const chart:Chart={x:Array.from({length:Math.floor(n/2)+3},(_,k)=>2*k-2),y:[0,.1,.2,.3,.4],vertical:"P(S = s)",horizontal:"s",
    curves,shades:curves.filter((_,k)=>chosen[k])};
  return {chart,table:{caption:"Equally likely sign patterns",head:["S","Patterns","Included"],
    rows:w.map((v,k)=>[String(k),String(v),chosen[k]?"Yes":"No"])}};
}
export const signGuide="Filled bars are included in the probability. Dashed caps mark the other counts. Check values lists the number of sign patterns at each count.";
