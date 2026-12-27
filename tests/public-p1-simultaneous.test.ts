import assert from "node:assert/strict";
import test from "node:test";
import {p1SimultaneousDeck as deck} from "../src/lib/public-p1-simultaneous-deck";
import {p1SimultaneousLabs,pairTrial,type P1SimultaneousModel} from "../src/lib/public-p1-simultaneous-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P1 1.5 · keep solution pairs intact when eliminating either variable",()=>{
  checkAdvancedHour(deck,"p1","orig_quadratics_simultaneous",21,[
    [-2,0,3,5],"~(1,-1)~|~(3,1)~",[-2,1],[1,-3,4],"~(2-\\sqrt3,5-2\\sqrt3)~|~(2+\\sqrt3,5+2\\sqrt3)~",
    [-1,2],[6,-4,1,1],"~(-2,0)~|~(0,2)~",12,[3.5,1.5],
    [-4,-2,2,4],"~(2,3)~|~(3,2)~",[-6,2],"The points are opposite about the origin.|The squared distance between the points is 40.",[3,3],0,
    [2,3,3,2],[-2,2],[-3,2],[-2,-1,4,5],[3,1],[-3,2],
    [-1,2,3],[-4,4],"~k<-4~ or ~k>4~",[-2,1],[2,0],[5,-1,1,3],[2,2],[4,-3,1]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(6,"2","-1")&&ok(10,"7/2","3/2")&&ok(13,"2","-6")&&ok(24,"4","-4"));
  assert(!ok(1,"-2","5","3","0")&&!ok(7,"-4","6","1","1")&&!ok(10,"7/0","3/2"));
  assert(!ok(21,"-1","5")&&!ok(29,"-6","10")&&!ok(30,"4","-1","3"));
});

test("Every original system, reduced quadratic and labelled point agree on both plots",()=>{
  const tex=(s:string)=>katex.renderToString(s,{strict:"error",throwOnError:true});
  const close=(u:number,v:number)=>assert(Math.abs(u-v)<1e-8);
  for(const model of Object.keys(p1SimultaneousLabs) as P1SimultaneousModel[]){
    const lab=p1SimultaneousLabs[model];
    for(let card=1;card<=lab.fields[1][2];card++)for(let k=-6;k<=6;k++){
      const d=pairTrial(model,[k,card,0,0]);
      assert(d.A!==0);
      tex(d.curveText);tex(d.lineText);tex(d.reduced);
      for(const z of [-5,-2.25,0,3,5.5])close(d.gap(z),d.A*z*z+d.B*z+d.C);
      const vertex=-d.B/(2*d.A),height=d.gap(vertex);
      assert.equal(d.points.length,Math.abs(height)<1e-9?1:height*d.A<0?2:0);
      assert.deepEqual(d.points,pairTrial(model,[k,card,1,2]).points);
      for(const p of d.points){
        close(d.conic(p.x,p.y),0);
        close(p.w,d.m*p.z+k);
        close(p.z,d.side?p.y:p.x);
        close(p.w,d.side?p.x:p.y);
        tex(p.tex);
      }
      if(d.points.length===2){
        const [p,q]=d.points;
        assert(p.z<q.z);
        close(p.z+q.z,-d.B/d.A);
        close(p.z*q.z,d.C/d.A);
      }
      assert.equal(lab.result([k,card,1,2]),d.report);
    }
  }
});

test("A line through a circle keeps opposite surds together and product curves keep both branches",()=>{
  const read=(d:ReturnType<typeof pairTrial>)=>d.points.map(p=>p.tex);
  assert.deepEqual(read(pairTrial("p1RoundPairs",[0,4,0,2])),["(-\\sqrt{2},\\ -2\\sqrt{2})","(\\sqrt{2},\\ 2\\sqrt{2})"]);
  assert.deepEqual(read(pairTrial("p1ProductPairs",[4,7,1,2])),["(-6,\\ 10)","(2,\\ 2)"]);
  assert.deepEqual(read(pairTrial("p1SidePairs",[4,6,1,2])),["(5,\\ -1)","(1,\\ 3)"]);
});
