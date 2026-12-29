import assert from "node:assert/strict";
import test from "node:test";
import {fsNonparamRankNormalDeck as deck} from "../src/lib/public-fs-normal-rank-sum-tests-deck";
import {rankNormalTrial,fsNonparamRankNormalLabs,type FSNonparamRankNormalModel} from "../src/lib/public-fs-normal-rank-sum-tests-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 4.8 · Normal approximations for rank-sum tests",()=>{
  checkAdvancedHour(deck,"fs","stats_nonparam_rank_normal",21,[
    15,315,[21,15.75],225,15,[15,20,35],270,900,"The ascending sum R",[300,1200],
    "An unusually large ascending sum for A","319.5","1.65","0.04947",320,
    "Lower tail","-1.65",320,[410,320],"Evidence of longer lifetimes in A at 5%",
    211,[211.5,328.5],"0.05118","Insufficient evidence of a roughness shift",330,210,"0.04733",
    215,"215.5","Insufficient evidence of longer life in A at 1%"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"21","63/4")&&ok(12,"639/2")&&ok(17,"-33/20")&&ok(29,"431/2"));
  assert(!ok(4,"315")&&!ok(6,"15","35","20")&&!ok(8,"30")&&!ok(15,"319")&&!ok(19,"320","410")&&!ok(23,"0.04922")&&!ok(26,"211"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}
import {pooledMoments} from "../src/lib/public-fs-normal-rank-sum-tests-tools";

test("9231 FS 4.8 · sample without replacement and apply the finite population correction",()=>{
  for(let m=11;m<=19;m++)for(const n of [20,24]){
    const N=m+n,ranks=Array.from({length:N},(_,i)=>i+1);
    const mean=ranks.reduce((a,b)=>a+b)/N;
    const variance=ranks.reduce((a,b)=>a+(b-mean)**2,0)/N;
    const v=variance*m*(N-m)/(N-1),x=pooledMoments(m,n);
    near(x.mean,m*mean);near(x.variance,v);near(x.sd,Math.sqrt(v));
  }
  assert.throws(()=>pooledMoments(0,24));assert.throws(()=>pooledMoments(20,19));
});
test("9231 FS 4.8 · check selected positions, finite population variance, critical integers and tail areas",()=>{
  for(const key of Object.keys(fsNonparamRankNormalLabs) as FSNonparamRankNormalModel[]){
    const lab=fsNonparamRankNormalLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=rankNormalTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      if(key==="fsGroupPositions"){
        assert(trial.table);
        assert.equal(c.length,15);
        for(let r=0;r<15;r++){
          assert.deepEqual(trial.table.rows[r].map(Number),[r+1,7+i+r,29-i-r]);
          near(area(s[r]),.64*(j?29-i-r:7+i+r));
        }
      }else if(key==="fsGroupLaw"){
        const x=pooledMoments(i+11,j?24:20);
        near(m[0].x,x.mean);near(s[0].lo,x.mean-x.sd);
        near(area(s[0],200),.6826894921);
      }else{
        assert(trial.table);
        const p=Number(report.split("Approximate p = ")[1].split(". ")[0]);
        if(key==="fsGroupGain"&&j){
          assert.equal(m.length,9);near(c[0].value(320),.05);
          assert.equal(m.filter(v=>!v.open).length,1);
          near(m[i].x,316+i);near(m[i].y,p,.0000051);
          assert(m[3].y>.05&&m[4].y<.05);
          assert.equal(s.length,0);
        }else{
          const result=s.reduce((a,b)=>a+area(b,256)+.00003167124183312,0);
          near(result,p,.0000051);
          m.forEach((v,k)=>near(v.x,Number(trial.table!.rows[k][1])));
        }
        const last=Number(trial.table.rows.at(-1)![1]);
        if(key==="fsGroupGain")near(last,315.5+i);
        if(key==="fsGroupSaving")near(last,j?339.5-5*i:200.5+5*i);
        if(key==="fsGroupChange"){
          near(last,324.5+i+.5*j);near(last+Number(trial.table.rows[0][1]),540);
        }
        assert.equal(report.endsWith(" Reject at 5%."),p<=.05);
      }
    }
  }
});
