import assert from "node:assert/strict";
import test from "node:test";
import {fsNonparamIntroDeck as deck} from "../src/lib/public-fs-understanding-non-parametric-tests-deck";
import {nonparamTrial,fsNonparamIntroLabs,type FSNonparamIntroModel} from "../src/lib/public-fs-understanding-non-parametric-tests-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 4.1 · Understanding non-parametric tests",()=>{
  checkAdvancedHour(deck,"fs","stats_nonparam_introduction",21,[
    7,[11,7],"It addresses a different population quantity","One-sample t-test","A symmetric population need not be normal",
    4,3,0,"1/2","Single-sample sign test",4,-4,[16,5],[11,10],"Single-sample Wilcoxon signed-rank test",
    "3.5",3,2,"Paired sign test","The population distribution of paired differences","Wilcoxon rank-sum test",
    [1,4,6],17,17,"The population distributions are identical","Comparable shapes and spreads apart from a shift",
    "Sorting does not create a meaningful match",12,"Wilcoxon matched-pairs signed-rank test","A one-sided single-sample sign test"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"11","7")&&ok(9,"0.5")&&ok(13,"16","5")&&ok(16,"7/2"));
  assert(!ok(2,"7","11")&&!ok(12,"4")&&!ok(13,"5","16")&&!ok(16,"3")&&!ok(22,"1","2","3")&&!ok(28,"24"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}
import {positiveCount,signedRanks,pooledRanks,median} from "../src/lib/public-fs-ranks";

test("these rank models use nonzero differences and distinct absolute or pooled ranks",()=>{
  assert.throws(()=>positiveCount([1,0]));assert.throws(()=>signedRanks([-2,2]));
  assert.throws(()=>pooledRanks([1,4],[4,7]));assert.throws(()=>median([]));
  near(median([5,1,4,3]),3.5);
  const {Rm,reverse,W}=pooledRanks([3,5,8,9],[1,2,4]);assert.deepEqual([Rm,reverse,W],[7,17,7]);
  const {S,P,Q,T}=signedRanks([-6,2,-1,4,7,-3,5]);assert.deepEqual([S,P,Q,T],[4,18,10,10]);
});
test("9231 FS 4.1 · distinguish medians, signs, signed ranks and two independent group sums",()=>{
  for(const key of Object.keys(fsNonparamIntroLabs) as FSNonparamIntroModel[]){
    const lab=fsNonparamIntroLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=nonparamTrial(key,[i,j,2]),{chart:g,report}=trial;
      const {X,Y,trace,fill}=graphScale(g),{curves:c,shades:s=[],marks:m=[]}=g;
      assert.equal(lab.result([i,j,2]),report);
      katex.renderToString(trial.formula,{strict:"error",throwOnError:true});
      for(const q of [...c,...s]){
        assert(q.lo<=q.hi&&X(q.lo)>=71.999&&X(q.hi)<=396.001);
        for(let k=0;k<=16;k++){
          const x=q.lo+(q.hi-q.lo)*k/16;
          const y=Y(q.value(x));
          assert(y>=62.999&&y<=274.001,key+" "+i+" "+j+" @"+x+" "+y);
        }
        assert.doesNotMatch(trace(q),/NaN|Infinity/);
      }
      for(const b of s)assert.doesNotMatch(fill(b),/NaN|Infinity/);
      for(const p of m)assert(X(p.x)>=71.999&&X(p.x)<=396.001&&Y(p.y)>=62.999&&Y(p.y)<=274.001);
      if(trial.table){
        assert(trial.table.rows.length===c.length&&s.length===c.length);
        for(let k=0;k<c.length;k++){
          const h=c[k].value(k+1);
          near(area(s[k]),.56*h);near(c[k].lo,k+.72);near(c[k].hi,k+1.28);
        }
        assert.equal(m.length,0);
      }
      assert(trial.table);
      const rows=trial.table.rows,bars=c.map((v,k)=>v.value(k+1));
      if(key==="fsResistantCentre"){
        assert.deepEqual(bars,[3-2*j,4,6,7,8,10,11+4*i]);
        assert(report.endsWith("Median = 7."));
        near(Number(report.split(" = ")[1].split(". Median")[0]),(49+4*i-2*j)/7,.000501);
      }
      if(key==="fsOnlySigns"){
        const count=bars.filter(x=>x>0).length;
        assert(report.startsWith("Positive signs = "+count));
        assert.equal(count,i<3?5:i<7?4:3);
      }
      if(key==="fsRankInformation"){
        const d=rows.map(r=>Number(r[1]));
        const ranks=d.map(x=>Math.sign(x)*(1+d.filter(v=>Math.abs(v)<Math.abs(x)).length));
        assert.deepEqual(bars,ranks);
        const P=ranks.reduce((p,v)=>p+Math.max(0,v),0);
        assert.equal(report,"S = "+(4-j)+". P = "+P+". Q = "+(21-P)+".");
      }
      if(key==="fsMatchedOrientation"){
        rows.forEach((r,k)=>near((Number(r[2])-Number(r[1]))*(1-2*j),bars[k]));
        assert(report.includes("Median D = "+bars.sort((a,b)=>a-b)[2]+"."));
      }
      if(key==="fsSeparateSamples"){
        const A=rows.reduce((p,r,i)=>p+(r[1]==="A"?i+1:0),0);
        assert.equal(report,"A rank sum = "+A+". B rank sum = "+(28-A)+".");
        assert(bars.every((v,k)=>!k||v>bars[k-1]));
        rows.forEach((r,k)=>assert.equal(c[k].second,r[1]==="B"));
      }
    }
  }
});
