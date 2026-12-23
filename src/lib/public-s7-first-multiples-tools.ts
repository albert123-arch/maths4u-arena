import type {Activity} from "./public-activities";
import {firstMeeting} from "./public-factor-tools";

export type FirstMultiplesModel="s7Board"|"s7Beats";
export function multipleMarks(a:number,b:number,n:number){
  const first=n%a===0,second=n%b===0;
  return {first,second,label:first&&second?"both lists":first?"A only":second?"B only":"neither list"};
}
export function meetingOfThree(a:number,b:number,c:number){
  return firstMeeting(firstMeeting(a,b),c);
}
export function nextBeat(t:number,k:number){
  return (Math.floor(t/k)+1)*k;
}
export function beatWindow(t:number){
  const start=Math.max(0,Math.min(710,t-5));
  return Array.from({length:11},(_,i)=>start+i);
}
export const firstMultiplesLabs:Record<FirstMultiplesModel,Activity>={
  s7Board:{title:"Overlap two lists",fields:[["Step A",1,99,1],["Step B",1,99,1],["Test number",1,100,1]],
    guide:["Squares show multiples of A. Circles show multiples of B. Where will you see both?","Follow the larger step. Check successive multiples for a match with the other step. Try steps 11 and 12 too.","How can you tell whether the first shared multiple is beyond the board?"],
    result:([a,b,n])=>"Test "+n+" · "+multipleMarks(a,b,n).label+" · LCM "+firstMeeting(a,b)},
  s7Beats:{title:"When do three signals meet?",fields:[["Period A",1,10,1],["Period B",1,10,1],["Period C",1,10,1],["Time",0,720,1]],
    guide:["At time zero all three signals flash. Which two should you match first?","Jump to the next flash on one row. Find a time when all three dots line up. Test whether an earlier time works too.","What changes if the third period is a factor of the time when A and B first repeat together?"],
    result:([a,b,c,t])=>{
      const step=meetingOfThree(a,b,c);
      return "First shared positive time "+step+" · "+(t===0?"shared start":t%step?"not all three":"all three flash");
    }}
};
export const isFirstMultiplesModel=(m:string):m is FirstMultiplesModel=>Object.hasOwn(firstMultiplesLabs,m);
