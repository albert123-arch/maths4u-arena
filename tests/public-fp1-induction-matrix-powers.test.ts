import assert from "node:assert/strict";
import test from "node:test";
import {fp1InductionMatricesDeck as deck} from "../src/lib/public-fp1-induction-matrix-powers-deck";
import {matrixTrial,fp1InductionMatricesLabs,type FP1InductionMatricesModel} from "../src/lib/public-fp1-induction-matrix-powers-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 7.6 · Induction for matrix powers",()=>{
  checkAdvancedHour(deck,"fp1","fp1_induction_matrices",21,[
    6,9,[0,1],3,"The identity matrix",[8,7],1,31,7,"Both are products of the same k plus one copies of B",
    12,4,32,6,448,5,10,25,500,"One fifth of D is not the identity matrix",
    9,6,5,"Multiply on the left by U","On the right",0,"Their upper right entries are different",[16,32],[0,32],2
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"0","1")&&ok(6,"8","7")&&ok(15,"896/2")&&ok(29,"0","32"));
  assert(!ok(1,"9")&&!ok(6,"7","8")&&!ok(21,"6")&&!ok(28,"32","16"));
});

test("9231 FP1 7.6 · compare each entry against the independent power formulas and check both orders",()=>{
  for(const key of Object.keys(fp1InductionMatricesLabs) as FP1InductionMatricesModel[]){
    const lab=fp1InductionMatricesLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof matrixTrial>=matrixTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      assert(p.kind==="matrices");
      const n:number=i+1,z:number=2**n,f:number=5**i;
      const goal:number[]=key==="fp1ProofShear"?[1,3*n,0,1]:
        key==="fp1ProofUnequal"?[z,z-1,0,1]:key==="fp1ProofRepeated"?[z,n*2**i,0,z]:
        key==="fp1ProofScalar"?[f,2*f,2*f,4*f]:[2,(3-j)*i,0,3];
      assert.deepEqual(p.product,goal);assert.equal(table.rows.length,4);
      const [a,b,c,d]=p.left,[e,g,h,k]=p.right;
      assert.deepEqual(p.product,[a*e+b*h,a*g+b*k,c*e+d*h,c*g+d*k]);
      assert.equal(goal[0]*goal[3]-goal[1]*goal[2],(a*d-b*c)*(e*k-g*h));
      assert(report.startsWith("Selected entry = "+goal[p.cell]+"."));
      table.rows.forEach((r,index)=>assert.equal(+r[2],goal[index]));
    }
  }
});
