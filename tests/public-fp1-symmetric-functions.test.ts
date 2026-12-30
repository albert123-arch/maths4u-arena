import assert from "node:assert/strict";
import test from "node:test";
import {fp1RootsSymmetricDeck as deck} from "../src/lib/public-fp1-symmetric-functions-deck";
import {symmetricTrial,fp1RootsSymmetricLabs,type FP1RootsSymmetricModel} from "../src/lib/public-fp1-symmetric-functions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 1.3 · Symmetric functions of roots",()=>{
  checkAdvancedHour(deck,"fp1","fp1_roots_symmetric_sums",21,[
    [2,-5,-6],-5,[-3,3],"The sum of the squares of all three roots","An argument that every permutation preserves the expression",
    14,-10,21,-3,-6,-18,[38,20],65,84,"The triple product is zero",
    "3/4","5/6","13/12","The polynomial has a zero root",-6,6,"5/3","-4/3",2,"5/2","-2/5",46,17,-27,"-1/3"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"2","-5","-6")&&ok(16,".75")&&ok(23,"-8/6")&&ok(30,"-3/9"));
  assert(!ok(1,"2","-5","6")&&!ok(6,"4")&&!ok(12,"20","38")&&!ok(21,"3")&&!ok(23,"5/3")&&!ok(30,"1/3"));
});

function read(x:string){
  const [p,q=1]=x.split("/").map(Number);
  return p/q;
}
test("9231 FP1 1.3 · test all permutations, signed corrections, excluded zeros and ordered divisions",()=>{
  for(const key of Object.keys(fp1RootsSymmetricLabs) as FP1RootsSymmetricModel[]){
    const lab=fp1RootsSymmetricLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof symmetricTrial>=symmetricTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      if(p.kind==="ratios"){
        let direct=0;
        p.roots.forEach((a,r)=>p.roots.forEach((b,c)=>{
          assert.equal(read(p.values[r][c]),a/b);
          if(r!==c||j)direct+=a/b;
        }));
        const product=p.roots.reduce((s,v)=>s+v)*p.roots.reduce((s,v)=>s+1/v,0);
        assert(Math.abs(product-3*(1-j)-direct)<1e-12);
        assert(Math.abs(table.rows.reduce((s,r)=>s+read(r[2]),0)-direct)<1e-12);
      }else if(p.kind==="bars"){
        const total=p.values.reduce((a,b)=>a+b);
        if(key==="fp1RootsCubeSum"){
          assert.equal(total+3*j*(-2)*i,i**3-7);
        }else{
          assert.equal(total,j?(i-1)**2-(i*i+5):i*i+5);
        }
        assert.equal(total,+table.rows[2][2]);
      }else{
        assert(p.kind==="compare");
        if(key==="fp1RootsPermutation"){
          const orders=new Set(table.rows.map(row=>row[1]));
          assert.equal(orders.size,6);
          for(const [,arr,v] of table.rows){
            const [a,b,c]=arr.split(", ").map(Number);
            assert.equal(+v,j?a-b:a*b+b*c+a*c);
            assert.equal(a+b+c,2);assert.equal(a*b*c,-6);
          }
          assert.equal(p.match,!j||i===1);
        }else{
          assert.equal(p.match,i!==0);
          if(!i)assert(report.includes("not defined"));
          else{
            const result=-.5+1+j/3+1/i;
            assert(Math.abs(Number(p.left[1])/Number(p.right[1])-result)<1e-12);
            assert(Math.abs(read(report.split("Reciprocal sum = ")[1].slice(0,-1))-result)<1e-12);
          }
        }
      }
    }
  }
});
