import test from "node:test";
import assert from "node:assert/strict";
import {integerSumsDeck as deck} from "../src/lib/public-s7-integer-sums-deck";
import {checkLesson} from "./public-lesson-checks";
import {integerMove,sumWall,temperatures} from "../src/lib/public-s7-integer-sums-tools";
import {course,lessonBook} from "../src/lib/public-lesson";
import {lowerLessons,lowerLessonsFor} from "../src/lib/public-lower-lessons";

test("Stage 7 · add and subtract integers with estimates, inverse moves and counterexamples",()=>{
  checkLesson(deck,[
    [0,3],[12,24],[5,7],[64,17],
    10,"−2 is farther right",[-8,-1,3],[-8,8],[4,-10],
    -5,2,-5,-14,[11,-3],[0,-19],
    -8,-15,10,-7,9,[-3,17],[0,-16],
    [7,-4],-6,-5,[-6,-2,20],3,"−3 + 8",
    -7,13,-8,-11,-12,
    "−11 + 7 = −4","5 + (−8)|4 + (−4)","Subtract 8","A loss of 7",[1,-5],
    [3,6,9],-7,-4,9,[3,3],"It increases by 2",
    [40,37],[-50,-56],[-60,-56],[30,34],[0,-3],[-70,-72],
    11,1,-1,0,[-10,-4],10,
    "5 + (−3) + (−8)",[11,11],[-15,0],[-13,13],"Subtracting −3 gives a result 3 greater than a","b is negative",[-8,4],"Both endpoints move the same distance in the same direction",
    7,-12,5
  ],[1,5,10,16,23,29,34,39,45,51,57,65],[1,4,5,8,10,13,15,16,19,21,22,23,26,28,29,31,33,35,37,39,41,43,45,48,51,54,57,60,64,65,66,67],9);
});

test("Signed moves are reversible, with enough ticks to mark both endpoints",()=>{
  for(let start=-100;start<=100;start+=5)for(let n=-100;n<=100;n++){
    const m=integerMove([start,n,1]);
    assert.equal(m.end+n,start);
    assert.equal(m.end,integerMove([start,-n,0]).end);
    assert.ok(m.min<Math.min(m.end,start)&&m.max>Math.max(m.end,start));
    assert.ok((m.max-m.min)/m.step<=13);
    assert.equal(temperatures([start,n,0]).change,temperatures([n,start,1]).change);
  }
  for(let b=-24;b<25;b++)assert.equal(sumWall([6,b+1,-4])[5]-sumWall([6,b,-4])[5],2);
});
test("Public Stage 7 has its own navigation and keeps the original signed integer reader",()=>{
  assert.equal(lessonBook(deck).store,"0862.s7");
  assert.equal(lessonBook(deck).chapters["1"],"Integers");
  assert.equal(deck.reader,"/courses/maths4u-0862-stage-7/topics/lower-0862-s7-signed-integers");
  assert.equal(lowerLessonsFor("lower-0862-s7-signed-integers")[0].path,deck.path);
  assert.deepEqual(lowerLessonsFor("igcse-0580-operations-signed"),[]);
  assert.equal(course[0].path,"/lessons/0580");
  assert.equal(course[0].section,deck.section);
  assert.equal(new Set(lowerLessons.map(d=>d.path)).size,lowerLessons.length);
  assert.equal(new Set(lowerLessons.map(d=>d.stage+"."+d.id)).size,lowerLessons.length);
});
