import test from "node:test";
import assert from "node:assert/strict";
import {firstMultiplesDeck as deck} from "../src/lib/public-s7-first-multiples-deck";
import {checkLesson} from "./public-lesson-checks";
import {beatWindow,meetingOfThree,multipleMarks,nextBeat} from "../src/lib/public-s7-first-multiples-tools";
import {firstMeeting} from "../src/lib/public-factor-tools";

test("Stage 7 · lowest common multiples by listing, comparison and applications",()=>{
  checkLesson(deck,[
    [8,16,24,32],[28,9],[45,72,90],[6,4],
    [12,24,36],[24,3],[35,5,7],[18,36],
    [20,40,60],[30,60,90],[36,108],[40,80,40],
    [45,5,3],[48,4],[72,9],[42,7,3],
    "6 and 10","The LCM must be positive",[48,72],[9,4],
    "3 s|4 s|6 s","They first meet again at beat 36","10:15",[30,3],
    [70,5],"8 and 16 fail the threes test and 24 passes it",72
  ],[1,5,9,13,17,21,25],[1,2,4,5,6,8,9,10,12,13,15,16,17,18,20,21,22,24,25,26,27],4);
});

test("Every board marker and three-signal meeting agrees with counting forwards",()=>{
  for(let a=1;a<=99;a++)for(let b=1;b<=99;b++){
    const first=firstMeeting(a,b);
    for(let k=1;k<=100;k++)assert.equal(multipleMarks(a,b,k).label==="both lists",k%first===0);
  }
  for(let a=1;a<=10;a++)for(let b=1;b<=10;b++)for(let c=1;c<=10;c++){
    let index=1;
    while(index%a||index%b||index%c)index++;
    assert.equal(meetingOfThree(a,b,c),index);
    assert.ok(index<=720);
  }
  for(let t=0;t<=720;t++){
    const row=beatWindow(t);
    assert.ok(row.includes(t)&&row[0]>=0&&row[10]<=720);
    for(let k=1;k<=99;k++)assert.equal(nextBeat(t,k),t+k-t%k);
  }
});
