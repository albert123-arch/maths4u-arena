import assert from "node:assert/strict";
import test from "node:test";
import {p3LogarithmicEquationsDeck as deck} from "../src/lib/public-p3-logarithmic-equations-deck";
import {logarithmicEquationsTrial,p3LogarithmicEquationsLabs,type P3LogarithmicEquationsModel} from "../src/lib/public-p3-logarithmic-equations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 2.2 · original domains, identities and complete solution sets",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_log_logarithmic_equations",21,[
    4,1,0,1,-2,3,0,"x > 1",0,1,2,[1,3],3,2,0,5,4,0,"x > 1",0,
    [2,8],"1/9,3",[1,16],"1/2",[1,7],"−4|4","1/8,4",4,4,"1/5,25"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(12,"3","1")&&ok(22,"3","2/18")&&ok(24,"0.5")&&ok(27,"4",".125")&&ok(30,"25",".2"));
  assert(!ok(1,"2")&&!ok(2,"-1")&&!ok(3,"4")&&!ok(4,"-.5")&&!ok(5,"-3"));
  assert(!ok(6,"5")&&!ok(7,"1")&&!ok(9,"1")&&!ok(10,"-1")&&!ok(11,"-3")&&!ok(12,"3")&&!ok(13,"-3")&&!ok(14,"2","2")&&!ok(15,"2"));
  assert(!ok(16,"1")&&!ok(17,"-4")&&!ok(18,"-3")&&!ok(20,"1")&&!ok(21,"1","3")&&!ok(22,"-2","1"));
  assert(!ok(23,"16")&&!ok(24,"-1")&&!ok(25,"2","8")&&!ok(27,"-3","2")&&!ok(28,"-2")&&!ok(29,"3")&&!ok(30,"-1","2"));
});

test("9709 P3 2.2 · verify each polynomial candidate against the original logarithms",()=>{
  for(const key of Object.keys(p3LogarithmicEquationsLabs) as P3LogarithmicEquationsModel[]){
    const {fields,result}=p3LogarithmicEquationsLabs[key],[[,lo,hi],[,first,last],[,min,max]]=fields;
    for(let i=lo;i<=hi;i++)for(let j=first;j<=last;j++)for(let k=min;k<=max;k++){
      const v=[i,j,k,2],t=logarithmicEquationsTrial(key,v);
      assert.equal(t.report,result(v));
      for(const tex of [t.expression,t.formula,t.poly])katex.renderToString(tex,{strict:"error",throwOnError:true});
      for(const p of t.potential)assert(p.y===0&&p.x>=lo&&p.x<=hi);
      assert.equal(t.potential.filter(p=>p.valid).length,t.solutions.length);
      if(t.sub){
        for(const entry of t.solutions){
          const [n,d=1]=entry.split("/").map(Number),a=n/d+(j===6?1:0);
          assert(a>0);
          assert(t.potential.some(p=>t.b**p.x===a));
        }
      }
      for(let n=lo*4;n<=hi*4;n++){
        const x=n/4,p=t.point(x);
        const y=t.single?Math.log(p.first):t.sub?p.y:Math.log(p.first)+(t.product?1:-1)*Math.log(p.second);
        assert.equal(p.solves,Number.isFinite(y)&&Math.abs(y-t.d*Math.log(t.b))<1e-9);
        assert.equal(p.solves,t.identity?p.valid:t.potential.some(q=>q.x===x&&q.valid));
      }
    }
  }
});
