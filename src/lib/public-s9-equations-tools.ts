import type {Activity} from "./public-activities";

export function clear9([x,a,b,c,d,k,clear]:number[]){
  const top=a*x+b,base=c*x+d;
  const left=clear?top:top/base,right=clear?k*base:k;
  const gap=top-k*base,valid=base!==0;
  const tidy=(v:number)=>Number(v.toFixed(4));
  const report=valid?"Left "+tidy(left)+" · right "+tidy(right)+" · "+(gap===0?"balanced":"unequal"):"Excluded input · denominator zero";
  const lin=(m:number,t:number)=>m===0?String(t):(m===1?"":m===-1?"−":m)+"x"+(t>0?" + "+t:t<0?" − "+(-t):"");
  return {top,base,valid,gap,left,right,report,above:lin(a,b),below:lin(c,d)};
}
export function radial9([n,r,kind]:number[]){
  const points=Array.from({length:n},(_,i)=>{
    const t=i*2*Math.PI/n;
    return [180+92*Math.sin(t),108-92*Math.cos(t)];
  });
  return {points,report:(kind?"Perimeter ":"Total spoke length ")+n*r+" cm · central angle "+Number((360/n).toFixed(3))+"°"};
}
export type Divide9Model="s9ClearDenominator"|"s9SpokeRing";
export const divide9Labs:Record<Divide9Model,Activity>={
  s9ClearDenominator:{
    title:"What can you multiply by?",
    fields:[["Trial x",-30,30,.25],["Top coefficient of x",-12,12,1],["Top constant",-120,120,1],["Bottom coefficient of x",-9,9,1],["Bottom constant",-36,36,1],["Target k",-15,15,1],["Clear denominator",0,1,1],["Show comparison",0,1,1]],
    guide:["Read the equation above the scales. Test nearby quarter steps if the exact input lies between ticks, then check the exact value on paper. Identify any forbidden input.",
      "Multiply both sides by the whole denominator. Compare the two marks with their previous positions. The numerical values can change while equality is preserved.",
      "If the denominator is zero the original fraction has no value. Record the restriction even if the new equation looks convincing. Displayed values use up to four decimal places."],
    result:v=>clear9(v).report
  },
  s9SpokeRing:{
    title:"One length repeated around a centre",
    fields:[["Number of equal steps",3,48,1],["Length per step (cm)",1,45,.5],["Spokes or polygon edges",0,1,1],["Show measurements",0,1,1]],
    guide:["Choose spokes or an outline. Each marked segment uses the indicated length. The diagram is scaled to fit.",
      "Keep the total length fixed and try different numbers of segments. Write the length of one segment as a quotient.",
      "Compare the central angle with the number of steps around a full turn. Angles are shown to at most three decimal places."],
    result:v=>radial9(v).report
  }
};
export const isDivide9Model=(m:string):m is Divide9Model=>Object.hasOwn(divide9Labs,m);
