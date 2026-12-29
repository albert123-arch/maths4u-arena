import assert from "node:assert/strict";
import test from "node:test";
import {fsQuantilesDeck as deck} from "../src/lib/public-fs-percentiles-and-mode-deck";
import {quantileTrial,fsQuantilesLabs,type FSQuantilesModel} from "../src/lib/public-fs-percentiles-and-mode-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 1.4 · Median, quartiles, percentiles and mode",()=>{
  checkAdvancedHour(deck,"fs","stats_crv_quantiles",21,[
    "1/2","0.707","1/2","0.366",2,1,"5/3","4/3","2/3","4/5,2",
    "7/10","ln(10)/2","1.204","0.549","1/2","0.7935,0.7945","0.7935³ < 0.5 < 0.7945³","0.793","0.630","0.843",
    2,"1/3","2.536","8/3","Mean, median, mode",1,1,"9/2",5,"3.899"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"2/4")&&ok(7,"10/6")&&ok(10,"8/10","2")&&ok(16,"0.7935","0.7945")&&ok(19,"0.630")&&ok(28,"4.5"));
  assert(!ok(1,"1/4")&&!ok(2,"0.708")&&!ok(3,"1/8")&&!ok(4,"0.37")&&!ok(5,"5")&&!ok(6,"1/4")&&!ok(7,"2/3"));
  assert(!ok(8,"7/3")&&!ok(9,"5/3")&&!ok(10,"2","4/5")&&!ok(11,"3/10")&&!ok(13,"-1.204")&&!ok(14,"0.550")&&!ok(15,"2"));
  assert(!ok(16,"0.793","0.795")&&!ok(18,"0.794")&&!ok(19,"0.63")&&!ok(20,"0.844"));
  assert(!ok(21,"1/3")&&!ok(22,"1/2")&&!ok(23,"2.535")&&!ok(24,"2")&&!ok(26,"3/4")&&!ok(27,"3")&&!ok(28,"-4.5")&&!ok(29,"2/5")&&!ok(30,"4.899"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 1.4 · quantile inversion, rounding boundaries and the three centres of a triangle",()=>{
  for(const key of Object.keys(fsQuantilesLabs) as FSQuantilesModel[]){
    const lab=fsQuantilesLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=quantileTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      const p=m.at(-1)!;
      if(key==="fsReadQuantile"){
        near(c[0].value(p.x),i/8);
        near(p.y,i/8);
      }else if(key==="fsQuantileBranch"){
        near(c[p.x<=1?0:1].value(p.x),i/8);
        near(c[0].value(1),c[1].value(1));
        assert.equal(report.includes("At the join"),i===(j?6:2));
      }else if(key==="fsTailCut"){
        near(1-c[0].value(p.x),(i+1)/10);
        near(p.x,Math.log(10/(i+1))/(j+1));
      }else if(key==="fsRoundCut"){
        near(p.x-m[0].x,.001);
        const crossing=Math.cbrt(j?.499:.5);
        const expected=crossing<m[0].x?"Too high":crossing>=p.x?"Too low":"Correct";
        assert(report.includes(expected));
        assert.equal(report.includes("Correct"),i===(j?3:4));
      }else{
        near(area(c[0])+area(c[1]),1);
        near(c[0].value(c[0].hi),1/3);
        near(c[1].value(c[0].hi),1/3);
        const A=area(s[0])+area(s[1]);
        if(j){
          const E=c.reduce((v,curve)=>v+area({...curve,value:x=>x*curve.value(x)}),0);
          near(p.x,E);
          assert.equal(Math.abs(A-.5)<1e-8,i===4);
        }else near(A,.5);
      }
    }
  }
});
