import assert from "node:assert/strict";
import test from "node:test";
import {fp1InductionRecurrencesDeck as deck} from "../src/lib/public-fp1-induction-recurrences-deck";
import {recurrenceTrial,fp1InductionRecurrencesLabs,type FP1InductionRecurrencesModel} from "../src/lib/public-fp1-induction-recurrences-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 7.4 · Induction for recurrence relations",()=>{
  checkAdvancedHour(deck,"fp1","fp1_induction_recurrences",21,[
    7,3,3,7,39,3,8,2,2,"Apply the inductive hypothesis at k",-5,1,3,-2,"All even indices including zero",
    "4/5",2,5,"6/7","It is greater than one",[9,16],[1,4],4,19,2,"The equation at index k plus one",2,3,5,71
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(11,"-10/2")&&ok(16,".8")&&ok(21,"9","16")&&ok(22,"1","4"));
  assert(!ok(3,"7")&&!ok(11,"11")&&!ok(14,"2")&&!ok(16,"5/4")&&!ok(21,"16","9"));
});

test("9231 FP1 7.4 · verify initial indices, geometric deviations, fractions and dependence on both bases",()=>{
  for(const key of Object.keys(fp1InductionRecurrencesLabs) as FP1InductionRecurrencesModel[]){
    const lab=fp1InductionRecurrencesLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof recurrenceTrial>=recurrenceTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      if(key==="fp1ProofRatio"){
        assert(p.kind==="compare");
        const current:number=i/(i+1);
        assert.equal(p.match,!j);
        const [num,den]=p.left[1].split("/").map(Number);
        assert(Math.abs(num/den-1/(2-j-current))<1e-10);
        assert.equal(p.right[1],(i+1)+"/"+(i+2));
        assert(2-current>1);
      }else{
        assert(p.kind==="plot");
        p.actual.forEach((v,h)=>{
          const n:number=p.first+h;
          if(key==="fp1ProofOrigin"){
            assert.equal(v,n*n+2*n+4);assert.equal(p.claim[h]-v,j*(2*n+3));
          }else if(key==="fp1ProofShift"){
            assert.equal(v,2**n+3*(1-j));assert.equal(v,p.claim[h]);
          }else if(key==="fp1ProofNegative"){
            assert.equal(v,3+(-2)**n);assert.equal(v===p.claim[h],!j||n%2===0);
          }else{
            assert.equal(p.claim[h],n*n);assert.equal(v,n*n+j*(n-1));
          }
          assert.deepEqual(table.rows[h],[String(n),String(v),String(p.claim[h])]);
        });
        assert(report.includes("Actual = "+p.actual[i-p.first]+"."));
      }
    }
  }
});
