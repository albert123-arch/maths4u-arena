import test from "node:test";
import assert from "node:assert/strict";
import {timeDeck as deck} from "../src/lib/public-time-deck";
import {checkLesson} from "./public-lesson-checks";

import {publicLessonsFor} from "../src/lib/public-lesson";
import {buses,interval,stamp,timeLabs,trains,transferPlan} from "../src/lib/public-time-tools";
test("Clock, timetables, wages and speed with exact time intervals",()=>{
  checkLesson(deck,[
    "14:45","12:05 am","12:02","06:20|18:20",
    [2,24],2.75,4115,3315,
    103,[2,25],"Thursday 21:38",1462,
    70,75,[72,60],48,
    450,127.5,"68.68",93,
    25,40,1,"T3",56,"T3",
    "B2","B1",3,"T2",[4,58],3,
    [4,25],"Tuesday 02:40",[15,20],225,"Wednesday 20:10",
    169,56,"B2"
  ],[1,5,9,13,17,21,27,33,38],[1,3,4,5,7,8,9,10,12,13,15,16,17,19,21,23,26,27,29,31,33,35,37,38,39,40],6);
  assert.deepEqual(publicLessonsFor("time-clocks").map(l=>l.id),["directed","time"]);
  assert.equal(stamp(0).short,"12:00 am");
  assert.equal(stamp(720).short,"12:00 pm");
  assert.match(timeLabs.tmPay.result([14,10,337,20,13]),/pay \$68\.68/);
  assert.match(timeLabs.tmTrip.result([150,125,25]),/journey 60 km\/h · moving 72 km\/h/);
});
test("Dated clocks preserve minutes in both directions",()=>{
  for(let n=0;n<1440;n++)for(const back of [0,1])for(const len of [1,67,183,1439,1440]){
    const {start,end}=interval([Math.floor(n/60),n%60,len,back]);
    const minutes=({h,m,day}:ReturnType<typeof stamp>)=>day*1440+60*h+m;
    assert.equal(minutes(end)-minutes(start),len);
    assert.equal(minutes(back?end:start),n);
  }
});
test("Catch a train at equality and miss it by one minute",()=>{
  for(let i=1;i<=4;i++)for(let j=1;j<=4;j++)for(let w=1;w<=15;w++)for(let d=0;d<=25;d++){
    const {spare,first}=transferPlan([i,j,w,d]);
    const allowed=trains.map(([time])=>buses[i-1][1]<=time-w-d);
    assert.equal(allowed[j-1],spare>=0);
    assert.equal(first,allowed.indexOf(true)+1);
  }
});
