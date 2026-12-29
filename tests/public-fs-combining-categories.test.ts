import assert from "node:assert/strict";
import test from "node:test";
import {fsChiPoolingDeck as deck} from "../src/lib/public-fs-combining-categories-deck";
import {chiPoolingTrial,fsChiPoolingLabs,type FSChiPoolingModel} from "../src/lib/public-fs-combining-categories-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 3.2 · Combining categories and degrees of freedom",()=>{
  checkAdvancedHour(deck,"fs","stats_chi2_pooling",21,[
    4,"No merge is required","4.9",63,"A single group of 10 minutes or more",
    [8,8],"2/15",8,"7/4",0,3,1,[5,8],"1/4",3,3,3,4,"There is no positive reference row",9,
    "2 and at least 3","15/4",0,"16/3","Use only the grouped statistic and do not reject",
    "It cannot check that internal split separately","The chosen grouping depends on the observed discrepancies",
    [3,2],"25/3","Evidence against the proposed grouped probabilities"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(7,"4/30")&&ok(9,"1.75")&&ok(13,"5","8")&&ok(29,"50/6"));
  assert(!ok(1,"2")&&!ok(3,"5")&&!ok(13,"8","5")&&!ok(17,"4")&&!ok(24,"109/12")&&!ok(28,"2","3"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}
import {combine} from "../src/lib/public-fs-classes";

test("a partition must cover every category once and leave a usable row",()=>{
  const o=[1,3,9,7],e=[2,2,8,8];
  assert.throws(()=>combine(o,e,[2,1],["A","B"]));
  assert.throws(()=>combine(o,e,[2,0,2],["A","B","C"]));
  assert.match(combine(o,e,[2,2],["A","B"]).result,/Expected count below/);
  assert.match(combine(o,e,[3,1],["A","B"],1).result,/No positive/);
  assert.deepEqual(o,[1,3,9,7]);assert.deepEqual(e,[2,2,8,8]);
});
test("9231 FS 3.2 · merge the same groups in both columns before recomputing the statistic and row",()=>{
  for(const key of Object.keys(fsChiPoolingLabs) as FSChiPoolingModel[]){
    const lab=fsChiPoolingLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=chiPoolingTrial(key,[i,j,2]),{chart:g,report}=trial;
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
        const rows=trial.table.rows,n=rows.length;
        assert.equal(c.length,2*n);assert.equal(s.length,c.length);
        assert.equal(new Set(rows.map(r=>r[0])).size,n);
        let N=0,E=0,stat=0;
        for(let k=0;k<n;k++){
          const o=c[2*k].value(k+1),e=c[2*k+1].value(k+1);
          assert(Number.isInteger(o)&&o>=0&&e>0);
          near(Number(rows[k][1]),o);
          near(Number(rows[k][2]),e,.000501);
          near(Number(rows[k][3]),(o-e)**2/e,.0000501);
          near(area(s[2*k]),.35*o);near(area(s[2*k+1]),.35*e);
          assert.equal(c[2*k+1].second,true);
          N+=o;E+=e;stat+=o**2/e;
        }
        near(N,E,1e-7);
        if(report.includes("χ² = "))near(Number(report.match(/χ² = (\d+(?:\.\d+)?)/)?.[1]),stat-N,.000051);
      }
      if(key==="fsDegreesLeft"){
        near(m[0].y,i+1-j);near(c[0].value(i+2),m[0].y);
        assert.equal(report.includes("No valid row"),i+1<=j);
      }else{
        assert(trial.table);
        const n=trial.table.rows.length;
        if(key==="fsRareCheck")assert.equal(report.includes("Combine"),i<4);
        if(key==="fsMergeTail"&&j){assert.equal(n,4);assert.match(report,/χ² = 1.75. df = 3/)}
        if(key==="fsBothEnds"){
          assert.equal(n,6-j);assert(report.startsWith("Small expectations = "+[3,1,0][j]));
          assert.equal(report.includes("df = 3"),j===2);
        }
        if(key==="fsAfterPooling"){
          if(j)assert.match(report,/3.75. Expected count below 5/);
          else assert.equal(report.includes("Reject H₀"),(i+2)**2/12>5.991);
        }
      }
    }
  }
});
