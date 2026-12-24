import test from "node:test";
import assert from "node:assert/strict";
import {unitRatesDeck as deck} from "../src/lib/public-s7-using-direct-proportion-deck";
import {checkLesson} from "./public-lesson-checks";
import {rateTable,resizeBites} from "../src/lib/public-s7-using-direct-proportion-tools";

test("Use equal rates, select a scaling method and test a fixed charge",()=>{
  checkLesson(deck,[
    [9,36,90],[20,60,240],[3,33,15],[4,480,288],
    [35,175,490],[120,720,2640],[2.25,13.5,31.5],[25,8,325],[175,700,2625],"200/3,600,800",[18,60,7],[9,63,2],
    [35,1.5,420],"150 divided by 6 then multiplied by 11|150 plus five lots of 25|Double 150 then subtract 25","Two parcels cost $7|Four parcels cost $11|The charge per parcel including delivery changes","27 flags use 351 cm|3 flags use 39 cm|10 flags use 130 cm","The exact multiplier is 2.5|Keeping the fraction gives 250 g|Using 17 g per metre gives 5 g too much","For 35 loaves multiply the mass by 5|For 16 loaves use 12 g per loaf|Two batches and two extra loaves need 192 g",
    [24,23,30],[63,3,12],[35,20,1050],[15,2.5,75,12.5],[340,204,425,255,42.5],"The oats to dates ratio stays 5 to 3|The dates weigh 180 g|Scaling the oats alone changes the recipe",
    [30,3000,420,9],
    [18,288,20],[27.5,12.5,385,175],[29,53,5]
  ],[1,5,13,19,25,26],[1,2,3,4,5,7,8,10,12,13,14,15,17,18,19,20,22,23,24,25,26,27,28],8);
});

test("Keep exact rates even for incomplete batches and five mixed units",()=>{
  function read(s:string){
    const [a,b=1]=s.split("/").map(Number);
    return a/b;
  }
  for(let a=1;a<=24;a++)for(let n=1;n<=60;n++){
    const b=197, r=rateTable([a,b,n]);
    assert.equal(r.batches*a+r.extra,n);
    assert.ok(r.extra>=0&&r.extra<a);
    assert.ok(Math.abs(read(r.one)*n-read(r.target))<1e-9);
    assert.ok(Math.abs(read(r.factor)*b-read(r.target))<1e-9);
  }
  for(let n=1;n<=36;n++)assert.deepEqual(resizeBites(n).map(r=>read(r.scaled)),[20*n,12*n,25*n,15*n,2.5*n]);
});
