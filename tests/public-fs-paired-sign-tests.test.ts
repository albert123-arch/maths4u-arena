import assert from "node:assert/strict";
import test from "node:test";
import {fsNonparamPairedSignDeck as deck} from "../src/lib/public-fs-paired-sign-tests-deck";
import {pairedSignTrial,fsNonparamPairedSignLabs,type FSNonparamPairedSignModel} from "../src/lib/public-fs-paired-sign-tests-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 4.3 · Paired sign tests and normal approximations",()=>{
  checkAdvancedHour(deck,"fs","stats_nonparam_paired_sign",21,[
    8,-1,"The population median of D is positive",7,[1,7],
    "The differences are continuous and independent across users","11/1024","At most one positive difference",
    "11/512","7/64",[32,16],"38.5","1.625","0.05208","Do not reject using the corrected probability",
    "S at most 40","40.5","-1.9",[59.5,1.9],
    "There is evidence that the population median paired change is negative",41,[41.5,58.5],"0.08913",
    "Do not reject using the two-sided result",59,61,"Independence of the changes across repeated pairs",
    5,"2.1","There is evidence of a nonzero median paired difference"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(7,"22/2048")&&ok(10,"112/1024")&&ok(13,"13/8")&&ok(22,"83/2","117/2"));
  assert(!ok(1,"16")&&!ok(5,"7","1")&&!ok(9,"11/1024")&&!ok(12,"39.5")&&!ok(17,"39.5")&&!ok(26,"60"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 4.3 · reverse paired differences and verify each normal area independently",()=>{
  for(const key of Object.keys(fsNonparamPairedSignLabs) as FSNonparamPairedSignModel[]){
    const lab=fsNonparamPairedSignLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=pairedSignTrial(key,[i,j,2]),{chart:g,report}=trial;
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
        assert(report.includes(total+" / "+2**n+". "));
        assert.equal(m.length,0);
      }
      if(key==="fsPairSignCount"){
        assert(trial.table);
        const d=trial.table.rows.map(r=>(+r[2]-Number(r[1]))*(1-2*j));
        d.forEach((v,k)=>near(area(s[k]),.56*v));
        assert(report.includes("Positive signs = "+d.filter(x=>x>0).length));
      }else if(key==="fsPairExact"){
        assert(trial.table);
        trial.table.rows.forEach((row,k)=>{
          assert.equal(row[2]==="Yes",j?Math.abs(k-5)>=Math.abs(i-3):k>=i+2);
        });
      }else{
        const z=key==="fsUpperHalfStep"?(i+2.5+j/2)/4:key==="fsLowerHalfStep"?(i-14.5)*(1-2*j)/5:(i+5.5)/5;
        near(m.at(-1)!.x,z);
        assert.equal(s.length,key==="fsPairedTwoSides"&&j?2:1);
        const p=s.reduce((a,b)=>a+area(b,256)+.00003167124183312,0);
        near(Number(report.split("Approximate p = ")[1].split(". ")[0]),p,.0000051);
        assert.equal(report.includes("Reject H₀"),p<=.05);
        if(key==="fsLowerHalfStep")near(j?s[0].lo:s[0].hi,z);
        if(key==="fsUpperHalfStep")near(s[0].lo,z);
      }
    }
  }
});
