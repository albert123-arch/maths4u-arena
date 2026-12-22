import test from "node:test";
import assert from "node:assert/strict";
import {scatterReviewDeck as deck} from "../src/lib/public-scatter-review-deck";
import {checkLesson} from "./public-lesson-checks";

test("16.R keeps optional crossing lines outside the two timed investigations",()=>{
  checkLesson(deck,[
    "Plot every recorded pair",[7,5],"From (0, 3) to (10, 18)",11.25,8.5,
    "(6, 10)",11,"A falling line represents the broad trend",4,"The estimate extends beyond the measured times",12,[4,12],
    "Move it to (3, 15)","No, check its direction and balance",1,
    "(8, 13)","Longer blades tend to go with longer flights",8,
    9.5,"Flight time for 4.5 cm",4
  ],[1,6,13,16,19],[1,2,3,4,5,6,7,8,9,10,11,13,14,15,16,17,18,19,20,21],4);
});
import {byEye,data,readOff} from "../src/lib/public-bivariate-data-tools";

test("measured boat and ice values stay separate from their predictions",()=>{
  const boat=byEye([7,3,18]),ice=data(8).points;
  assert.equal(boat.offsets[6],-8.5);
  assert.equal(boat.offsets.filter(d=>Math.abs(d)<=1).length,7);
  assert.equal((3+18)/2+0.75,Number(deck.fullLesson[3].answer));
  assert.equal(ice[0][1]-ice[7][1],11);
  assert.deepEqual(readOff([8,18,3,1,12]).point,[4,12]);
  assert.deepEqual(readOff([8,18,3,1,0]).point,[12,0]);
  assert.match(readOff([8,18,3,1,0]).message,/outside/);
  assert.equal(16-4,18-4*1.5);
});

test("paired repeats and time thresholds agree with the independent review",()=>{
  const maze=data(9).points.map(p=>p[1]);
  const mean=(n:number)=>data(10).points.filter(([x])=>x===n).reduce((sum,[,y])=>sum+y,0)/2;
  assert.equal(maze.filter((t,i)=>i>0&&t>maze[i-1]).length,1);
  assert.equal(maze.filter(t=>t<=10).length,4);
  assert.equal(mean(8)-mean(2),8);
  assert.deepEqual(readOff([10,2,17,0,5]).point,[5,9.5]);
  assert.equal(byEye([9,17,4]).on,0);
});
