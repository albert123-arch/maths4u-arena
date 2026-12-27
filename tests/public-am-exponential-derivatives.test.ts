import assert from "node:assert/strict";
import test from "node:test";
import {amExponentialDerivativesDeck as deck} from "../src/lib/public-am-exponential-derivatives-deck";
import {expRateTrial,curvedExponents} from "../src/lib/public-am-exponential-derivatives-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 14.3d · height, signed coefficients, linear and curved exponents and mixed rates",()=>{
  checkAdditionalHour(deck,"d2-exponential",21,[
    [1,1],2,.5,"Left below 1 and right above 1","The gradient is positive.|The gradient equals the height.",
    [2,-3],4,-2,[3,-4],"It stays the same.",
    3,[4,-8],6,2,-3,[3,-2],-18,-2,0,"At negative inputs only",[-1,1],4,1,
    1,0,[-2,3],"−ln 2",6,-1,[4,5]
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(3,"2/4")&&ok(12,"8/2","-8")&&ok(30,"4","5"));
  for(const [n,...a] of [[1,0,1],[2,.5],[3,2],[6,2,2],[7,1],[8,2],[9,-4,3],[11,1],[12,4,8],
    [13,-6],[14,0],[15,3],[16,3,-6],[17,-6],[18,0],[19,1],[21,1,1],[22,2],[23,0],[24,4],
    [25,3],[26,2,-1],[28,-6],[29,1],[30,4,8]])assert(!ok(n,...a.map(String)));
  assert(!ok(3,"1/0")&&!ok(3,"0.5001")&&!ok(30,"4"));
});

test("The two chord gradients bracket the natural rate and a vertical shift keeps the tangent direction",()=>{
  for(let k=-8;k<=8;k++){
    const x=k*Math.LN2/8;
    let error=1;
    for(let i=0;i<=4;i++){
      const l=expRateTrial("amNaturalSlope",[k,i,1,2]),r=expRateTrial("amNaturalSlope",[k,i,0,2]);
      assert(l.estimate<Math.exp(x)&&Math.exp(x)<r.estimate);
      assert.equal(l.y,l.m);assert.equal(r.m,Math.exp(x));
      assert(r.estimate-l.estimate<error);error=r.estimate-l.estimate;
      assert(Math.abs((Math.exp(x+r.step)-Math.exp(x))/r.step-r.estimate)<1e-12);
    }
    assert(error<.00201);
    for(let a=-4;a<=4;a++)for(let c=-5;c<=5;c++){
      const s=expRateTrial("amLiftExp",[k,a,c,1]),t=expRateTrial("amLiftExp",[k,a,0,2]);
      assert.equal(s.m,t.m);assert.equal(s.top,t.top);assert.equal(s.lower,t.lower);
      assert.equal(s.y,t.y+c);assert.equal(s.m,a*Math.exp(x));
      const b=expRateTrial("amBalanceExp",[k,a,c,1]);
      assert.equal(b.y,a*Math.exp(x)+c*x);assert.equal(b.m,s.m+c);
    }
  }
});

test("Every exponent preset agrees with the expected curve and a numerical slope including zero inner rates",()=>{
  const fn=[(x:number)=>Math.exp(x*x-1),(x:number)=>Math.exp(1-x*x),(x:number)=>3*Math.exp(-x*x),
    (x:number)=>Math.exp(x*x-x),(x:number)=>2*Math.exp(x**3-x),(x:number)=>Math.exp(Math.sin(x)),
    (x:number)=>Math.exp(x*x+x)];
  assert.equal(curvedExponents.length,fn.length);
  const verify=(d:ReturnType<typeof expRateTrial>,f:(t:number)=>number)=>{
    const t=d.x,e=1e-6;
    assert(Math.abs(d.y-f(t))<1e-10&&Math.abs(d.m-(f(t+e)-f(t-e))/(2*e))<1e-7);
    assert(Math.abs(d.y)<=d.top&&Math.abs(d.m)<=d.lower);
  };
  for(let k=-8;k<=8;k++){
    fn.forEach((f,i)=>verify(expRateTrial("amBentExp",[k,i+1,1]),f));
    for(let a=-4;a<=4;a++)for(let b=-3;b<=3;b++)for(let h=-1;h<=1;h++){
      const d=expRateTrial("amLinearExp",[k,a,b,h,1]);
      verify(d,t=>a*Math.exp(b*t-b*h));
      if(k===0){assert.equal(d.y,a);assert.equal(d.m||0,a*b||0);}
      if(a===0||b===0)assert.equal(d.tex,"0");
    }
  }
});
