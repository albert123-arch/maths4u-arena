import assert from "node:assert/strict";
import test from "node:test";
import {s2MeanTestDeck as deck} from "../src/lib/public-s2-testing-a-population-mean-deck";
import {meanTestTrial,s2MeanTestLabs,type S2MeanTestModel} from "../src/lib/public-s2-testing-a-population-mean-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 5.6 · Testing a population mean",()=>{
  checkAdvancedHour(deck,"s2","testing-a-population-mean",21,[
    6,4,"Independent normal readings with known variance","9/4",4,"~\\mu<250~",-2,"0.0228","24671/100","0.9772",
    "1/40","38.04,41.96","0.0801","Insufficient evidence of a change","An increase only",100,"5/6","9/5","0.0228",14300,
    "3/2","0.0506",44,62,87,"There is evidence that mean output exceeds 250",1,1,"-9/4","0.0244"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"2.25")&&ok(12,"38.04","41.96")&&ok(18,"1.8"));
  assert(!ok(2,"2")&&!ok(7,"2")&&!ok(12,"41.96","38.04")&&!ok(25,"86"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 5.6 · recover original measurement scales and verify normal decision regions",()=>{
  for(const key of Object.keys(s2MeanTestLabs) as S2MeanTestModel[]){
    const lab=s2MeanTestLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=meanTestTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      const integrate=(a:number,b:number)=>{
    const step=(b-a)/1200;
    let total=0;
    for(let k=0;k<=1200;k++){
      const z=a+k*step;
      total+=(k===0||k===1200?1:k%2?4:2)*Math.exp(-z*z/2);
    }
    return total*step/(3*Math.sqrt(2*Math.PI));
  };
      const near=(a:number,b:number)=>assert(Math.abs(a-b)<3e-7,a+" differs from "+b);
      for(let h=0;h<=16;h++){
        const t=meanTestTrial(key,[h,i,j,2]);
        const two=t.tail==="two";
        near(integrate(t.cut,10),t.alpha/(two?2:1));
        const p=two?2*integrate(Math.abs(t.score),10):
          t.tail==="upper"?integrate(t.score,10):integrate(-10,t.score);
        near(t.p,p);
        assert.equal(t.reject,p<=t.alpha);
        close(t.total*t.se**2,t.sigma**2);close(t.mean,t.centre+t.score*t.se);
        close(t.low+t.high,2*t.centre);close(t.high-t.low,2*t.cut*t.se);
        assert.equal(t.reject,(t.tail!=="lower"&&t.mean>=t.high)||(t.tail!=="upper"&&t.mean<=t.low));
        for(const [k,v] of t.labels.entries())assert(Math.abs(Number(v)-t.centre-(2*k-2)*t.se)<.000051);
        if(t.kind==="service")close(Number(t.rows[3][1])/(t.total-1),t.sigma**2);
      }
    }
  }
  const size=(h:number)=>meanTestTrial("s2MeanTestSize",[h,0,0,2]);
  assert(!size(7).reject&&size(8).reject);
});
