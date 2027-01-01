import {poisson} from "./public-s2-poisson";
import type {TestTail} from "./public-s2-normal-test";

// Keep the numerical support separate from the visible range of the plot.
export function poissonMasses(rate:number){
  const end=Math.ceil(rate+12*Math.sqrt(rate+1)+20);
  return Array.from({length:end+1},(_,k)=>poisson(rate,k));
}
export const tailSum=(bars:number[],k:number,upper:boolean)=>{
  const start=upper?Math.max(0,k):0,end=upper?bars.length:Math.min(k+1,bars.length);
  let area=0;
  for(let h=start;h<end;h++)area+=bars[h];
  return Math.min(1,area);
};

export function inRegion(k:number,left:number,right:number){return k<=left||k>=right;}
export function risk(bars:number[],left:number,right:number){
  return Math.min(1,tailSum(bars,left,false)+tailSum(bars,right,true));
}

export function countTest(bars:number[],tail:TestTail,obs:number,alpha:number){
  const perTail=alpha/(tail==="two"?2:1);
  let left=-1,right=bars.length;
  if(tail!=="upper")while(left+1<bars.length&&tailSum(bars,left+1,false)<=perTail+1e-13)left++;
  if(tail!=="lower")while(right>0&&tailSum(bars,right-1,true)<=perTail+1e-13)right--;
  const lower=tailSum(bars,obs,false),upper=tailSum(bars,obs,true);
  const prob=tail==="two"?Math.min(lower,upper):tail==="upper"?upper:lower;
  const actual=risk(bars,left,right),reject=inRegion(obs,left,right);
  const region=[left>=0?"X ≤ "+left:"",right<bars.length?"X ≥ "+right:""].filter(Boolean).join(" or ")||"Empty region";
  const decision=reject?"Reject H₀":"Do not reject H₀";
  return {left,right,tail,obs,alpha,perTail,actual,lower,upper,prob,reject,decision,region};
}
