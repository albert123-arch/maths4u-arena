import assert from "node:assert/strict";
import test from "node:test";
import {s2ErrorTypesDeck as deck} from "../src/lib/public-s2-types-of-error-deck";
import {errorTypeTrial,s2ErrorTypesLabs,type S2ErrorTypesModel} from "../src/lib/public-s2-types-of-error-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 5.7 · Type I and Type II errors",()=>{
  checkAdvancedHour(deck,"s2","types-of-error",21,[
    "It may be correct or a Type I error","Type I error","Type II error",1,2,"1/4",9,"0.0271","0.0075","0.9729",
    7,"0.4018","0.1423","0.5982","A particular true probability above 0.25","A Type I error occurs","0.0174",2,
    "0.5940","0.3233",1,15,48,"Type I falls and Type II rises","Correct non-rejection under the null",72,"9/100",
    "A Type II error","0.8009",205
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(6,"0.25")&&ok(19,"0.5940")&&ok(27,"0.09"));
  assert(!ok(7,"8")&&!ok(11,"8")&&!ok(18,"1")&&!ok(30,"45"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 5.7 · reconcile both rows of the decision table and the conditional risks",()=>{
  for(const key of Object.keys(s2ErrorTypesLabs) as S2ErrorTypesModel[]){
    const lab=s2ErrorTypesLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=errorTypeTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);

      let previous=[1,0];
      for(let h=0;h<=16;h++){
        const t=errorTypeTrial(key,[h,i,j,2]);
        const inside=(k:number)=>t.kind==="quiet"?k<=1+j:k>=(t.kind==="policy"?h:8+(t.kind==="alarm"?i:j));
        const sum=(bars:number[],take:boolean)=>bars.reduce((a,b,k)=>a+(inside(k)===take?b:0),0);
        close(sum(t.reference,true),t.alpha);close(sum(t.alternative,false),t.beta);
        close(sum(t.bars,!t.accept),t.area);
        assert.equal(t.reject,inside(h));
        assert.equal(t.error,t.isNull===inside(h)?(t.isNull?"Type I":"Type II"):"Correct");
        for(const [bars,p] of [[t.reference,t.nullValue],[t.alternative,t.other]] as const){
          close(bars.reduce((a,b)=>a+b,0),1);
          close(bars.reduce((a,b,k)=>a+k*b,0),t.kind==="quiet"?p:16*p);
        }
        if(t.kind==="policy"){
          assert(t.alpha<=previous[0]&&t.beta>=previous[1]);previous=[t.alpha,t.beta];
          if(j)for(const k of [0,1])assert(Math.abs(Number(t.amounts[k])-1000*previous[k])<.000051);
        }
      }
    }
  }

});
