import type {Activity} from "./public-activities";

export type RoundingModel="roundLine"|"decimalLens"|"sigStart"|"sigLens"|"roundRace"|"estimateFactors"|"divideCare";
const power=(places:number)=>10**places;

// Keep the source as a signed integer and a number of places, including written zeros.
export function decimalString(digits:number,places:number){
  const raw=String(Math.abs(digits)).padStart(places+1,"0");
  return (digits<0?"-":"")+(places?raw.slice(0,-places)+"."+raw.slice(-places):raw);
}
function nearest(n:number,den:number){
  const q=Math.floor(Math.abs(n)/den);
  return Math.sign(n)*(q+Number(2*(Math.abs(n)%den)>=den));
}
function shifted(digits:number,places:number,target:number){
  const drop=places-target;
  return drop>0?nearest(digits,power(drop)):digits*power(-drop);
}
export function byPlaces(digits:number,places:number,dp:number){
  const rounded=shifted(digits,places,dp);
  return dp<0?String(rounded*power(-dp)):decimalString(rounded,dp);
}
export const exponent=(digits:number,places:number)=>String(Math.abs(digits)).length-1-places;
export function byFigures(digits:number,places:number,count:number){
  if(!digits)return "0";
  const dp=count-1-exponent(digits,places);
  const rounded=shifted(digits,places,dp);
  // A carry can change the first significant position. The new ones place counts too.
  if(String(Math.abs(rounded)).length>count&&dp>0)return decimalString(rounded/10,dp-1);
  return dp<0?String(rounded*power(-dp)):decimalString(rounded,dp);
}
export function race([digits,places,dp]:number[]){
  const once=byPlaces(digits,places,dp),middle=shifted(digits,places,dp+1);
  return {once,middle:decimalString(middle,dp+1),twice:byPlaces(middle,dp+1,dp)};
}
export function line([value,place]:number[]){
  const unit=power(place),left=Math.floor(value/unit)*unit;
  return {left,mid:left+unit/2,right:left+unit,part:(value-left)/unit,answer:Number(byPlaces(value,0,-place))};
}
export function estimate(v:number[]){
  const [a,b,c]=v.map(x=>Number(byFigures(Math.round(x*100),2,1)));
  const answer=Number((a*b/c).toPrecision(10));
  return {a,b,c,answer};
}
export const roundedQuotient=(n:number,d:number,dp:number)=>decimalString(nearest(n*power(dp),d),dp);
export const roundingLabs:Record<RoundingModel,Activity>={
  roundLine:{
    title:"Nearest multiple",fields:[["Value",0,999999,1],["Place",1,5,1]],
    guide:["Which endpoint is nearer?","Choose tens, hundreds or a larger unit. Move the point just below the midpoint, onto it and just above it.","Where does the answer change?"],
    result:v=>{
      const {left,mid,right,answer}=line(v);
      return "Nearest "+power(v[1])+" is "+answer+". "+(v[0]===mid?"Exactly halfway, so take the upper multiple.":"Distances "+(v[0]-left)+" and "+(right-v[0])+".");
    }
  },
  decimalLens:{
    title:"Places after the point",fields:[["Digits",-9999999,9999999,1],["Source places",0,6,1],["Keep places",0,5,1]],
    guide:["Which digit decides whether the kept digit changes?","Use the digits and source places to set a number. For example 2048 with three places gives 2.048. Move the cut through the digits.","When do you need to write an extra zero at the end?"],
    result:([n,p,k])=>decimalString(n,p)+" to "+k+" d.p. gives "+byPlaces(n,p,k)+"."
  },
  sigStart:{
    title:"Find the first significant digit",fields:[["Digits",1,9999999,1],["Source places",0,7,1]],
    guide:["Which zeros locate the point, and which count?","Move only the decimal point. Track the place value of the first non-zero digit.","What happens to its value when the point moves one place left?"],
    result:([n,p])=>"First digit "+String(n)[0]+" · Its place is "+decimalString(10**Math.max(0,exponent(n,p)),Math.max(0,-exponent(n,p)))+"."
  },
  sigLens:{
    title:"Significant figure lens",fields:[["Digits",1,9999999,1],["Source places",0,7,1],["Figures",1,5,1]],
    guide:["Where does counting start?","Move the cut by changing the number of figures. Try 9996 with three source places and three significant figures.","How can rounding make the first significant digit move to a new column?"],
    result:([n,p,k])=>decimalString(n,p)+" to "+k+" s.f. gives "+byFigures(n,p,k)+"."
  },
  roundRace:{
    title:"Round once or twice?",fields:[["Digits",1,999999,1],["Source places",2,6,1],["Final places",0,4,1]],
    guide:["Will two rounds give the same result as one?","Compare the direct path with first keeping one extra place and rounding again. Try changing just the last digit.","How can the first round create a midpoint that was never there?"],
    result:v=>{
      const r=race(v);
      return "Direct "+r.once+" · Via "+r.middle+" gives "+r.twice+". "+(r.once===r.twice?"The answers agree here.":"Use the direct result.");
    }
  },
  estimateFactors:{
    title:"Estimate before calculating",fields:[["First factor",0.01,999.99,0.01],["Second factor",0.01,999.99,0.01],["Divisor",0.01,999.99,0.01]],
    guide:["Which way will each number round?","Round all three inputs to one significant figure. Change the divisor alone to see how it affects the quotient.","Why does rounding a positive divisor down make the quotient larger when the other numbers stay fixed?"],
    result:v=>{
      const {a,b,c,answer}=estimate(v);
      return "Estimate "+a+" × "+b+" ÷ "+c+" ≈ "+answer+". Original calculation ≈ "+Number((v[0]*v[1]/v[2]).toPrecision(7))+".";
    }
  },
  divideCare:{
    title:"What does a remainder mean?",fields:[["Total",1,9999,1],["Group size",1,100,1],["Places",0,4,1]],
    guide:["Can the answer be a fraction in this situation?","Compare complete groups, groups needed to include everything, and an average rounded to the chosen accuracy.","When do the two whole-number answers agree?"],
    result:([n,d,p])=>"Complete groups "+Math.floor(n/d)+" · Groups needed "+Math.ceil(n/d)+" · Quotient to "+p+" d.p. is "+roundedQuotient(n,d,p)+"."
  }
};
export const isRoundingModel=(m:string):m is RoundingModel=>Object.hasOwn(roundingLabs,m);
