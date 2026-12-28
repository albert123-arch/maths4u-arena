import assert from "node:assert/strict";
import test from "node:test";
import {s1FiniteExperimentsDeck as deck} from "../src/lib/public-s1-finite-experiments-deck";
import {finiteExperimentsTrial,s1FiniteExperimentsLabs,type S1FiniteExperimentsModel} from "../src/lib/public-s1-finite-experiments-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 6.2 · sums, signed gaps, extremes, repeated factors and unequal success counts",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_dist_finite_experiments",21,[
    [12,6],[2,3,3],"2/3","4|5","9/2","1/8,1/8","1/4,3/8","5/4","5/2,15/16",
    "The signed mean is zero.|The second moments are equal.|The absolute mean is positive.",
    "9/16,5/16","9/16,5/16",[7,5,3,1],"15/8,25/8","1/4","1/4","1/4,1/16","5/8","6,7/4","3/16",
    "6/125,24/125","37/125","58/125,82/125","9/5","97/25,16/25","24/125,27/125",
    "There are eight complete paths.|There are four possible success counts.|Each path weight uses the rate for its own trial.",
    "5/9,22/9","0,1/4","46/125,7/5"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"12","6")&&ok(7,".25",".375")&&ok(9,"2.5","0.9375")&&ok(22,".296")&&ok(30,".368","1.4"));
  assert(!ok(1,"6","12")&&!ok(2,"3","3","2")&&!ok(3,"5/6")&&!ok(5,"4"));
  assert(!ok(6,"1/4","1/4")&&!ok(7,"1/2","3/8")&&!ok(8,"0")&&!ok(9,"5/2","5/2"));
  assert(!ok(11,"9/16","9/16")&&!ok(12,"1/4","1/4")&&!ok(13,"1","3","5","7")&&!ok(14,"25/8","15/8")&&!ok(15,"25/36"));
  assert(!ok(16,"1/9")&&!ok(17,"1/8","1/16")&&!ok(18,"3/4")&&!ok(19,"7","7/4")&&!ok(20,"2/16"));
  assert(!ok(21,"24/125","6/125")&&!ok(22,"3/8")&&!ok(23,"58/125","58/125")&&!ok(24,"2"));
  assert(!ok(25,"97/25","81/25")&&!ok(26,"27/125","27/125"));
  assert(!ok(28,"1/3","2")&&!ok(29,"1/16","1/4")&&!ok(30,"46/125","1.5"));
});

test("Audit all score weights with diagonals, nested squares, factor counts and a 125-point sample space",()=>{
  for(const name of Object.keys(s1FiniteExperimentsLabs) as S1FiniteExperimentsModel[]){
    const {fields,result}=s1FiniteExperimentsLabs[name],[[,l,h],[,u,w],[,a,b]]=fields;
    for(let k=u;k<=w;k++)for(let c=a;c<=b;c++)for(let z=l;z<=h;z++){
      const v=[z,k,c,2],t=finiteExperimentsTrial(name,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      const all=t.trials?125:t.a.length*t.b.length;
      assert.equal(t.m.total,all);
      assert.equal(new Set(t.scores).size,t.scores.length);
      const independent=[0,0,0,0];
      if(t.trials){
        for(let i=0;i<125;i++)independent[Number(i%5<z)+Number(Math.floor(i/5)%5<k)+Number(Math.floor(i/25)<c)]++;
        assert.deepEqual(t.counts,independent);
        assert.equal(t.m.first,25*(z+k+c));
      }
      const expected=(x:number)=>{
        if(t.sums)return Math.max(0,Math.min(k,x-1)-Math.max(1,x-c)+1);
        if(t.gap)return x<0&&!c?0:Math.max(0,k-Math.abs(x))*(c||!x?1:2);
        if(t.extreme)return x<1||x>k?0:c?x*x-(x-1)**2:(k+1-x)**2-(k-x)**2;
        if(t.labels){
          const freq=new Map<number,number>();
          for(const n of t.b)freq.set(n,(freq.get(n)??0)+1);
          return t.a.reduce((s,n)=>s+(n?(freq.get(x/n)??0):x===0?4:0),0);
        }
        return independent[x]??0;
      };
      assert.deepEqual(t.scores.map(expected),t.counts);
      assert.equal(t.selected,expected(z));
      const mean=t.m.first/all;
      const direct=t.scores.reduce((s,x)=>s+(x-mean)**2*expected(x),0)/all;
      assert(Math.abs(direct-t.m.spread/all**2)<1e-10);
    }
  }
});
