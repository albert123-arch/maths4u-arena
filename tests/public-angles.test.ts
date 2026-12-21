import test from "node:test";
import assert from "node:assert/strict";
import {anglesDeck as deck} from "../src/lib/public-angles-deck";
import {checkLesson} from "./public-lesson-checks";
import {anglesLabs as labs,measured,pairAngles,pairReason,rayDirection,tryAngles,turnName} from "../src/lib/public-angles-tools";
import {chapterStarts,publicLessonFor} from "../src/lib/public-lesson";

test("3.1 geometry chapter, protractor questions, angle reasons and timed route",()=>{
  assert.ok(chapterStarts.some(item=>item.section==="3.1"&&item.path===deck.path));
  for(const k of ["geometry-plane-figures","geometry-geometrical-constructions","geometry-angle-facts","geometry-parallel-line-angles"])assert.equal(publicLessonFor("igcse-0580-"+k)?.path,deck.path);
  checkLesson(deck,[
    "O","OA|OB","AOB|BOA","Ray OA","The lines are parallel",90,8.5,"AM = MB|CD meets AB at 90°",
    "Acute","Right","Obtuse","Straight","Reflex","Reflex",285,225,63,
    "Place its centre at O|Align a zero line with OA","90° to 135°",48,37,68,113,146,92,84,25,159,73,48,
    105,48,45,104,22,163,101,"Move the centre to O",57,13,
    323,292,247,214,268,276,335,198,221,249,284,332,"360° − 132°|180° + 48°",67,
    "Centre at O and align zero with OA",12,35,-16,31,146,91,42,168,"The target is obtuse","73°|74°|75°",90,"Adjacent angles on a straight line sum to 180°","C",
    123,44,22,91,85,56,77,114,229,31,[109,71,109],11,
    50,35,25,11,22,50,30,17,36,65,51,25,
    "Corresponding","Alternate interior","Their sum is 180°",64,112,107,[128,128],118,[98,98],34,
    "The lines are parallel","No","Parallel",5,"No",41,"Equal alternate interior angles|Corresponding angles both 58°|Co-interior angles of 58° and 122°",
    287,30,63
  ],[1,9,18,31,41,55,69,81,93,103,110],[1,5,8,9,15,18,21,25,31,37,41,48,54,55,59,67,69,75,80,81,85,90,93,96,101,103,108,110,111,112],9);
});

test("3.1 both scales, directed rays, nearest degree and the reflex complement",()=>{
  for(let i=0;i<360;i++){
    const rad=i*Math.PI/180;
    assert.equal(rayDirection(Math.cos(rad),-Math.sin(rad)),i);
  }
  assert.deepEqual([0,1,89,90,91,179,180,181,359,360].map(turnName),
    ["zero","acute","acute","right","obtuse","obtuse","straight","reflex","reflex","full turn"]);
  for(const [i,n] of measured.entries()){
    for(const left of [0,1]){
      assert.match(labs.angleScale.result([i+1,n,left,1]),/exact match/);
      assert.match(labs.angleScale.result([i+1,180-n,left,1]),/adjust by/);
    }
  }
  for(const q of deck.fullLesson.slice(20,28))assert.equal(measured[q.seed[0]-1],+q.answer);
  for(const q of deck.fullLesson.slice(30,36))assert.equal(q.seed[1],+q.answer);
  for(const q of deck.fullLesson.slice(40,47))assert.equal(measured[q.seed[0]-1]+Number(q.answer),360);
  for(const q of deck.fullLesson.slice(55,59))assert.equal(q.seed[0]-q.seed[1],Number(q.answer));
  for(const q of deck.fullLesson.slice(59,63))assert.equal(q.seed[0]+Number(q.answer),360);
});

test("3.1 test all ten equations in the geometry model and both sides of the transversal",()=>{
  for(const q of deck.fullLesson.slice(80,90)){
    const index=q.seed[0],x=Number(q.answer);
    const match=tryAngles([index,x]);
    assert.ok(match.correct&&match.valid,q.title);
    assert.equal(tryAngles([index,x+1]).correct,false);
    assert.equal(tryAngles([index,x-1]).correct,false);
    assert.ok(q.steps[1].includes(match.l+"°")&&q.steps[1].includes(match.r+"°"));
  }
  assert.equal(pairReason(3,1),"alternate interior");
  assert.equal(pairReason(1,3),"alternate exterior");
  assert.equal(pairReason(4,1),"co-interior");
  assert.equal(pairReason(3,3),"corresponding");
  for(let a=40;a<=140;a+=5)for(let tilt=-20;tilt<=20;tilt++){
    for(const [i,j] of [[1,1],[2,2],[3,3],[4,4],[3,1],[4,2],[1,3],[2,4]]){
      const [first,second]=pairAngles([a,tilt,i,j]);
      assert.equal(first===second,tilt===0);
    }
    for(const [i,j] of [[3,2],[4,1]]) {
      const [first,second]=pairAngles([a,tilt,i,j]);
      assert.equal(first+second===180,tilt===0);
    }
  }
  assert.deepEqual(pairAngles(deck.fullLesson[105].seed),[86,99]);
  assert.deepEqual(pairAngles(deck.fullLesson[111].seed),[117,63]);
});
