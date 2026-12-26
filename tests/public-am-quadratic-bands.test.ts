import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amQuadraticBandsDeck as deck} from "../src/lib/public-am-quadratic-bands-deck";
import {quadraticBand,type AmQuadraticBandsModel} from "../src/lib/public-am-quadratic-bands-tools";
import {amQuadraticModulusDeck as equations} from "../src/lib/public-am-quadratic-modulus-deck";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const task=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return quadraticBand(q.model as AmQuadraticBandsModel,q.seed);
};

test("0606 4.2b · full hour, exact endpoints, selection checks and shared reading",()=>{
  checkAdditionalHour(deck,"equations-inequalities-graphs-quadratic-modulus",21,[
    [-4,-2,2,4],"~-3\\le x\\le-1~|~1\\le x\\le3~","-4|0|4",[1,2],0,[0,2,4,6],"-3/2,-1/2,1/2,3/2",
    "~-2-\\sqrt7\\le x\\le-2-\\sqrt3~|~-2+\\sqrt3\\le x\\le-2+\\sqrt7~",[0,4],4,[-1,1],"~x<-2~|~0<x<2~|~x>4~",
    "~x<-1-\\sqrt7~ or ~x>-1+\\sqrt7~","-5/3,-1,1/3,1","~x<-1-\\sqrt3~|~x>-1+\\sqrt3~",[-4,4],
    "All real x except 2",-1,[-1,2],"~0<d<9~","Every real x",[-3,3],7,2,[2,6],4,-5,[-2,0,4,6],
    "~x<-2\\sqrt2~ or ~x>2\\sqrt2~",[0,1,3,4]
  ]);
  assert.equal(deck.reader,equations.reader);
  assert.notEqual(deck.path,equations.path);
  assert.notEqual(deck.id,equations.id);
  const correct=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(correct(7,"-6/4","-1/2","0.5","1.5"));
  assert(!correct(14,"-1.67","-1","0.33","1"));
  assert(!correct(20,"~0<d\\le9~"));
  assert(!correct(29,"~x\\le-2\\sqrt2~ or ~x\\ge2\\sqrt2~"));
  assert(!correct(30,"0","1","2","4"));
});

test("0606 4.2b · exact closed and open intervals including zero and tangent levels",()=>{
  assert.equal(task(1).answer,"-4 ≤ x ≤ -2 or 2 ≤ x ≤ 4");
  assert.equal(task(3).answer,"x < -3 or -1 < x < 1 or x > 3");
  assert.equal(task(5).answer,"No real x");
  assert.equal(task(7).answer,"-3/2 ≤ x ≤ -1/2 or 1/2 ≤ x ≤ 3/2");
  assert.equal(task(8).answer,"-2-√7 ≤ x ≤ -2-√3 or -2+√3 ≤ x ≤ -2+√7");
  assert.equal(task(9).answer,"0 ≤ x ≤ 4");
  assert.equal(task(10).spans.reduce((len,s)=>len+s.hi!.x-s.lo!.x,0),4);
  assert.equal(task(12).answer,"x < -2 or 0 < x < 2 or x > 4");
  assert.equal(task(14).answer,"x < -5/3 or -1 < x < 1/3 or x > 1");
  assert.equal(task(16).answer,"-4 ≤ x ≤ 4");
  assert.equal(task(17).answer,"x < 2 or x > 2");
  assert.equal(task(18).answer,"x = -1");
  assert.equal(task(19).answer,"x = -1 or x = 2");
  assert.equal(task(21).answer,"All real x");
  assert.equal(task(24).spans.reduce((len,s)=>len+Math.min(6,s.hi!.x)-Math.max(0,s.lo!.x),0),2);
  assert.equal(task(29).answer,"x < -2√2 or x > 2√2");
  const radical=quadraticBand("amQuadGaps",[3,0,3,-3,2,0,2]);
  assert.equal(radical.answer,"(-3-√69)/6 ≤ x ≤ (-3-√21)/6 or (-3+√21)/6 ≤ x ≤ (-3+√69)/6");
});

test("0606 4.2b · exact polynomial comparisons on a grid and tests inside every gap",()=>{
  const seen=new Set<string>();
  for(const a of [-4,-2,-1,1,3,4])for(const b of [-10,-3,0,1,5,10])for(const c of [-16,-1,0,1,16]){
    for(const d of [-4,0,1,3,8,16])for(const strict of [0,1]){
      const result=quadraticBand("amQuadGaps",[Math.abs(a),Number(a<0),b,c,d,strict,2]);
      const accepts=(x:number)=>result.spans.some(({lo,hi})=>
        (!lo||(strict?x>lo.x:x>=lo.x))&&(!hi||(strict?x<hi.x:x<=hi.x)));
      for(const label of result.labels)if(!seen.has(label)){
        katex.renderToString(label,{throwOnError:true,strict:"error"});
        seen.add(label);
      }
      for(const gap of result.gaps){
        assert(!gap.lo||gap.lo.x<gap.x);
        assert(!gap.hi||gap.x<gap.hi.x);
        assert.equal(accepts(gap.x),gap.allowed);
      }
      for(const pt of result.curve.points){
        assert.equal(accepts(pt.x),!strict);
        assert.equal(result.test(pt.x),!strict);
        assert(Math.abs(Math.abs(a*pt.x**2+b*pt.x+c)-d)<1e-8);
      }
      for(let n=-72;n<=72;n++){
        const scaled=Math.abs(a*n*n+6*b*n+36*c),expected=strict?scaled>36*d:scaled<=36*d;
        assert.equal(accepts(n/6),expected);
        assert.equal(result.test(n/6),expected);
      }
    }
  }
});

test("0606 4.2b · changing the level joins intervals and preserves isolated equality points",()=>{
  for(let d=-4;d<=16;d++){
    const {spans}=quadraticBand("amQuadTouch",[1,0,-1,-9,d,0,0,2]);
    assert.equal(spans.length,d<0?0:d<9?2:1);
    assert.equal(spans.length===2&&spans.every(s=>s.lo!.x<s.hi!.x),d>0&&d<9);
    const strict=quadraticBand("amQuadTouch",[1,0,-1,-9,d,1,0,2]);
    assert.equal(strict.spans.length,d<0?1:d<9?3:2);
  }
  const closed=quadraticBand("amQuadTouch",[1,0,0,0,0,0,0,2]);
  assert.equal(closed.answer,"x = 0");
});

test("0606 4.2b · integer sampling ranges, negative times and minimum tolerance",()=>{
  assert.deepEqual(task(22).accepted,[-3,3]);
  assert.deepEqual(task(23).accepted,[-5,-4,-1,0,1,4,5]);
  assert.deepEqual(task(25).accepted,[2,6]);
  assert.deepEqual(task(27).accepted,[-3,-2,-1,0,1]);
  assert.deepEqual(task(30).accepted,[0,1,3,4]);
  for(const d of [0,1,2,3,4,5])for(const fromZero of [0,1]){
    const {integers,accepted}=quadraticBand("amQuadSamples",[1,0,0,-4,d,0,5,fromZero,2]);
    assert.equal(integers.length,fromZero?6:11);
    assert.deepEqual(accepted,integers.filter(x=>Math.abs(x*x-4)<=d));
    if(!fromZero)assert.equal(accepted.length>=5,d>=4);
  }
});
