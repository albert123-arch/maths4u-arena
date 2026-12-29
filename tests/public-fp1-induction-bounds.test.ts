import assert from "node:assert/strict";
import test from "node:test";
import {fp1InductionBoundsDeck as deck} from "../src/lib/public-fp1-induction-bounds-deck";
import {boundsTrial,fp1InductionBoundsLabs,type FP1InductionBoundsModel} from "../src/lib/public-fp1-induction-bounds-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 7.5 · Bounds and monotonicity of sequences",()=>{
  checkAdvancedHour(deck,"fp1","fp1_induction_bounds",21,[
    2,"1/2","The term at k is less than six","Strictly increasing",-2,"7/2","1/7","The denominator is strictly positive",0,"-1/9",
    "5/3",1,"2/3","Two minus the old term","-4/5",-1.5,[1.5,3],2,"-1/2",0,
    0,-1,50,7,2,"The old inequality at three is false",5,2,"1/2","The sequence is strictly decreasing and bounded below by six"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(7,"2/14")&&ok(10,"-2/18")&&ok(17,"3/2","3")&&ok(19,"-.5"));
  assert(!ok(5,"2")&&!ok(10,"1/9")&&!ok(17,"3","1.5")&&!ok(23,"64")&&!ok(27,"4"));
});

test("9231 FP1 7.5 · trace signed gaps, rational denominators, alternating deviations and the square estimate",()=>{
  for(const key of Object.keys(fp1InductionBoundsLabs) as FP1InductionBoundsModel[]){
    const lab=fp1InductionBoundsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof boundsTrial>=boundsTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      if(key==="fp1ProofInterval"){
        assert(p.kind==="compare");
        const x:number=i/4+j/2;
        assert.equal(+p.left[1],x+2);assert.equal(+p.right[1],2-x);assert.equal(p.match,x<2);
        assert(Math.abs(+table.rows[2][1]-(2-(3*x+2)/(x+2)))<.00000051);
      }else if(key==="fp1ProofExponent"){
        assert(p.kind==="compare");
        assert.equal(+p.left[1],j?2**(i+1):2*i*i);
        assert.equal(+p.right[1],(i+1)**2);
        if(i>=4)assert(+p.left[1]-Number(p.right[1])>=7);
        assert.equal(report.includes(" is true."),i!==3);
      }else{
        assert(p.kind==="bounds");
        assert.equal(p.focus,i);assert.equal(p.values.length,9);
        p.values.forEach((x,n)=>{
          let next:number;
          if(key==="fp1ProofApproach"){
            assert.equal(x,6+(j?4:-4)/2**n);
            next=(6+x)/2;
          }else if(key==="fp1ProofMonotone"){
            assert(x>=0);assert.equal(x>2,!!j);
            next=2-(2-x)/(x+2);
            assert.equal(next<x,!!j);
          }else{
            assert.equal(x,2-(j?0:2)*(-.5)**n);
            assert(x>=0&&x<=3);next=3-x/2;
          }
          if(n<8)assert(Math.abs(p.values[n+1]-next)<1e-12);
          assert(Math.abs(+table.rows[n][2]-(next-x))<.00000051);
        });
      }
    }
  }
});
