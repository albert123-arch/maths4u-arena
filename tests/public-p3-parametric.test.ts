import assert from "node:assert/strict";
import test from "node:test";
import {p3ParametricDeck as deck} from "../src/lib/public-p3-parametric-deck";
import {parametricTrial,p3ParametricLabs,type P3ParametricModel} from "../src/lib/public-p3-parametric-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 4.4 · simultaneous positions, coordinate rates and visits to a crossing",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_diff_parametric",21,[
    2,1,[-7,0],-2,1,"1/2",[-1,1],"7,2,3/2","5/3","-1/4",
    2,"-1/4",18,0,2,"x = 3",[-2,2],"-2/3",[2,-4],2,
    [-1,1],[-1,1],90,"-1/2",-1,"1/2","1/3",[2,-5],0,"-11/4"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(6,".5")&&ok(8,"7","2","1.5")&&ok(17,"2","-2")&&ok(21,"1","-1")&&ok(30,"-2.75"));
  assert(!ok(1,"0")&&!ok(2,"3")&&!ok(3,"0","-7")&&!ok(4,"2")&&!ok(5,"0"));
  assert(!ok(6,"2")&&!ok(7,"1","-1")&&!ok(8,"2","7","1.5")&&!ok(9,"3/5")&&!ok(10,".25"));
  assert(!ok(11,"1")&&!ok(12,".25")&&!ok(13,"6")&&!ok(14,"-1")&&!ok(15,".5"));
  assert(!ok(17,"3","-3")&&!ok(18,"-3/2")&&!ok(19,"-4","2")&&!ok(20,"0"));
  assert(!ok(21,"1","1")&&!ok(22,"1","-1")&&!ok(23,"0")&&!ok(24,".5")&&!ok(25,"0"));
  assert(!ok(26,"-2")&&!ok(27,"3")&&!ok(28,"2","1")&&!ok(29,"-1")&&!ok(30,"11/4"));
});

test("9709 P3 4.4 · verify velocity and branch directions for all probe settings",()=>{
  for(const key of Object.keys(p3ParametricLabs) as P3ParametricModel[]){
    const {fields,result}=p3ParametricLabs[key];
    for(let n=fields[0][1];n<=fields[0][2];n++)for(const i of [0,1])for(const j of [0,1]){
      const seed=[n,i,j,2],t=parametricTrial(key,seed);
      assert.equal(result(seed),t.report);
      for(const tex of [t.expression,t.formula])katex.renderToString(tex,{strict:"error",throwOnError:true});
      const h=1e-6,[a,b]=t.param(t.t-h),[c,d]=t.param(t.t+h);
      assert(Math.abs((c-a)/(2*h)-t.dx)<1e-7);
      assert(Math.abs((d-b)/(2*h)-t.dy)<1e-7);
      assert(Math.hypot(t.dx,t.dy)>1e-6);
      if(t.time)assert.equal(t.same,t.x===t.other[0]&&t.y===t.other[1]);
      if(t.slope===null)assert.equal(t.dx,0);
      else assert(Math.abs(t.slope*t.dx-t.dy)<1e-9);
      if(t.normal===null)assert.equal(t.dy,0);
      else assert(Math.abs(t.normal*t.dy+t.dx)<1e-9);
      if(t.repeat&&t.x===0){assert.equal(t.y,0);assert.equal(t.slope,t.m*t.t);}
    }
  }
});
