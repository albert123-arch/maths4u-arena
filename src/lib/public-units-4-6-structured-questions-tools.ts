import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";

export type FinalStructuredModel="suBounds"|"suSpring"|"suBag"|"suTrip";
export const rounded=(x:number)=>Number(x.toFixed(4));

export function limitsOfTriangle([a,b,first,second]:number[]){
  const x=a+(first-1)/2,y=b+(second-1)/2;
  return {x,y,square:x*x+y*y,length:Math.hypot(x,y),area:x*y/2,limit:first===2||second===2};
}
export function spring([x,k]:number[]){
  const force=k*x,energy=k*x*x/200;
  return {force,energy};
}
export function twoBlue([r,b,d]:number[]){
  const n=r+b,top=b*(b-1),bottom=n*(n-1);
  return {n,top,bottom,p:value(top,bottom),delta:d*top-bottom};
}
export function drive([km,out,wait,back,t]:number[]){
  const stops=[0,out,out+wait,out+wait+back],end=stops[3];
  const time=Math.min(t,end);
  const away=time<out?km*time/out:time<=out+wait?km:km*(end-time)/back;
  return {time,stops,end,away,travelled:time<=out+wait?away:2*km-away};
}

export const finalStructuredLabs:Record<FinalStructuredModel,Activity>={
  suBounds:{title:"Move to a limiting triangle",fields:[["Recorded base",4,24,1],["Recorded height",4,24,1],["Base position",0,2,1],["Height position",0,2,1]],
    guide:["For each leg, which values round to its recorded length?","Lengths are recorded to the nearest centimetre. Move each leg to its lower bound, recorded value or upper limit. A dashed triangle shows a limit only.","Which combination gives the largest ratio of height to base?"],
    result:v=>{
      const {square,length,area,limit}=limitsOfTriangle(v);
      return (limit?"Limit only":"Possible")+" · area "+area+" cm² · hypotenuse² "+square+" cm² · length ≈ "+rounded(length)+" cm";
    }},
  suSpring:{title:"Stretch and store energy",fields:[["Extension (cm)",0,12,1],["Stiffness (N/cm)",1,10,1],["Show energy",0,1,1]],
    guide:["Will doubling the extension double the energy?","Use an ideal spring within the model range. Track force in N or stored energy in J. Change the extension and compare equal steps along each graph.","What changes if you keep the extension fixed but replace the spring with one twice as stiff?"],
    result:v=>{const {force,energy}=spring(v);return "Force "+force+" N · energy "+energy+" J";}},
  suBag:{title:"Recover the red count",fields:[["Trial red count",1,18,1],["Known blue count",2,9,1],["Target denominator",2,24,1]],
    guide:["After a blue is drawn, how many blue counters remain?","Try different red counts. The target for two blues without replacement is one over the selected denominator. Compare the two products before cancelling.","Why can only one positive red count match a given target?"],
    result:v=>{
      const {p,delta}=twoBlue(v);
      return "P(BB) = "+p+" · "+(delta===0?"matches":delta>0?"above":"below")+" target 1/"+v[2];
    }},
  suTrip:{title:"Out, pause and return",fields:[["Outward distance (km)",2,30,1],["Outward time (min)",5,45,1],["Pause (min)",5,30,1],["Return time (min)",5,45,1],["Read at (min)",0,120,1],["Cumulative distance",0,1,1]],
    guide:["When does the downward segment begin?","Move the time marker. Toggle between distance from home and total distance travelled. The marker stays at the finish after the return.","Which graph can have a negative gradient, and why?"],
    result:v=>{const {time,away,travelled}=drive(v);return "At "+time+" min · "+rounded(away)+" km from home · "+rounded(travelled)+" km travelled";}}
};
export const isFinalStructuredModel=(m:string):m is FinalStructuredModel=>Object.hasOwn(finalStructuredLabs,m);
