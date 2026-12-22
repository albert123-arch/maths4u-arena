import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {value} from "./public-fractions-tools";

export type TimeModel="tmFace"|"tmSpan"|"tmTrip"|"tmPay"|"tmTrain";
const two=(v:number)=>String(v).padStart(2,"0");
export function stamp(v:number){
  const day=Math.floor(v/1440),time=v-day*1440;
  const h=Math.floor(time/60),m=time%60;
  const clock=two(h)+":"+two(m),short=(h%12||12)+":"+two(m)+(h<12?" am":" pm");
  const when=day===0?"same day":day===1?"next day":"previous day";
  return {day,h,m,clock,short,when};
}
export const duration=(minutes:number)=>Math.floor(minutes/60)+" h "+minutes%60+" min";
export function interval([h,m,length,back]:number[]){
  const given=60*h+m,low=back?given-length:given,high=low+length;
  return {low,high,start:stamp(low),end:stamp(high),length};
}
export const buses=[[430,452],[448,473],[470,492],[485,506]];
export const trains=[[460,486],[480,507],[500,527],[520,543]];
export function transferPlan([i,j,walk,delay]:number[]){
  const [leave,scheduled]=buses[i-1],[train,finish]=trains[j-1];
  const land=scheduled+delay,ready=land+walk,spare=train-ready;
  return {leave,land,ready,train,finish,spare,first:trains.findIndex(([t])=>t>=ready)+1};
}
const hours:Limit[]=[["Hour",0,23,1],["Minute",0,59,1]];
export const timeLabs:Record<TimeModel,Activity>={
  tmFace:{
    title:"Move the clock hands",fields:[["Minute of day",0,1439,1],["Show digital",0,1,1]],
    guide:["Read the short hour hand first. The minute hand is longer.","Advance the clock five minutes at a time. Move twelve hours ahead and compare both displays.","Can the position of the hands alone distinguish noon from midnight?"],
    result:([time])=>{const r=stamp(time);return r.clock+" · "+r.short+" · "+time+" minutes since midnight";}
  },
  tmSpan:{
    title:"Pass midnight in either direction",fields:[...hours,["Duration (min)",1,1440,1],["Given finish",0,1,1]],
    guide:["The given time belongs to today. A day boundary is marked when reached.","Enter the duration. Switch between a given start and a given finish, keeping the same clock reading.","Why is 00:00 the start of a new day?"],
    result:v=>{const {start,end,length}=interval(v);return start.clock+" ("+start.when+") to "+end.clock+" ("+end.when+") · "+duration(length);}
  },
  tmTrip:{
    title:"Journey with a stop",fields:[["Distance (km)",5,300,1],["Moving (min)",15,300,1],["Stopped (min)",0,120,1]],
    guide:["Read the length of each time segment. Only the moving part contributes to the distance.","Keep the distance and driving time fixed. Extend the stop. Compare the two average speeds.","Which time belongs in the denominator for the whole trip?"],
    result:([s,m,b])=>"Total "+duration(m+b)+" · journey "+value(60*s,m+b)+" km/h · moving "+value(60*s,m)+" km/h"
  },
  tmPay:{
    title:"Audit a time sheet",fields:[["Start hour",0,23,1],["Start minute",0,59,1],["On site (min)",120,720,1],["Unpaid (min)",0,120,1],["Hourly pay",1,40,1]],
    guide:["Read the clock-in and clock-out times. The bar collects all unpaid minutes at one end.","Subtract the break. Convert the remaining minutes into hours before applying the hourly rate.","Why are 7 h 30 min and 7.30 hours different durations?"],
    result:([,,length,breaks,rate])=>"Paid "+duration(length-breaks)+" · pay $"+((length-breaks)*rate/60).toFixed(2)
  },
  tmTrain:{
    title:"Test the connection",fields:[["Bus",1,4,1],["Train",1,4,1],["Walk (min)",1,15,1],["Delay (min)",0,25,1]],
    guide:["Choose a bus and train using the timetable. The delay affects bus arrival only.","Add the walk to the actual bus arrival. Being ready exactly at departure is allowed here.","Which change would make the next train the earliest one you can catch?"],
    result:v=>{const p=transferPlan(v);return "Ready "+stamp(p.ready).clock+" · "+(p.spare>=0?"spare "+p.spare+" min":"miss by "+(-p.spare)+" min")+" · "+(p.first?"first T"+p.first:"no train listed");}
  }
};
export const isTimeModel=(m:string):m is TimeModel=>Object.hasOwn(timeLabs,m);
