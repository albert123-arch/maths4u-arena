import assert from "node:assert/strict";
import test from "node:test";
import {fp1RootsLinearDeck as deck} from "../src/lib/public-fp1-linear-root-transformations-deck";
import {linearTrial,fp1RootsLinearLabs,type FP1RootsLinearModel} from "../src/lib/public-fp1-linear-root-transformations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {fromRoots,substituteRatio,valueAt} from "../src/lib/public-fp1-roots";
import katex from "katex";


test("9231 FP1 1.5 · Linear transformations of roots",()=>{
  checkAdvancedHour(deck,"fp1","fp1_roots_transformations",21,[
    [-1,5,9],[3,2],"~P((y-2)/4)~",2,0,[-7,6],[-3,2],-46,4,4,
    [-2,-16,32],-108,[-20,32],-12,5,[3,-3],3,[-21,-20],"-3/2","The new roots sum to zero",
    5,32,-2,[-10,12],"~Q(2x+6)=0~",[4,14],-4,11,3,[-20,-56]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(19,"-1.5")&&ok(19,"-6/4"));
  assert(!ok(1,"9","5","-1")&&!ok(6,"-7","-6")&&!ok(12,"108")&&!ok(17,"-3")&&!ok(24,"-10","8")&&!ok(26,"14","4")&&!ok(30,"20","56"));
});
test("Inverse substitutions retain the degree and the leading scale",()=>{
  for(const roots of [[-1,2],[1,1,-3],[-2,0,3,5]]){
    for(const m of [-3,-1,1,2])for(const h of [-2,0,1]){
      const q=substituteRatio(fromRoots(roots,3),1,-h,0,m);
      assert.deepEqual(q,fromRoots(roots.map(x=>m*x+h),3).map(c=>c||0));
    }
  }
});
test("9231 FP1 1.5 · verify substitutions from factored inputs, order reversals and the mean shift",()=>{
  for(const key of Object.keys(fp1RootsLinearLabs) as FP1RootsLinearModel[]){
    const lab=fp1RootsLinearLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof linearTrial>=linearTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
        const first=key==="fp1RootsAffine",m=first&&j?-2:2,h=first?i:i*(1+j);
        const roots=first?[-2,1,3]:[-2,0,3],dest=roots.map(x=>m*x+h);
        assert.deepEqual(p.images,dest);
        assert.deepEqual(p.order.map(k=>p.images[k]),dest.slice().sort((a,b)=>a-b));
        assert.deepEqual(substituteRatio(fromRoots(roots),1,-h,0,m),fromRoots(dest).map(a=>a||0));
        assert.deepEqual(table.rows.map(r=>+r[2]),dest);
      }else if(p.kind==="polynomial"){
        assert.deepEqual(p.real,[-1,4].map(x=>x+(j?-i:i)));
        assert.deepEqual(p.coefficients,fromRoots(p.real).map(a=>a||0));
        p.real.forEach(v=>assert.equal(valueAt(p.coefficients,v),0));
        assert.equal(report.endsWith("Correct."),!j||i===0);
      }else if(p.kind==="bars"){
        assert.deepEqual(p.values,fromRoots([-2,1,2].map(x=>x*(j?-i:i))));
      }else{
        assert(p.kind==="compare");
        assert.equal(+p.left[1],(j?12:9)-3*i);
        assert.equal(+p.right[1],3*i-(j?12:9));
        assert.equal(p.match,i===3+j);
      }
    }
  }
});
