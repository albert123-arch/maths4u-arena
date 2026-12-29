import {sum} from "./public-fs-chi";

function valid(p:number){
  if(!(p>0&&p<1))throw new RangeError("Choose a probability strictly between 0 and 1.");
}
function integer(n:number){
  if(!Number.isInteger(n)||n<1)throw new RangeError("Use a positive integer.");
}

// Each list spans the full model. For unbounded counts the last bin is open.
export function binomialCells(n:number,p:number){
  valid(p);integer(n);
  const a=[(1-p)**n];
  for(let k=1;k<=n;k++)a.push(a[k-1]*(n-k+1)*p/(k*(1-p)));
  return a;
}
export function waitingCells(p:number,from:number){
  valid(p);integer(from);
  return Array.from({length:from},(_,k)=>(1-p)**k*(k===from-1?1:p));
}
export function poissonCells(rate:number,from:number){
  if(!(rate>0&&Number.isFinite(rate)))throw new RangeError("Choose a positive finite rate.");
  integer(from);
  const a=[Math.exp(-rate)];
  for(let k=1;k<from;k++)a.push(a[k-1]*rate/k);
  return [...a,1-sum(a)];
}
export function expectedCounts(n:number,probabilities:number[]){
  integer(n);
  if(probabilities.some(p=>!(p>0&&p<=1))||Math.abs(sum(probabilities)-1)>1e-10)
    throw new RangeError("All outcomes must be covered.");
  return probabilities.map(p=>n*p);
}
