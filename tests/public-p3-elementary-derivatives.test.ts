import assert from "node:assert/strict";
import test from "node:test";
import {p3ElementaryDerivativesDeck as deck} from "../src/lib/public-p3-elementary-derivatives-deck";
import {elementaryDerivativesTrial,p3ElementaryDerivativesLabs,type P3ElementaryDerivativesModel} from "../src/lib/public-p3-elementary-derivatives-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 4.1 · signed inner factors, domains, slopes and zero rates",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_diff_chain",21,[
    7,-2,4,13,"0.052","2/5","2/3","x < 1/2","-1/2",-2,
    1,-4,3,6,"1/4",4,"π/4","2/5","-3/2",[-2,2],
    "-4/5",0,"-2/5",3,1,4,1,"5/4,-4/5","3/4",2
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,".052")&&ok(6,".4")&&ok(18,".4")&&ok(20,"2","-2")&&ok(28,"1.25","-.8"));
  assert(!ok(1,"1")&&!ok(2,"2")&&!ok(3,"12")&&!ok(4,"7")&&!ok(5,"1.052"));
  assert(!ok(6,"2.5")&&!ok(7,"1/3")&&!ok(9,".5")&&!ok(10,"-1")&&!ok(11,".5")&&!ok(12,"4"));
  assert(!ok(13,"-3")&&!ok(14,"2")&&!ok(15,".5")&&!ok(16,"2")&&!ok(18,"1/5")&&!ok(19,"3/2"));
  assert(!ok(20,"2","2")&&!ok(21,".8")&&!ok(22,"1")&&!ok(23,"2/5")&&!ok(24,"1")&&!ok(25,"0"));
  assert(!ok(26,"2")&&!ok(27,"0")&&!ok(28,"-4/5","5/4")&&!ok(29,"3/2")&&!ok(30,"6"));
});

test("9709 P3 4.1 · analytical derivatives agree with centred chords on every allowed probe",()=>{
  for(const key of Object.keys(p3ElementaryDerivativesLabs) as P3ElementaryDerivativesModel[]){
    const {fields,result}=p3ElementaryDerivativesLabs[key];
    function check(v:number[]){
      if(v.length<fields.length-1){
        const [,lo,hi,inc]=fields[v.length];
        for(let n=lo;n<=hi;n+=inc)check([...v,n]);
        return;
      }
      const seed=[...v,2],t=elementaryDerivativesTrial(key,seed);
      assert.equal(result(seed),t.report);
      for(const tex of [t.expression,t.formula])katex.renderToString(tex,{strict:"error",throwOnError:true});
      const invalid=t.log&&t.u<=0||t.tan&&!t.inverse&&Math.abs(Math.cos(t.u))<1e-9;
      assert.equal(t.y===null,invalid);
      assert.equal(t.m===null,invalid);
      if(t.m!==null){
        const h=1e-6;
        const estimate=(t.value(t.x+h)!-t.value(t.x-h)!)/(2*h);
        assert(Math.abs(t.m-estimate)<1e-6);
        if(t.exp){
          const half=(t.value(t.x+t.h/2)!-t.y!)/(t.h/2);
          assert(Math.abs(half-t.m)<Math.abs(t.secant-t.m));
        }
        if(t.chain)assert(Math.abs(t.m+t.gradient(-t.x)!)<1e-10);
      }
    }
    check([]);
  }
});
