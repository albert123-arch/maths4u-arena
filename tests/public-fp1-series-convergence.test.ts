import assert from "node:assert/strict";
import test from "node:test";
import {fp1SeriesConvergenceDeck as deck} from "../src/lib/public-fp1-series-convergence-deck";
import {convergenceTrial,fp1SeriesConvergenceLabs,type FP1SeriesConvergenceModel} from "../src/lib/public-fp1-series-convergence-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 3.6 · Convergence and remainders",()=>{
  checkAdvancedHour(deck,"fp1","fp1_series_convergence",21,[
    "2/3",3,"2/3","1/3","The subtracted fraction tends to zero so the partial sums tend to five",
    "1/20",5,"1/60","1/42","The remainder is larger",0,1,2,"The series diverges because its partial sums are unbounded",100,
    "-1/5","1/6","1/7","9/20","Even indices",9,10,9,59,8,9,100,"4/3","1/2",18
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"4/6")&&ok(8,"2/120")&&ok(16,"-.2")&&ok(19,"0.45")&&ok(29,"4/8"));
  assert(!ok(6,"1/60")&&!ok(16,"1/5")&&!ok(18,"-1/7")&&!ok(22,"9")&&!ok(26,"8")&&!ok(30,"20"));
});

function read(x:string){
  const [p,q=1]=x.split("/").map(Number);
  return p/q;
}
test("9231 FP1 3.6 · compare exact tails with individual terms and error bounds at each index",()=>{
  for(const key of Object.keys(fp1SeriesConvergenceLabs) as FP1SeriesConvergenceModel[]){
    const lab=fp1SeriesConvergenceLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof convergenceTrial>=convergenceTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      if(p.kind==="plot"){
        assert.equal(p.focus,i);
        let sum=0;
        for(let n=1;n<=8;n++){
          if(key==="fp1SeriesFiniteLimit"){
            sum+=n===1&&j?0:2/((n+1)*(n+2));
            assert(Math.abs(p.actual[n-1]-sum)<1e-12);
            assert(Math.abs(p.claim[n-1]-sum-2/(n+2))<1e-12);
            assert(Math.abs(read(table.rows[n-1][2])-2/(n+2))<1e-12);
          }else{
            const term:number=Math.sqrt(n+1)-Math.sqrt(n);
            sum+=term;assert.equal(p.claim[n-1],0);
            assert(Math.abs(p.actual[n-1]-(j?term:sum))<1e-12);
            assert(Math.abs(+table.rows[n-1][2]-sum)<.0000051);
          }
        }
      }else{
        assert(p.kind==="compare");
        if(key==="fp1SeriesFirstOmitted"){
          let sum=0;
          for(let n=1;n<=i;n++)sum+=2/(n*(n+1)*(n+2));
          const term:number=2/((i+1)*(i+2)*(i+3));
          assert(Math.abs(read(p.left[1])+sum-.5)<1e-12);
          assert(Math.abs(read(p.right[1])-(j ? .5-sum-term:term))<1e-12);
          assert(Math.abs(read(table.rows[i-1][2])-term)<1e-12);
        }else if(key==="fp1SeriesSignedError"){
          const signed:number=(-1)**(i+1)/(i+1);
          assert(Math.abs(2-read(p.left[1])-signed)<1e-12);
          assert.equal(read(p.right[1]),j?Math.abs(signed):signed);
          assert.equal(read(table.rows[i-1][1]),signed);
        }else{
          assert.equal(p.match,j?i>=9:i>=10);assert.equal(p.verdict==="First passing index",i===10-j);
          assert.equal(table.rows.find(r=>r[2]==="Yes")![0],String(10-j));
          assert.equal(read(p.left[1]),1/(i+1));
        }
      }
    }
  }
});
