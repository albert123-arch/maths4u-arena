import assert from "node:assert/strict";
import test from "node:test";
import {fsGapIntervalDeck as deck} from "../src/lib/public-fs-confidence-intervals-for-differences-deck";
import {gapIntervalTrial,fsGapIntervalLabs,type FSGapIntervalModel} from "../src/lib/public-fs-confidence-intervals-for-differences-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 2.9 · Confidence intervals for differences in means",()=>{
  checkAdvancedHour(deck,"fs","stats_inference_differences",21,[
    -3,"-4.96,-1.04","The interval supports a shorter mean time for A",
    "Zero remains compatible with these data","Dollars",4,"3/2","16,0.95","-4.145,0.145","1.414",
    "Normal with separate known variances","2.576","181/225","0.242","Whether a common population variance is justified",
    3,"0.224,5.776","The variance of a change depends on the within-pair association","0.612",10,
    "0.694","Zero is excluded and 1.5 is included","3.806","Only the 95% interval",
    "It estimates a positive difference of population means","The gap has its own standard error determined by the design",
    "4.612",1,"1.694,6.306","The entire interval exceeds the target mean gain"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"-124/25","-26/25")&&ok(7,"1.5")&&ok(8,"16","19/20")&&ok(13,"362/450"));
  assert(!ok(1,"3")&&!ok(2,"-1.04","-4.96")&&!ok(6,"2")&&!ok(7,"9/4")&&!ok(8,"17","0.95"));
  assert(!ok(9,"0.145","-4.145")&&!ok(10,"2")&&!ok(12,"1.960")&&!ok(13,"8/15")&&!ok(14,"0.243"));
  assert(!ok(16,"15")&&!ok(17,"5.776","0.224")&&!ok(19,"-0.776")&&!ok(20,"20")&&!ok(21,"5.306"));
  assert(!ok(23,"2.306")&&!ok(27,"-4.612")&&!ok(28,"2.5")&&!ok(29,"6.306","1.694"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 2.9 · reconstruct interval widths, sign reversal, central coverage and comparison with a margin",()=>{
  for(const key of Object.keys(fsGapIntervalLabs) as FSGapIntervalModel[]){
    const lab=fsGapIntervalLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=gapIntervalTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      const g0=i-4;
      if(key==="fsNormalGapLimits"){
        near(area(s[0],224),.95,2e-7);
        near((s[0].lo+s[0].hi)/2,g0);
        near(s[0].hi-g0,1.959964*Math.sqrt(j?181/225:1),.000001);
        assert(report.includes("["+s[0].lo.toFixed(3)+", "+s[0].hi.toFixed(3)+"]"));
        continue;
      }
      const selected=c.filter(q=>!q.second);assert.equal(selected.length,1);
      const {lo:a,hi:b}=selected[0],h=(b-a)/2;
      assert(report.includes("["+a.toFixed(3)+", "+b.toFixed(3)+"]"));
      if(key==="fsReverseLimits"){
        near(a+b,(j?-2:2)*g0);near(c[1].hi,-c[0].lo);near(h,1.959964,.000001);
      }else if(key==="fsTwoSampleLimits"){
        near(a+b,2*g0);near(h,2.144786688*Math.sqrt(1+j),1e-8);
        assert(c[0].lo>a&&c[0].hi<b);
      }else if(key==="fsPairLimits"){
        near(a+b,2*g0);near(h,2.7764451052/(1+j));
        assert.equal(report.includes("Includes zero"),a<=0&&b>=0);
      }else{
        near(a+b,i);near(h,2.306004135);
        const r=j?1.5:0;near(m.at(-1)!.x,r);
        assert.equal(report.includes("Includes"),a<=r&&r<=b);
        assert.equal(report.includes("Entirely above"),a>r);
      }
    }
  }
});
