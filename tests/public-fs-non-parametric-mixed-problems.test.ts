import assert from "node:assert/strict";
import test from "node:test";
import {fsNonparamMixedDeck as deck} from "../src/lib/public-fs-non-parametric-mixed-problems-deck";
import {mixedRankTrial,fsNonparamMixedLabs,type FSNonparamMixedModel} from "../src/lib/public-fs-non-parametric-mixed-problems-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 4.10 · Mixed examination problems",()=>{
  checkAdvancedHour(deck,"fs","stats_nonparam_mixed",21,[
    "Single-sample sign test","Null m = 26 and alternative m < 26",1,"5/256","Insufficient evidence of a reduction at 1%",
    "Wilcoxon matched-pairs signed-rank test",5,40,"The new P, equal to 5","5/256",
    "Wilcoxon rank-sum test",[4,7,8,9],12,"Reject identity in favour of longer life in A","4/63",
    "162.5","1381.25","100.5","0.04764",[225,224.5],[12,48],294,42,"47/28","0.04662",
    "Insufficient evidence of a difference",811,"Mean 162.5 and variance 1381.25","379.5",
    "There is evidence of a location difference in absorption"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"10/512")&&ok(10,"10/512")&&ok(15,"8/126")&&ok(17,"5525/4")&&ok(24,"141/84"));
  assert(!ok(3,"8")&&!ok(7,"2")&&!ok(13,"17")&&!ok(18,"99.5")&&!ok(21,"12","36")&&!ok(23,"1764"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 4.10 · reconstruct five investigations using the correct sample unit and reference law",()=>{
  for(const key of Object.keys(fsNonparamMixedLabs) as FSNonparamMixedModel[]){
    const lab=fsNonparamMixedLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=mixedRankTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      assert(trial.table);
      const rows=trial.table.rows;
      if(key==="fsAuditSignedZ"||key==="fsAuditPoolZ"){
        const paired=key==="fsAuditSignedZ",sd=paired?Math.sqrt(1381.25):42;
        const z=paired?(85.5+5*i-162.5)*(1-2*j)/sd:(349.5+5*i-294)/sd;
        near(m.at(-1)!.x,z);assert.equal(rows.length,paired?1:1+j);
        const p=s.reduce((a,b)=>a+area(b,256)+.00003167124183312,0);
        near(Number(report.split("Approximate p = ")[1].split(". ")[0]),p,.0000051);
        assert.equal(report.endsWith(" Reject at 5%."),p<=.05);
        rows.forEach((row,k)=>near(+row[4],m[k].x,.00051));
      }else{
        if(trial.table){
        assert(trial.table.rows.length===c.length&&s.length===c.length);
        for(let k=0;k<c.length;k++){
          const h=c[k].value(k+1);
          near(area(s[k]),.56*h);near(c[k].lo,k+.72);near(c[k].hi,k+1.28);
        }
        assert.equal(m.length,0);
      }
        if(key==="fsAuditSigns"){
          const count=[1,10,46,130,256,382,466,502,511,512];
          assert.equal(rows.filter(r=>r[2]==="+").length,i);
          assert(report.includes("p = "+(j?2*count[Math.min(i,9-i)]:count[i])+" / 512."));
        }else if(key==="fsAuditPairs"){
          const ways=[5,7,10,14,19,25,33,42][i];
          assert(report.includes("p = "+ways+" / 512."));
          rows.forEach(([,x,y,d,r])=>{assert.equal(+d,(+y-(+x))*(1-2*j));assert.equal(+r,+d)});
        }else{
          const sum=rows.filter(r=>r[2]==="A").reduce((x,r)=>x+Number(r[0]),0);
          assert.equal(sum,30-i);
          const count=[1,2,4,7,12,18,26,35,46][i];
          assert(report.includes("p = "+count*(1+j)+" / 126."));
        }
      }
    }
  }
});
