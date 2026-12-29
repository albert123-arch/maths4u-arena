import assert from "node:assert/strict";
import test from "node:test";
import {fsChiContinuousDeck as deck} from "../src/lib/public-fs-continuous-goodness-of-fit-deck";
import {continuousTrial,fsChiContinuousLabs,type FSChiContinuousModel} from "../src/lib/public-fs-continuous-goodness-of-fit-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 3.5 · Goodness of fit for continuous distributions",()=>{
  checkAdvancedHour(deck,"fs","stats_chi2_continuous",21,[
    12,[24,36,60],6,"5/2","The value is incompatible with the proposed support",
    "3/25",28,4,"1/2","The height can exceed one while the point probability is zero",
    "1/16",20,5,5,20,4,[16,16],"243/35","Reject the specified density using row 2",
    "Omit it from the calculation and the group count",25,"7/16","128/35","14.6",6,
    "The two chi-squared statistics are equal","The choice has used the observed discrepancies",15,"512/35",
    "There is evidence against the proposed rising density"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"24","36","60")&&ok(6,"0.12")&&ok(9,"0.5")&&ok(23,"256/70"));
  assert(!ok(1,"0.1")&&!ok(2,"36","24","60")&&!ok(6,"0.8")&&!ok(9,"-0.5")&&!ok(14,"2.5")&&!ok(25,"5"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 3.5 · match the area, cumulative difference and denominator to the chosen support",()=>{
  for(const key of Object.keys(fsChiContinuousLabs) as FSChiContinuousModel[]){
    const lab=fsChiContinuousLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=continuousTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      if(key==="fsWidthCounts"||key==="fsSlopeCounts"){
        near(area(c[0]),1);assert.equal(m.length,2);
        const p=key==="fsWidthCounts"?(1+j)/10:(1+j)*(2*i+1+j)/100;
        near(area(s[0]),p);near(m[0].x,s[0].lo);near(m[1].x,s[0].hi);
        near(Number(report.split("count = ")[1].slice(0,-1)),p*(key==="fsWidthCounts"?120:100));
      }
      if(key==="fsOpenCurve"){
        const p=2**(j?-i:-i-1);near(m[1].y-m[0].y,p);
        near(Number(report.split("count = ")[1].slice(0,-1)),p*160);
        near(c[0].value(i),1-2**(-i));assert.equal(m[1].open,!!j);
      }
      if(key==="fsPoolDensity"){
        assert(trial.table);
        assert.deepEqual(trial.table.rows.map(row=>+row[2]),j?[28,20,16]:[28,20,12,4]);
        assert.equal(report.includes("Combine before"),!j);
        assert.equal(report.includes("Reject H₀"),!!j&&i===8);
      }
      if(key==="fsCompareDensity"){
        assert(trial.table);
        assert.deepEqual(trial.table.rows.map(row=>+row[2]),j?[20,20,20,20]:[5,15,25,35]);
        assert.equal(report.includes("Reject H₀"),j?i<8:i>=6);
      }
    }
  }
});
