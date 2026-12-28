import assert from "node:assert/strict";
import test from "node:test";
import {p3BracketsDeck as deck} from "../src/lib/public-p3-sign-change-brackets-deck";
import {bracketTrial,p3BracketsLabs,type P3BracketsModel} from "../src/lib/public-p3-sign-change-brackets-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 6.1 · brackets, endpoint roots and uniqueness",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_num_bracketing",21,[
    [-1,4],"5/2,3",[2,3],[-3,-2],"At least one root between 4 and 5",[-1,2],[2,3],[4,-1],[7,8],"7/10,4/5",
    "-387/1000,79/125","3/2,8/5","17/10,7/4","63/20,16/5","87/50,1/50",2,0,"-5/4,7/4",1,[2,3],
    3,"5/4,-5/4",1,4,"The derivative is positive throughout the interval",1,[0,1,3,4],[1,2],"3/2,8/5",1
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"2.5","3")&&ok(11,"-.387",".632")&&ok(13,"1.7","1.75")&&ok(15,"1.74",".02"));
  for(const c of deck.fullLesson)if(c.format==="ordered"){
    assert(!ok(c.n,...c.answer.split(",").reverse()));
    assert(!ok(c.n,c.answer.split(",")[0]));
  }
  assert(!ok(1,"2","3")&&!ok(4,"-2","-1")&&!ok(7,"1","2")&&!ok(10,".6",".7"));
  assert(!ok(11,"-.39",".63")&&!ok(14,"3.1","3.15")&&!ok(15,"1.74",".04"));
  assert(!ok(16,"1")&&!ok(17,"5")&&!ok(19,"3")&&!ok(21,"1")&&!ok(23,"0")&&!ok(24,"1"));
  assert(!ok(26,"2")&&!ok(27,"0","1")&&!ok(29,"1","2")&&!ok(30,"3"));
});

test("9709 P3 6.1 · exact zeros and independent root counts across the rail",()=>{
  const roots:Record<P3BracketsModel,number[][]>={
    p3SquareCrossing:[[Math.sqrt(5)],[Math.sqrt(7)]],p3GraphGap:[[2.44490755],[2.7562153]],
    p3TenthTable:[[1.7392039],[1.5159802]],p3ExactEnd:[[2],[3]],p3OneOrThree:[[.5,2,3.5],[2]]
  };
  for(const key of Object.keys(roots) as P3BracketsModel[]){
    const lab=p3BracketsLabs[key];
    for(let p=0;p<=lab.fields[0][2];p++)for(const i of [0,1])for(const j of [0,1])for(const v of [0,1,2]){
      const seed=[p,i,j,v],t=bracketTrial(key,seed),r=roots[key][i];
      katex.renderToString(t.expr,{strict:"error",throwOnError:true});
      assert.equal(lab.result(seed),t.report);
      assert(t.lo<=t.a&&t.a<t.b&&t.b<=t.hi);
      for(const x of r)assert(Math.abs(t.f(x))<1e-5,key+" "+x);
      assert.equal(t.exact,r.some(x=>x===t.a||x===t.b));
      assert.equal(t.cross,!t.exact&&r.filter(x=>x>t.a&&x<t.b).length%2===1);
      for(const x of [t.a,t.b])assert.equal(t.curve(x)-(t.pair?t.right(x):0),t.f(x));
    }
  }
});
