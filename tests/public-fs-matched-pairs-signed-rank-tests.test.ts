import assert from "node:assert/strict";
import test from "node:test";
import {fsNonparamMatchedDeck as deck} from "../src/lib/public-fs-matched-pairs-signed-rank-tests-deck";
import {matchedTrial,fsNonparamMatchedLabs,type FSNonparamMatchedModel} from "../src/lib/public-fs-matched-pairs-signed-rank-tests-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 4.5 · Wilcoxon matched-pairs signed-rank tests",()=>{
  checkAdvancedHour(deck,"fs","stats_nonparam_paired",21,[
    7,[2,-8],"The population median paired difference is negative","The within-job differences have a continuous symmetric distribution","3.5",
    -3,[2,26],-6,26,"The two times in a row may refer to different jobs",
    3,"3/128",3,"Reject for Q at most 3","7/128",3,-3,33,"5/128","There is insufficient evidence of a nonzero median paired change",
    8,47,"25/1024","Insufficient evidence of a median saving at 1%",10,"Only the signed-rank test","Paired sign test",
    -4,6,"Insufficient evidence of a reduction in median paired time at 5%"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"2","-8")&&ok(5,"7/2")&&ok(12,"6/256")&&ok(19,"10/256"));
  assert(!ok(1,"14")&&!ok(2,"-8","2")&&!ok(7,"26","2")&&!ok(12,"3/64")&&!ok(19,"5/256")&&!ok(21,"2"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 4.5 · pair membership, row offsets, reversal and critical boundaries survive each control",()=>{
  for(const key of Object.keys(fsNonparamMatchedLabs) as FSNonparamMatchedModel[]){
    const lab=fsNonparamMatchedLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=matchedTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      if(trial.table){
        assert(trial.table.rows.length===c.length&&s.length===c.length);
        for(let k=0;k<c.length;k++){
          const h=c[k].value(k+1);
          near(area(s[k]),.56*h);near(c[k].lo,k+.72);near(c[k].hi,k+1.28);
        }
        assert.equal(m.length,0);
      }
      assert(trial.table);
      const {rows}=trial.table;
      const flip=!!j&&(key==="fsRestorePairs"||key==="fsPairedSpeed");
      const d=rows.map(([,x,y])=>(Number(y)-Number(x))*(flip?-1:1));
      const ranks=d.map(x=>Math.sign(x)*(1+d.filter(y=>Math.abs(y)<Math.abs(x)).length));
      const P=ranks.reduce((x,y)=>x+Math.max(0,y),0),Q=P-ranks.reduce((x,y)=>x+y);
      rows.forEach(([id,,,v,r],k)=>{
        assert.equal(Number(id),k+1);assert.equal(Number(v),d[k]);assert.equal(Number(r),ranks[k]);
        assert.equal(c[k].value(k+1),key==="fsSameJob"?d[k]:ranks[k]);
      });
      if(key==="fsSameJob"){
        assert.equal(d[6],(j?1:-1)*(.5+i));
        assert(report.includes("Faster on "+(6-j)+" of 7"));
      }else assert(report.includes("P = "+P+". Q = "+Q+"."));
      if(key==="fsPairedSpeed"){
        assert.equal(j?Q:P,i);
        assert(report.includes("Compare "+(j?"Q":"P")+" = "+i+" with 3."));
        assert.equal(report.endsWith(" Reject."),i<=3);
      }
      if(key==="fsPairOffsets"){
        assert.equal(Q,i);
        const base=matchedTrial(key,[i,0,2]);
        assert.equal(base.report,report);
        rows.forEach((row,k)=>assert.equal(+row[1]-Number(base.table!.rows[k][1]),2*j*(k+1)));
      }
      if(key==="fsPairedRisk"){
        assert.equal(P,i+3);
        const cut=j?5:10;
        assert.equal(report.endsWith(" Reject."),P<=cut);
        assert(report.includes("with "+cut+"."));
        const ways=[5,7,10,14,19,25,33,43,54][i];
        assert(report.includes("Exact p = "+ways+" / 1024."));
      }
    }
  }
});
