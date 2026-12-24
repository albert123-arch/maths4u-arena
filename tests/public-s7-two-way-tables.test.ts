import test from "node:test";
import assert from "node:assert/strict";
import {twoWayTablesDeck as deck} from "../src/lib/public-s7-two-way-tables-deck";
import {checkLesson} from "./public-lesson-checks";
import {barReadings,travelCells} from "../src/lib/public-s7-two-way-tables-tools";

test("Stage 7 two-way tables includes readiness scales, summaries and overlaps",()=>{
  checkLesson(deck,[
    [6,14,10],[27,15,42],[40,12,28],[10,35,25],[4,32,44],[70,40,30],[20,60],[56,56],[9,6,11],[0,120,3],[40,40,120],[6,4,3],[108,12,3],"B has 12 more boards than A.|A has two thirds as many as B.","Shop E has the most boards at noon.",
    [50,12.5],[24,180,120],"1/4","Choose your main journey today from walk, ride or other. Tick one.",[4,7],[6,6,6],[4,2,11],[7,6,6],"The range is 3.|The median is 2.|There are two modes.",
    [13,10,24],[11,8,6],[24,8],[20,27],[11,9,6,6],"Afternoon and at least 20°C",[14,13,28],
    [7,15,37],[11,23,17],[21,7,10],[13,9,9],[0,5,13],[10,11,18],[27,27,0],[23,3,40],[15,15,22],"12 walk and 7 ride","30 pupils altogether|20 riders",[17,16,32],[17,19,36],
    "Blue","What fraction of Red walk?","3/4",40,26,32,16,"Exactly half walk, so the prediction fails for this group.","Red has more walkers than Blue.|Both teams have 20 pupils.","The gate may attract more riders than other entrances.","Sample both team lists at random and record one main method per pupil.",
    [6,11,17],60,"Blue has more walkers, but Red has a greater share walking."
  ],[1,16,25,32,45,56],[1,5,8,12,14,16,19,20,22,24,25,27,29,30,31,32,34,36,38,40,42,44,45,46,48,50,52,54,55,56,57,58],4);
});

test("masked cells transpose with their labels and both sets of totals agree",()=>{
  for(const cell of [0,1,2,3,4]){
    const a=travelCells([5,0,12,8,cell,0]),b=travelCells([5,0,12,8,cell,1]);
    for(let i=0;i<3;i++)for(let j=0;j<3;j++){
      assert.equal(a.data[i][j],b.data[j][i]);
      assert.equal(a.masked(i,j),b.masked(j,i));
      if(a.masked(i,j))assert.equal(a.data[i][j],a.data[i][2]-a.data[i][1-j]);
    }
    assert.equal(a.data[2][2],25);
  }
  assert.deepEqual(barReadings([5,9,1,7,8,4]).ordered,[4,20,28,32,36]);
});
