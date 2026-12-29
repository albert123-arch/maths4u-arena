import assert from "node:assert/strict";
import test from "node:test";
import {fsNonparamSignedNormalDeck as deck} from "../src/lib/public-fs-signed-rank-normal-approximation-deck";
import {signedNormalTrial,fsNonparamSignedNormalLabs,type FSNonparamSignedNormalModel} from "../src/lib/public-fs-signed-rank-normal-approximation-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 4.6 · Normal approximations for signed-rank tests",()=>{
  checkAdvancedHour(deck,"fs","stats_nonparam_signed_normal",21,[
    "1/2","2.5",16,"10.5","22.75",[150,1225],35,[80,220],"T cannot exceed 150","162.5",
    "207.5","23/14","0.05021","Insufficient evidence of higher median capacity",209,
    "92.5",[208,207.5],"Use either probability once","-1.3",104,
    [81.5,218.5],"0.05033","Do not reject using the more precise value","Only a preselected increase","2.1",80,220,
    24,76,"There is evidence of a nonzero population median paired difference"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"91/4")&&ok(12,"46/28")&&ok(16,"185/2")&&ok(21,"163/2","437/2"));
  assert(!ok(6,"150","35")&&!ok(11,"208.5")&&!ok(13,"0.04875")&&!ok(15,"208")&&!ok(22,"0.02517")&&!ok(28,"48"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}
import {rankMoments} from "../src/lib/public-fs-signed-rank-normal-approximation-tools";

test("9231 FS 4.6 · independent contributions give the model parameters",()=>{
  let mean=0,variance=0;
  for(let n=1;n<=50;n++){
    mean+=n/2;variance+=n*n/4;
    assert.deepEqual(rankMoments(n),{total:mean*2,mean,variance,sd:Math.sqrt(variance)});
  }
  assert.throws(()=>rankMoments(-1));assert.throws(()=>rankMoments(1.5));
});
test("9231 FS 4.6 · sum the null moments and integrate each corrected tail",()=>{
  for(const key of Object.keys(fsNonparamSignedNormalLabs) as FSNonparamSignedNormalModel[]){
    const lab=fsNonparamSignedNormalLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=signedNormalTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      if(key==="fsRankParts"){
        assert(trial.table);
        assert.equal(c.length,i+2);
        for(let r=1;r<=i+2;r++){
          const e=r/2,v=r*r/4;
          assert.deepEqual(trial.table.rows[r-1].map(Number),[r,e,v]);
          near(area(s[r-1]),.56*(j?v:e));
        }
      }else if(key==="fsRankSpread"){
        const {mean,sd}=rankMoments(i+21);
        near(m[1].x,mean);near(s[0].lo,mean-(j+1)*sd);near(s[0].hi,mean+(j+1)*sd);
        near(area(s[0],200),j ? .9544997361 : .6826894921);
      }else{
        const two=key==="fsRankBothEdges"&&!!j;
        const z=key==="fsRankUpperEdge"?(33.5+6*i+j/2)/35:key==="fsRankMirror"?(6*i-81.5)*(1-2*j)/35:(48.5+5*i)/35;
        near(m.at(-1)!.x,z);
        assert(trial.table);
        assert.equal(trial.table.rows.length,two?2:1);
        if(two)near(m[0].x,-z);
        const p=s.reduce((a,b)=>a+area(b,256)+.00003167124183312,0);
        near(Number(report.split("Approximate p = ")[1].split(". ")[0]),p,.0000051);
        assert.equal(report.endsWith(" Reject at 5%."),p<=.05);
        for(const [k,row] of trial.table.rows.entries()){
          near(Number(row[3]),m[k].x,.000051);
          near(Number(row[2]),150+35*m[k].x);
        }
      }
    }
  }
});
