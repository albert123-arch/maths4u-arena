import assert from "node:assert/strict";
import test from "node:test";
import {fsMeanIntervalDeck as deck} from "../src/lib/public-fs-confidence-intervals-for-one-mean-deck";
import {meanIntervalTrial,fsMeanIntervalLabs,type FSMeanIntervalModel} from "../src/lib/public-fs-confidence-intervals-for-one-mean-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 2.8 · Confidence intervals for one mean",()=>{
  checkAdvancedHour(deck,"fs","stats_inference_intervals",21,[
    "0.025","0.99",99,"8,0.975","Estimating the spread requires a larger critical multiplier",
    22,5,1,"19.224,24.776","2.776",8,"1.86","0.892",
    "It has both a larger standard error and a larger t multiplier","2/3","50.14,54.06","49.794",
    "Insufficient evidence of a difference from 50","0.98","The sample may systematically miss other customers",
    "99.86","Yes, its upper endpoint is 100.476",1,"About 95% of intervals from repeated samples cover the fixed mean",
    12,"The interval gives no stated coverage for the next individual mass","0.4","2.776","17.224,22.776",
    "Evidence that the population mean differs from 23 ml"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"1/40")&&ok(2,"99/100")&&ok(4,"8","39/40")&&ok(12,"1.860")&&ok(15,"4/6")&&ok(27,"2/5"));
  assert(!ok(1,"0.05")&&!ok(2,"0.98")&&!ok(3,"99.5")&&!ok(4,"9","0.975")&&!ok(6,"110"));
  assert(!ok(7,"4")&&!ok(8,"5")&&!ok(9,"24.776","19.224")&&!ok(10,"1.388")&&!ok(11,"6"));
  assert(!ok(12,"3.72")&&!ok(13,"0.446")&&!ok(15,"4/9")&&!ok(16,"49.794","54.406"));
  assert(!ok(17,"50.14")&&!ok(19,"1.96")&&!ok(21,"95.94")&&!ok(23,"8")&&!ok(25,"228"));
  assert(!ok(27,"0")&&!ok(28,"5.552")&&!ok(29,"22.776","17.224"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 2.8 · check central areas, endpoint symmetry, widths and fixed-mean coverage",()=>{
  for(const key of Object.keys(fsMeanIntervalLabs) as FSMeanIntervalModel[]){
    const lab=fsMeanIntervalLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=meanIntervalTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      if(key==="fsCentralBand"){
        near(area(s[0],256),[.6,.7,.75,.8,.85,.9,.95,.98,.99][i],2e-7);
        near(m[0].x,-m[1].x);
        continue;
      }
      for(const [r,q] of c.entries()){
        near(m[r].x,(q.lo+q.hi)/2);near(m[r].y,r+1);
        assert.equal(q.value(q.hi),r+1);
      }
      const row=c.filter(q=>!q.second);
      assert.equal(row.length,1);
      const {lo:a,hi:b}=row[0];
      assert(report.includes("["+a.toFixed(3)+", "+b.toFixed(3)+"]"));
      if(key==="fsRawInterval"){
        near((a+b)/2,i+16);near((b-a)/2,2.7764451052/(j+1));
      }else if(key==="fsTWidths"){
        near((a+b)/2,30);
        assert.equal(row[0],c[i]);
        for(let r=1;r<9;r++)assert(c[r].lo>c[r-1].lo&&c[r].hi<c[r-1].hi);
        near(c[5].hi-30,j?1.859548038:2.306004135);
      }else if(key==="fsIntervalLaw"){
        near(a+b,2*(50+(i-4)*.7));near(m.at(-1)!.x,50);
        assert(c[0].hi<c[1].hi&&c[1].lo<c[0].lo);
        assert.equal(report.includes("Includes 50"),a<=50&&50<=b);
      }else{
        near(m.at(-1)!.x,100);
        assert.equal(c.filter(q=>q.lo<=100&&q.hi>=100).length,j?8:7);
        assert.equal(report.includes("Covers 100"),a<=100&&100<=b);
        assert.equal(row[0],c[i-1]);
      }
    }
  }
});
