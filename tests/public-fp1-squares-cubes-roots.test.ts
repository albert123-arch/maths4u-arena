import assert from "node:assert/strict";
import test from "node:test";
import {fp1RootsPowersDeck as deck} from "../src/lib/public-fp1-squares-cubes-roots-deck";
import {powersTrial,fp1RootsPowersLabs,type FP1RootsPowersModel} from "../src/lib/public-fp1-squares-cubes-roots-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {fromRoots,valueAt} from "../src/lib/public-fp1-roots";
import katex from "katex";


test("9231 FP1 1.7 · Squares and cubes of roots",()=>{
  checkAdvancedHour(deck,"fp1","fp1_roots_powers_transformations",21,[
    [9,1,9],[4,2],[1,-4096],99,"A negative old root may have the same square as a positive one",
    [2,-2],-2,[17,-4],[4,7,16],-1,[1,4],10,256,-10,4,[2,2],20,[-9,19,-27],3,"~(y-4)^3=0~",
    5,1,28,298,12,1649,1,[-8,16],11,322
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(17,"40/2")&&ok(30,"644/2"));
  assert(!ok(1,"9","1")&&!ok(3,"1","4096")&&!ok(6,"-2","2")&&!ok(9,"4","-7","16")&&!ok(12,"0")&&!ok(17,"4")&&!ok(23,"36")&&!ok(30,"324"));
});
test("Squaring all roots agrees with the reflected product through degree four",()=>{
  for(const roots of [[-3,3],[-2,0,2],[-2,2,1,1],[-3,-1,1,3]]){
    const p=fromRoots(roots,2),q=fromRoots(roots.map(r=>r*r));
    for(let x=-5;x<=5;x++){
      assert.equal(valueAt(p,x)*valueAt(p,-x)||0,(-1)**roots.length*4*valueAt(q,x*x)||0);
    }
  }
});
test("9231 FP1 1.7 · check multiplicity, elimination identities and direct higher powers",()=>{
  for(const key of Object.keys(fp1RootsPowersLabs) as FP1RootsPowersModel[]){
    const lab=fp1RootsPowersLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof powersTrial>=powersTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      if(p.kind==="rootMap"){
        assert.deepEqual(p.images,[(-i)**(2+j),1,i**(2+j)]);
        assert.equal(new Set(p.images).size,2+j);
        assert.equal(+table.rows[0][2],2-j);
      }else if(p.kind==="polynomial"){
        const z=j?[1,i*i]:[1,1,i*i,i*i];
        assert.deepEqual(p.real,z);
        for(const x of [-3,0,1,2,i*i,2*i*i])assert.equal(valueAt(p.coefficients,x),((x-1)*(x-i*i))**(2-j)+0);
      }else if(p.kind==="bars"){
        const m=j?-2:2;
        for(const y of [-2,0,2,5])assert.equal(valueAt(p.values,y),(y-i)**3-m**3*y);
      }else{
        assert(p.kind==="compare");
        if(key==="fp1RootsEvenOdd"){
          const c=j?2:4;
          assert.equal(+p.left[1]-(+p.right[1]),-(i**3)+10*i*i-(9+4*c)*i+c*c);
          assert.equal(p.match,p.left[1]===p.right[1]);
        }else{
          const n=i*(2+j),sum=n%2?1:1+2**(n+1);
          assert.equal(+p.left[1],sum);assert.equal(+p.right[1],sum);
          assert.equal(table.rows.reduce((s,row)=>s+Number(row[2]),0),sum);
        }
      }
    }
  }
});
