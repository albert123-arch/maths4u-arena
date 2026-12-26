import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amInfiniteSeriesDeck as deck} from "../src/lib/public-am-infinite-series-deck";
import {amInfiniteSeriesLabs,limitExperiment,infiniteClues,solveLimitClue,exactNumber,type AmInfiniteSeriesModel} from "../src/lib/public-am-infinite-series-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

function totals(a:number,step:number,n:number,ap=false){
  const sums:number[]=[];
  let value=0,t=a;
  for(let i=0;i<n;i++){
    value+=t;
    sums.push(value);
    t=ap?t+step:t*step;
  }
  return sums;
}
const labAt=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return limitExperiment(q.model as AmInfiniteSeriesModel,q.seed);
};

test("0606 12.5 · 60 minutes, exact answers, sign, strict bounds and solution order",()=>{
  checkAdditionalHour(deck,"series-infinite-series",21,[
    [20,30],[-9,-16],"The fourth partial sum is 30.|The additions grow and the totals have no finite limit.",
    [3.75,.25],[4.5,6.75],"~-3/4~|~0~","The partial sum is ~6n~, so there is no finite limit.",[6,0],
    "The terms grow in magnitude and do not approach zero.",[-2,6],"The limiting sum is 4.|The odd partial sums lie above 4.",
    [12,10.5],[12,.25],.1875,"The whole area is 24.|There is a positive gap after every finite count.",[36,84],
    [12,13.5,-1.5],[-12,-.75],[7,.125],[4.5,-3.375],"Only at position 1.",[.25,3],[.25,12,.75,4],
    [.5,6],[-.25,20],"The largest possible second term is 3.",[-.5,30,.5,10],
    "The terms grow in magnitude.|The series has no sum to infinity.",[8,7.5,.5],[.25,24,.75,8]
  ]);
  const good=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(!good(1,"8","10")&&!good(2,"9","16")&&good(4,"15/4","1/4")&&!good(5,"6","6"));
  assert(!good(6,"~-3/4~")&&!good(8,"3","3")&&!good(10,"-1","1")&&!good(11,"The limiting sum is 4."));
  assert(!good(12,"12","12")&&good(13,"12","1/4")&&good(14,"3/16")&&!good(14,"1/64")&&!good(16,"36","72"));
  assert(!good(17,"12","13.5","1.5")&&good(18,"-12","-3/4")&&!good(19,"6","1/4")&&good(20,"9/2","-27/8"));
  assert(!good(22,"3","1/4")&&good(23,"1/4","12","3/4","4")&&!good(24,"1","0")&&!good(25,"5/4","-4"));
  assert(!good(27,"1/2","10","-1/2","30")&&!good(29,"8","7.5","-0.5")&&!good(30,"3/4","8","1/4","24"));
  assert.equal(deck.groups.at(-1)?.start,28);
  assert.deepEqual([1,2,3,4,5,8,12,17,18,20,29].map(i=>labAt(i).value),[20,-16,30,3.75,6.75,6,10.5,13.5,-11.25,11.375,7.5]);
  assert.deepEqual([14,17,18,19,20,29].map(i=>labAt(i).remainder),[.1875,-1.5,-.75,.25,-3.375,.5]);
  assert.equal(labAt(16).limit,36);
  assert.equal(labAt(25).trial,-5);
  assert(!labAt(25).fits);
});

test("0606 12.5 · every model setting, exact partial sums, limits, remainders and strict boundaries",()=>{
  const seen=new Set<string>();
  for(const [key,lab] of Object.entries(amInfiniteSeriesLabs)){
    function scan(v:number[]){
      if(v.length<lab.fields.length){
        const [,lo,hi,step]=lab.fields[v.length];
        for(let i=lo;i<=hi;i+=step)scan([...v,i]);
        return;
      }
      const d=limitExperiment(key as AmInfiniteSeriesModel,v);
      assert.equal(d.report,lab.result(v));
      assert.doesNotMatch(d.report,/NaN|Infinity|undefined/);
      for(const tex of d.reason)if(!seen.has(tex)){
        katex.renderToString(tex,{throwOnError:true,strict:"error"});
        seen.add(tex);
      }
      if(d.mode!==2)return;
      if(d.inverse){
        const term=d.total*(1-d.r);
        const target=d.name==="First term"?term:d.name==="Second term"?term*d.r:term+term*d.r;
        assert.equal(d.trial,target);
        assert.equal(d.fits,d.ratios.includes(d.r));
        return;
      }
      assert.deepEqual(d.sums,totals(d.a,d.r,d.n,d.ap));
      assert.equal(d.converges,!d.ap&&d.r>-1&&d.r<1);
      if(d.limit===null){
        assert.equal(d.label,"none");
        assert.equal(d.remainder,null);
        return;
      }
      const [p,q="1"]=d.label.split("/");
      assert.equal(Number(p)/Number(q),d.limit);
      assert(Math.abs(d.limit-d.r*d.limit-d.a)<1e-11);
      assert(Math.abs(d.value+d.limit*d.r**d.n-d.limit)<1e-11);
      if(d.disc){
        assert(d.remainder!>0);
        assert.equal(d.remainder!/d.limit,d.r**d.n);
      }
      if(d.tail)assert.equal(d.remainder!,d.limit*d.r**d.n);
    }
    scan([]);
  }
  for(const r of [-1,1,-1.25,1.25])assert.equal(limitExperiment("amLimitTest",[r,6,2]).limit,null);
  assert.equal(limitExperiment("amLimitTest",[0,5,2]).limit,6);
  assert.equal(limitExperiment("amLimitTest",[-.75,4,2]).label,"24/7");
  assert.equal(exactNumber(-3.375),"-27/8");
});

test("0606 12.5 · every inverse branch, an excluded root, tangency and impossible data",()=>{
  const valid=[[.25],[.25,.75],[.5],[-.25],[],[-.5,.5],[.25,.75],[-.5],[]];
  for(const [i,c] of infiniteClues.entries()){
    const [kind,total,value]=c;
    const {ratios,starts,candidates}=solveLimitClue(c);
    assert.deepEqual(ratios,valid[i]);
    for(const r of candidates){
      const a=total-r*total;
      const result=kind==="First term"?a:kind==="Second term"?a*r:a+a*r;
      assert.equal(result,value);
    }
    assert.deepEqual(starts,ratios.map(r=>total-r*total));
    assert(ratios.every((r,i)=>starts[i]/(1-r)===total));
  }
  assert.deepEqual(labAt(25).candidates,[-.25,1.25]);
  assert.deepEqual(labAt(27).starts,[30,10]);
  assert.deepEqual(solveLimitClue(infiniteClues[8]).candidates,[-1]);
});

test("0606 12.5 · examples, gaps and independent study",()=>{
  assert.deepEqual(totals(-4,.5,4),[-4,-6,-7,-7.5]);
  assert.deepEqual(totals(6,-.5,4),[6,3,4.5,3.75]);
  assert.equal(6-totals(3,.5,2)[1],1.5);
  assert.deepEqual(totals(14,-.75,2).map(x=>8-x),[-6,4.5]);
  assert.equal(36*(-.5),-18);
  assert.deepEqual(totals(20,-1,4),[20,0,20,0]);
  assert.deepEqual(totals(7,-1,4),[7,0,7,0]);
  assert.equal(totals(8,.5,10).findIndex(s=>16-s<.25)+1,7);
  assert.equal(totals(15,.25,8).findIndex(s=>20-s<.1)+1,4);
  for(const [r,a] of [[-.5,60],[.5,20]]){
    assert.equal(a/(1-r),40);
    assert.equal(a+a*r,30);
  }
});
