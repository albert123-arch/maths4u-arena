import assert from "node:assert/strict";
import test from "node:test";
import {fp1RootsMixedDeck as deck} from "../src/lib/public-fp1-mixed-polynomial-roots-deck";
import {mixedTrial,fp1RootsMixedLabs,type FP1RootsMixedModel} from "../src/lib/public-fp1-mixed-polynomial-roots-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {fromRoots,valueAt} from "../src/lib/public-fp1-roots";
import katex from "katex";


test("9231 FP1 1.8 · Mixed examination problems",()=>{
  checkAdvancedHour(deck,"fp1","fp1_roots_mixed",21,[
    [2,2],18,-96,-4,-2,[4,1,-1],[-10,-19],36,[7,-40,-100],2,
    "3/4","-3/4","Two is a root of the original equation","-23/21","116/105",[6,5,0],8,16,3,-1,
    4,1,3,4,3,"-1/4","No, the equation would require five to equal one",-15,129,"-2/5"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(11,"6/8")&&ok(12,"-0.75")&&ok(30,"-0.4"));
  assert(!ok(3,"-48")&&!ok(6,"-1","1","4")&&!ok(9,"-7","40","100")&&!ok(14,"23/21")&&!ok(18,"17")&&!ok(20,"1")&&!ok(24,"3")&&!ok(30,"2/5"));
});
test("Pair products via coefficients also cover a zero or repeated root",()=>{
  for(const r of [[0,-1,4],[1,1,-2],[2,3,5],[-2,-3,-4]]){
    const [a,b,c]=r,[,s,t,u]=fromRoots(r);
    assert.deepEqual(fromRoots([a*b,b*c,c*a]).map(v=>v||0),[1,-t,s*u,-u*u].map(v=>v||0));
  }
});
test("9231 FP1 1.8 · validate the gap, omitted roots, composite images and admissible parameters",()=>{
  for(const key of Object.keys(fp1RootsMixedLabs) as FP1RootsMixedModel[]){
    const lab=fp1RootsMixedLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof mixedTrial>=mixedTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      if(p.kind==="polynomial"){
        const d=2+j;
        assert.deepEqual(p.coefficients.map(v=>v||0),[1,-3*i||0,3*i*i-d*d,i*(d*d-i*i)||0].map(v=>v||0));
        assert.deepEqual(p.real,[i-d,i,i+d]);assert(p.real.every(x=>valueAt(p.coefficients,x)===0));
      }else if(p.kind==="rootMap"){
        if(key==="fp1RootsComplement"){
          assert.deepEqual(p.images,j?[i,-2*i,-2]:[i+1,i-2,-1]);
          const q=fromRoots(p.images.map(Number));
          if(j)assert.equal(q[2],-2*i*(i-1));
          else assert.equal(q[1],-2*(i-1));
        }else{
          assert.equal(p.images.reduce<number>((s,v)=>s+Number(v),0),14+3*(j?-i:i*i));
          assert.deepEqual(p.images,[-3,1,2].map(r=>j?r*r-i:(r-i)**2));
        }
      }else if(p.kind==="compare"){
        const h=i**3-6*i*i+3*i+10,d=3*i*i-12*i+3;
        assert.equal(p.match,h!==0);
        assert.equal(p.left[1],p.right[1]);
        if(!h)assert.equal(p.left[1],"Blocked");
        else {const [a,b=1]=p.left[1].split("/").map(Number);assert(Math.abs(a/b-(j?d:-d)/h)<1e-12)}
      }else{
        assert(p.kind==="bars");
        const h=1+j,q=p.values;
        assert.deepEqual(q,[h**3-4*h*h+i*h+2,3*h*h-8*h+i,3*h-4,1]);
        assert.equal(report.includes("Blocked"),i===(j?3:1));
        assert.equal(report.includes("Full sum = 0."),i===(j?4:5));
      }
    }
  }
});
