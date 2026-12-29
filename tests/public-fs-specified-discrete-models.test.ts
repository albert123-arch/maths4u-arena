import assert from "node:assert/strict";
import test from "node:test";
import {fsChiSpecifiedDeck as deck} from "../src/lib/public-fs-specified-discrete-models-deck";
import {specifiedTrial,fsChiSpecifiedLabs,type FSChiSpecifiedModel} from "../src/lib/public-fs-specified-discrete-models-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 3.3 · Goodness of fit for specified discrete distributions",()=>{
  checkAdvancedHour(deck,"fs","stats_chi2_specified",21,[
    "Each symbol has probability one quarter",35,2,8,"Only the second sample gives evidence against uniformity",
    4,"3/8","5.12","136/15","The data challenge the specified binomial law",
    "1/16",[3,6],12,"105/8","Combining hides the imbalance inside the tail",
    "36.788","1 − 2.5 exp(−1)","16.060",3,"7.870",24,"0–1, 2, 3–4",[27,24,13],"4.9",8,
    "Reject at 5% but not at 1%","The test alone does not identify the cause",20,"6.4",
    "There is insufficient evidence against this waiting-time model"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(7,"6/16")&&ok(8,"128/25")&&ok(9,"272/30")&&ok(23,"27","24","13"));
  assert(!ok(7,"1/8")&&!ok(12,"6","3")&&!ok(16,"36.79")&&!ok(20,"7.871")&&!ok(25,"7"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}
import {binomialCells,poissonCells,waitingCells,expectedCounts} from "../src/lib/public-fs-discrete";

test("full support and genuine tail probabilities",()=>{
  assert.throws(()=>expectedCounts(60,[.5,.25]));
  assert.throws(()=>poissonCells(0,3));assert.throws(()=>waitingCells(1,2));assert.throws(()=>binomialCells(2.5,.4));
  for(const p of [.2,.45,.7]){
    const a=binomialCells(6,p),b=waitingCells(p,7);
    near(a.reduce((v,x,i)=>v+i*x,0),6*p);near(b.at(-1)!,(1-p)**6);
    near(a.reduce((x,y)=>x+y),1);near(b.reduce((x,y)=>x+y),1);
  }
  near(poissonCells(2,3)[3],1-5*Math.exp(-2));
});
test("9231 FS 3.3 · complete the discrete support before selecting the upper tail",()=>{
  for(const key of Object.keys(fsChiSpecifiedLabs) as FSChiSpecifiedModel[]){
    const lab=fsChiSpecifiedLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=specifiedTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      assert.equal(m.length,0);assert(trial.table);
      const e=trial.table.rows.map((_,r)=>c[2*r+1].value(r+1));
      const obs=trial.table.rows.map(v=>Number(v[1]));
      if(key==="fsUniformFaces"){assert.deepEqual(e,Array(4).fill(25*(1+j)));assert.equal(obs[0],(28+i)*(1+j))}
      if(key==="fsBatchThree"){
        const p=j?.4:.5;
        e.forEach((v,k)=>near(v,80*[1,3,3,1][k]*p**k*(1-p)**(3-k)));
        assert.equal(obs[0],10+i);
      }
      if(key==="fsWaitTail"){
        assert.deepEqual(e,j?[48,24,12,12]:[48,24,12,6,6]);
        if(j)assert.match(report,/χ² = 1.125. df = 3/);
        else assert.equal(obs[4],8-i);
      }
      if(key==="fsEventTail"){
        near(e.at(-1)!,100*(1-(j?2.5:8/3)/Math.E));
        assert.equal(report.includes("Combine"),!j);assert.equal(obs[0],38+i);
      }
      if(key==="fsEndPairs"){
        assert.deepEqual(e,j?[20,24,20]:[4,16,24,16,4]);
        if(j)assert.equal(report.includes("Reject H₀"),i>=6);
      }
    }
  }
});
