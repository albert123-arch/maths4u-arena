import assert from "node:assert/strict";
import test from "node:test";
import {amLogDerivativesDeck as deck} from "../src/lib/public-am-log-derivatives-deck";
import {activities} from "../src/lib/public-activities";
import {amLogarithmLabs} from "../src/lib/public-am-logarithms-tools";
import {logRateTrial,logArguments,amLogDerivativesLabs} from "../src/lib/public-am-log-derivatives-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 14.3e · positive arguments, reciprocal slopes, chain rule, sums and exact coefficients",()=>{
  assert.equal(activities.amLogDomain,amLogarithmLabs.amLogDomain);
  assert.equal(activities.amLogRateIntervals,amLogDerivativesLabs.amLogRateIntervals);
  checkAdditionalHour(deck,"d2-logarithmic",21,[
    [0,1],2,.25,"One half|Two","The chord to 0.9",1.5,.5,-8,"Only the height",-3,
    1,2,-1,"The argument is negative there.","x < 2",3,3,"-4/5",-1,"-2/3","−3|Two",[-2,2],.5,
    4,2,[4,-1],-1,-2,-1,[2,1]
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(18,"-8/10")&&ok(20,"-6/9")&&ok(30,"2","1"));
  assert(!ok(18,"-4/0")&&!ok(20,"-0.66667")&&!ok(30,"2"));
  for(const [n,...a] of [[1,1,0],[2,.5],[3,4],[6,.5],[7,2.5],[8,-24],[10,3],[11,.5],[12,1.5],[13,1],
    [16,2],[17,1.5],[18,.8],[19,-.5],[20,1],[22,2,-2],[23,1],[24,6],[25,-2],[26,4,1],
    [27,0],[28,2],[29,1],[30,2,4]])assert(!ok(n,...a.map(String)));
});

test("Logarithm chords bracket the slope, an inside scale preserves it and a line shifts it",()=>{
  for(let k=-2;k<=8;k++){
    const x=k/2;
    let spread=Infinity;
    for(let i=0;i<5;i++){
      const l=logRateTrial("amReciprocalRate",[k,i,1,2]),r=logRateTrial("amReciprocalRate",[k,i,0,2]);
      if(x<=0){assert.equal(l.estimate,null);assert.equal(r.estimate,null);continue;}
      assert(l.estimate!>1/x&&r.estimate!<1/x);
      assert(l.estimate!-r.estimate!<spread);spread=l.estimate!-r.estimate!;
      assert(Math.abs((Math.log(x+l.step)-Math.log(x))/l.step-l.estimate!)<1e-10);
    }
    for(let a=1;a<=4;a++){
      for(let b=1;b<=5;b++)for(const flip of [0,1]){
        const d=logRateTrial("amLogStretch",[k,a,b,flip,2]);
        const c=flip?-a:a;
        if(x>0){
          assert(Math.abs(d.m!-c/x)<1e-10);
          assert(Math.abs(d.y!-c*(Math.log(b)+Math.log(x)))<1e-10);
        }else assert.equal(d.m,null);
      }
      for(let b=-4;b<=4;b++){
        const d=logRateTrial("amLogSum",[k,a,b,2]);
        if(x>0){assert.equal(d.m,a/x+b);assert.equal(d.y,a*Math.log(x)+b*x);}
        else {assert.equal(d.y,null);assert.equal(d.m,null);}
      }
    }
  }
});

test("Reflected and curved arguments exclude the whole forbidden set from both panels",()=>{
  const terms=[(x:number)=>1+x*x,(x:number)=>x*x,(x:number)=>4-x*x,(x:number)=>x*x-1,
    (x:number)=>x*x-2*x+1,(x:number)=>1+Math.exp(x),(x:number)=>x*x+x+1];
  assert.equal(terms.length,logArguments.length);
  const verify=(d:ReturnType<typeof logRateTrial>,u:(t:number)=>number)=>{
    for(let j=0;j<=48;j++){
      const t=d.left+j/8,p=d.point(t),e=1e-6;
      const forbidden=d.excluded.some(g=>t>=g.from&&t<=g.to)||d.gaps.includes(t);
      assert.equal(forbidden,u(t)<=0);
      if(forbidden){assert.equal(p.y,null);assert.equal(p.m,null);continue;}
      const f=(s:number)=>Math.log(u(s));
      assert(Math.abs(p.y!-f(t))<1e-10);
      assert(Math.abs(p.m!-(f(t+e)-f(t-e))/(2*e))<1e-7);
    }
  };
  for(let h=-2;h<=2;h++)for(let p=1;p<=4;p++)for(const r of [0,1]){
    const a=r?-p:p,d=logRateTrial("amLogLine",[0,p,h,r,2]);
    assert.deepEqual(d.gaps,[h]);assert.equal(d.m,null);
    verify(d,x=>a*x-a*h);
  }
  terms.forEach((f,i)=>verify(logRateTrial("amLogRateIntervals",[0,i+1,2]),f));
});
