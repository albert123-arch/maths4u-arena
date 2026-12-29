import assert from "node:assert/strict";
import test from "node:test";
import {fp1InductionSumsDeck as deck} from "../src/lib/public-fp1-induction-sums-deck";
import {sumProofTrial,fp1InductionSumsLabs,type FP1InductionSumsModel} from "../src/lib/public-fp1-induction-sums-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 7.2 · Induction for summations",()=>{
  checkAdvancedHour(deck,"fp1","fp1_induction_sums",21,[
    15,21,4,3,5,3,3,3,"The proposed expression fails the base case",25,
    2,12,3,2,112,96,119,72,2,"The next factorial is its index times the preceding factorial",
    "1/20",40,2,20,2,"5/14","1/56","1/6","The assumed total plus the next term equals the next target",2
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(21,".05")&&ok(26,"10/28")&&ok(27,"2/112"));
  assert(!ok(1,"11")&&!ok(7,"2")&&!ok(14,"3")&&!ok(17,"120")&&!ok(23,"1"));
});
function fact(k:number):number{return k<=1?1:k*fact(k-1)}
function total(lo:number,hi:number,f:(k:number)=>number){
  let z=0;
  for(let k=lo;k<=hi;k++)z+=f(k);
  return z;
}
test("9231 FP1 7.2 · compare the five updates against sums computed from their original terms",()=>{
  for(const key of Object.keys(fp1InductionSumsLabs) as FP1InductionSumsModel[]){
    const lab=fp1InductionSumsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=sumProofTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      if(key==="fp1ProofFactorial"||key==="fp1ProofLower"){
        assert(p.kind==="plot");
        for(let h=0;h<p.actual.length;h++){
          const k:number=p.first+h;
          if(key==="fp1ProofLower"){
            assert.equal(p.actual[h],total(3,k,r=>r));assert.equal(p.claim[h],p.actual[h]+3*j);
          }else{
            assert.equal(p.actual[h],total(1,k+1,r=>r*fact(r)));
            assert.equal(p.claim[h],total(1,k,r=>r*fact(r))+(k+1)*fact(k+1-j));
          }
        }
      }else{
        assert(p.kind==="compare");assert.equal(p.match,!j);
        if(key==="fp1ProofNewTerm"){
          assert.equal(+p.right[1],total(1,i+1,r=>4*r-1));assert.equal(+p.left[1],+p.right[1]-4*j);
        }else if(key==="fp1ProofCollect"){
          assert.equal(+p.right[1]*(i+1)*(i+2),3*total(1,i+1,r=>r*(r+1)));
          assert.equal(+p.left[1],+p.right[1]-2*j);
        }else{
          const target=total(1,i+1,r=>1/((r+1)*(r+2)));
          assert(Math.abs(+p.right[1]-target*2*(i+2)*(i+3))<1e-10);
          assert.equal(+p.left[1],+p.right[1]-j);
        }
      }
    }
  }
});
