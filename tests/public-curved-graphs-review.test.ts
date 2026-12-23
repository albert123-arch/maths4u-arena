import test from "node:test";
import assert from "node:assert/strict";
import {curvedReviewDeck as deck} from "../src/lib/public-curved-graphs-review-deck";
import {checkLesson} from "./public-lesson-checks";
import {four,localLine} from "../src/lib/public-curved-graphs-review-tools";

test("18.R links Core sketches and Extended rates in 60 minutes",()=>{
  checkLesson(deck,[
    [6,-2],[4,-4],[3,-3],[-18,18],[-3,4],
    [3,-1],[-4,-5],[-0.25,2],[-4,2],[-2,-1],[-3,-2],
    [0,7],[-3,-4],[-1,5],[-2,2],[-12,6],[2,3],
    [4.25,4.25],[5,2],[0,-0.25],[2,4],[2,6],[0,4],[1,-4],[-1,0],
    "B|C|D",[5,-5],[-1,5],[2,0],[1,3],[3.5,3],
    [-3,-4,-3],[-3,1,0],[-1,4],[-4,2],[0,1,2],[-4,3],
    [0,-3,0],"0 to 1|1 to 2",[-1.875,-2.625],[-1,-3],
    [4,3],[-4,2],[-2,0,2],[1,-2],
    [40,10],[2,4],[-13.9,13.9],[30,-15],[-55.4,-13.85],
    [5,8,9],"Opens downwards|Maximum height 9 m|Has symmetry line x = 1",[-2,4,6],"−1 and 3|0 and 2",[-1,3,4],"(-2, 0)|(3, 5)",[9,3,6],[-1,5,2,8],
    [0,4,2],"(-1, 4)|(1, 0)|(2, 4)","−2|1","Touches at x = −1|Crosses at x = 2",[0,2],[-2.25,1.75],
    [-4,-12,6],"No point with x = 0|No point with y = 0|Positive for positive x",[-3,-4,2,6],[4,3],[12,5],[3,-1.5],
    [1,3],[2,16],[-2,2]
  ],[1,6,12,18,26,32,38,42,46,51,59,65,71],[2,4,7,9,11,13,16,19,22,24,26,29,31,33,35,37,39,41,42,45,46,48,50,52,55,58,61,64,67,70,71,72,73],19);
});

test("the tangent readings and four linked sketches agree with their scales",()=>{
  for(let id=1;id<=4;id++)for(let x=0.5;x<=4;x+=0.25)for(let step=0.5;step<=2;step+=0.25){
    const {at,line,m,a,b}=localLine([id,x,step]);
    const h=1e-5,estimate=(at(x+h)-at(x-h))/(2*h);
    assert.ok(Math.abs(estimate-m)<1e-6);
    assert.ok(b>a);
    assert.ok(Math.abs((line(b)-line(a))/(b-a)-m)<1e-8);
    assert.equal(line(x),at(x));
  }
  for(const [i,l,r] of [[48,33.9,6.1],[50,47.7,-7.7],[64,1.75,-0.5],[70,4.5,1.5]]){
    const {a,b,line}=localLine(deck.fullLesson[i-1].seed);
    assert.deepEqual([a,b].map(t=>Number(line(t).toFixed(i<=50?1:3))),[l,r]);
  }
  for(let t=-3;t<=3;t+=0.25){
    const [a,b,c,d]=four.map(row=>row.at(t));
    assert.ok(a===-b);
    assert.equal(c+d,4);
    assert.equal(c-d,2*t);
  }
});
