import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amChangeBaseDeck as d} from "../src/lib/public-am-change-base-deck";
import {chainData,ratioData,sharedEquation,sharedPowers} from "../src/lib/public-am-change-base-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const near=(x:number,y:number)=>assert(Math.abs(x-y)<1e-10*Math.max(1,Math.abs(y)),x+" ≠ "+y);
const typeset=(tex:string)=>katex.renderToString(tex,{throwOnError:true,strict:"error"});
const log=(base:number,x:number)=>Math.log2(x)/Math.log2(base);

test("0606 6.2b · complete hour, independent answers, calculator precision and reciprocal pairs",()=>{
  checkAdditionalHour(d,"logs-change-of-base",21,[
    "~\\ln 14/\\ln 3~","~\\lg 3/\\lg 7~|~\\ln 3/\\ln 7~","The denominator is zero.",
    "Both signs change and the ratio stays fixed.",0,[3,4],Math.log2(11).toFixed(3),
    (2.40/0.69-Math.log2(11)).toFixed(3),log(0.5,10).toFixed(3),log(5,14).toFixed(3),0.5,
    1.5,"2/3",-1.5,-0.75,"~\\log_4 8~","~1/m~",Math.log2(16),"~\\log_3 5\\times\\log_5 8~",
    Math.log2(8),"~m/(1+m)~",4,9,8,4,"All ~x>0~",2,-2,log(5,20).toFixed(4),"1/27"
  ]);
  assert(!assess(d.fullLesson[9],["1.64"]).correct);
  assert(!assess(d.fullLesson[6],["3.478"]).correct);
  assert(!assess(d.fullLesson[29],["-3"]).correct);
  assert(log(4,8)>log(8,16));
  near(log(6,3),Math.log2(3)/(1+Math.log2(3)));
  near(log(3,7)*log(7,3),1);
  near(log(3,5)*log(5,8),log(3,8));
});

test("0606 6.2b · calculator keys agree, invalid bases stop and early rounding uses both inputs",()=>{
  for(let b=0.25;b<=10;b+=0.25)for(let x=0.25;x<=100;x+=0.25)for(let key=0;key<=3;key++)for(let places=1;places<=4;places++){
    const t=ratioData([b,x,key,places]);
    if(b===1){
      assert.equal(t.exact,null);
      assert.equal(t.early,null);
    }else{
      near(t.exact!,log(b,x));
      near(Math.pow(b,t.exact!),x);
      near(t.early!,Number(t.top.toFixed(places))/Number(t.bottom.toFixed(places)));
    }
    if(x===0.25&&places===2)typeset(t.tex);
  }
  const trial=ratioData([2,11,0,2]);
  near(trial.early!,2.4/0.69);
  assert(trial.early!>trial.exact!);
});

test("0606 6.2b · the slope of every grid point recovers the signed exponent ratio",()=>{
  for(let b=2;b<=5;b++)for(let p=-4;p<=4;p++)for(let q=-4;q<=4;q++)for(const flip of [0,1]){
    const t=sharedPowers([b,p,q,flip]);
    assert.equal(t.p,flip?q:p);
    assert.equal(t.q,flip?p:q);
    typeset(t.tex);
    if(t.ratio===null)assert.equal(t.p,0);
    else{
      const [n,d=1]=t.ratio.replace("−","-").split("/").map(Number);
      near((b**t.p)**(n/d),b**t.q);
    }
  }
});

test("0606 6.2b · direct and chained conversions account for invalid or reversed factors",()=>{
  const xs=[0.5,1,1.5,2,3,8,16,32];
  for(const a of xs)for(const b of xs)for(const c of xs)for(const reverse of [0,1]){
    const t=chainData([a,b,c,reverse]);
    assert.equal(t.direct===null,a===1);
    assert.equal(t.product===null,a===1||(reverse?c:b)===1);
    if(t.product!==null){
      near(t.product,log(a,b)*(reverse?log(c,b):log(b,c)));
      if(!reverse)near(t.product,log(a,c));
    }
    if(a===0.5)typeset(t.tex);
  }
  assert.equal(chainData([3,5,1,0]).product,0);
  assert.equal(chainData([3,5,1,1]).product,null);
});

test("0606 6.2b · mixed-base equations, invalid base, coincident lines, parallel lines and substitution",()=>{
  for(let b=2;b<=5;b++)for(let p=-3;p<=3;p++)for(const sub of [0,1])for(let goal=-4;goal<=4;goal+=0.25){
    for(let w=-8;w<=8;w+=0.25){
      const t=sharedEquation([b,p,sub,goal,w]);
      if(w===0)typeset(t.tex);
      if(!p){
        assert.equal(t.coefficient,null);
        assert.equal(t.lhs,null);
        assert(!t.solved&&!t.all);
        continue;
      }
      const lhs=(x:number)=>log(b,x)+(sub?-1:1)*log(b**p,x);
      near(t.lhs!,lhs(t.x));
      assert.equal(t.solved,Math.abs(lhs(t.x)-goal)<1e-10);
      if(t.solution===null){
        assert.equal(p,sub?1:-1);
        assert.equal(t.all,goal===0);
      }else{
        near(lhs(t.solution),goal);
        assert(t.solution>0&&Math.abs(t.exponent!)<=8);
      }
    }
  }
  for(const [n,x] of [[22,4],[23,9],[24,8],[25,4],[27,2],[30,1/27]]){
    near(sharedEquation(d.fullLesson[n-1].seed).solution!,x);
  }
  assert(sharedEquation(d.fullLesson[25].seed).all);
});
