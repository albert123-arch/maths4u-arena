import test from "node:test";
import assert from "node:assert/strict";
import {bearingsDeck as deck} from "../src/lib/public-bearings-deck";
import {assess} from "../src/lib/public-number-tools";
import {bearingsLabs,joined,segment,stations,turn} from "../src/lib/public-bearings-tools";
import {checkLesson} from "./public-lesson-checks";

test("15.2 covers the compass, reciprocal bearings, a scaled map, connected paths and a north crossing",()=>{
  checkLesson(deck,[
    "007","336","090,180",
    "122","062","139",77,
    "238","134",
    "045","135,315","243",6,"000,270",
    80,50,"160,340",
    [10,5],"307",
    "021,201",
    "192","084",78
  ],[1,4,8,10,15,18,20,21],[1,2,3,4,6,7,8,9,10,11,12,14,15,16,17,18,19,20,21,22,23],4);
});

test("15.2 checks leading zeros and ordered pairs only for three-figure bearings",()=>{
  const sample=deck.fullLesson[0];
  for(let i=0;i<360;i++){
    const answer=String(i).padStart(3,"0"),item={...sample,answer};
    for(const entry of [answer,answer+"°"," "+answer+" ° "])assert.ok(assess(item,[entry]).correct);
    for(const entry of [answer.slice(1),answer+".0","360","0000","+007","-001",answer+"°°"])assert.ok(!assess(item,[entry]).correct);
  }
  const pair=deck.fullLesson[13];
  assert.ok(assess(pair,["000°","270"]).correct);
  assert.ok(!assess(pair,["270","000"]).correct);
  assert.ok(!assess(pair,["0","270"]).correct);
  assert.ok(!assess(pair,["000","270","090"]).correct);
  assert.ok(assess(deck.fullLesson[6],["154/2"]).correct);
  assert.deepEqual(deck.fullLesson.slice(0,6).map(q=>turn(q.seed)),[7,336,180,122,62,139]);
  assert.equal(139-62,77);
  assert.equal((342+39)%360,21);
  assert.equal(21+180,201);
  assert.equal(264-180,84);
});

test("15.2 the printed trail grid matches the lab and all reversals work",()=>{
  assert.deepEqual(stations.map(p=>[p.x,6-p.y]),[[1,1],[5,5],[9,5],[9,1],[5,1]]);
  const route=(i:number,j:number)=>segment(stations[i-1],stations[j-1]);
  assert.deepEqual([[1,2],[2,4],[4,2],[3,1],[4,3],[3,2]].map(([i,j])=>route(i,j)?.bearing),
    ["045°","135°","315°","243°","000°","270°"]);
  const path=[[3,4],[4,5],[5,2]];
  assert.equal(path.reduce((sum,[i,j])=>sum+route(i,j)!.length/2,0),6);
  for(let i=1;i<=5;i++)for(let j=1;j<=5;j++){
    const a=route(i,j),b=route(j,i);
    if(i===j){
      assert.equal(a,null);
      assert.match(bearingsLabs.brMap.result([i,j]),/no bearing/);
    }else{
      assert.equal(a!.length,b!.length);
      assert.ok(Math.abs(Math.abs(a!.angle-b!.angle)-180)<1e-9);
    }
  }
});

test("15.2 joined rays agree with the cosine rule and an isosceles angle construction",()=>{
  const boats=joined([30,6,110,6]);
  assert.equal(boats.angle,80);
  assert.equal((180-boats.angle)/2,50);
  assert.equal(boats.join?.bearing,"160°");
  assert.equal(segment(boats.b,boats.a)?.bearing,"340°");
  const survey=joined([90,4,0,3]);
  assert.equal(survey.join?.length,5);
  assert.equal(survey.join?.bearing,"307°");
  assert.equal(joined([328,4,46,5]).angle,78);
  assert.equal(joined([32,5,32,5]).join,null);
  for(let a=0;a<360;a+=15)for(let b=0;b<360;b+=12){
    const v=joined([a,7,b,5]);
    const expected=74-70*Math.cos((a-b)*Math.PI/180);
    assert.ok(Math.abs(v.join!.length**2-expected)<1e-9);
    assert.ok(v.angle<=180&&v.angle>=0);
    assert.equal(bearingsLabs.brReturn.result([a,1,1]).slice(-4),String((a+180)%360).padStart(3,"0")+"°");
  }
});
