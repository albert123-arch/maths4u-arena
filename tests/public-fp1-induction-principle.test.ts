import assert from "node:assert/strict";
import test from "node:test";
import {fp1InductionPrincipleDeck as deck} from "../src/lib/public-fp1-induction-principle-deck";
import {principleTrial,fp1InductionPrincipleLabs,type FP1InductionPrincipleModel} from "../src/lib/public-fp1-induction-principle-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 7.1 · The principle of mathematical induction",()=>{
  checkAdvancedHour(deck,"fp1","fp1_induction_principle",21,[
    0,"The claim holds at an arbitrary integer k at least three","This argument does not establish it",29,5,
    7,16,1,"Twice k plus one",64,30,10,2,2,"Replace the sum through k by k times its successor",
    14,5,2,4,"Verify the base and prove the step in both index ranges","All positive odd indices",2,4,17,4,4,
    "Every positive integer is covered",10,"The learner assumes the statement that must be shown","Every integer from three onwards"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"0")&&ok(6,"14/2")&&ok(18,"2")&&ok(24,"17"));
  assert(!ok(1,"1")&&!ok(5,"6")&&!ok(13,"0")&&!ok(17,"4")&&!ok(22,"3"));
});

test("9231 FP1 7.1 · verify each implication, next tile, repeated term and counterexample",()=>{
  for(const key of Object.keys(fp1InductionPrincipleLabs) as FP1InductionPrincipleModel[]){
    const lab=fp1InductionPrincipleLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=principleTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      if(key==="fp1ProofStart"||key==="fp1ProofParity"){
        assert(p.kind==="steps");
        const reached=new Set(p.seeds);
        for(let n=p.from;n<=p.to;n++){
          if(reached.has(n-p.stride))reached.add(n);
          const answer:boolean=key==="fp1ProofStart"?n>=3*j:!!j||n%2===1;
          assert.equal(reached.has(n),answer);
          assert.equal(table.rows[n-p.from][2],answer?"Yes":"No");
        }
        assert.equal(report.includes(" follows"),reached.has(i));
      }else if(key==="fp1ProofSquare"){
        assert(p.kind==="square");
        const total=Array.from({length:i+1},(_,h)=>2*h+1).reduce((a,b)=>a+b,0);
        assert.equal(p.corner,!j);assert.equal(p.side,i);assert.equal(+table.rows[2][1],total-j);
        assert.equal(+table.rows[2][2],total);
      }else if(key==="fp1ProofEven"){
        assert(p.kind==="compare");
        const target=Array.from({length:i+1},(_,h)=>2*h+2).reduce((a,b)=>a+b,0);
        assert.equal(+p.right[1],target);assert.equal(+p.left[1],target-2*j);assert.equal(p.match,!j);
      }else{
        assert(p.kind==="plot");
        assert.equal(p.actual.findIndex((v,k)=>v!==p.claim[k]),j?-1:5);
        for(let n=0;n<=8;n++){
          assert.equal(p.actual[n],2+3*Math.min(n,4)+4*Math.max(0,n-4));
          assert.equal(p.actual[n]-p.claim[n],j?0:Math.max(0,n-4));
        }
      }
    }
  }
});
