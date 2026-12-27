import assert from "node:assert/strict";
import test from "node:test";
import {amQuotientRuleDeck as deck} from "../src/lib/public-am-quotient-rule-deck";
import {quotientTrial,amQuotientRuleLabs} from "../src/lib/public-am-quotient-rule-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 14.4b · subtraction order, exact values, excluded inputs and cancellation",()=>{
  checkAdditionalHour(deck,"d1-quotient-rule",21,[
    [2,4],-1,1.5,"It has no value or gradient there.",2,-.5,7,4,"Each branch falls.|There is no tangent at 1.",
    [-3,-1.25],1,"The original curve has no point at 1.",[-2.5,.75],[-1,1],[0,2],-2,-.25,4,-2,.25,1,2,
    0,-1,1,1,"Positive x except 1",.5,[1,-1],[-.5,-1]
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(10,"-3","-5/4")&&ok(13,"-5/2","6/8")&&ok(14,"1","-1")&&ok(15,"2","0")&&ok(30,"-1/2","-1"));
  assert(!ok(3,"3/0")&&!ok(17,"-0.2501")&&!ok(15,"2")&&!ok(30,"-1","-0.5"));
  for(const [n,...a] of [[1,-2,4],[2,1],[3,-1.5],[5,-2],[6,.5],[7,-7],[8,-4],[10,-3,-5],
    [11,0],[13,-2.5,1.25],[14,-1,0],[15,0,1],[16,2],[17,-.5],[18,2],[19,2],[20,.5],[21,0],[22,1],
    [23,1],[24,1],[25,2],[26,0],[28,1],[29,1,1],[30,.5,-1]])assert(!ok(n,...a.map(String)));
});

test("The quotient readings satisfy the original product identity and linear fractions keep exact gaps",()=>{
  for(let u=-4;u<=4;u++)for(let v=-4;v<=4;v++)for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++){
    const d=quotientTrial("amQuotientReadings",[v,u,a,b,2]);
    if(!v){assert.equal(d.y,null);assert.equal(d.m,null);assert.equal(d.parts,null);continue;}
    assert(Math.abs(d.m!*v+d.y!*b-a)<1e-10);
    assert(Math.abs(d.parts![0]+d.parts![1]-d.m!)<1e-10);
  }
  for(let a=-3;a<=3;a++)for(let b=-4;b<=4;b++)for(let c=-1;c<=1;c+=2)for(let t=-2;t<=2;t++){
    for(let k=-6;k<=6;k++){
      const d=quotientTrial("amFractionLines",[k,a,b,t,c<0?1:0,2]),x=k/2;
      assert.equal(d.determinant,a*t-b*c);
      assert.equal(!!d.hole,a*t===b*c);
      if(c*x+t===0){assert.equal(d.m,null);assert.equal(d.y,null);continue;}
      assert.equal(d.y,(a*x+b)/(c*x+t));
      assert.equal(d.m,(a*t-b*c)/(c*x+t)**2||0);
      if(d.hole)assert.equal(d.hole[1],a/c);
    }
  }
});

test("Independent quotient functions verify both sides of each boundary and all open circles",()=>{
  const fns={
    amRatioHoles:[(x:number)=>x===1?NaN:x+1,(x:number)=>x===-2?NaN:x-2,(x:number)=>x+1/x,
      (x:number)=>x/(1+x*x),(x:number)=>x===2?NaN:1+2/x,(x:number)=>(x+2)**-2],
    amWaveQuotient:[(x:number)=>Math.abs(x)>=Math.PI/2?NaN:Math.tan(x),(x:number)=>1/Math.tan(x),
      (x:number)=>Math.sin(x)/(2+Math.cos(x)),(x:number)=>x/Math.sin(x),
      (x:number)=>Math.abs(x)>=Math.PI/2?NaN:Math.tan(x)],
    amQuotientMix:[(x:number)=>Math.exp(x)/(x+1),(x:number)=>x*Math.exp(-x),(x:number)=>Math.tanh(x),
      (x:number)=>Math.log(x)/x,(x:number)=>x<=0?NaN:x/Math.log(x),
      (x:number)=>Math.log(1+x)/(1+x),(x:number)=>(x+1)*Math.exp(-2*x)]
  };
  for(const model of Object.keys(fns) as (keyof typeof fns)[]){
    const [,lo,hi]=amQuotientRuleLabs[model].fields[0];
    assert.equal(fns[model].length,amQuotientRuleLabs[model].fields[1][2]);
    fns[model].forEach((f,i)=>{
      for(let k=lo;k<=hi;k++){
        const x=model==="amWaveQuotient"?k*Math.PI/12:k/2,h=1e-6,d=quotientTrial(model,[k,i+1,2]);
        if(d.hole){
          const [t,y]=d.hole;
          assert.equal(d.frame.fn(t),null);
          assert(Math.abs(f(t-h)-y)<2e-6&&Math.abs(f(t+h)-y)<2e-6);
        }
        if(!Number.isFinite(f(x))){assert.equal(d.m,null);assert.equal(d.y,null);continue;}
        assert(Math.abs(d.y!-f(x))<1e-10&&Math.abs(d.y!)<=d.frame.limit);
        assert(Math.abs(d.m!-(f(x+h)-f(x-h))/(2*h))<1e-6);
        assert(Math.abs(d.parts![0]+d.parts![1]-d.m!)<1e-10);
      }
    });
  }
});
