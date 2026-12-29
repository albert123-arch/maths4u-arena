import assert from "node:assert/strict";
import test from "node:test";
import {fsDensityDeck as deck} from "../src/lib/public-fs-probability-density-deck";
import {densityTrial,fsDensityLabs,type FSDensityModel} from "../src/lib/public-fs-probability-density-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 1.1 · Continuous random variables and probability density",()=>{
  checkAdvancedHour(deck,"fs","stats_crv_density",21,[
    "1/2",0,4,"2 ≤ X ≤ 5","3/5",2,"1/2","3/8","1/2",4,
    -1,"1/6","Its integral is greater than one",[-1,1],"It is negative around x = 1/2",
    "9/16","7/16","21/64","63/64","7/10","7/8","19/56","19/27",0,
    "The reference probability is zero","3/8","169/512","1/8","1/2","7/15"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"3/6")&&ok(8,"6/16")&&ok(14,"-1","1")&&ok(22,"38/112")&&ok(30,"21/45"));
  assert(!ok(1,"2")&&!ok(2,"2")&&!ok(3,"1/4")&&!ok(5,"4/5")&&!ok(6,"1")&&!ok(7,"2"));
  assert(!ok(8,"8/3")&&!ok(9,"-1/2")&&!ok(10,"-4")&&!ok(11,"1")&&!ok(12,"-1/6")&&!ok(14,"1","-1"));
  assert(!ok(16,"3/2")&&!ok(17,"9/16")&&!ok(18,"9/64")&&!ok(19,"1")&&!ok(20,"-7/10"));
  assert(!ok(21,"1/8")&&!ok(22,"19/27")&&!ok(23,"19/56")&&!ok(24,"3/8")&&!ok(26,"3/16"));
  assert(!ok(27,"343/512")&&!ok(28,"1/4")&&!ok(29,"3/4")&&!ok(30,"7/16"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 1.1 · signed and unsigned areas, tails and the retained sample space",()=>{
  for(const key of Object.keys(fsDensityLabs) as FSDensityModel[]){
    const lab=fsDensityLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=densityTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      const p=i/8,integral=c.reduce((v,b)=>v+area(b),0);
      if(key==="fsTriangleScale"){
        near(integral,i/4);
        assert(report.includes(i===4?"Valid":i<4?"Too little":"Too much"));
        continue;
      }
      near(integral,1);
      if(key==="fsNarrowUniform"){
        near(area(s[0]),p);
        near(m[0].y,j?1:2);
        assert(report.endsWith("Probability at the cut = 0."));
      }else if(key==="fsPositiveDensity"){
        const min=Math.min(...m.map(pt=>pt.y));
        near(min,1-Math.abs(i-4)/2);
        assert.equal(report.includes("Invalid"),min<0);
        near(s.reduce((v,b)=>v+area(b),0),1);
        if(min<0)assert(area(s.find(b=>b.second)!)<0);
      }else if(key==="fsFirstIntegral"){
        near(area(s[0]),j?1-p**2:p**2);
        near(m[0].y,2*p);
      }else{
        const denominator=area(s[0])+area(s[1]);
        near(denominator,j?7/8:1);
        near(area(s[0]),Math.max(0,p**3-(j?1/8:0)));
        const probability=Number(report.split("Probability = ")[1].slice(0,-1));
        near(probability,area(s[0])/denominator,.000051);
      }
    }
  }
});
