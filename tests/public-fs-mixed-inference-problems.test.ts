import assert from "node:assert/strict";
import test from "node:test";
import {fsInferenceProblemsDeck as deck} from "../src/lib/public-fs-mixed-inference-problems-deck";
import {inferenceProblemsTrial,fsInferenceProblemsLabs,type FSInferenceProblemsModel} from "../src/lib/public-fs-mixed-inference-problems-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 2.12 · Mixed examination problems",()=>{
  checkAdvancedHour(deck,"fs","stats_inference_mixed",21,[
    "H₀: μ = 19.2, H₁: μ < 19.2","6.4",-2,"Evidence that mean cooling time has fallen","19.4096",
    "Pooled comparison on row 12 against a gap of 2","7/8","2.138","Only the test for an advantage above 2 N",
    "1.962","The eight within-operator differences",2,-3,"0.3175,2.6825",
    "Report evidence of a positive mean saving without promising a full second","Standard normal",
    "5/4","0.0455","6/5","Reject zero but do not reject one unit",
    "Approximate normal interval with separate variance estimates","0.64",1,"0.44,4.36",
    "The mean gap is positive but a gap below one second remains plausible","-0.176","25.4","17.6","0.8",
    "The lower 5% test supports a reduction, while the two-sided 5% test does not reject"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"32/5")&&ok(7,"0.875")&&ok(17,"1.25")&&ok(18,"91/2000")&&ok(19,"1.2")&&ok(29,"4/5"));
  assert(!ok(2,"5.76")&&!ok(3,"2")&&!ok(5,"19.0664")&&!ok(7,"3")&&!ok(8,"4.276")&&!ok(10,"1.961"));
  assert(!ok(12,"14")&&!ok(13,"3")&&!ok(14,"2.6825","0.3175")&&!ok(17,"25/16"));
  assert(!ok(18,"0.02275")&&!ok(19,"2")&&!ok(22,"0.8")&&!ok(23,"1.4")&&!ok(24,"4.36","0.44"));
  assert(!ok(26,"0.176")&&!ok(27,"20.6")&&!ok(28,"35.2")&&!ok(29,"1.4664"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 2.12 · verify the correct law, reference margin and direction in each investigation",()=>{
  for(const key of Object.keys(fsInferenceProblemsLabs) as FSInferenceProblemsModel[]){
    const lab=fsInferenceProblemsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=inferenceProblemsTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      if(key==="fsPackingPairs"||key==="fsResponseStudy"){
        const q=c[j],x=(q.lo+q.hi)/2,M=(q.hi-q.lo)/2;
        assert(!q.second&&c[1-j].second);
        if(key==="fsPackingPairs"){
          near(x,(j?-1:1)*(i-4)/2);near(M,2.3646242516/2);
          near(c[0].lo,-c[1].hi);
        }else{
          near(x,i*.4);near(M,j?2.576:1.96);
          assert.equal(report.includes("Clears"),q.lo>1);
          assert.equal(report.includes("Includes"),q.lo<=0);
        }
        continue;
      }
      const t=m.at(-1)!.x;
      const tail=(x:number)=>.5-area({...c[0],lo:0,hi:Math.abs(x)},160);
      if(key==="fsTwoGauges"){
        near(t,(i-4)/2-j*.8);
        near(Number(report.split(" p = ")[1].slice(0,7)),2*tail(t),.0000051);
        assert.equal(report.endsWith("Reject H₀."),2*tail(t)<=.05);
      }else{
        const left=key==="fsCoolingTimes";
        near(t,left?(i-5)/2:(i/2-1)/Math.sqrt(7/8));
        for(const q of s)near(tail(q.lo===-4?q.hi:q.lo),.05/s.length);
        const p=j?2*tail(t):(left?t<0:t>0)?tail(t):1-tail(t);
        assert.equal(report.endsWith("Reject H₀."),p<=.05);
      }
    }
  }
});
