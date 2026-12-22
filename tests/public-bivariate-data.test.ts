import test from "node:test";
import assert from "node:assert/strict";
import {bivariateDeck as deck} from "../src/lib/public-bivariate-data-deck";
import {checkLesson} from "./public-lesson-checks";

test("16.1 preserves all paired observations, fitted lines and prediction positions",()=>{
  checkLesson(deck,[
    "(3, 6)",[4,9],8,[5,6],11,[9,10],3,9,
    "Positive","Negative","Zero","Higher attendance is associated with more designs","Check the original record and the route",[7,4],
    "One rising line through the middle",8,"Keep each student’s two entries on one row",
    "(6, 9)","Fewer bikes tend to be available later","(0, 20) and (10, 0)",9,7,"One more bike was observed than estimated",
    13,10,"The full group shows no consistent upward pattern",8,[6,8],7,4,[4,4],
    "Parcels on x, minutes on y","Generally rising with one unusually low time","Report the unusual point and check its context",10.5,"Two crosses on the same vertical","Older plants tend to have more leaves","No five-week observation was recorded",
    "One cross for each student",4,"All early points are below it and all late points above",6,[7,12],8,"Output at 5 sessions",17,1,
    "Negative",7,11.5,4,0,5.5,12.5,
    6,"There is no useful straight trend here",10,"Keep both records and note the overlap",
    [8,14],"Later times tend to have fewer available bikes",5
  ],[1,9,15,18,24,32,39,48,55,59],[1,6,8,9,11,12,15,16,20,21,22,26,31,34,36,38,41,42,46,48,52,54,56,58,59,60,61],4);
});
import {byEye,data,readOff,samples,trace} from "../src/lib/public-bivariate-data-tools";

test("ten independent samples preserve paired rows and the signs of association",()=>{
  for(const [i,s] of samples.entries()){
    assert.equal(s.points.length,8);
    const total=s.points.reduce((n,[,y])=>n+y,0);
    const cross=s.points.reduce((a,[x,y])=>a+x*(8*y-total),0);
    assert.equal(total,[70,88,80,76,92,75,70,89,90,69][i]);
    assert.equal(trace([i+1,8]).mean,total/8);
    assert.equal(Math.sign(cross),[1,-1,0,1,-1,1,1,-1,-1,1][i]);
  }
  assert.deepEqual(data(6).points.filter(([x])=>x===4),[[4,9],[4,10]]);
  assert.deepEqual(data(4).points[6],[7,4]);
});

test("equal counts alone do not establish a balanced fit",()=>{
  for(const ends of [[2,17],[9.5,9.5]]){
    const {above,below,on}=byEye([1,...ends]);
    assert.deepEqual([above,below,on],[4,4,0]);
  }
  assert.deepEqual(byEye([1,9.5,9.5]).offsets.map(Math.sign),[-1,-1,-1,-1,1,1,1,1]);
  assert.deepEqual(byEye([5,16,6]).offsets,[-1,1,1,-1,1,-1,-1,1]);
});

test("read-off works in either direction including horizontal and out-of-range cases",()=>{
  for(const [a,b] of [[2,17],[20,0],[16,6],[4,19]]){
    for(let x=0;x<=10;x++){
      const y=((10-x)*a+x*b)/10;
      assert.deepEqual(readOff([1,a,b,0,x]).point,[x,y]);
      assert.deepEqual(readOff([1,a,b,1,y]).point,[x,y]);
    }
  }
  assert.match(readOff([3,10,10,1,10]).message,/Every x/);
  assert.match(readOff([3,10,10,1,5]).message,/misses/);
  assert.match(readOff([2,20,0,1,4]).message,/within/);
  assert.match(readOff([2,20,0,1,3]).message,/outside/);
});
