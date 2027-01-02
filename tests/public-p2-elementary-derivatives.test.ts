import assert from "node:assert/strict";
import test from "node:test";
import {p2ElementaryDerivativesDeck as deck} from "../src/lib/public-p2-elementary-derivatives-deck";
import {p2GradientTrial,p2ElementaryDerivativesLabs,type P2ElementaryDerivativesModel} from "../src/lib/public-p2-elementary-derivatives-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {p3ElementaryDerivativesDeck as source} from "../src/lib/public-p3-elementary-derivatives-deck";

test("9709 P2 4.1 · share the common derivatives and restrict the inverse function material to P3",()=>{
  checkAdvancedHour(deck,"p2","elementary-derivatives",21,[
    7,-2,4,13,"0.052","2/5","2/3","x < 1/2","-1/2",-2,
    1,-4,3,6,"1/4",4,"π/4",8,"-8/3","-1/4,1/4",
    "-4/5",0,"1/2,2",3,1,4,1,"5/4,-4/5",2,2
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(18,"8")&&!ok(18,"4")&&ok(19,"-16/6")&&!ok(19,"8/3"));
  assert(ok(20,"0.25","-0.25")&&!ok(20,"1/4","1/4"));
  assert(ok(23,"2","0.5")&&!ok(23,"2","-1/2")&&ok(27,"1")&&!ok(27,"0"));
  assert(ok(29,"2")&&!ok(29,"4"));
  assert.doesNotMatch(JSON.stringify(deck),/arctan|inverse tangent/i);
  assert.match(source.objective,/inverse tangent/);
  assert.equal(deck.examples.filter((e,i)=>e===source.examples[i]).length,5);
  for(const q of deck.fullLesson){
    const original=source.fullLesson[q.n-1];
    if([18,19,20,23,27,29].includes(q.n))assert.notEqual(q.prompt,original.prompt);
    else{
      assert.equal(q.prompt,original.prompt);
      assert.equal(q.steps,original.steps);
    }
  }
});

test("9709 P2 4.1 · slopes, poles and allowed compositions at every probe",()=>{
  for(const key of Object.keys(p2ElementaryDerivativesLabs) as P2ElementaryDerivativesModel[]){
    const lab=p2ElementaryDerivativesLabs[key],[[,lo,hi],[,,rates]]=lab.fields;
    for(let i=lo;i<=hi;i++)for(let j=0;j<=rates;j++)for(const k of [0,1]){
      const v=[i,j,k,2],d=p2GradientTrial(key,v),h=1e-6;
      assert.equal(d.report,lab.result(v));
      assert(!d.inverse);
      assert.doesNotMatch(d.expression+d.formula+d.hint,/arctan|inverse tangent/i);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      if(d.tan&&Math.abs(Math.cos(d.k*d.x))<1e-9){
        assert.equal(d.y,null);
        assert.equal(d.m,null);
      }else{
        const f=(x:number)=>d.tan?Math.tan(d.k*x):k?Math.sin(x*x+1):Math.log1p(x*x);
        assert(d.m!==null&&d.y!==null);
        assert(Math.abs(d.y-f(d.x))<1e-9);
        assert(Math.abs(d.m-(f(d.x+h)-f(d.x-h))/(2*h))<1e-6);
      }
    }
  }
});
