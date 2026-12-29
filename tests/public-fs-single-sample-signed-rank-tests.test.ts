import assert from "node:assert/strict";
import test from "node:test";
import {fsNonparamSignedDeck as deck} from "../src/lib/public-fs-single-sample-signed-rank-tests-deck";
import {signedTrial,fsNonparamSignedLabs,type FSNonparamSignedModel} from "../src/lib/public-fs-single-sample-signed-rank-tests-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 4.4 · Single-sample Wilcoxon signed-rank tests",()=>{
  checkAdvancedHour(deck,"fs","stats_nonparam_signed",21,[
    "The population median is 40 N",-7,39,-5,-5,27,9,34,[2,34],15,
    512,"1/512",2,"7/512","Sample A","A small Q","There is evidence of higher median output",
    "5/128",31,"7/128",4,"7/128",3,"There is insufficient evidence of a change",
    "5/128","Single-sample sign test",41,-5,31,"Insufficient evidence that median fill differs from 40 ml"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(9,"2","34")&&ok(12,"2/1024")&&ok(18,"10/256")&&ok(22,"14/256"));
  assert(!ok(4,"5")&&!ok(7,"-9")&&!ok(9,"34","2")&&!ok(14,"2/512")&&!ok(19,"5")&&!ok(22,"7/256"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}
import {rankLaw,signedTest} from "../src/lib/public-fs-wilcoxon";

test("9231 FS 4.4 · enumerate all small-sample tables and check both directional boundaries",()=>{
  for(let n=1;n<=12;n++){
    const counts=Array<number>(1+n*(n+1)/2).fill(0);
    for(let mask=0;mask<2**n;mask++){
      let sum=0;
      for(let i=0;i<n;i++)if(mask&(1<<i))sum+=i+1;
      counts[sum]++;
    }
    assert.deepEqual(rankLaw(n),counts);
    const d=Array.from({length:n},(_,i)=>i+1);
    for(const side of ["higher","lower","two"] as const){
      const {cut,patterns,favourable}=signedTest(d,side);
      assert.equal(patterns,2**n);
      assert.equal(favourable,side==="higher"?1:side==="lower"?patterns:2);
      const size=(k:number)=>counts.slice(0,k+1).reduce((x,y)=>x+y,0)*(side==="two"?2:1)/patterns;
      assert(size(cut)<=.05&&size(cut+1)>.05);
    }
  }
  assert.equal(signedTest([-1,-2,3],"two").favourable,8);
  assert.equal(signedTest([1,2,3,4,5,6,7,8,9,10],"higher").cut,10);
  assert.throws(()=>signedTest([2,-2],"lower"));assert.throws(()=>signedTest([0],"two"));
  assert.throws(()=>rankLaw(31));assert.throws(()=>signedTest([1,2],"two",.5));
});
test("9231 FS 4.4 · absolute ranks retain the observation order, signs and exact tails",()=>{
  for(const key of Object.keys(fsNonparamSignedLabs) as FSNonparamSignedModel[]){
    const lab=fsNonparamSignedLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=signedTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      const d=trial.table.rows.map(row=>Number(row[2]));
      const a=signedTest(d,key==="fsRankDirection"&&j?"lower":key==="fsRankSides"&&j?"two":"higher");
      d.forEach((x,k)=>{
        const rank=1+d.filter(y=>Math.abs(y)<Math.abs(x)).length;
        assert.equal(Number(trial.table!.rows[k][1]),40+x);
        assert.equal(Number(trial.table!.rows[k][3]),Math.sign(x)*rank);
        assert.equal(c[k].value(k+1),Math.sign(x)*rank);
      });
      assert(report.includes("P = "+a.P+". Q = "+a.Q+"."));
      if(key==="fsRankWeight")assert(a.S===8&&a.Q===1+i);
      if(key==="fsRankDirection"||key==="fsRankSides"){
        const cut=key==="fsRankSides"&&j?3:5;
        assert.equal(a.cut,cut);
        assert.equal(report.endsWith(" Reject."),cut>=(key==="fsRankDirection"&&j?36-i:i));
      }
    }
  }
});
