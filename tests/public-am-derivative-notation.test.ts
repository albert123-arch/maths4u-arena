import assert from "node:assert/strict";
import test from "node:test";
import {amDerivativeNotationDeck as deck} from "../src/lib/public-am-derivative-notation-deck";
import {derivativeTerms,notationTrial} from "../src/lib/public-am-derivative-notation-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 14.2 · read signed changes, instantaneous rates and second derivatives in order",()=>{
  checkAdditionalHour(deck,"d1-second-derivatives",21,[
    [1.5,3.75],[1,-3],6,"Horizontal −0.25, vertical −0.75",[3,-3],
    4,3.31,3,"Steps can approach from either side.|Each quotient uses a non-zero step.","Every non-zero step",
    -3,[3,2],9,"Differentiate the rule, then substitute 2.",-2,
    4,[4,-4],0,12,-6,2,
    [-2,16],"No, a real square is non-negative.",[6,9],[-2,0,6],"Every chord has gradient zero.|The second derivative is zero.",.05,
    [-.4375,1.75],24,2
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(1,"3/2","15/4")&&ok(7,"3.31")&&ok(27,"1/20")&&ok(28,"-7/16","1.75"));
  assert(!ok(1,"3/2")&&!ok(7,"331/0")&&!ok(25,"-2","6")&&!ok(28,"7/16","-1.75"));
  for(const [n,...a] of [[1,1.5,-2.25],[2,-1,3],[3,5],[5,-3,3],[6,3.99],[7,3],[8,3.31],[11,-2],
    [12,2,3],[13,-2],[15,2],[16,11],[17,4,4],[18,3],[19,12.3],[20,0],[21,1],[22,16,-2],[24,9,6],
    [25,0,-2,6],[27,7.05],[28,1.75,-.4375],[29,18],[30,4]])assert(!ok(n,...a.map(String)));
});

test("For all nine curves the change triangle and the first derivative graph give the two different orders",()=>{
  for(let i=1;i<=9;i++)for(let x=-3;x<=3;x++)for(let k=1;k<=12;k++){
    for(const m of ["amDeltaTriangle","amSlopeOfSlope"] as const){
      const d=notationTrial(m,[x,i,k,2]);
      assert(d.kind==="changes"&&d.h!==0);
      const f=d.onGradient?d.g:d.f;
      assert(Math.abs((f(x+d.h)-f(x))/d.h-d.ratio)<1e-8);
      assert(Math.abs(d.rise-d.h*d.ratio)<1e-9);
      const tiny=.0001;
      assert(Math.abs((f(x+tiny)-f(x-tiny))/(2*tiny)-d.instant)<1e-6);
      const r=notationTrial(m,[x,i,13-k,2]);
      assert(r.kind==="changes"&&r.h===-d.h);
    }
  }
});

test("The table uses both signs and the notation switch preserves every graph value",()=>{
  for(let i=1;i<=9;i++)for(let x=-3;x<=3;x++){
    for(let k=0;k<=5;k++){
      const d=notationTrial("amLimitReadings",[x,i,k,2]);
      assert(d.kind==="limit");
      d.rows.forEach(({left,right,gap},index)=>{
        assert.equal(gap,d.h/(2**index));
        assert(Math.abs((d.f(x)-d.f(x-gap))/gap-left)<1e-8);
        assert(Math.abs((d.f(x+gap)-d.f(x))/gap-right)<1e-8);
      });
    }
    const s=notationTrial("amSquareTrap",[x,i,2]);
    assert(s.kind==="square"&&s.square(x)===s.g(x)**2);
    for(const [k,fn] of [s.f,s.g,s.j].entries()){
      const p=notationTrial("amPrimeDial",[x,i,k,0,2]),q=notationTrial("amPrimeDial",[x,i,k,1,2]);
      assert(p.kind==="dial"&&q.kind==="dial");
      assert.equal(p.fn.value(x),fn(x));assert.equal(q.fn.value(x),fn(x));
      assert.equal(p.name,["f","f′","f″"][k]);assert.equal(q.name,["y","dy/dx","d²y/dx²"][k]);
    }
  }
  assert.deepEqual(derivativeTerms([1,-1,3,2]),[0,3,-2,3]);
});
