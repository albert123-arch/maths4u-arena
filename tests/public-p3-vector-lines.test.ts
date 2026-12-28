import assert from "node:assert/strict";
import test from "node:test";
import {p3VectorLinesDeck as deck} from "../src/lib/public-p3-vector-lines-deck";
import {lineTrial,p3VectorLinesLabs,type P3VectorLinesModel} from "../src/lib/public-p3-vector-lines-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {from,times,walk} from "../src/lib/public-p3-space";

test("9709 P3 7.2 · position columns, direction, membership and bounds",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_vec_line_equations",21,[
    [1,-2,3],[2,1,-2],[-1,-3,1],"2,-3/2,4","9/2",[4,-2,2],[-4,2,-2],"1/2",[-3,3],[2,-2,1],
    "3/2","The y-coordinate",0,[2,1],4,[2,2,0],[-2,-4,4],-2,"1/2","They share a point",
    [0,1],[5,5,3],2,"Beyond A, away from B",[-1,3],"All t at most 2","21/2",[-2,1,3],10,"1/4,1/2"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"2","-1.5","4")&&ok(5,"4.5")&&ok(11,"1.5")&&ok(27,"10.5")&&ok(30,".25",".5"));
  assert(!ok(1,"2","1","2")&&!ok(2,"1","-2","3")&&!ok(3,"3","-1","5")&&!ok(4,"2","-1","4")&&!ok(5,"1.5"));
  assert(!ok(6,"-4","2","-2")&&!ok(7,"4","-2","2")&&!ok(8,"1")&&!ok(9,"3","-3")&&!ok(10,"6","-6","3"));
  assert(!ok(11,"3")&&!ok(13,"-1")&&!ok(14,"2","2")&&!ok(15,"8")&&!ok(16,"1","2","-2"));
  assert(!ok(17,"-1","-2","2")&&!ok(18,"-3")&&!ok(19,"-1/2")&&!ok(21,"-1","1")&&!ok(22,"4","3","2"));
  assert(!ok(23,"1")&&!ok(25,"1","9")&&!ok(27,"3.5")&&!ok(28,"-4","2","6")&&!ok(29,"3")&&!ok(30,".5",".25"));
});

test("9709 P3 7.2 · the same input gives all coordinates on every rotated line",()=>{
  for(const key of Object.keys(p3VectorLinesLabs) as P3VectorLinesModel[]){
    for(let k=0;k<=12;k++)for(const i of [0,1])for(let j=0;j<=6;j++){
      const seed=[k,i,j,2],t=lineTrial(key,seed);
      assert.equal(p3VectorLinesLabs[key].result(seed),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      assert.deepEqual(walk(t.a,t.d,t.original),t.p);
      assert.deepEqual(from(t.base,t.p).map(v=>v||0),times(t.t,t.direction).map(v=>v||0));
      assert.deepEqual(t.p,lineTrial(key,[0,i,j,0]).p);
      const on=key!=="p3Membership"||i===0;
      assert.equal(t.p.every((x,n)=>x===t.q[n]),on);
      if(!on)assert.equal(t.q[1],t.a[1]+2);
      if(key==="p3LimitSegment")assert.equal(t.within,t.t>=0&&t.t<=1+i);
      if(key==="p3JoinPoints"&&j===3)assert.deepEqual(t.p,[1,0,3]);
    }
  }
});
