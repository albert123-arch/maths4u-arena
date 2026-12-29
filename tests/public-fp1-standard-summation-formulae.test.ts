import assert from "node:assert/strict";
import test from "node:test";
import {fp1SeriesPowerSumsDeck as deck} from "../src/lib/public-fp1-standard-summation-formulae-deck";
import {powerSumTrial,fp1SeriesPowerSumsLabs,type FP1SeriesPowerSumsModel} from "../src/lib/public-fp1-standard-summation-formulae-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 3.1 · Standard summation formulae",()=>{
  checkAdvancedHour(deck,"fp1","fp1_series_power_sums",21,[
    14,10,63,98,"Rename r as k in the lower limit and the summand",55,40,22,2,40,
    [10,100],125,36,784,6,[3,2],90,210,[2,3],50,
    65,15,4,6,"The total is linear in b with a non-zero coefficient","3/2",4,165,90,7
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(11,"10","200/2")&&ok(16,"6/2","2")&&ok(26,"1.5")&&ok(26,"9/6"));
  assert(!ok(1,"38")&&!ok(4,"86")&&!ok(6,"225")&&!ok(16,"2","3")&&!ok(20,"210")&&!ok(26,"1.05"));
});

test("9231 FP1 3.1 · check each bar against direct sums and each cube against the increase in square area",()=>{
  for(const key of Object.keys(fp1SeriesPowerSumsLabs) as FP1SeriesPowerSumsModel[]){
    const lab=fp1SeriesPowerSumsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof powerSumTrial>=powerSumTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      const indices=Array.from({length:i},(_,x)=>x+1);
      const sum=(fn:(r:number)=>number)=>indices.reduce((s,r)=>s+fn(r),0);
      if(key==="fp1SumCubeBorder"){
        assert(p.kind==="cubeSquare");assert.equal(p.size,i);assert.equal(p.previous,!!j);
        const full:number=sum(r=>r**3),side:number=sum(r=>r);
        assert.equal(side**2,full);
        assert.equal((side-i)**2,full-i**3);
        assert.equal(+table.rows[i-1][2],full);
        assert(report.endsWith("Shaded area = "+(full-j*i**3)+"."));
      }else if(key==="fp1SumRecover"){
        assert(p.kind==="compare");
        const total:number=[1,2,3,4,5].reduce((a,r)=>a+r*r+i*r+2,0);
        assert.equal(+p.left[1],total);assert.equal(p.match,i===3+j);
        assert.equal(+p.right[1],j?125:110);
        assert.equal(table.rows.reduce((a,r)=>a+Number(r[2]),0),total);
      }else{
        assert(p.kind==="bars");
        assert.equal(p.values.length,p.labels.length);
        if(key==="fp1SumCubicParts"){
          assert.deepEqual(p.values,[sum(r=>r**3),sum(r=>r*r*(j?-1:3)),sum(r=>2*r*(j?-1:1))]);
          const direct:number=sum(r=>r*(r+1)*(r+(j?-2:2)));
          assert.equal(p.values.reduce((a,b)=>a+b),direct);
          if(!j)assert.equal(direct,i*(i+1)*(i+2)*(i+3)/4);
          assert.equal(p.summary,"Total = "+direct);
        }else{
          const fn=key==="fp1SumIndex"?(r:number)=>3*r+2-2*j:(r:number)=>r*r+r*j;
          assert.equal(p.mark,i-1);assert.deepEqual(p.values,indices.map(fn));
          assert.equal(+table.rows[i-1][2],sum(fn));assert.equal(p.summary,"Total = "+sum(fn));
        }
      }
    }
  }
});
