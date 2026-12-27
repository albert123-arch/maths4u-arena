import assert from "node:assert/strict";
import test from "node:test";
import {amPowerDerivativesDeck as deck} from "../src/lib/public-am-power-derivatives-deck";
import {powerTrial,powerTerm,rationalPower} from "../src/lib/public-am-power-derivatives-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 14.3a · rational powers, domain checks and matching a target slope",()=>{
  checkAdditionalHour(deck,"d1-gradient",21,[
    [20,3],-10,-6,"The exponent must decrease by one.",[-4,6],
    7,[-6,6,-5],0,20,3,[-12,4],-1.5,-.25,"The original function excludes zero.|The gradient at −1 is positive.",[1,-1],
    1,[6,.5],-.125,.25,[12,-1],"The height exists but there is no finite two-sided derivative.","Positive inputs only",
    3,-5,-.75,"Every real value","No real value of a works.",-12,-15,-8
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(12,"-6/4")&&ok(17,"6","1/2")&&ok(18,"-1/8")&&ok(25,"-0.75"));
  assert(!ok(5,"-4")&&!ok(17,"1/2","6")&&!ok(19,"1/0")&&!ok(25,"-0.74"));
  for(const [n,...a] of [[1,20,4],[2,10],[3,0],[5,6,-4],[6,3],[7,-6,6,1],[8,7],[9,28],[10,-3],[11,12,2],
    [12,1.5],[13,-.5],[15,-1,1],[16,18],[17,6,1.5],[18,-.25],[19,-.25],[20,-12,-1],
    [23,6],[24,5],[25,.75],[28,-4],[29,15],[30,8]])assert(!ok(n,...a.map(String)));
});

test("Real roots, excluded inputs, endpoints and ordinary zero gradients stay distinct",()=>{
  assert.equal(rationalPower(-8,1,3),-2);
  assert(Math.abs(rationalPower(-8,4,6)!-4)<1e-9);
  assert.equal(rationalPower(-2,3,2),null);
  assert.equal(rationalPower(0,-1,3),null);
  assert.equal(powerTerm(3,1,2).read(0).note,"Endpoint · no two-sided derivative");
  assert.equal(powerTerm(3,2,3).read(0).note,"No finite gradient");
  assert.equal(powerTerm(3,4,3).read(0).m,0);
  assert.equal(powerTerm(3,2,2).read(0).m,3);
  assert.equal(powerTerm(3,0,1).read(0).m,0);
  assert.throws(()=>rationalPower(3,1,0),RangeError);
  const d=powerTerm(4,3,2);
  assert.equal(d.factor,"6");assert.equal(d.index,"1/2");
  for(const [p,q] of [[1,2],[3,2],[5,2],[-1,2],[1,3],[2,3],[4,3],[-2,3],[-1,3],[5,3],[-1,1],[-3,1],[-4,1]]){
    for(let a=1;a<=6;a++)for(let x=-9;x<=9;x++){
      const {m,y}=powerTerm(a,p,q).read(x);
      const allowed=!(x<0&&q===2||x===0&&p<0);
      assert.equal(y!==null,allowed);
      assert.equal(m!==null,allowed&&(x!==0||q===3&&p>q));
      if(m===null||!x)continue;
      const f=(t:number)=>a*(q===1?t:q===2?Math.sqrt(t):Math.cbrt(t))**p;
      const estimate=(f(x+.00001)-f(x-.00001))/.00002;
      assert(Math.abs(m-estimate)<1e-6,p+"/"+q+" at "+x);
    }
  }
});

test("Polynomial contributions sum to the exact gradient and the target handles a zero multiplier",()=>{
  for(let x=-3;x<=3;x++)for(let n=1;n<=4;n++)for(let a=-6;a<=6;a++){
    const match=powerTrial("amMatchSlope",[x,a,n,6,2]);
    assert(match.kind==="match"&&match.m===a*n*x**(n-1));
    assert.equal(match.report.endsWith("No solution"),x===0&&n>1);
    assert.equal(match.report.endsWith("Matched"),match.m===6);
    const sum=powerTrial("amCollectSlopes",[x,n-1,-2,a,6,2]);
    const f=(t:number)=>(n-1)*t*t*t-2*t*t+a*t+6;
    assert(sum.kind==="sum");
    assert.equal(sum.m,(f(x-2)-8*f(x-1)+8*f(x+1)-f(x+2))/12);
  }
  assert.match(powerTrial("amMatchSlope",[0,-1,3,0,2]).report,/Every coefficient/);
  assert.match(powerTrial("amMatchSlope",[-2,-1,3,-9,2]).report,/−3\/4$/);
});
