import assert from "node:assert/strict";
import test from "node:test";
import {fsOneSampleDeck as deck} from "../src/lib/public-fs-one-sample-t-tests-deck";
import {oneSampleTrial,fsOneSampleLabs,type FSOneSampleModel} from "../src/lib/public-fs-one-sample-t-tests-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 2.3 · Student’s t-distribution and one-sample tests",()=>{
  checkAdvancedHour(deck,"fs","stats_inference_one_sample",21,[
    "t with 7 degrees of freedom","-3/2",2,"Both t tails are larger, especially for n = 3",
    "Its exact t calibration lacks support",8,"0.95","-2.015","2.228",1,20,5,"3/2","-1/2",3,
    "H₀: μ = 32, H₁: μ < 32","Reject at 5% only","30.14","Insufficient evidence of an increase",
    "0.0860","-2.306,2.306","Only the study with 16 fills","0.0690",-3,
    "Insufficient evidence that the mean differs from 100 g","Use 2.776 and do not reject",
    "The sample does not represent variation among bottles",[38,5],-2,"Insufficient evidence of a fall at 5%"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"-1.5")&&ok(7,"19/20")&&ok(14,"-0.5")&&ok(23,"69/1000")&&ok(28,"38","5"));
  assert(!ok(2,"-6")&&!ok(3,"4")&&!ok(6,"9")&&!ok(7,"0.90")&&!ok(8,"2.015"));
  assert(!ok(9,"1.812")&&!ok(10,"0.01")&&!ok(11,"5")&&!ok(12,"4")&&!ok(13,"2.25"));
  assert(!ok(14,"0.5")&&!ok(15,"1.5")&&!ok(18,"33.86")&&!ok(20,"0.1720"));
  assert(!ok(21,"2.306","-2.306")&&!ok(23,"0.0345")&&!ok(24,"3")&&!ok(28,"5","38")&&!ok(29,"2"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}
import {student} from "../src/lib/public-fs-student";

test("Student quantiles match the Cauchy case, table entries and integrated densities",()=>{
  assert.throws(()=>student(0));assert.throws(()=>student(1.5));
  assert.throws(()=>student(5).quantile(1));
  for(const df of [1,2,3,4,5,7,8,10,15,30,60,120]){
    const L=student(df);
    for(const p of [.01,.025,.05,.25,.5,.95,.975,.995]){
      const q=L.quantile(p);
      near(L.cdf(q),p);near(q,-L.quantile(1-p));
      near(area({lo:0,hi:Math.abs(q),value:L.density},1500),Math.abs(p-.5),1e-8);
      if(df===1)near(q,Math.tan(Math.PI*(p-.5)));
    }
  }
  near(student(8).quantile(.95),1.8595480375);
  near(student(4).quantile(.975),2.7764451052);
});

test("9231 FS 2.3 · numerically integrate each displayed reference law and recover decisions",()=>{
  for(const key of Object.keys(fsOneSampleLabs) as FSOneSampleModel[]){
    const lab=fsOneSampleLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=oneSampleTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      const point=m.at(-1)!.x;
      const F=(x:number)=>.5+(x<0?-1:1)*area({...c[0],lo:0,hi:Math.abs(x)},128);
      if(key==="fsTShape"){
        near(point,j?2.5:2);
        assert.equal(c.length,2);
        near(1-F(point),Number(report.split(" = ")[1].slice(0,7)),.0000051);
        assert(F(point)<.5+area({...c[1],lo:0,hi:point},128));
        continue;
      }
      const both=key==="fsTChange"||key==="fsTTable"&&!!j,lower=key==="fsTLower";
      const alpha=lower&&j?.01:.05;
      assert.equal(s.length,both?2:1);
      for(const band of s)near(1-F(Math.abs(band.lo===g.x[0]?band.hi:band.lo)),alpha/s.length);
      if(key==="fsTTable"){
        near(F(point),j?.975:.95);
        assert(report.startsWith("Row "+(i+4)+"."));
        continue;
      }
      if(key==="fsTRaw")near(point,(i-4)/(j?1:2));
      if(lower)near(point,(i-6)/2);
      if(key==="fsTChange")near(point,(i-4)*(j?1:.75));
      const p=both?2*F(-Math.abs(point)):lower?F(point):F(-point);
      assert.equal(report.endsWith("Reject H₀."),p<=alpha);
      if(report.includes(" p = "))near(Number(report.split(" p = ")[1].slice(0,6)),p,.0000501);
    }
  }
});
