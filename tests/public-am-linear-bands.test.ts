import assert from "node:assert/strict";
import test from "node:test";
import {amLinearBandsDeck as deck} from "../src/lib/public-am-linear-bands-deck";
import {linearBand,type AmLinearBandsModel} from "../src/lib/public-am-linear-bands-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

function task(n:number){
  const q=deck.fullLesson[n-1];
  return linearBand(q.model as AmLinearBandsModel,q.seed);
}

test("0606 4.2a · compare heights, signed comparisons, exact endpoints and sample ranges",()=>{
  checkAdditionalHour(deck,"equations-inequalities-graphs-linear-modulus-inequalities",21,[
    [-1,5],"~x<-1~ or ~x>5~","-3|-1|2","All real x except ~2/3~",-4,"-4/3,2",
    "~x<-9/2~ or ~x>-1/2~","5/3,3","-1/4,5/4",3,6,[-5,3,4,5],-2,[1,4],2,"2/3,4",
    "~x\\ge3/2~","No real x","~x\\le-3~",1,7,"-4/3,6","~x\\le-5~ or ~x\\ge1~",
    [1,9],"~x\\le-2~","Every real x",[-2,-1,0],"~x<1~ or ~x>7~","-3,1/2",[0,6,7,8]
  ]);
  const correct=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(correct(9,"-2/8","10/8"));
  assert(!correct(16,"0.667","4"));
  assert(!correct(17,"~x\\ge1~"));
  assert(!correct(23,"~x<-5~ or ~x>1~"));
  assert(correct(30,"8","7","6","0"));
  assert(!correct(30,"8","7","6","1"));
});

test("0606 4.2a · interval labels match crossings, singleton sets and equal arms",()=>{
  assert.equal(task(1).solution,"-1 ≤ x ≤ 5");
  assert.equal(task(2).solution,"x < -1 or x > 5");
  assert.equal(task(4).solution,"x < 2/3 or x > 2/3");
  assert.equal(task(5).solution,"x = -4");
  assert.equal(task(6).solution,"-4/3 ≤ x ≤ 2");
  assert.equal(task(7).solution,"x < -9/2 or x > -1/2");
  assert.equal(task(8).solution,"5/3 ≤ x ≤ 3");
  assert.equal(task(9).solution,"x < -1/4 or x > 5/4");
  assert.equal(linearBand("amBandDistance",[3,2,-5,12,0,2.5,2]).solution,"1/2 ≤ x ≤ 9/2");
  assert.equal(task(16).solution,"2/3 ≤ x ≤ 4");
  assert.equal(task(17).solution,"x ≥ 3/2");
  assert.equal(task(18).solution,"No real x");
  assert.equal(task(19).solution,"x ≤ -3");
  assert.equal(task(20).solution,"x = 1");
  assert.equal(task(21).solution,"-4 ≤ x ≤ 2");
  assert.equal(task(22).solution,"-4/3 ≤ x ≤ 6");
  assert.equal(task(23).solution,"x ≤ -5 or x ≥ 1");
  assert.equal(task(24).solution,"1 ≤ x ≤ 9");
  assert.equal(task(25).solution,"x ≤ -2");
  assert.equal(task(26).solution,"All real x");
  assert.equal(task(27).solution,"-2 ≤ x ≤ 2/5");
  assert.equal(task(28).solution,"x < 1 or x > 7");
  assert.equal(task(29).solution,"-3 ≤ x ≤ 1/2");
  assert.equal(task(30).solution,"x ≤ 2/5 or x ≥ 6");
});

test("0606 4.2a · integer counters include the sample limits and respect strict comparisons",()=>{
  assert.deepEqual(task(11).kept,[-2,-1,0,1,2,3]);
  assert.deepEqual(task(12).kept,[-5,3,4,5]);
  assert.deepEqual(task(13).kept,[-2,-1,0,1]);
  assert.deepEqual(task(14).kept,[1,2,3,4]);
  assert.deepEqual(task(15).kept,[-3,-2]);
  for(const k of [1,2,3,4])for(let a=-4;a<=4;a++)for(let b=-8;b<=8;b+=2){
    for(const h of [0,1,6,15])for(const strict of [0,1]){
      const {integers,kept}=linearBand("amBandIntegers",[k,a,b,h,strict,8,2]);
      assert.equal(integers.length,17);
      assert.deepEqual(kept,integers.filter(x=>strict?k*Math.abs(a*x+b)>h:k*Math.abs(a*x+b)<=h));
    }
  }
});

test("0606 4.2a · compare continuous intervals with integer arithmetic on a rational grid",()=>{
  const options=[-2,-1,0,1,2];
  for(const a of options)for(const b of options)for(const c of options)for(const d of options){
    for(const k of [0,1,2,4])for(const mode of [0,1]){
      const data=k?linearBand("amBandPair",[k,a,b,c,d,mode,0,2]):linearBand("amBandLine",[a,b,c,d,mode,0,2]);
      const allowed=(x:number)=>data.intervals.some(({lo,hi})=>
        (!lo||(mode?x>lo.x:x>=lo.x))&&(!hi||(mode?x<hi.x:x<=hi.x)));
      for(const edge of data.boundaries){
        assert.equal(allowed(edge.x),!mode);
        assert.equal(data.test(edge.x),!mode);
        assert(Math.abs(data.left(edge.x)-data.right(edge.x))<1e-9);
      }
      for(let i=-72;i<=72;i++){
        const l=(k||1)*Math.abs(a*i+6*b),r=k?Math.abs(c*i+6*d):c*i+6*d;
        const expected=mode?l>r:l<=r;
        assert.equal(allowed(i/6),expected);
        assert.equal(data.test(i/6),expected);
      }
    }
  }
});

test("0606 4.2a · changing the comparison takes the complement even for shared branches",()=>{
  for(const n of [1,4,5,16,17,18,19,20,23,26]){
    const q=deck.fullLesson[n-1],seed=q.seed.slice();
    seed[seed.length-3]=1-seed[seed.length-3];
    const before=task(n),after=linearBand(q.model as AmLinearBandsModel,seed);
    for(const x of [-20,-1,0,1,20,...before.boundaries.map(p=>p.x)]){
      assert.equal(before.test(x),!after.test(x));
    }
  }
});
