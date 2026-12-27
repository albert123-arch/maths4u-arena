import assert from "node:assert/strict";
import test from "node:test";
import {amDerivedFunctionDeck as deck} from "../src/lib/public-am-derived-function-deck";
import {chordTrial,polynomial,steps,type Coefficients} from "../src/lib/public-am-derived-function-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 14.1 · distinguish heights, finite differences and limiting gradients",()=>{
  checkAdditionalHour(deck,"d1-gradient",21,[
    [12,2],4.5,[-5,5],-3.75,"The endpoints are at the same height.",
    [3.9,4.1],-6,"The quotient is undefined.",0,"0.05|0.01",
    [3,6],[1,-2],[-2,4],"A horizontal line at height 3","It is decreasing.",[0,2],
    -4,-1,[4,-4],1,2,12,15.25,"Both gradients are 12.",.0625,[-1,1],
    "The tangent is horizontal.|The curve rises through the origin.",[1.5,2],-4,2
  ]);
  const ok=(n:number,...a:string[])=>assess(deck.fullLesson[n-1],a).correct;
  assert(ok(2,"9/2")&&ok(6,"39/10","41/10")&&ok(16,"2","0")&&ok(25,"2/32")&&ok(28,"3/2","2"));
  assert(!ok(1,"12")&&!ok(2,"9/0")&&!ok(6,"4.1","3.9")&&!ok(25,"0.062")&&!ok(26,"1","1"));
  for(const [n,...a] of [[1,2,12],[2,2.25],[3,5,5],[4,3.75],[7,6],[9,1],[11,3,9],[12,1,2],[13,-2,-4],[16,2,2],
    [17,0],[18,1],[19,-4,4],[20,-3],[21,10],[22,6],[23,12],[25,0],[26,-1,-1],[28,2,1.5],[29,-3],[30,3]])assert(!ok(n,...a.map(String)));
});

test("Each non-zero step matches the quotient of actual heights, including steps from the left",()=>{
  for(const c of [0,1])for(let u=-4;u<=4;u++)for(let b=-4;b<=4;b++){
    const p:Coefficients=[c,u,b,3],f=polynomial(p);
    assert.throws(()=>f.chord(2,0),RangeError);
    for(let a=-3;a<=3;a++)for(const gap of steps){
      for(const h of [-gap,gap]){
        const val=(x:number)=>c*x**3+u*x**2+b*x+3;
        assert(Math.abs((val(a+h)-val(a))/h-f.chord(a,h))<1e-9);
      }
      const mean=(f.chord(a,gap)+f.chord(a,-gap))/2;
      assert(Math.abs(mean-f.slope(a)-c*gap**2)<1e-10);
    }
  }
});
test("Both graphs move in register and constants preserve the derivative",()=>{
  const checks=["2x","2x−2","3","−2x","8x−4","3x²","3x²−3"];
  for(let a=-3;a<=3;a++){
    for(const [i,rule] of checks.entries()){
      const d=chordTrial("amSlopeMap",[a,i+1,2]);
      assert.equal(d.rule,rule);
      assert(Math.abs((d.value(a+.0001)-d.value(a-.0001))/.0002-d.gradient)<1e-6);
    }
    for(let k=-4;k<=4;k++){
      const shift=chordTrial("amShiftSlope",[a,2,-3,k,2]);
      assert.equal(shift.gradient,4*a-3);
      assert.equal(shift.value(a),2*a*a-3*a+k);
    }
    for(const [i,h] of steps.entries()){
      const d=chordTrial("amCloseSides",[a,i,2]);
      assert.equal(d.left,2*a-h);assert.equal(d.right,2*a+h);
      for(const side of [0,1]){
        const r=chordTrial("amCubicChord",[a,i,side,-2,2]);
        assert.equal(r.h,side?-h:h);
        assert.equal(r.gradient,3*a*a-2);
      }
    }
  }
  assert.equal(chordTrial("amShiftSlope",[2,0,0,4,2]).rule,"0");
});
