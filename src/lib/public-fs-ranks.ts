import type {Chart} from "./public-fs-graph";

const sum=(a:number[])=>a.reduce((s,x)=>s+x,0);
export function positiveCount(d:number[]){
  if(!d.length||d.some(x=>!Number.isFinite(x)||x===0))throw new RangeError("Use finite nonzero differences.");
  return d.filter(x=>x>0).length;
}
export function median(a:number[]){
  if(!a.length)throw new RangeError("Use a nonempty sample.");
  const sorted=[...a].sort((a,b)=>a-b),n=a.length;
  return (sorted[Math.floor((n-1)/2)]+sorted[Math.floor(n/2)])/2;
}
function ranks(a:number[]){
  if(a.some(x=>!Number.isFinite(x))||new Set(a).size!==a.length)
    throw new RangeError("This experiment uses distinct finite values.");
  const sorted=[...a].sort((a,b)=>a-b);
  return a.map(v=>sorted.indexOf(v)+1);
}
export function signedRanks(d:number[]){
  const S=positiveCount(d),order=ranks(d.map(Math.abs));
  const signed=order.map((v,k)=>d[k]>0?v:-v);
  const P=sum(signed.filter(x=>x>0)),Q=P-sum(signed);
  return {S,P,Q,T:Math.min(P,Q),order,signed};
}

export function pooledRanks(a:number[],b:number[]){
  if(!a.length||!b.length)throw new RangeError("Supply two nonempty samples.");
  const data=[...a,...b],N=data.length,order=ranks(data);
  const rows=data.map((v,k)=>({v,group:k<a.length?"A":"B",rank:order[k]})).sort((a,b)=>a.rank-b.rank);
  const A=sum(order.slice(0,a.length)),B=sum(order.slice(a.length));
  const m=Math.min(a.length,b.length),Rm=a.length<=b.length?A:B,reverse=m*(N+1)-Rm;
  return {rows,A,B,Rm,reverse,W:Math.min(Rm,reverse)};
}

// Each bar is one observation. Both the direction and the numerical table
// remain available when colour alone would be ambiguous.
export function observationPlot(data:number[],vertical:string,second=data.map(v=>v<0),horizontal="i"):Chart{
  const limit=Math.max(...data.map(Math.abs));
  const step=[1,2,3,4,5,6,8,10,12,15,20,25,30,40,50,75,100].find(x=>4*x>=limit);
  if(!step||!data.length||data.length>10||data.length!==second.length)throw new RangeError("Check the sample display.");
  const bars=data.map((v,k)=>({lo:k+.72,hi:k+1.28,value:()=>v,second:second[k]}));
  return {x:Array.from({length:data.length+2},(_,k)=>k),
    y:(Math.min(...data)<0?[-4,-2,0,2,4]:[0,1,2,3,4]).map(v=>v*step),
    vertical,horizontal,curves:bars,shades:bars};
}
