import assert from "node:assert/strict";
import test from "node:test";
import {s1FrequencyDeck as deck} from "../src/lib/public-s1-frequency-deck";
import {frequencyTrial,s1FrequencyLabs,type S1FrequencyModel} from "../src/lib/public-s1-frequency-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 2.3 · exact blocks, weighted sums and a median inside a class",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_ct_frequency",21,[
    [12,46],"7/2",4.2,70,.5,[7,11],4,[5,5],2,[3,5],[20,40],9.1,4212,28.29,
    "Midpoint mean|Midpoint variance|Total frequency",7,5,"No integer frequency works.","Every non-negative integer",[3,5],
    [4,10],8.5,24.5,12,11,18,"The estimate depends on the within-class model.",[5.2,5.5,7],[7,7],"6.35,14/3"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"3.5")&&ok(3,"21/5")&&ok(12,"91/10")&&ok(22,"17/2")&&ok(30,"127/20","28/6"));
  assert(!ok(1,"4","16")&&!ok(2,"42/9")&&!ok(3,"5.5")&&!ok(4,"136")&&!ok(5,"5"));
  assert(!ok(6,"6","11")&&!ok(7,"3")&&!ok(8,"5","4")&&!ok(9,"4")&&!ok(10,"1","7"));
  assert(!ok(11,"8","16")&&!ok(12,"10.5")&&!ok(13,"210.6")&&!ok(14,"111.1"));
  assert(!ok(16,"1.4")&&!ok(17,"10")&&!ok(20,"5","3")&&!ok(21,"2","12")&&!ok(22,"7"));
  assert(!ok(23,"25")&&!ok(24,"20")&&!ok(25,"18")&&!ok(26,"12")&&!ok(28,"5.2","4","4")&&!ok(29,"7","5"));
  assert(!ok(30,"6.35","5"));
});

test("Check every weighted row and invert the cumulative segment at half the count",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
  for(const model of Object.keys(s1FrequencyLabs) as S1FrequencyModel[]){
    const {fields,result}=s1FrequencyLabs[model],[[,l,h],,[,a,b]]=fields;
    for(let k=1;k<=3;k++)for(let c=a;c<=b;c++)for(let n=l;n<=h;n++){
      const v=[n,k,c,2],t=frequencyTrial(model,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      const xs=t.rows.flatMap(r=>Array<number>(r.n).fill(r.x));
      assert.equal(t.N,xs.length);
      assert.equal(t.totals.sum,t.rows.reduce((s,r)=>s+r.x*r.n,0));
      assert.equal(t.totals.squares,t.rows.reduce((s,r)=>s+r.x**2*r.n,0));
      assert.equal(t.exact,(xs[Math.floor((xs.length-1)/2)]+xs[Math.floor(xs.length/2)])/2);
      if(t.unknown){
        assert.equal(t.status==="Exact match",t.totals.mean===c);
        if(k===3&&c===6)assert.equal(t.diff,0);
      }
      if(t.midpoint){
        for(const r of t.rows)assert(r.a<r.obs&&r.obs<r.b);
        near(t.actual.mean,t.rows.reduce((s,r)=>s+r.n*r.obs,0)/t.N);
        if(n===5)near(t.actual.sd,t.totals.sd);
      }
      if(t.median){
        const cf=t.rows.reduce((s,r)=>s+r.n*Math.min(1,Math.max(0,(t.cut-r.a)/(r.b-r.a))),0);
        near(cf,t.N/2);
        assert(t.cut>t.segment.a&&t.cut<=t.segment.b);
      }
    }
  }
});
