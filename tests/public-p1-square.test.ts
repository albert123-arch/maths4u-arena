import assert from "node:assert/strict";
import test from "node:test";
import {p1SquareDeck as deck} from "../src/lib/public-p1-square-deck";
import {p1SquareLabs,squareData,type P1SquareModel} from "../src/lib/public-p1-square-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

test("9709 P1 1.2 · complete a square, reconstruct the graph and limit the inputs",()=>{
  checkAdvancedHour(deck,"p1","orig_quadratics_completing_square",21,[
    [-4,3],[-2.5,-8.25],[1.5,3.25],"The axis is x = −3.|The graph has a maximum.",[8,5],
    [2,-7],[1.5,17],-6.25,[-3,-2.5],"~7-3(x+1)^2~|~-3[(x+1)^2-1]+4~",[.125,5.875],
    [5,-4],[2,-7],"~-2(x-2)^2+18~",[-1,4],[-3,4],[1,3],4,"~x=1\\pm\\sqrt{5/3}~",[6,9],[4,-1.5],
    [1,9],[-16,5],"Both endpoints give the maximum.|The minimum is −21/4.",[10,18],[-2,1],[16,4],
    [-1.5,11.5],[2,-18],[12,4,1]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"-5/2","-33/4")&&ok(11,"1/8","47/8")&&ok(15,"4","-1")&&ok(17,"3","1"));
  assert(!ok(8,"25/4")&&!ok(8,"-25/0")&&!ok(17,"3")&&!ok(23,"-16","9")&&!ok(30,"12","4","2"));
});

test("All five constructions preserve the expanded polynomial at every stop",()=>{
  for(const model of Object.keys(p1SquareLabs) as P1SquareModel[]){
    const lab=p1SquareLabs[model];
    const [[,lo,hi],[,,cards]]=lab.fields;
    for(let i=1;i<=cards;i++){
      let matches=0;
      for(let t=lo;t<=hi;t++){
        const d=squareData(model,[t,i,2]);
        for(const x of [-7,-1,0,.5,d.h,3,9]){
          assert.equal(d.f(x),d.a*(x-d.h)**2+d.k);
          assert.equal(d.f(x),d.f(2*d.h-x));
        }
        if(d.mirror){
          assert.equal(d.f(d.right)-d.f(d.left),4*d.a*d.centre+2*d.b);
          if(d.f(d.left)===d.f(d.right))matches++;
        }
        if(d.repair&&d.a*d.h**2+d.trial===d.c)matches++;
        if(d.trace)assert(d.f(d.left)-d.k===d.a*t*t/4);
        if(d.cut){
          const det=d.b*d.b-4*d.a*(d.c-t);
          assert.equal(d.roots.length,det<0?0:det===0?1:2);
          for(const x of d.roots)assert(Math.abs(d.f(x)-t)<1e-10);
        }
        if(d.windowed){
          const heights=Array.from({length:25},(_,j)=>d.f(t+j/8));
          assert.equal(d.low,Math.min(...heights));
          assert.equal(d.high,Math.max(...heights));
        }
        assert.equal(d.report,lab.result([t,i,0]));
      }
      if(model==="p1Mirror"||model==="p1Repair")assert.equal(matches,1);
    }
  }
  assert.equal(squareData("p1Repair",deck.fullLesson[7].seed).trial,11/4);
});
