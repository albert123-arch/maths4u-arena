import assert from "node:assert/strict";
import test from "node:test";
import {fsIncreasingDeck as deck} from "../src/lib/public-fs-increasing-transformations-deck";
import {increaseTrial,fsIncreasingLabs,type FSIncreasingModel} from "../src/lib/public-fs-increasing-transformations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 1.7 · Increasing transformations",()=>{
  checkAdvancedHour(deck,"fs","stats_crv_monotone",21,[
    [1,5],"3/2","[0, 2]","3/2",1,"1/4","(y − 1)²/16","3/8","1/2","1/8",
    "1/2","3/8","9/16","3/2","1/(3∛(y²))",[0,2],"9/16","3/4","1/4","8/5",
    [0,2],"(exp(y) − 1)/(e² − 1)","0.269","0.425","ln(5)","3/4","1/9",[1,17],"3/8","1/16"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"6/4")&&ok(4,"1.5")&&ok(9,"8/16")&&ok(10,"2/16")&&ok(14,"6/4")&&ok(20,"1.6")&&ok(27,"3/27")&&ok(30,"4/64"));
  assert(!ok(1,"5","1")&&!ok(2,"2")&&!ok(4,"-3/2")&&!ok(5,"6")&&!ok(6,"1/2")&&!ok(8,"9/16")&&!ok(9,"9/16")&&!ok(10,"1/4"));
  assert(!ok(11,"1/512")&&!ok(12,"27/512")&&!ok(13,"3/4")&&!ok(14,"9/16")&&!ok(16,"-2","2"));
  assert(!ok(17,"3/4")&&!ok(18,"9/16")&&!ok(19,"0")&&!ok(20,"-8/5")&&!ok(21,"1","2"));
  assert(!ok(23,"0.425")&&!ok(24,"0.269")&&!ok(26,"1/4")&&!ok(27,"8/9")&&!ok(28,"1","9")&&!ok(29,"7/16")&&!ok(30,"1/8"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 1.7 · mapped endpoints, inverse events and area equality between CDF and PDF views",()=>{
  for(const key of Object.keys(fsIncreasingLabs) as FSIncreasingModel[]){
    const lab=fsIncreasingLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=increaseTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      const p=m[0],t=i/4,h=c[0];
      near(h.value(p.x),p.y);
      if(key==="fsIncreasingMap"){
        near(h.value(0),1);near(h.value(2),5);
        near(j?Math.sqrt(p.y-1):(p.y-1)/2,t);
      }else if(key==="fsStretchCdf"){
        near(p.x,j?1+2*t:t);
        near(p.y,t*t/4);
        assert(report.includes("G("+(2*t+1)+") = "+p.y+"."));
      }else if(key==="fsCubicImage"){
        near(p.y,Math.cbrt(i/8)**(j?6:3));
        near(h.value(0),0);near(h.value(1),1);
      }else{
        const P=key==="fsRootImage"?t*t/4:(Math.exp(t)-1)/(Math.exp(2)-1);
        if(j){
          near(area(s[0],128),P);
          near(area(c[0],128),1);
        }else{
          near(p.y,P);near(h.value(0),0);near(h.value(2),1);
        }
      }
    }
  }
});
