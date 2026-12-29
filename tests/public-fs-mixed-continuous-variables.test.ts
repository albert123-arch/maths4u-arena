import assert from "node:assert/strict";
import test from "node:test";
import {fsMixedContinuousDeck as deck} from "../src/lib/public-fs-mixed-continuous-variables-deck";
import {continuousReview,fsMixedContinuousLabs,type FSMixedContinuousModel} from "../src/lib/public-fs-mixed-continuous-variables-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 1.10 · Mixed examination problems",()=>{
  checkAdvancedHour(deck,"fs","stats_crv_mixed",21,[
    "2/3","7/12","7/11","0.866","3/2,9/4",2,"y/3","11/12","1/6","5/12",
    "14/9","55/18","103/162","18,103/2","61/3","1/(1 + t)²",3,"9/64","2/3",1,
    "2/9",[1,4],"4/9","8√y/9","35/36","1/27","81/256","1/4","1/2",2
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"4/6")&&ok(3,"14/22")&&ok(5,"6/4","18/8")&&ok(14,"18","206/4")&&ok(25,"70/72")&&ok(29,"4/8"));
  assert(!ok(1,"3/2")&&!ok(2,"1/3")&&!ok(3,"7/12")&&!ok(4,"0.867")&&!ok(5,"9/4","3/2"));
  assert(!ok(6,"1")&&!ok(8,"1/12")&&!ok(9,"-1/6")&&!ok(10,"11/12")&&!ok(11,"2/9")&&!ok(12,"196/81")&&!ok(13,"55/18"));
  assert(!ok(14,"18","103/18")&&!ok(15,"18")&&!ok(17,"4")&&!ok(18,"3/8")&&!ok(19,"1/2")&&!ok(20,"3/2"));
  assert(!ok(21,"9/2")&&!ok(22,"4","1")&&!ok(23,"2/9")&&!ok(25,"1")&&!ok(26,"-1/27")&&!ok(27,"9/16")&&!ok(28,"1/16")&&!ok(29,"9/16")&&!ok(30,"1/18"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 1.10 · linked calibration, weighted moments, survival events and a clipped inverse set",()=>{
  for(const key of Object.keys(fsMixedContinuousLabs) as FSMixedContinuousModel[]){
    const lab=fsMixedContinuousLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=continuousReview(key,[i,j,2]),{chart:g,report}=trial;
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
      const point=m.at(-1)!,u=i/4,A=s.reduce((v,b)=>v+area(b),0);
      const F=(x:number)=>x<=1?x*x/3:x/3;
      if(key==="fsReviewCalibration"){
        near(j?point.y:A,F(u));
        if(j)near(c[0].value(1),c[1].value(1));
      }else if(key==="fsReviewAllowance"){
        near(j?A:point.y,1-F(3-u));
        if(!j)near(c[0].value(2),c[1].value(2));
      }else if(key==="fsReviewCost"){
        near(area(c[0])+area(c[1]),j?55/18:14/9);
        near(A,Number(report.split("Sum = ")[1].slice(0,-1)),.000051);
      }else if(key==="fsReviewReliability"){
        const P=i===0?0:1/(1+(8/i-1))**2;
        near(j?A:point.y,P);
        assert.equal(report.includes("No finite input"),i===0);
      }else{
        const P=((Math.min(1,u)+2)**2-(2-u)**2)/9;
        near(j?point.y:A,P);
        if(j)near(c[u<=1?0:1].value(u*u),P);
        else near(area(c[0]),1);
      }
    }
  }
});
