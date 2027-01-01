import assert from "node:assert/strict";
import test from "node:test";
import {s2PoissonTestsDeck as deck} from "../src/lib/public-s2-exact-poisson-tests-deck";
import {poissonTestTrial,s2PoissonTestsLabs,type S2PoissonTestsModel} from "../src/lib/public-s2-exact-poisson-tests-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 5.4 · Exact Poisson tests",()=>{
  checkAdvancedHour(deck,"s2","exact-poisson-tests",21,[
    "2/3",4,"~r<8~","15/2","Occurrences are independent","0.0067","0.0337","0.0620","0.0424","Do not reject using 0.06197",
    10,"0.0511","0.0214","0.0426","0.0487","~\\lambda\\ne4~","0.0397",3,16,0,6,0,10,"0.0404",
    "Insufficient evidence that the interruption rate rose",8,4,"9/2","0.0030","0.0335"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"7.5")&&ok(8,"0.0620")&&ok(28,"4.5"));
  assert(!ok(11,"11")&&!ok(18,"4")&&!ok(22,"1"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 5.4 · check exposure conversion, full Poisson tails and critical boundaries",()=>{
  for(const key of Object.keys(s2PoissonTestsLabs) as S2PoissonTestsModel[]){
    const lab=s2PoissonTestsLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=poissonTestTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      for(let h=0;h<=16;h++){
        const t=poissonTestTrial(key,[h,i,j,2]);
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
        let factorial=1;
        bars.forEach((v,k)=>{if(k)factorial*=k;close(v,Math.exp(-t.lambda)*t.lambda**k/factorial);});
        const shown=area(k=>t.accept?k>t.left&&k<t.right:k<=t.left||k>=t.right);
        close(shown,["both","compare"].includes(t.kind)?test.actual:t.single?bars[t.obs]:
          t.complement?1-test.upper:test.prob);
        if(t.kind==="time")close(t.lambda,t.minutes*t.rate/60);
        close(test.upper+test.lower,1+bars[t.obs]);
      }
    }
  }

});
