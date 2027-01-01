import assert from "node:assert/strict";
import test from "node:test";
import {s2BinomialTestsDeck as deck} from "../src/lib/public-s2-exact-binomial-tests-deck";
import {binomialTestTrial,s2BinomialTestsLabs,type S2BinomialTestsModel} from "../src/lib/public-s2-exact-binomial-tests-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 5.3 · Exact binomial tests",()=>{
  checkAdvancedHour(deck,"s2","exact-binomial-tests",21,[
    "~\\mathrm B(20,0.10)~","7/10","1/5",6,"Several votes can depend on one person’s choice",
    "0.0032","0.0211","0.0913","0.0153","Do not reject using 0.05995",7,"0.0321","0.0409",
    "Reject because the unrounded probability is below 0.01",10,"~p\\ne0.25~","Do not reject because both tails exceed 0.025",
    "0.0382","2,10","79/2048","7/128","Evidence of a success probability above one half",9,"0.0338",10,
    "0.0271","There is insufficient evidence of an increase","0.0317","0.0143","Reject because 0.043 is below 0.05"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(19,"2","10")&&ok(21,"56/1024")&&ok(6,"0.0032"));
  assert(!ok(11,"8")&&!ok(23,"8")&&!ok(13,"0.0271"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 5.3 · compare exact null masses, point events and both critical tails",()=>{
  for(const key of Object.keys(s2BinomialTestsLabs) as S2BinomialTestsModel[]){
    const lab=s2BinomialTestsLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=binomialTestTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      for(let h=0;h<=16;h++){
        const t=binomialTestTrial(key,[h,i,j,2]);
        const {bars,test}=t;
        const area=(f:(k:number)=>boolean)=>bars.reduce((a,b,k)=>a+(f(k)?b:0),0);
        close(area(()=>true),1);
        close(test.actual,area(k=>k<=test.left||k>=test.right));
        close(test.lower,area(k=>k<=test.obs));close(test.upper,area(k=>k>=test.obs));
        assert(test.actual<=test.alpha+1e-12);
        if(test.tail!=="upper"){
          assert(area(k=>k<=test.left)<=test.perTail+1e-12);
          assert(area(k=>k<=test.left+1)>test.perTail);
        }
        if(test.tail!=="lower"){
          assert(area(k=>k>=test.right)<=test.perTail+1e-12);
          assert(area(k=>k>=test.right-1)>test.perTail);
        }
        assert.equal(test.reject,test.prob<=test.perTail+1e-13);
        let choose=1;
        bars.forEach((v,k)=>{
          close(v,choose*t.p**k*(1-t.p)**(t.N-k));choose*=(t.N-k)/(k+1);
        });
        const shown=area(k=>t.accept?k>t.left&&k<t.right:k<=t.left||k>=t.right);
        close(shown,["split","size"].includes(t.kind)?test.actual:t.select);
        close(test.upper+test.lower,1+bars[t.obs]);
      }
    }
  }

});
