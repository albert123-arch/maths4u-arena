import assert from "node:assert/strict";
import test from "node:test";
import {fsPooledVarianceDeck as deck} from "../src/lib/public-fs-pooled-variance-deck";
import {poolingTrial,fsPooledVarianceLabs,type FSPooledVarianceModel} from "../src/lib/public-fs-pooled-variance-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 2.4 · Pooled estimates of population variance",()=>{
  checkAdvancedHour(deck,"fs","stats_inference_pooling",21,[
    "A common population variance",8,8,24,"Separate means allow a common within-group spread",10,11.2,"1/5",
    "When their sample sizes are equal","12.4",[108,8],"5/2",484,10,150,24,6,"19/4","57/8",11,
    "2.449",6,"7.4",7,1,"2.5 micrometres","Reconsider the equal-variance model",6,6,
    "Two fitted group means leave eight degrees of freedom"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(7,"56/5")&&ok(8,"0.2")&&ok(10,"62/5")&&ok(12,"2.5")&&ok(18,"4.75")&&ok(19,"7.125"));
  assert(!ok(2,"4")&&!ok(3,"13")&&!ok(4,"40")&&!ok(6,"11")&&!ok(7,"10")&&!ok(8,"1/4")&&!ok(10,"7.6"));
  assert(!ok(11,"8","108")&&!ok(12,"20")&&!ok(13,"462.4")&&!ok(14,"8")&&!ok(15,"50"));
  assert(!ok(16,"18")&&!ok(17,"4.75")&&!ok(18,"6")&&!ok(19,"21/8")&&!ok(20,"12"));
  assert(!ok(21,"2.450")&&!ok(22,"36")&&!ok(24,"6")&&!ok(25,"0")&&!ok(28,"18")&&!ok(29,"5"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}
import {pool} from "../src/lib/public-fs-pooled";
test("Pooling preserves a common estimate and treats group order symmetrically",()=>{
  for(let n=2;n<=15;n++)for(let k=2;k<=15;k++){
    const p=pool(n,4,k,25),q=pool(k,25,n,4);
    near(p.s2,q.s2);near(p.df,n+k-2);near(p.se**2,p.s2/n+p.s2/k);
    near(pool(n,9,k,9).s,3);near(p.s2*(p.df),4*(n-1)+25*(k-1));
  }
  assert.throws(()=>pool(1,4,5,4));
  assert.throws(()=>pool(3,4,5,-2));
});

test("9231 FS 2.4 · reconstruct sums from deviations, weighted variances, root and divisor changes",()=>{
  for(const key of Object.keys(fsPooledVarianceLabs) as FSPooledVarianceModel[]){
    const lab=fsPooledVarianceLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=poolingTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      const idx=key==="fsWithinSpread"?1:0;
      near(m[idx].x,i);near(m[idx].y,c[0].value(i));
      if(key==="fsWithinSpread"){
        const a=[6,8,10],b=[-2,0,2].map(v=>8+i+v*(j+1));
        const ss=(data:number[])=>{
          const z=data.reduce((s,x)=>s+x,0);
          return data.reduce((s,x)=>s+x*x,0)-z*z/data.length;
        };
        near(m[1].y,ss([...a,...b]));near(m[0].y,ss(a)+ss(b));
        near(area(s[0]),i**3/2);
        assert(report.endsWith("variance = "+m[0].y/4+"."));
      }else if(key==="fsPooledWeights"){
        const estimate=j?4+12*i/10:16-12*i/10;
        near(m[0].y,estimate);
        assert(4<=estimate&&estimate<=16);
      }else if(key==="fsCorrectedTotals"){
        const A=[5-i,5,5,5+i],B=[-2,-1,-1,1,1,2].map(x=>8+x*(j+1));
        const d=(x:number[],z:number)=>x.reduce((s,t)=>s+(t-z)**2,0);
        near(m[1].y,d(A,5));near(m[0].y,d(A,5)+d(B,8));
        near(area(s[0]),(i-1)*d(B,8));
        assert(report.endsWith("variance = "+m[0].y/8+"."));
      }else if(key==="fsLostDivisors"){
        near(m[0].y,j?i/2+3:(3*i+20)/8);
      }else{
        near((m[0].y**2*(j?8:4)-8)/(j?6:2),i);
      }
    }
  }
});
