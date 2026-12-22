import test from "node:test";
import assert from "node:assert/strict";
import {triangleAreaDeck as deck} from "../src/lib/public-triangle-area-deck";
import {checkLesson} from "./public-lesson-checks";

test("15.7 ordered sine-area construction, composite regions and inverse angles",()=>{
  checkLesson(deck,[
    8,"PQR","Unchanged","5.66","33.94",
    131.4,"40.55",22.8,133,70.9,"29.62","8.0",
    99.7,"89.99","13.27",124.7,374.1,"342.24",
    8.75,135.9,[238,90],9,[53.1,126.9],
    "92.72",12,[30,150]
  ],[1,6,13,19,24],[1,2,3,4,5,6,7,9,11,12,13,14,16,18,19,20,22,23,24,25,26],5);
});
import {altitude,diagonals,splitArea} from "../src/lib/public-triangle-area-tools";
import {publicLessonsFor} from "../src/lib/public-lesson";
const rad=Math.PI/180;

test("area agrees with three sides and the crossing-point invariant",()=>{
  for(const A of [1,30,45,60,89,90,91,125,150,179]){
    for(const a of [2.5,13,25])for(const b of [4,9,16]){
      const c=Math.sqrt(a*a+b*b-2*a*b*Math.cos(A*rad)),s=(a+b+c)/2;
      const area=Math.sqrt(s*(s-a)*(s-b)*(s-c));
      assert.ok(Math.abs(altitude([a,b,A]).area-area)<1e-8);
      assert.ok(Math.abs(splitArea([a,b,A,b,180-A]).total-2*area)<1e-8);
      for(const x of [5,35,50,95])for(const y of [15,55,90]){
        const {pieces}=diagonals([a,b,A,x,y]);
        assert.ok(Math.abs(pieces.reduce((sum,p)=>sum+p,0)-area)<1e-8);
        assert.ok(Math.abs(pieces[0]-area*x*y/10000)<1e-8);
      }
    }
  }
});

test("inverse angles fit the original measurements and shared reader links remain available",()=>{
  for(const [n,a,b,K] of [[6,10,8,30],[23,12,10,48],[26,9,16,36]]){
    for(const angle of deck.fullLesson[n-1].answer.split(",").map(Number)){
      const actual=Math.asin(2*K/(a*b))/rad;
      assert.ok(Math.abs((angle>90?180-actual:actual)-angle)<0.05);
    }
  }
  assert.deepEqual(publicLessonsFor("igcse-0580-trigonometry-cosine-rule-and-area").slice(0,2).map(l=>l.section),["15.6","15.7"]);
});
