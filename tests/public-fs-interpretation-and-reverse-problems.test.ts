import assert from "node:assert/strict";
import test from "node:test";
import {fsChiReverseDeck as deck} from "../src/lib/public-fs-interpretation-and-reverse-problems-deck";
import {reverseTrial,fsChiReverseLabs,type FSChiReverseModel} from "../src/lib/public-fs-interpretation-and-reverse-problems-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 3.9 · Interpretation and reverse problems",()=>{
  checkAdvancedHour(deck,"fs","stats_chi2_interpretation",21,[
    16,2,-6,3,"B has the higher observed failure rate","1.2","2.4",5,480,
    "Recompute the statistic and the reference row",14,[14,26],29,"3.2","No integer count gives that exact value",
    "The probability under the null of a statistic at least 8","0.01 < p < 0.05","0.05 < p < 0.10",
    "Reject at 5% and do not reject at 1%","The p-value is less than 0.01",
    [15,25,35],[0,40],"1/6",25,15,9,[14,26],"4.8",300,"The calculation depends on the future proportions"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(6,"6/5")&&ok(12,"14","26")&&ok(21,"15","25","35")&&ok(23,"2/12"));
  assert(!ok(1,"0.16")&&!ok(3,"6")&&!ok(9,"8")&&!ok(12,"26","14")&&!ok(25,"16")&&!ok(29,"5"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 3.9 · preserve both signed solutions and check area brackets using exact upper tails",()=>{
  for(const key of Object.keys(fsChiReverseLabs) as FSChiReverseModel[]){
    const lab=fsChiReverseLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=reverseTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      if(key==="fsTailBracket"){
        const x=4+i,p=Math.exp(-x/2)*(j?1+x/2:1);
        near(m[1].x,x);
        near(area(s[0],256)+Math.exp(-8)*(j?9:1),p);
        assert(report.includes(p>.1?"p > 0.10":p>.05?"0.05 < p < 0.10":p>.01?"0.01 < p < 0.05":"p < 0.01"));
      }
      if(key==="fsRateDirection"){
        near(c[0].value(1),30+(j?i:-i));
        assert.equal(report.includes("Reject H₀"),i>=5);
      }
      if(key==="fsScaleTest"){
        near(c[0].value(1),24*(i+1));
        assert.equal(report.includes("Reject H₀"),i+1>=(j?8:5));
      }
      if(key==="fsMissingPair"){
        near(c[0].value(1),20+(j?-1:1)*(i+3));
        assert.equal(report.includes("Reject H₀"),i>=5);
      }
      if(key==="fsInverseCell"){
        near(c[0].value(1),20+(j?-i:i));
        assert.equal(report.includes("Reject H₀"),i>=5);
      }
    }
  }
});
