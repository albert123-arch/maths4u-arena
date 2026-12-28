import assert from "node:assert/strict";
import test from "node:test";
import {p3ComponentsDeck as deck} from "../src/lib/public-p3-vector-components-deck";
import {componentTrial,p3ComponentsLabs,type P3ComponentsModel} from "../src/lib/public-p3-vector-components-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {from,length3,plus,times} from "../src/lib/public-p3-space";

test("9709 P3 7.1 · positions, directed routes, lengths and midpoints",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_vec_components",21,[
    [3,2,4],[5,0,-3],[3,-2,4],[6,-15],6,[3,2,-2],[-3,-2,2],[1,-2],[7,-2,-1],"The displacement from A to B",
    [3,3,3],[-3,-3,1],[-1,5,2],[2,3],[1,-2,-6],3,[-6,6],"2/3,-1/3,2/3","-2/7,-3/7,6/7",[5,-2,3],
    [1,2,2],[3,1,2],"5/2,-1/2,3/2",[-2,-8,5],[2,-3,1],[0,5],3,[-4,4,3],"-4/9,4/9,7/9",-5
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(18,"4/6","-2/6","4/6")&&ok(19,"-4/14","-6/14","12/14")&&ok(23,"2.5","-.5","1.5"));
  assert(!ok(1,"3","4","2")&&!ok(2,"5","-3")&&!ok(3,"-3","2","4")&&!ok(4,"-6","15")&&!ok(5,"3"));
  assert(!ok(6,"-3","-2","2")&&!ok(7,"3","2","-2")&&!ok(8,"-7","12")&&!ok(9,"3","6","1"));
  assert(!ok(11,"-3","3","1")&&!ok(12,"3","-3","3")&&!ok(13,"3","3","8")&&!ok(14,"3","5"));
  assert(!ok(15,"1","-2","6")&&!ok(16,"9")&&!ok(17,"6")&&!ok(18,"2","-1","2")&&!ok(19,"2/7","3/7","-6/7"));
  assert(!ok(20,"4","-2","4")&&!ok(21,"2","4","4")&&!ok(22,"6","2","4")&&!ok(23,".5","-1.5","3.5"));
  assert(!ok(24,"-3","-5","3")&&!ok(25,"4","-6","2")&&!ok(26,"4","4")&&!ok(27,"6"));
  assert(!ok(28,"4","-4","-3")&&!ok(29,"-4","4","7")&&!ok(30,"5"));
});

test("9709 P3 7.1 · spatial relationships survive each rotation, reversal and translation",()=>{
  for(const key of Object.keys(p3ComponentsLabs) as P3ComponentsModel[]){
    for(let turn=0;turn<=12;turn++)for(const i of [0,1])for(const j of [0,1]){
      const seed=[turn,i,j,2],t=componentTrial(key,seed),p=Object.fromEntries(t.scene.points);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      assert.equal(t.report,p3ComponentsLabs[key].result(seed));
      assert.deepEqual(t.answer,componentTrial(key,[0,i,j,0]).answer);
      if(key==="p3BasisSteps")assert.deepEqual(t.answer,[3,i?-2:2,j?-4:4]);
      if(key==="p3PositionDifference")assert.deepEqual(t.answer,times(j?-1:1,[3,2,-2]));
      if(key==="p3SideSum"){
        assert.deepEqual(from(p.A,p.B),p.C);
        assert.deepEqual(t.answer,j?from(p.A,p.C):plus(p.A,p.C));
      }
      if(key==="p3DirectionLength"){
        assert(Math.abs(length3(p.U)-1)<1e-10);
        assert(length3(from(times(j?-1:1,p.D),times(i?7:3,p.U)))<1e-10);
      }
      if(key==="p3HalfSegment")assert.deepEqual(from(p.A,p.M),from(p.M,p.B));
    }
  }
});
