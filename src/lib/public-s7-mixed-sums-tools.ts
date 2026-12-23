import type {Activity} from "./public-activities";
import {highestFactor,mixed} from "./public-equivalent-tools";

export function mixedTrade([a,b,c,d,e,f]:number[]){
  const unit=c*f/highestFactor(c,f),left=b*(unit/c),right=e*(unit/f);
  const carry=Math.floor((left+right)/unit),rest=(left+right)%unit;
  const total=(a+d)*unit+left+right;
  return {unit,left,right,carry,rest,total,label:mixed(total,unit).label,proper:b<c&&e<f};
}
export function wallFit([a,b,w]:number[]){
  const gap=w-a-b;
  return gap===0?"Exact fit":mixed(Math.abs(gap),8).label+" m "+(gap<0?"too long":"spare");
}
export function boundLabels(n:number){
  return {small:mixed(n+1,n).label,large:mixed(3*n-2,n).label};
}
export function walkTotal([base,side,rectangle]:number[]){
  return mixed(base*(1+rectangle)+2*side,8).label;
}

export type MixedSumsModel="s7MixedTrade"|"s7BoardFit"|"s7MixedWalk"|"s7NearThree";
export const mixedSumsLabs:Record<MixedSumsModel,Activity>={
  s7MixedTrade:{title:"Exchange fractional parts",
    fields:[["A wholes",0,9,1],["A numerator",1,11,1],["A denominator",2,12,1],["B wholes",0,9,1],["B numerator",1,11,1],["B denominator",2,12,1],["Join strips",0,1,1]],
    guide:["Estimate by rounding each mixed number. Keep each numerator below its denominator.","Choose a common unit for both fractional strips. Join them and look for a whole to exchange.","How do you know whether to carry one into the whole parts? Why does the remaining fraction need simplifying?"],
    result:v=>{
      const {proper,carry,label}=mixedTrade(v);
      return proper?"Carry "+carry+" · simplified sum "+label:"Use proper fractional parts";
    }},
  s7BoardFit:{title:"Fit two boards to a wall",
    fields:[["Board A in eighths of a metre",1,48,1],["Board B in eighths of a metre",1,48,1],["Wall in eighths of a metre",8,96,1],["Show eighths",0,1,1]],
    guide:["Estimate whether the two boards fit when placed end to end without a gap.","Compare the joined boards and the wall on one scale. Change the second board one eighth at a time.","What is the extra length or spare space? Explain why a rounded estimate is not enough to decide a close fit."],
    result:wallFit},
  s7MixedWalk:{title:"Walk the edges",
    fields:[["Base in eighths",9,32,1],["Side in eighths",17,40,1],["Triangle (0) or rectangle (1)",0,1,1],["Edges walked",0,4,1]],
    guide:["Read the lengths in eighths. Trace an isosceles triangle or a rectangle. Equal sides carry the same length.","Predict how many copies of each length are needed. Advance one edge at a time.","Can you group equal lengths first to simplify the perimeter calculation?"],
    result:v=>"Full perimeter "+walkTotal(v)+" units"},
  s7NearThree:{title:"How close can you get to three?",
    fields:[["Equal parts per whole",3,100,1],["Show gap to three",0,1,1]],
    guide:["Three mixed numbers must total five. Start the first two just above one, each with a single extra part.","Increase the number of equal parts in a whole. Watch how far the third number can move along the line.","Why can the third number get closer and closer to three without ever reaching it?"],
    result:([n])=>{const {small,large}=boundLabels(n);return small+" + "+small+" + "+large+" = 5";}}
};
export const isMixedSumsModel=(m:string):m is MixedSumsModel=>Object.hasOwn(mixedSumsLabs,m);
