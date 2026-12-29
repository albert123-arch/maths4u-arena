import assert from "node:assert/strict";
import test from "node:test";
import {fsPairedTDeck as deck} from "../src/lib/public-fs-paired-t-tests-deck";
import {pairedTrial,fsPairedTLabs,type FSPairedTModel} from "../src/lib/public-fs-paired-t-tests-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 2.6 · Paired t-tests",()=>{
  checkAdvancedHour(deck,"fs","stats_inference_paired",21,[
    "The same pupils try both methods in randomised order",-2,9,"The signed differences",
    "The link between each pupil and their two scores",2,5,"3/4",20,12,1188,[10,40],1052,73,
    "Sum of products from the original pairs","Mean difference below zero","-3/2","9/4","0.02728",
    "0.05456",2,"A mean gain above zero only","3.132","Use complete pairs and consider why the score is missing",
    "Its denominator is zero","Changes within a pupil may be correlated",
    "There is evidence of a mean gain, but other causes remain possible",[-18,108],-2,
    "Evidence that the population mean completion time fell"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(8,"0.75")&&ok(17,"-1.5")&&ok(18,"2.25")&&ok(19,"341/12500")&&ok(20,"341/6250"));
  assert(!ok(2,"2")&&!ok(3,"7")&&!ok(6,"12/5")&&!ok(7,"4")&&!ok(8,"3/16"));
  assert(!ok(9,"10")&&!ok(10,"25")&&!ok(11,"5600")&&!ok(12,"40","10")&&!ok(13,"2104")&&!ok(14,"5"));
  assert(!ok(17,"1.5")&&!ok(18,"-2.25")&&!ok(19,"0.97272")&&!ok(20,"0.02728"));
  assert(!ok(21,"3")&&!ok(23,"2.132")&&!ok(28,"18","108")&&!ok(29,"2"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 2.6 · check matching, divisors, zero changes, cross products and sign reversal",()=>{
  for(const key of Object.keys(fsPairedTLabs) as FSPairedTModel[]){
    const lab=fsPairedTLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=pairedTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      if(key==="fsPairedObservations"){
        const d=m.map(q=>(q.y-q.x)*(j?-1:1));
        assert.equal(m.length,9);
        assert.equal(d.filter(x=>x===0).length,2);
        assert.equal(m.findIndex(q=>q.project),i-1);
        near(Number(report.split(" = ")[1].split(". ")[0]),d[i-1]);
        near(d.reduce((a,b)=>a+b,0),j?-8:8);
      }else if(key==="fsDifferenceStrip"){
        const mean=m.reduce((a,z)=>a+z.y,0)/m.length;
        near(mean,i-4);near(c[0].value(3),mean);
        const ss=m.reduce((a,z)=>a+(z.y-mean)**2,0);
        near(ss,[20,80,0][j]);
        assert(report.endsWith("SE = "+Math.sqrt(ss/20)+"."));
      }else if(key==="fsCrossProducts"){
        const prod=m.reduce((a,q)=>a+q.x*q.y,0),sq=m.reduce((a,q)=>a+q.x*q.x+q.y*q.y,0)-2*prod;
        near((sq-5*(i-2)**2)/4,j?73:5);
        assert(report.startsWith("Σxy = "+prod+". Σd² = "+sq+"."));
      }else{
        const t=m.at(-1)!.x,F=(v:number)=>.5+Math.sign(v)*area({...c[0],lo:0,hi:Math.abs(v)},120);
        const left=key==="fsPairedDirection"&&!j;
        const p=left?F(t):F(-t);
        near(left?F(s[0].hi):1-F(s[0].lo),.05);
        assert.equal(report.endsWith("Reject H₀."),p<=.05);
        if(key==="fsPairedDirection"){
          near(Number(report.split(" p = ")[1].slice(0,7)),p,.0000051);
          near(p,F([ -3,-2.25,-2,-1.5,0,1.5,2,2.25,3 ][i]));
        }else near(t,i/2-j);
      }
    }
  }
});
