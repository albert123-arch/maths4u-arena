import assert from "node:assert/strict";
import test from "node:test";
import {s2RegionsDeck as deck} from "../src/lib/public-s2-critical-regions-deck";
import {regionTrial,s2RegionsLabs,type S2RegionsModel} from "../src/lib/public-s2-critical-regions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 5.2 · Critical regions and decisions in context",()=>{
  checkAdvancedHour(deck,"s2","critical-regions",21,[
    4,5,10,5,"Reject the null",14,4,12,11,"3.84","1/20",13,"1,10","17/250","2/25",11,"4,12",11,"967/1000",
    "There is insufficient evidence of a rise",4,"There is evidence that the fault probability exceeds 0.25",7,0,
    "Evidence that the fault probability has decreased","There is insufficient evidence for a reduction",0,5,"37/1000",
    "Do not reject because 13 is outside both tails"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(13,"1","10")&&ok(14,"0.068")&&ok(24,"0"));
  assert(!ok(3,"9")&&!ok(17,"3","13")&&!ok(27,"1"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 5.2 · verify integer boundaries, both neighbours and acceptance complements",()=>{
  for(const key of Object.keys(s2RegionsLabs) as S2RegionsModel[]){
    const lab=s2RegionsLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=regionTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      for(let h=0;h<=16;h++){
        const t=regionTrial(key,[h,i,j,2]);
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
        close(t.area,area(k=>t.accept?k>t.left&&k<t.right:k<=t.left||k>=t.right));
        if(t.kind==="edges")assert.equal(t.fit,t.selected<=.05);
        else assert.equal(t.observedInRegion,test.reject);
      }
    }
  }

});
