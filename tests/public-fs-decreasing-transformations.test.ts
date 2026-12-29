import assert from "node:assert/strict";
import test from "node:test";
import {fsDecreasingDeck as deck} from "../src/lib/public-fs-decreasing-transformations-deck";
import {decreaseTrial,fsDecreasingLabs,type FSDecreasingModel} from "../src/lib/public-fs-decreasing-transformations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 1.8 · Decreasing transformations",()=>{
  checkAdvancedHour(deck,"fs","stats_crv_decreasing",21,[
    [1,5],"X ≥ 3/2","1/4","7/16","41/50","1 − (5 − y)²/16","1/4","1/2","1/8",0,
    [1,4],"2/3","4/(3y²)","1/2","4/5","4/5",4,"1.072","2.928","5/2",
    "0 < Y ≤ 1","X ≥ ln(4)","3/8","9/16","3/2","1/9","3/5",[3,7],"1/2","1/3"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"2/8")&&ok(4,"14/32")&&ok(5,"0.82")&&ok(12,"4/6")&&ok(20,"2.5")&&ok(26,"2/18")&&ok(30,"3/9"));
  assert(!ok(1,"5","1")&&!ok(3,"3/4")&&!ok(4,"9/16")&&!ok(5,"9/50")&&!ok(7,"-1/4")&&!ok(8,"-1/2")&&!ok(9,"-1/8")&&!ok(10,"1"));
  assert(!ok(11,"4","1")&&!ok(12,"1/3")&&!ok(14,"-1/2")&&!ok(15,"1/5")&&!ok(16,"1/5")&&!ok(17,"2"));
  assert(!ok(18,"1.071")&&!ok(19,"-2.928")&&!ok(20,"2/5")&&!ok(23,"5/8")&&!ok(24,"7/16")&&!ok(25,"-3/2"));
  assert(!ok(26,"1/3")&&!ok(27,"9/25")&&!ok(28,"7","3")&&!ok(29,"1/4")&&!ok(30,"-1/3"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 1.8 · upper and lower probabilities, chain factors and reversed quantiles agree",()=>{
  for(const key of Object.keys(fsDecreasingLabs) as FSDecreasingModel[]){
    const lab=fsDecreasingLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=decreaseTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      const t=i/8,p=m[0],h=c[0];
      near(h.value(p.x),p.y);
      if(key==="fsLowerFromUpper"){
        near(area(s[0]),1-(j?t:t*t));
        near(p.x,2*t);
      }else if(key==="fsFallingLine"||key==="fsReciprocalCut"){
        const P=key==="fsFallingLine"?1-((5-p.x)/2)**2/4:(4-4/p.x)/3;
        if(j){
          near(area(s[0],256),P);near(area(h,256),1);
        }else{
          near(p.y,P);near(h.value(h.lo),0);near(h.value(h.hi),1);
        }
      }else if(key==="fsReverseQuartiles"){
        const x=j?p.x:(8-p.x)/2;
        near(x*x/16,1-t);
        near(p.y,j?1-t:t);
      }else{
        near(p.y,t?Math.exp((j+1)*Math.log(t)):0);
        assert.equal(report.includes("No finite"),t===0);
      }
    }
  }
});
