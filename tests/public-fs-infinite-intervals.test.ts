import assert from "node:assert/strict";
import test from "node:test";
import {fsInfiniteDeck as deck} from "../src/lib/public-fs-infinite-intervals-deck";
import {infiniteTrial,fsInfiniteLabs,type FSInfiniteModel} from "../src/lib/public-fs-infinite-intervals-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 1.6 · Continuous distributions on infinite intervals",()=>{
  checkAdvancedHour(deck,"fs","stats_crv_infinite",21,[
    3,"0.135","0.471","0.368","1.498",2,"1/25","21/100","1/8",2,
    "3/2",3,"3/4","It has no finite limit","Probability 1, no finite mean",
    "1/2","1 − exp(1 − x)/2","1/8","1/2",5,"1/2","0.184","0.816","0.632","1/8",1,0,"2/3","1/12",1
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(6,"4/2")&&ok(7,"4/100")&&ok(8,"42/200")&&ok(9,"8/64")&&ok(25,"4/32")&&ok(29,"2/24"));
  assert(!ok(1,"1/3")&&!ok(2,"0.865")&&!ok(3,"0.472")&&!ok(4,"0.018")&&!ok(5,"-1.498"));
  assert(!ok(6,"1/2")&&!ok(7,"0")&&!ok(8,"1/4")&&!ok(9,"1/64")&&!ok(10,"-2")&&!ok(11,"3")&&!ok(12,"8/3")&&!ok(13,"9/4"));
  assert(!ok(16,"1")&&!ok(18,"1/4")&&!ok(19,"1/4")&&!ok(20,"10")&&!ok(21,"1")&&!ok(22,"0.368"));
  assert(!ok(23,"0.184")&&!ok(24,"0.816")&&!ok(25,"1/4")&&!ok(26,"0")&&!ok(27,"1")&&!ok(28,"1/2")&&!ok(29,"1/4")&&!ok(30,"1/3"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 1.6 · finite approximations and analytic remainders on both sides of unbounded densities",()=>{
  for(const key of Object.keys(fsInfiniteLabs) as FSInfiniteModel[]){
    const lab=fsInfiniteLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=infiniteTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      const v=(n:number)=>Number(report.split(" = ")[n].split(". ")[0].replace(/\.$/,""));
      const A=s.reduce((v,b)=>v+area(b,512),0);
      if(key==="fsLimitExp"){
        const survival=Math.exp(-(j?.5:1)*i/2);
        near(A+survival,1);
        near(v(1),A,.000051);near(v(2),survival,.000051);
      }else if(key==="fsPowerSurvival"){
        const beyond=5**(-2-j);
        near(A+beyond,(1+i/2)**(-2-j));
        near(A,v(1),.000051);near(beyond,v(2),.000051);
        near(A+beyond,v(3),.000051);
      }else if(key==="fsMomentLimit"){
        near(A,j?2*Math.log(1+i):3*i/(i+1),1e-8);
        near(A,v(1),.000051);
        assert(report.includes(j?"No finite second moment":"Limit = 3"));
      }else if(key==="fsJoinedTail"){
        const t=i/2;
        near(A,t<1?t/2:1-(j?.5/t:.5*Math.exp(1-t)));
        near(1-A,v(3),.000051);
        near(v(1),area(s[0]),.000051);
        near(v(2),area(s[1],512),.000051);
      }else{
        const lost=.5*Math.exp(-4*(j+1));
        near(A+lost,v(1),.000051);
        near(v(1)+v(2),1);
        near(lost,v(3),.000051);
        near(area(c[0],128)+lost,.5,1e-8);
      }
    }
  }
});
