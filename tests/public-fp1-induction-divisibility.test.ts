import assert from "node:assert/strict";
import test from "node:test";
import {fp1InductionDivisibilityDeck as deck} from "../src/lib/public-fp1-induction-divisibility-deck";
import {divisibilityTrial,fp1InductionDivisibilityLabs,type FP1InductionDivisibilityModel} from "../src/lib/public-fp1-induction-divisibility-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 7.3 · Induction for divisibility",()=>{
  checkAdvancedHour(deck,"fp1","fp1_induction_divisibility",21,[
    "The product equals twice some integer",6,15,1,2,37,36,1,"One of two consecutive integers is even",56,
    5,4,100,31,0,7,20,245,67,"The bracket is an integer and the factor five is explicit",1,2,2,256,
    "Every term has the same remainder on division by three",2,16384,-6,86,"The initial value is three times an integer"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"4/2")&&ok(18,"490/2")&&ok(28,"-6")&&ok(29,"86"));
  assert(!ok(4,"3")&&!ok(8,"0")&&!ok(12,"-4")&&!ok(19,"335")&&!ok(28,"6"));
});

test("9231 FP1 7.3 · check divisors, quotient updates and remainders for every proposed step",()=>{
  for(const key of Object.keys(fp1InductionDivisibilityLabs) as FP1InductionDivisibilityModel[]){
    const lab=fp1InductionDivisibilityLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof divisibilityTrial>=divisibilityTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      if(key==="fp1ProofRemainders"||key==="fp1ProofBaseTrap"){
        assert(p.kind==="residues");assert.equal(p.focus,i);
        p.values.forEach((v,h)=>{
          const n:number=p.first+h;
          assert.equal(v,key==="fp1ProofRemainders"?n*(n+1):4**n+2-j);
          const r:number=v-Math.floor(v/p.divisor)*p.divisor;
          assert.equal(+table.rows[h][2],r);
          if(key==="fp1ProofBaseTrap")assert.equal(r,j*2);
          else if(!j)assert.equal(r,0);
        });
      }else if(key==="fp1ProofCubic"){
        assert(p.kind==="compare");
        const diff:number=((i+1)**3-(i+1))-(i**3-i);
        assert.equal(+p.left[1],diff+j);assert.equal(+p.right[1],diff);
        assert.equal(diff%6,0);assert.equal(p.match,!j);
      }else{
        assert(p.kind==="compare");
        const one:boolean=key==="fp1ProofSinglePower";
        const f=(k:number)=>one?5**k-1:7**k-2**k;
        const scale:number=one?(j?1:5):(j?2:7),d:number=one?4:5;
        assert.equal(+p.left[1],scale*f(i));
        assert.equal(+p.right[1],f(i+1)-scale*f(i));
        assert.equal(+p.right[1],one?(j?4*5**i:4):5*(j?7:2)**i);
        for(const [,value,quotient] of table.rows){
          assert(Number.isInteger(+quotient));assert.equal(+value,d*Number(quotient));
        }
        assert.equal(+table.rows[2][1],f(i+1));
      }
    }
  }
});
