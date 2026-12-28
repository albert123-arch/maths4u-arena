import assert from "node:assert/strict";
import test from "node:test";
import {s1CorrectionsDeck as deck} from "../src/lib/public-s1-corrections-deck";
import {correctionsTrial,s1CorrectionsLabs,type S1CorrectionsModel} from "../src/lib/public-s1-corrections-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 2.5 · correction arithmetic, signed unknowns and precise boundaries",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_ct_changes",21,[
    [24,200],[6,14],-40,12,"The count is unchanged.|The mean changes.",[5,4],[4,124],[8,10],8.8,[28,184],
    10,6,18,-6,"No reading satisfies both reports.",[2,8],[2,10],"128|130|160",[-3,13],27,
    [5,4],[0,10],11,13,"There are no such values.",6,[2,8],[6,2],[5,11],[4,12]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"-80/2")&&ok(9,"44/5")&&ok(14,"-12/2")&&ok(19,"-6/2","26/2")&&ok(27,"4/2","16/2"));
  assert(!ok(1,"24","136")&&!ok(2,"4.8","14")&&!ok(3,"16")&&!ok(4,"9")&&!ok(6,"5","5"));
  assert(!ok(7,"2","26")&&!ok(8,"6.4","10")&&!ok(9,"6")&&!ok(10,"12","56")&&!ok(11,"6")&&!ok(12,"-6"));
  assert(!ok(13,"0")&&!ok(14,"6")&&!ok(16,"8","2")&&!ok(17,"4","8")&&!ok(19,"3","13")&&!ok(20,"54"));
  assert(!ok(21,"5","5")&&!ok(22,"1","9")&&!ok(23,"10")&&!ok(24,"3")&&!ok(26,"3.84"));
  assert(!ok(27,"8","2")&&!ok(28,"6","38")&&!ok(29,"8","8")&&!ok(30,"3","13"));
});

test("Compare edits with direct deviations, recover signed pairs and verify the variance parabola",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
  for(const model of Object.keys(s1CorrectionsLabs) as S1CorrectionsModel[]){
    const {fields,result}=s1CorrectionsLabs[model],[[,l,h],,[,a,b]]=fields;
    for(let k=1;k<=3;k++)for(let c=a;c<=b;c++)for(let n=l;n<=h;n++){
      const v=[n,k,c,2],t=correctionsTrial(model,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      const mean=t.after.reduce((s,x)=>s+x,0)/t.after.length;
      const variance=t.after.reduce((s,x)=>s+(x-mean)**2,0)/t.after.length;
      near(t.result.variance,variance);
      if(t.replace){
        assert.equal(t.result.n,t.initial.n);
        assert.equal(t.result.squares-t.initial.squares,(n-t.old)*(n+t.old));
        assert.equal(t.result.sum-t.initial.sum,n-t.old);
      }else if(t.edit){
        const sign=c?-1:1;
        assert.equal(t.result.n-t.initial.n,sign);
        near(t.result.sum-t.initial.sum,n*sign);
        near(t.result.squares-t.initial.squares,n*n*sign);
      }else if(t.reverse){
        near(t.need,c-t.fixed.reduce((s,x)=>s+x,0));
        assert.equal(t.delta===0,mean===c/5);
      }else if(t.pair){
        near(2*t.trial-t.total**2,(n-t.other)**2);
        assert.equal(t.match,Math.abs(n-t.centre)===c);
        near(t.trial,t.result.squares);
      }else{
        near(t.variance(n),variance);
        near(t.variance(2*t.initial.mean-n),variance);
        assert.equal(t.admissible,variance<=c+1e-9);
        assert.equal(Math.abs(variance-t.baseline)<1e-8,n===t.initial.mean);
      }
    }
  }
});
