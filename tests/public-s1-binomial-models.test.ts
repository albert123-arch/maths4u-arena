import assert from "node:assert/strict";
import test from "node:test";
import {s1BinomialModelsDeck as deck} from "../src/lib/public-s1-binomial-models-deck";
import {binomialModelsTrial,s1BinomialModelsLabs,type S1BinomialModelsModel} from "../src/lib/public-s1-binomial-models-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 7.1 · sampling, paths, landings and endpoint decisions",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_bg_binomial_models",21,[
    "1/5,2/5","4,1/2","9,1/3","Six independent fair rolls, count sixes|Five independent shots at fixed p, count hits","1/2,17/50",
    "27/1024","10,135/512","405/1024","2/3","1/10","5,3/32","20,5/16","25/256,1/256","1215/4096","5,729/2048",
    "459/512","81/128","47/128","81/128","781/1024","25/32","7/8","7/32","2,4,25/32","2/5",
    "0,35/64","2,31/32","8/27","27/1024,135/512","50/57"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"0.2","0.4")&&ok(5,".5","0.34")&&ok(7,"10","270/1024")&&ok(25,"20/50"));
  assert(!ok(1,"1/3","1/3")&&!ok(2,"6","3")&&!ok(3,"9","1/6")&&!ok(5,"1/2","1/4"));
  assert(!ok(6,"135/512")&&!ok(7,"5","27/1024")&&!ok(8,"81/1024")&&!ok(9,"2")&&!ok(10,"27/1024"));
  assert(!ok(11,"5","25/256")&&!ok(12,"20","1/64")&&!ok(13,"25/256","3/32")&&!ok(14,"81/4096")&&!ok(15,"1","729/2048"));
  assert(!ok(16,"81/128")&&!ok(17,"459/512")&&!ok(18,"53/512")&&!ok(19,"459/512")&&!ok(20,"243/1024"));
  assert(!ok(21,"31/32")&&!ok(22,"25/32")&&!ok(23,"25/32")&&!ok(24,"2","5","25/32")&&!ok(25,"5/16"));
  assert(!ok(26,"0","0")&&!ok(27,"1","25/32")&&!ok(28,"4/81")&&!ok(29,"27/1024","27/1024")&&!ok(30,"50/64"));
});

test("Enumerate binary strings, verify all interval weights and follow simulated balls",()=>{
  for(const key of Object.keys(s1BinomialModelsLabs) as S1BinomialModelsModel[]){
    const {fields,result}=s1BinomialModelsLabs[key],[[,lo,hi],[,first,last],[,min,max]]=fields;
    for(let i=lo;i<=hi;i++)for(let j=first;j<=last;j++)for(let k=min;k<=max;k++){
      const v=[i,j,k,2],t=binomialModelsTrial(key,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      if(t.replace){
        const tickets=Array.from({length:6},(_,u)=>Number(u<i));
        if(j&&k)tickets.splice(tickets.indexOf(k===1?1:0),1);
        assert.equal(t.stock,tickets.length);
        assert.equal(t.marks,tickets.filter(Boolean).length);
        continue;
      }
      const hits=Array<number>(t.n+1).fill(0),orders=Array<number>(t.n+1).fill(0);
      for(let mask=0;mask<2**t.n;mask++){
        let weight=1,r=0;
        for(let b=0;b<t.n;b++)if(mask&(1<<b)){weight*=t.a;r++;}else weight*=4-t.a;
        hits[r]+=weight;
        orders[r]++;
      }
      assert.deepEqual(hits,t.weights);
      assert.equal(hits.reduce((a,b)=>a+b),t.total);
      if(t.pattern){
        assert.equal(t.route.filter(Boolean).length,i);
        assert.equal(t.ways,orders[i]);
        assert.equal(t.one*t.ways,hits[i]);
      }
      if(t.board){
        assert.equal(t.landings.reduce((a,b)=>a+b),t.balls);
        assert(t.landings[t.path[6]]>0);
        assert.equal(t.path[0],0);
        t.path.slice(1).forEach((r,h)=>assert([0,1].includes(r-t.path[h])));
        if(t.balls===2048)t.landings.forEach((w,r)=>assert(Math.abs(w/2048-hits[r]/t.total)<0.055));
      }
      const allowed=(r:number)=>t.pattern?r===i:t.board?r===t.path[6]:t.tail?
        [r<i+1,r<=i-1,r>i-1,r>=i+1][k]:r>=i+k%2&&r<=j-Math.floor(k/2);
      assert.equal(t.sum,hits.reduce((a,b,r)=>a+(allowed(r)?b:0),0));
    }
  }
});
