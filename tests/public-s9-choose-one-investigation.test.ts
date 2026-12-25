import test from "node:test";
import assert from "node:assert/strict";
import {investigation9Deck as deck} from "../src/lib/public-s9-choose-one-investigation-deck";
import {checkLesson} from "./public-lesson-checks";
import {projectTrial9} from "../src/lib/public-s9-choose-one-investigation-tools";

test("Choose, pilot and present a two-group investigation",()=>{
  checkLesson(deck,[
    "Sample issues across the year and draw words from each type in each issue.",[4,6],50,
    "Discrete quantitative",2,"The observed means differ. Other changes could matter.",
    "Alternate the designs in the run order.|Use the same release point for both designs.",[22,19],3,
    "Randomly select plants in each area and sample leaves on each.",35,[12,28],
    "Time of day",[14,13],"The means agree but the East median is lower.",
    "Simulated observations, six per group","Give each boundary reading exactly one group.",
    "An up-to-date catalogue of all holdings","1/3","Compare the selection rules.|Try further samples and report the variation."
  ],[1,4,7,10,13,16,18],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],3);
});

test("Each of five trials supports complete and partial samples crossing the last record",()=>{
  for(let p=1;p<=5;p++)for(let i=1;i<=6;i++)for(let n=2;n<=6;n++){
    const {samples,spec}=projectTrial9([p,n,i,1]);
    samples.forEach(({mean,median,range,data},k)=>{
      const row=spec.rows[k];
      assert.deepEqual(data,row.concat(row).slice(i-1,i+n-1));
      const sorted=[...data].sort((a,b)=>b-a);
      assert.ok(Math.abs(mean*n-data.reduce((a,b)=>a+b,0))<1e-9);
      assert.equal(median,(sorted[Math.ceil(n/2)-1]+sorted[Math.floor(n/2)])/2);
      assert.equal(range,Math.max(...data)-Math.min(...data));
    });
  }
});
