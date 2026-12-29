import assert from "node:assert/strict";
import test from "node:test";
import {fp1InductionDerivativesDeck as deck} from "../src/lib/public-fp1-induction-derivatives-deck";
import {derivativeTrial,fp1InductionDerivativesLabs,type FP1InductionDerivativesModel} from "../src/lib/public-fp1-induction-derivatives-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 7.7 · Induction for higher derivatives",()=>{
  checkAdvancedHour(deck,"fp1","fp1_induction_derivatives",21,[
    1,27,-8,-2,"An identity in x for an arbitrary fixed order k",8,-4,-10,"-3/8","-1/2",
    2,-8,16,-64,"Negative cosine of twice x",3,9,10,8,"Negative three times the exponential",
    [4,6],1,-1,[1,4],5,"Differentiate once more and identify the new even order",-9,7,384,32
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(9,"-6/16")&&ok(10,"-0.5")&&ok(21,"8/2","6")&&ok(30,"64/2"));
  assert(!ok(3,"8")&&!ok(8,"-5")&&!ok(14,"64")&&!ok(21,"6","4")&&!ok(24,"4","1")&&!ok(29,"16"));
});

test("9231 FP1 7.7 · track every derivative multiplier, phase, product increment and even-order jump",()=>{
  for(const key of Object.keys(fp1InductionDerivativesLabs) as FP1InductionDerivativesModel[]){
    const lab=fp1InductionDerivativesLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof derivativeTrial>=derivativeTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      if(key==="fp1ProofExpChain"||key==="fp1ProofReciprocalRate"){
        assert(p.kind==="compare");
        let value=1;
        const exp=key==="fp1ProofExpChain",a=exp?(j?-2:3):j?-2:-1;
        for(let h=0;h<=i+1;h++){
          const multiplier:number=exp?a:a*(h+1);
          assert.deepEqual(table.rows[h],[String(h),String(value),String(multiplier)]);
          if(h===i)assert.equal(+p.left[1],value);
          if(h===i+1)assert.equal(+p.right[1],value);
          value*=multiplier;
        }
      }else if(key==="fp1ProofTrigWheel"){
        assert(p.kind==="cycle");assert.equal(p.turns,i);
        const atZero=[0,1,0,-1][p.phase]*p.factor;
        assert(Math.abs(atZero-2**i*Math.sin((i+j)*Math.PI/2))<1e-10);
        assert.equal(p.labels[p.phase],["sin 2x","cos 2x","−sin 2x","−cos 2x"][(i+j)%4]);
        assert.equal(p.factor,2**i);
        assert.deepEqual(table.rows[i],[String(i),String(p.factor),p.labels[p.phase]]);
      }else if(key==="fp1ProofProductSlope"){
        assert(p.kind==="plot");assert.equal(p.focus,i);
        assert.equal(p.actual[i]-p.claim[i],2*i*j);
        for(let h=1;h<p.actual.length;h++){
          assert.equal(p.actual[h]-p.actual[h-1],2);
          assert.equal(p.claim[h]-p.claim[h-1],j?0:2);
        }
      }else{
        assert(p.kind==="compare");assert.equal(p.match,!j);
        assert.equal(p.left[1],i%2?(j?"sin x":"cos x"):(j?"−sin x":"−cos x"));
        assert.equal(p.right[1],i%2?"cos x":"−cos x");
        assert.equal(p.left[2],"order "+(2*i+2-j));assert.equal(+table.rows[2][1],2*i+2);
      }
    }
  }
});
