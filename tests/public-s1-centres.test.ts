import assert from "node:assert/strict";
import test from "node:test";
import {s1CentresDeck as deck} from "../src/lib/public-s1-centres-deck";
import {centreStats,centreTrial,s1CentresLabs,type S1CentresModel} from "../src/lib/public-s1-centres-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 2.1 · choose a centre and keep all modal ties",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_ct_centre_raw",21,[
    6,6.5,2,[5,10],14,5,[5,7,6],8.5,7,[6,7],[2,4],"There is no mode.",7,[5,3],"Mode",
    [3,2,1.5],"A","A|B",19,8,[12,5],[6,0],[3.8,3],4440,"Median",
    "The mean increases by 3.|The median is unchanged.|There is still no mode.",
    "The mean cannot be one of these observations.",[7,5,3],[9,14],[12,20]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"13/2")&&ok(8,"17/2")&&ok(16,"3","2","3/2")&&ok(23,"19/5","3"));
  assert(!ok(1,"30")&&!ok(2,"7.8")&&!ok(3,"-2")&&!ok(4,"10","5")&&!ok(5,"9")&&!ok(6,"11"));
  assert(!ok(7,"3","4","3.5")&&!ok(8,"9")&&!ok(9,"9")&&!ok(10,"6","6")&&!ok(11,"2")&&!ok(13,"4"));
  assert(!ok(14,"3","5")&&!ok(16,"12","16","12")&&!ok(19,"18")&&!ok(20,"72"));
  assert(!ok(21,"5","12")&&!ok(22,"30","0")&&!ok(23,"3","3.8")&&!ok(24,"4080"));
  assert(!ok(28,"5","7","3")&&!ok(29,"14","9")&&!ok(30,"20","12"));
  assert.deepEqual(centreStats([0,0,4,4,6,6]).modes,[0,4,6]);
  assert.deepEqual(centreStats([3,4,5]).modes,[]);
});

test("Check every trial by deviations, middle positions, multiplicities and cross-products",()=>{
  for(const model of Object.keys(s1CentresLabs) as S1CentresModel[]){
    const {fields,result}=s1CentresLabs[model],[[,l,h],,[,a,b]]=fields;
    for(let k=1;k<=3;k++)for(let c=a;c<=b;c++)for(let n=l;n<=h;n++){
      const v=[n,k,c,2],t=centreTrial(model,v),xs=t.raw.toSorted((u,w)=>u-w),size=xs.length;
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      if(t.density){
        const expected=t.bars.filter(g=>t.bars.every(r=>g.freq*(r.end-r.start)>=r.freq*(g.end-g.start)));
        assert.deepEqual(t.winners,expected.map(g=>g.name));
      }else{
        assert(Math.abs(xs.reduce((s,x)=>s+x-t.a.mean,0))<1e-8);
        assert.equal(t.above-t.below,t.a.total-n*size);
        assert.equal(t.m.value,(xs[Math.floor(size/2)]+xs[Math.floor((size-1)/2)])/2);
        const freq=xs.map(z=>xs.filter(x=>x===z).length);
        assert.deepEqual(t.a.modes,[...new Set(xs.filter((_,i)=>freq[i]>1&&freq[i]===Math.max(...freq)))]);
        if(t.mode)assert.equal(t.counts.reduce((s,x)=>s+x),size);
        if(t.extreme&&n>14)assert.equal(t.m.value,centreTrial(model,[14,k,c,0]).m.value);
      }
    }
  }
});
