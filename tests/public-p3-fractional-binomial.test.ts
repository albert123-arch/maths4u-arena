import assert from "node:assert/strict";
import test from "node:test";
import {p3FractionalBinomialDeck as deck} from "../src/lib/public-p3-fractional-binomial-deck";
import {fractionalBinomialTrial,p3FractionalBinomialLabs,type P3FractionalBinomialModel} from "../src/lib/public-p3-fractional-binomial-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 1.7 · early terms, exact scales, strict intervals and approximation",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_alg_fractional_binomial",21,[
    [3,3,1],"1/2,-1/8","3/8,-5/16","-1/16","-1/9,5/81","-3/2,-9/8","-3,3/2,1/2",-32,-1,"-3,27/8",
    [2,2,-1],"1/3,1/18,1/72","-1/2,5/12","8,-6,3/4","32/9","-1/2,1/2","−1/4|0|1/5",2,"-2,1/2","1/8,-2,2",
    "1.095","1.0955","1/12","Use −1 < x < 1","-9/8","-1/2,-3/8","-1/3,1/3","1,3/2","-1,-1/8,2","16,1/2"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"0.5","-0.125")&&ok(7,"-3","3/2",".5")&&ok(21,"219/200")&&ok(22,"2191/2000")&&ok(29,"-1","-.125","2"));
  assert(!ok(1,"1","3","3")&&!ok(2,"1/2","1/8")&&!ok(3,"3/8","5/16")&&!ok(4,"1/16")&&!ok(5,"-1/9","5/27"));
  assert(!ok(6,"-3/2","9/8")&&!ok(7,"-3","3/2","-1/2")&&!ok(8,"-8")&&!ok(9,"-1/3")&&!ok(10,"3","27/8"));
  assert(!ok(11,"2","1","-1/2")&&!ok(12,"1","1/6","1/24")&&!ok(13,"-1/4","5/24")&&!ok(14,"4","-3","3/8")&&!ok(15,"32"));
  assert(!ok(16,"-2","2")&&!ok(18,"1/2")&&!ok(19,"-2","1/4")&&!ok(20,"-1/8","-2","2"));
  assert(!ok(21,"1.0955")&&!ok(22,"1.095")&&!ok(23,"-1/12")&&!ok(25,"3/8")&&!ok(26,"-.5","-1/8"));
  assert(!ok(27,"-1/2","1/2")&&!ok(28,"1","3/8")&&!ok(29,"-1","-1/8","1/2")&&!ok(30,"4","1/4"));
});

test("9709 P3 1.7 · compare the first four coefficients by recurrence and test both open ends",()=>{
  const number=([n,d]:number[])=>n/d;
  for(const key of Object.keys(p3FractionalBinomialLabs) as P3FractionalBinomialModel[]){
    const {fields,result}=p3FractionalBinomialLabs[key];
    function check(v:number[]){
      if(v.length<fields.length-1){
        const [,lo,hi]=fields[v.length];
        for(let n=lo;n<=hi;n++)check([...v,n]);
        return;
      }
      const t=fractionalBinomialTrial(key,[...v,2]),n=number(t.power),k=number(t.inside);
      assert.equal(result([...v,2]),t.report);
      for(const tex of [t.expression,t.formula])katex.renderToString(tex,{strict:"error",throwOnError:true});
      let a=number(t.scale);
      if(t.outside){
        const [base,b]=[[4,8],[9,-3],[8,12],[4,-2],[2,3],[3,-6],[16,-8]][t.k];
        assert(Math.abs(a-base**n)<1e-9);
        assert.equal(k,b/base);
      }
      let sum=0;
      for(const [i,row] of t.rows.entries()){
        assert.equal(row.degree,i*t.degree);
        assert(Math.abs(number(row.entry)-a)<1e-10);
        if(i<=t.c)sum+=a*t.x**row.degree;
        a=a*k*(n-i)/(i+1);
      }
      if(t.band){
        assert(Math.abs(k*t.x**t.degree-t.u)<1e-10);
        assert.equal(t.valid,Math.abs(t.u)<1);
        assert.equal(Math.abs(k)*number(t.radius)**t.degree,1);
        if(Math.abs(t.probe)===4)assert(!t.valid);
      }
      if(t.accuracy){
        const exact=(1+t.x)**n;
        assert(Math.abs(t.series(t.x)-sum)<1e-10);
        assert(Math.abs(t.error-Math.abs(exact-sum))<1e-10);
      }
    }
    check([]);
  }
});
