import assert from "node:assert/strict";
import test from "node:test";
import {fsNonparamRankSumDeck as deck} from "../src/lib/public-fs-wilcoxon-rank-sum-tests-deck";
import {rankSumTrial,fsNonparamRankSumLabs,type FSNonparamRankSumModel} from "../src/lib/public-fs-wilcoxon-rank-sum-tests-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 4.7 · Wilcoxon rank-sum tests",()=>{
  checkAdvancedHour(deck,"fs","stats_nonparam_rank_sum",21,[
    "Wilcoxon rank-sum test",5,16,39,17,7,31,[13,24],34,14,"Group B",13,"Evidence that A tends to be stronger",31,13,
    210,2,"1/30","1/15",12,19,[36,19],"1/21","Insufficient evidence of a difference",105,
    "Comparable distribution shapes and spreads","19/252",4,13,"Insufficient evidence of a shift at 5%"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(18,"7/210")&&ok(19,"14/210")&&ok(23,"12/252"));
  assert(!ok(4,"28")&&!ok(8,"24","13")&&!ok(14,"13")&&!ok(17,"4")&&!ok(18,"3/210")&&!ok(22,"19","36"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}
import {allocationLaw,allocationTail} from "../src/lib/public-fs-rank-sum";

test("9231 FS 4.7 · all allocation counts and table directions",()=>{
  for(const [m,n,one,two] of [[4,5,12,11],[4,6,13,12],[5,5,19,17],[5,7,21,20],[6,8,31,29],[7,9,43,40],[8,10,56,53],[10,10,82,78]]){
    const counts=allocationLaw(m,n),direct=Array<number>(counts.length).fill(0);
    const choose=(r:number,need:number,s:number)=>{
      if(!need){direct[s]++;return}
      for(let x=r;x<=m+n+1-need;x++)choose(x+1,need-1,s+x);
    };
    choose(1,m,0);assert.deepEqual(counts,direct);
    assert.equal(allocationTail(m,n,one,"low").cut,one);
    assert.equal(allocationTail(m,n,two,"both").cut,two);
    assert.deepEqual(allocationTail(m,n,one,"low"),allocationTail(m,n,m*(m+n+1)-one,"high"));
    assert(!allocationTail(m,n,two+1,"both").reject);
  }
  assert.equal(allocationTail(4,6,22,"both").ways,210);
  assert.equal(allocationTail(1,1,1,"low").cut,null);
  assert.throws(()=>allocationLaw(5,4));assert.throws(()=>allocationTail(4,6,9,"low"));
});
test("9231 FS 4.7 · rank the pooled values and keep the group identity through a reversal",()=>{
  for(const key of Object.keys(fsNonparamRankSumLabs) as FSNonparamRankSumModel[]){
    const lab=fsNonparamRankSumLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=rankSumTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      const {rows}=trial.table;
      assert.equal(rows.length,10);
      let A=0,B=0;
      rows.forEach(([r,value,group,rev],k)=>{
        assert.equal(+r,k+1);assert.equal(+rev,10-k);
        if(k)assert(+value>+rows[k-1][1]);
        if(group==="A")A+=k+1;else B+=k+1;
        assert.equal(c[k].second,group==="B");
        near(c[k].value(k+1),key==="fsReverseRanks"&&j?Number(rev):Number(value));
      });
      assert(report.includes("A = "+A+". B = "+B+"."));
      if(key==="fsReverseRanks")assert(A===34-i&&report.includes("Reversed A = "+(10+i)+"."));
      if(key==="fsSmallB"){
        assert.equal(B,10+i);assert.equal(report.endsWith(" Reject."),j===0&&i<=3);
      }
      if(key==="fsPoolSides"){
        assert.equal(A,10+i);assert.equal(report.endsWith(" Reject."),i<=3-j);
      }
      if(key==="fsEqualGroups"){
        assert.equal(A,15+i);assert.equal(report,rankSumTrial(key,[i,0,2]).report);
        assert.equal(report.endsWith(" Reject."),i<=4);
      }
    }
  }
});
