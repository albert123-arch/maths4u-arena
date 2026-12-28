import assert from "node:assert/strict";
import test from "node:test";
import {s1SamplingPositionsDeck as deck} from "../src/lib/public-s1-sampling-positions-deck";
import {samplingPositionsTrial,s1SamplingPositionsLabs,type S1SamplingPositionsModel} from "../src/lib/public-s1-sampling-positions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 6.3 · feasible samples, physical pairs and conditional stopping moments",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_dist_without_replacement",21,[
    [2,3],[4,18,12,1],"13/35","9/7,24/49","3/5,12/5","10,1/10","3/10","22/5","2/5,1/5","2/5,1/5",
    [1,5],"1/5","7/3,14/9","2/7,2/7","4/3",[3,7],"6/35","2/7","14/3,14/9",
    "L cannot be 1.|There are three marked-position sets with L equal to 4.|The probability of L equal to 6 is 1/3.",
    "6,1/2","11/3,5/3","14,5/9","11/6","3/7,17/7","1/2,11/4",[5,0],"4/35,16/7","1/5,1","10/3,2/9"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"45/35","24/49")&&ok(8,"4.4")&&ok(21,"6",".5")&&ok(26,"3/6","2.75"));
  assert(!ok(1,"0","4")&&!ok(2,"1","12","18","4")&&!ok(3,"12/35")&&!ok(4,"9/7","15/7")&&!ok(5,"2/5","12/5"));
  assert(!ok(6,"6","1/6")&&!ok(7,"1/5")&&!ok(8,"4")&&!ok(9,"1/5","1/5")&&!ok(10,"1/5","1/5"));
  assert(!ok(11,"0","4")&&!ok(12,"1/3")&&!ok(13,"7/3","7")&&!ok(14,"2/7","3/7")&&!ok(15,"7/3"));
  assert(!ok(16,"1","7")&&!ok(17,"10/35")&&!ok(18,"6/35")&&!ok(19,"7/3","14/9"));
  assert(!ok(21,"15","1/5")&&!ok(22,"5/3","11/3")&&!ok(23,"14","14/9")&&!ok(24,"22/15"));
  assert(!ok(25,"1/2","2.5")&&!ok(26,"1/2","7/4")&&!ok(27,"5","5"));
  assert(!ok(28,"4/35","9/7")&&!ok(29,"1/10","1")&&!ok(30,"3.5","1/4"));
});

test("Enumerate labelled subsets and position masks, discard excluded outcomes and recompute squared deviations",()=>{
  const total=(v:number[])=>v.reduce((a,b)=>a+b,0);
  for(const name of Object.keys(s1SamplingPositionsLabs) as S1SamplingPositionsModel[]){
    const {fields,result}=s1SamplingPositionsLabs[name],[[,l,h],[,u,w],[,a,b]]=fields;
    for(let k=u;k<=w;k++)for(let c=a;c<=b;c++)for(let z=l;z<=h;z++){
      const v=[z,k,c,2],t=samplingPositionsTrial(name,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      const all:number[]=[];
      for(let mask=0;mask<2**t.n;mask++){
        const take=t.range.filter(i=>mask&(1<<(i-1)));
        if(take.length!==(t.sample?z:t.pair?2:k))continue;
        if(t.sample)all.push(take.filter(i=>i<=k).length);
        else if(t.pair){
          const [r,s]=take.map(i=>t.items[i-1]);
          all.push(c?Math.abs(r-s):r+s);
        }else all.push(t.last?take[take.length-1]:take[0]);
      }
      assert.equal(t.total,all.length);
      const kept=all.filter(x=>!t.given||[x>=z,x<=z,[z,z+1].includes(x)][c]);
      assert.equal(t.m.total,kept.length);
      assert.equal(t.m.first,total(kept));
      assert.equal(t.low,Math.min(...kept));
      assert.equal(t.high,Math.max(...kept));
      const mean=total(kept)/kept.length;
      assert(Math.abs(t.m.spread/kept.length**2-total(kept.map(x=>(x-mean)**2))/kept.length)<1e-9);
      for(const row of t.kept)assert.equal(row.count,kept.filter(x=>x===row.x).length);
      assert.equal(t.weight,kept.filter(x=>x===t.target).length);
      if(t.pair)assert(t.chosen.i<t.chosen.j&&t.pairs.length===new Set(t.pairs.map(x=>x.i*5+x.j)).size);
    }
  }
});
