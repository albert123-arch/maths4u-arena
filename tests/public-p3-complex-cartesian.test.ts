import assert from "node:assert/strict";
import test from "node:test";
import {p3ComplexCartesianDeck as deck} from "../src/lib/public-p3-complex-cartesian-deck";
import {cartesianTrial,p3ComplexCartesianLabs,type P3ComplexCartesianModel} from "../src/lib/public-p3-complex-cartesian-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {cartesian,conjugate,product} from "../src/lib/public-p3-complex";

test("9709 P3 9.1 · component order, translations, products and conjugate division",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_cx_cartesian",21,[
    -2,[0,-4],[7,-3],[2,3],"5/2,2",[4,0],[-5,5],[8,-7],[-4,3],[1,-2],
    [-1,2],[11,10],[-21,-20],[6,26],[3,-4],[-2,3],25,[5,-3],[3,-4],-5,
    5,"5/2,-1/2",[0,1],[3,4],[-1,-3],6,"-3/5,-4/5",[2,-4],[10,11],"13/5,-9/5"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"2.5","2")&&ok(22,"2.5","-.5")&&ok(27,"-.6","-.8")&&ok(30,"2.6","-1.8"));
  assert(!ok(1,"-2i")&&!ok(2,"-4","0")&&!ok(3,"-3","-3")&&!ok(4,"3","2")&&!ok(5,"2","2.5"));
  assert(!ok(6,"4","-2")&&!ok(7,"-5","1")&&!ok(8,"4","1")&&!ok(9,"4","-3")&&!ok(10,"2","-4"));
  assert(!ok(11,"1","-2")&&!ok(12,"5","10")&&!ok(13,"29","-20")&&!ok(14,"6","10")&&!ok(15,"-3","4"));
  assert(!ok(16,"2","-3")&&!ok(17,"5")&&!ok(18,"10","-6")&&!ok(19,"9","-4")&&!ok(20,"5"));
  assert(!ok(21,"3")&&!ok(22,"5","-1")&&!ok(23,"1","0")&&!ok(24,"-3","-4")&&!ok(25,"-1","3"));
  assert(!ok(26,"-6")&&!ok(27,"-.6",".8")&&!ok(28,"2","2")&&!ok(29,"-14","11")&&!ok(30,"13","-9"));
});

test("9709 P3 9.1 · Argand coordinates, lengths, products and round trips on every trial",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-9);
  assert.equal(cartesian([0,-1]),"-i");assert.equal(cartesian([-0,0]),"0");
  for(const key of Object.keys(p3ComplexCartesianLabs) as P3ComplexCartesianModel[]){
    for(let n=0;n<=6;n++)for(const i of [0,1])for(const j of [0,1]){
      const seed=[n,i,j,2],t=cartesianTrial(key,seed),{a,b,z,w,answer:[u,v]}=t;
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      assert.equal(t.report,p3ComplexCartesianLabs[key].result(seed));
      assert([...t.z,u,v].every(x=>Math.abs(x)<=5));
      if(t.parts){near(a,u);near(b,v);near(i?v:u,n-3)}
      if(t.move){near(u-a,j?-2:2);near(v-b,j?-1:1)}
      if(t.reflect){
        near(u,a);near(v,-b);assert.deepEqual(conjugate(t.answer),z);
        near(product(z,t.answer)[0],Math.hypot(a,b)**2);
      }
      if(t.multiply||t.divide){
        const sign=t.divide?-1:1,theta=Math.atan2(b,a)+sign*Math.atan2(w[1],w[0]);
        const size=Math.hypot(a,b)*Math.hypot(...w)**sign;
        near(u,size*Math.cos(theta));near(v,size*Math.sin(theta));
        if(t.divide){const [p,q]=product(t.answer,w);near(p,a);near(q,b)}
      }
    }
  }
});
