import test from "node:test";
import assert from "node:assert/strict";
import {graphStoriesDeck as deck} from "../src/lib/public-s7-interpreting-graphs-deck";
import {checkLesson} from "./public-lesson-checks";
import {interval,readings,steady,vessel} from "../src/lib/public-s7-interpreting-graphs-tools";

test("Read changes on graphs and explain why equal flows give different rises",()=>{
  checkLesson(deck,[
    [4,12,20],[2,4,5],[3,15,5],"8t",[15,45,5.3],[6,0,-6],[24,4,14],"The plotted line is horizontal|The change in height is zero|The height at minute 3 is 7 cm",
    "Walk out, wait, then walk back",[3,6,6],[6,3,5],[1,3,3],[2,2,8],"6-t",[-5,1,7],[2.5,14],
    [2,3,1],[1,2,2],[2,3,4],[2,4,6],[3,2,1],[7,10,17],"The starting amount was $12|The gain was $3 each week|The gain over the six weeks was $18",
    [4,5,29],[4,28,4],[30,5,30],[2,16,20],[17.5,5,6],[32,29,4],[18,3,-2],[2,5,3],"A tank begins with 9 litres and gains 1 litre per minute|A child aged 9 grows one year older each birthday",[6,10,5],[8,6,3],[13,21,8],"Doubling x doubles the first output|The second starts at 4 when extended to x = 0|The first rises by 4 per step",[17,15,18],
    [4,3,3],"Water depth in a pond|Temperature of a drink|Distance from a gate","Air temperature in °C","Rise two per step for two steps, stay level for two, fall two per step for two",[0,5,4],"The speed is constant|The object covers 30 metres|The speed does not increase","It slows down|It reaches zero speed at second 6","Metres and the equivalent number of centimetres",
    [2,5,6],[0.5,2,12],[3,6,9],"Two rising segments, steeper first",[2,3,5],"Total capacity|Time to fill completely|Depth when full","The depth stays at its maximum|8 cm³ overflows|The tap has supplied 32 cm³","Lower area 8 cm² and upper area 4 cm²",
    [4,2,2],[2,6,8],[2,0,8],[2,8,4],"The vertical axis is speed in m/s","Wait, approach at 2 m/s, then move away at 1 m/s",
    [3,6,24],"Speed of a toy car|Distance from its starting point",[4,20,4]
  ],[1,9,17,24,38,46,54,60],[1,3,4,8,9,12,14,16,17,20,22,23,24,26,29,32,36,38,39,42,43,46,49,50,51,53,54,56,59,60,61,62],3);
});

test("Water in both chambers plus any overflow accounts for the full supply",()=>{
  for(const a of [1,2])for(const b of [1,2])for(let t=0;t<=12;t++){
    const {depth,overflow,full,bend,row}=vessel([a,b,t]);
    assert.equal(Math.min(3,depth)*4*a+Math.max(0,depth-3)*4*b+overflow,4*t);
    assert.equal(row[t],depth);
    assert.equal(row[bend],3);
    assert.equal(row[full],6);
    assert.ok(row.every((d,i)=>d>=0&&d<=6&&(!i||d>=row[i-1])));
  }
});
test("The direction of a change follows time even if the later reading was selected first",()=>{
  for(const row of readings)for(let i=0;i<=6;i++)for(let j=i;j<=6;j++){
    assert.deepEqual(interval(row,j,i),{lo:i,hi:j,delta:row[j]-row[i],elapsed:j-i});
  }
  for(let start=-12;start<=30;start++)for(let rate=-6;rate<=10;rate++){
    const y=steady([start,rate]);
    assert.equal(y[0],start);
    for(let i=1;i<7;i++)assert.equal(y[i]-y[i-1],rate);
  }
});
