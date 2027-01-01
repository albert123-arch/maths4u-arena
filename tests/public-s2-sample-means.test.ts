import assert from "node:assert/strict";
import test from "node:test";
import {s2SamplingMeansDeck as deck} from "../src/lib/public-s2-sample-means-deck";
import {meansTrial,s2SamplingMeansLabs,type S2SamplingMeansModel} from "../src/lib/public-s2-sample-means-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 4.3 · The distribution of a sample mean",()=>{
  checkAdvancedHour(deck,"s2","sample-means",21,[
    "A random variable formed from the four readings",6,"3/8","27/64",5,"85/2",45,36,32,
    "The probability-weighted average of the possible sample means is 9",4,"64,4",20,"9/4","~n^2~",2,9,10,64,"1.581",
    1,"3/8",0,"1/16",9,1,"Copies are perfectly linked to the original readings",18,"3/2",16
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(12,"64","4")&&ok(14,"2.25")&&ok(4,"54/128"));
  assert(!ok(12,"4","64")&&!ok(18,"9")&&!ok(25,"1"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 4.3 · compare exact sampling laws with variance and standard error",()=>{
  for(const key of Object.keys(s2SamplingMeansLabs) as S2SamplingMeansModel[]){
    const lab=s2SamplingMeansLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=meansTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      const patterns=new Set<string>();
      for(let h=0;h<=16;h++){
        const t=meansTrial(key,[h,i,j,2]);
        const expected=(fn:(x:number)=>number)=>t.bars.reduce((s,v,k)=>s+v*fn(t.values[k]),0);
        close(expected(()=>1),1);close(expected(x=>x),t.mean);
        close(expected(x=>(x-t.mean)**2),t.v);
        if(t.kind==="outcome"){
          patterns.add(t.pattern.join(","));
          close(t.pattern.reduce((a,b)=>a+b)/4,t.values[t.selected[0]]);
        }else if(t.kind==="copies"){
          close(t.v,i?1:1/t.size);
          if(j)close(t.chance,i?1:2**(1-t.size));
          if(!j&&(i||t.size%2))close(t.chance,0);
        }else if(t.kind==="error"){
          close(t.series[h],Math.sqrt(t.v));
          const m=Number(t.rows[4][1]);
          assert(t.sd/Math.sqrt(m)<=t.goal&&t.sd/Math.sqrt(m-1)>t.goal);
        }else if(t.kind==="variance"){
          close(t.series[h],t.v);close(t.other[h],t.v*t.size*t.size);
        }else close(t.mean,(i?9:3)*(j?t.size:1));
      }
      if(d.kind==="outcome")assert.equal(patterns.size,16);
    }
  }

});
