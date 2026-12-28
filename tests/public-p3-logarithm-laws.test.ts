import assert from "node:assert/strict";
import test from "node:test";
import {p3LogarithmLawsDeck as deck} from "../src/lib/public-p3-logarithm-laws-deck";
import {logarithmLawsTrial,p3LogarithmLawsLabs,type P3LogarithmLawsModel} from "../src/lib/public-p3-logarithm-laws-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 2.1 · indices, exact laws and original domains",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_log_definitions_laws",21,[
    3,-3,0,-2,"1/3|5","1/2","3/2","-2/3","1/64",64,
    1,3,2,-1,1,6,3,[2,-3],2,9,"x > 1",[-2,3],"4|5","x < −2",0,"x > −1",4,"-2/3",3,[-3,5]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(6,".5")&&ok(7,"1.5")&&ok(8,"-4/6")&&ok(9,".015625")&&ok(28,"-6/9"));
  assert(!ok(1,"8")&&!ok(2,"3")&&!ok(3,"1")&&!ok(4,"2")&&!ok(6,"2")&&!ok(7,"2/3")&&!ok(8,"2/3")&&!ok(9,"64")&&!ok(10,"4"));
  assert(!ok(11,"5")&&!ok(12,"1")&&!ok(13,"25")&&!ok(14,"1")&&!ok(15,"-1"));
  assert(!ok(16,"9")&&!ok(17,"-3")&&!ok(18,"2","3")&&!ok(19,"1")&&!ok(20,"2"));
  assert(!ok(22,"3","-2")&&!ok(25,"1")&&!ok(27,"-4")&&!ok(28,"-1.5")&&!ok(29,"8")&&!ok(30,"3","5"));
});

test("9709 P3 2.1 · reverse each index and compare signs in every interval",()=>{
  const number=(s:string)=>{const [n,d=1]=s.split("/").map(Number);return n/d;};
  const close=(x:number,y:number)=>assert(Math.abs(x-y)<1e-9*Math.max(1,Math.abs(x)));
  for(const key of Object.keys(p3LogarithmLawsLabs) as P3LogarithmLawsModel[]){
    const {fields,result}=p3LogarithmLawsLabs[key];
    function check(v:number[]){
      if(v.length<fields.length-1){
        const [,lo,hi]=fields[v.length];
        for(let n=lo;n<=hi;n++)check([...v,n]);
        return;
      }
      const t=logarithmLawsTrial(key,[...v,2]);
      assert.equal(result([...v,2]),t.report);
      for(const tex of [t.expression,t.formula])katex.renderToString(tex,{strict:"error",throwOnError:true});
      const b=number(t.base),a=number(t.input);
      assert(b>0&&b!==1&&a>0);
      close(b**number(t.exponent),a);
      if(t.domain){
        for(let i=-40;i<=40;i++){
          const x=i/8,{u,v,valid,combined}=t.check(x);
          const row=t.intervals.find(row=>x>row.lo&&x<row.hi);
          assert.equal(valid,Number.isFinite(Math.log2(u))&&Number.isFinite(Math.log2(v)));
          assert.equal(combined,Number.isFinite(Math.log2(t.subtract?u/v:u*v)));
          if(Math.abs(x)<5)assert.equal(Boolean(row?.valid),valid);
          if(valid)close(Math.log2(u)+(t.subtract?-1:1)*Math.log2(v),Math.log2(t.subtract?u/v:u*v));
        }
      }else if(t.pair||t.power){
        const expected=t.power?a**t.c:t.subtract?a/(b**t.c):a*b**t.c;
        close(number(t.result),expected);close(b**t.end,expected);
      }
    }
    check([]);
  }
});
