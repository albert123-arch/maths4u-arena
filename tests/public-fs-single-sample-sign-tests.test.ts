import assert from "node:assert/strict";
import test from "node:test";
import {fsNonparamSignDeck as deck} from "../src/lib/public-fs-single-sample-sign-tests-deck";
import {singleSignTrial,fsNonparamSignLabs,type FSNonparamSignModel} from "../src/lib/public-fs-single-sample-sign-tests-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 4.2 · Single-sample sign tests",()=>{
  checkAdvancedHour(deck,"fs","stats_nonparam_sign",21,[
    "m > 10.5",7,"1/2",[4,2],"The probability comes from the hypothesised median",
    45,"7/128",7,"Do not reject the stated median at 5%","11/1024","Small values of S",
    "9/256","255/256","7/64","The direction was selected after seeing the result",
    10,79,"79/2048",1,"Reject at 5% only",1,7,"1/128","9/128",6,
    "S at most 2 or at least 10","Under the null the procedure rejects in about 3.86% of repeated samples",
    7,"9/256","There is evidence that the median exceeds 40 minutes"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"4","2")&&ok(7,"56/1024")&&ok(18,"158/4096")&&ok(23,"2/256"));
  assert(!ok(4,"2","4")&&!ok(7,"45/1024")&&!ok(13,"9/256")&&!ok(18,"79/4096")&&!ok(25,"5")&&!ok(29,"1/256"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}
import {signTail,signWeights} from "../src/lib/public-fs-sign-law";

test("each inclusive tail has its reflected partner and includes the observed mass once",()=>{
  assert.throws(()=>signWeights(0));assert.throws(()=>signTail(7,8,"upper"));
  for(let n=1;n<=50;n++)for(let k=0;k<=n;k++){
    const a=signTail(n,k,"lower"),b=signTail(n,k,"upper"),t=signTail(n,k,"two");
    near(a.p+b.p,1+a.w[k]/2**n);
    near(t.p,Math.min(1,2*Math.min(a.p,b.p)));
    near(a.p,signTail(n,n-k,"upper").p);
  }
});
test("9231 FS 4.2 · count inclusive tails by independent enumeration and check the next attainable critical region",()=>{
  for(const key of Object.keys(fsNonparamSignLabs) as FSNonparamSignModel[]){
    const lab=fsNonparamSignLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=singleSignTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      if(trial.table?.caption==="Equally likely sign patterns"){
        const rows=trial.table.rows,n=rows.length-1;
        const expected=Array(n+1).fill(0);
        for(let mask=0;mask<2**n;mask++)expected[mask.toString(2).split("1").length-1]++;
        let total=0;
        for(let k=0;k<=n;k++){
          const chosen=rows[k][2]==="Yes";
          near(c[k].value(k),expected[k]/2**n);
          assert.equal(Number(rows[k][1]),expected[k]);assert.equal(c[k].second,!chosen);
          if(chosen)total+=expected[k];
        }
        near(s.reduce((q,b)=>q+area(b),0),.7*total/2**n);
        assert(report.includes(total+" / "+2**n+" "));
        assert.equal(m.length,0);
      }
      assert(trial.table);
      const include=trial.table.rows.map(row=>row[2]==="Yes");
      if(key==="fsOneMedian"){
        const v=[j?21:8,11,12,13,15,16,18,20].map(x=>x-i-10.5);
        v.forEach((x,k)=>near(area(s[k]),.56*x));
        assert(report.startsWith("S = "+v.filter(x=>x>0).length+"."));
      }
      if(key==="fsUpperExact")include.forEach((v,k)=>assert.equal(v,j?k===i+2:k>=i+2));
      if(key==="fsSignedDirection")include.forEach((v,k)=>assert.equal(v,j?k>=i:k<=i));
      if(key==="fsDoubleCount")include.forEach((v,k)=>assert.equal(v,Math.abs(k-6)>=Math.abs(i-6)));
      if(key==="fsExactSize"){
        const n=6+i,next=include.indexOf(false),p=s.reduce((a,v)=>a+v.value(v.lo),0);
        assert(p<=.05&&p+(1+j)*c[next].value(next)>.05);
        include.forEach((v,k)=>assert.equal(v,k<next||!!j&&k>n-next));
      }
    }
  }
});
