import assert from "node:assert/strict";
import test from "node:test";
import {fsChiEstimatedDeck as deck} from "../src/lib/public-fs-estimated-discrete-models-deck";
import {fittedTrial,fsChiEstimatedLabs,type FSChiEstimatedModel} from "../src/lib/public-fs-estimated-discrete-models-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 3.4 · Goodness of fit with estimated parameters",()=>{
  checkAdvancedHour(deck,"fs","stats_chi2_estimated",21,[
    120,"2/5","0.45","28.8","A binomial law with three trials and some common p",
    1,3,"55.182",2,"The fitted rate stays fixed but the statistic can change",
    155,"1/2","80/163",5,30,"1/2","64/15",[1,2],"Reject the fitted family using row 1",0,
    "1/5",4,[34,36],"There is no valid chi-squared reference row",125,1,
    "There is insufficient evidence against a Poisson model","1/2",4,"There is evidence against the binomial family at 5%"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"120/300")&&ok(4,"144/5")&&ok(13,"160/326")&&ok(18,"1","2"));
  assert(!ok(2,"1.2")&&!ok(8,"55.18")&&!ok(12,"2")&&!ok(18,"2","1")&&!ok(23,"36","34")&&!ok(25,"124"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 3.4 · recover a parameter from raw data before revisiting the final cell count",()=>{
  for(const key of Object.keys(fsChiEstimatedLabs) as FSChiEstimatedModel[]){
    const lab=fsChiEstimatedLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=fittedTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      const o=trial.table.rows.map(v=>Number(v[1])),e=o.map((_,k)=>c[2*k+1].value(k+1));
      const total=(v:number[])=>v.reduce((s,n,k)=>s+n*k,0);
      if(key==="fsThreeEstimate"){
        near(total(o),120+3*i);near(total(e),j?150:total(o));
        assert(report.includes("df = "+(2+j)));
      }
      if(key==="fsEventEstimate"){
        if(!j)near(total(o),100);
        near(e[0],100/Math.E);near(e.at(-1)!,100*(1-(j?2.5:8/3)/Math.E));
        assert.equal(report.includes("df = 2"),!!j);
      }
      if(key==="fsWaitingEstimate"){
        const p=80/(155+i);near(e[0],80*p);near(e.at(-1)!,80*(1-p)**(4-j));
        assert.equal(report.includes("Combine before"),!j&&i<5);
      }
      if(key==="fsFixedOrFitted"){
        assert.deepEqual(o,[21+i,22-2*i,21+i]);assert(report.includes("df = "+(1+j)));
        assert.equal(report.includes("Reject H₀"),4*(i+1)**2/15>(j?5.991:3.841));
      }
      if(key==="fsLastDegree"){
        assert(report.includes(["Combine before","No positive","df = 1"][j]));
        if(j===2){near(total(o),100);assert.equal(report.includes("Reject H₀"),i>=5)}
      }
    }
  }
});
