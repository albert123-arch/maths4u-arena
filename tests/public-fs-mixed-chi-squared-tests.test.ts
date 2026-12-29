import assert from "node:assert/strict";
import test from "node:test";
import {fsChiMixedDeck as deck} from "../src/lib/public-fs-mixed-chi-squared-tests-deck";
import {mixedTrial,fsChiMixedLabs,type FSChiMixedModel} from "../src/lib/public-fs-mixed-chi-squared-tests-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 3.10 · Mixed examination problems",()=>{
  checkAdvancedHour(deck,"fs","stats_chi2_mixed",21,[
    "A test of independence on the two-way table",[20,40,20],"6.075","14.5",
    "The overall allocation and its association with source are different claims","1/2",[4,4],27,"7/4",
    "Insufficient evidence against the geometric family",[12,2],"12.851",
    "Use unrounded cumulative differences until the final statistic",1,"Only the fitted-family test rejects",
    4,[14,26,20],"7.2",30,"The data suggest an association between hub and any delay",
    "1/16",[5,15,60],"13/60",6,[9,56],"104/15","0.01 < p < 0.05",9,2,
    "The test gives insufficient evidence against a geometric law at 5%"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"20","40","20")&&ok(3,"243/40")&&ok(9,"1.75")&&ok(25,"9","56"));
  assert(!ok(4,"20")&&!ok(7,"4","8")&&!ok(11,"12","4")&&!ok(12,"12.85")&&!ok(24,"5")&&!ok(29,"3"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 3.10 · select the intended null model and test using complete grouped observations",()=>{
  for(const key of Object.keys(fsChiMixedLabs) as FSChiMixedModel[]){
    const lab=fsChiMixedLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=mixedTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      if(trial.table?.caption.startsWith("Observed /")){
        const table=trial.table,r=table.rows.length-1,w=table.head.length-2;
        const o=table.rows.slice(0,r).map(row=>row.slice(1,-1).map(v=>Number(v.split(" / ")[0])));
        const rows=o.map(row=>row.reduce((a,b)=>a+b)),cols=o[0].map((_,k)=>o.reduce((a,b)=>a+b[k],0)),N=rows.reduce((a,b)=>a+b);
        assert.equal(m.length,0);assert.equal(c.length,2*r*w);assert.equal(s.length,c.length);
        assert.deepEqual(table.rows.at(-1)!.slice(1).map(Number),[...cols,N]);
        let delta=-N,small=0;
        for(let u=0;u<r;u++){
          assert.equal(Number(table.rows[u].at(-1)),rows[u]);
          for(let v=0;v<w;v++){
            const k=u*w+v,E=rows[u]*cols[v]/N,x=o[u][v];
            if(E<5)small++;
            near(c[2*k].value(k+1),x);near(c[2*k+1].value(k+1),E);
            near(area(s[2*k]),.35*x);near(area(s[2*k+1]),.35*E);
            near(Number(table.rows[u][v+1].split(" / ")[1]),E,.000501);
            delta+=N*x*x/(rows[u]*cols[v]);
          }
        }
        if(small){
          assert(report.includes("Expected cells below 5 = "+small));
          assert(!report.includes("χ² = "));
        }else{
          assert(report.includes("df = "+(r-1)*(w-1)+"."));
          near(Number(report.match(/χ² = (\d+(?:\.\d+)?)/)?.[1]),delta,.000051);
        }
      }
      if(trial.table&&!trial.table.caption.startsWith("Observed /")){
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
      assert(trial.table);
      if(key==="fsSelectQuestion"){
        assert.equal(trial.table.caption.startsWith("Observed /"),!!j);
        near(c[0].value(1),j?10+i:22+i);
        near(c[1].value(1),j?(22+i)/2:20);
        assert.equal(report.includes("Reject H₀"),!j&&i>=4);
      }
      if(key==="fsRepairWait"){
        const counts=trial.table.rows.map(row=>+row[1]);
        assert.deepEqual(counts,j?[30+i,18-i,7,9]:[30+i,18-i,7,5,4]);
        if(!j)assert(counts.reduce((n,v,k)=>n+(k+1)*v,0)<=128);
        assert.equal(report.includes("df = 2"),!!j);
      }
      if(key==="fsFitAudit"){
        near(c[1].value(1),81*.158655253931457);near(c[3].value(2),81*.341344746068543);
        assert(report.includes("df = "+(j?3:1)));
        assert.equal(report.includes("Reject H₀"),i>=(j?5:3));
      }
      if(key==="fsDispatchAudit"){
        assert.equal(report.includes("below 5 = 3"),!j);
        assert.equal(report.includes("Reject H₀"),!!j&&i>=6);
      }
      if(key==="fsAreaDecision"){
        near(c[0].value(1),(5+i)*(j+1));
        assert.equal(report.includes("Reject H₀"),i>=(j?4:6));
      }
    }
  }
});
