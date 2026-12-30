import assert from "node:assert/strict";
import test from "node:test";
import {fp1RootsCubicQuarticDeck as deck} from "../src/lib/public-fp1-cubic-quartic-roots-deck";
import {cubicTrial,fp1RootsCubicQuarticLabs,type FP1RootsCubicQuarticModel} from "../src/lib/public-fp1-cubic-quartic-roots-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 1.2 · Cubic and quartic equations",()=>{
  checkAdvancedHour(deck,"fp1","fp1_roots_cubic_quartic",21,[
    -3,[3,-6],-10,0,[-1,-4,4],6,-8,3,2,-3,
    -8,-26,-26,-24,[11,-6],[-10,9],-17,4,"The sum of triple products is zero",[2,4],
    3,16,-3,[-9,27],[16,0],"Expand the full product with the repeated factor and compare every coefficient",-13,[0,-4],[-4,16],3
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"6/2","-6")&&ok(5,"-1","-4","4")&&ok(24,"-9","54/2")&&ok(30,"6/2"));
  assert(!ok(3,"10")&&!ok(5,"1","-4","-4")&&!ok(6,"12")&&!ok(13,"26")&&!ok(14,"24")&&!ok(20,"4","2"));
});

test("9231 FP1 1.2 · verify the signs and every distinct selection of root positions",()=>{
  for(const key of Object.keys(fp1RootsCubicQuarticLabs) as FP1RootsCubicQuarticModel[]){
    const lab=fp1RootsCubicQuarticLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof cubicTrial>=cubicTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      assert(p.kind==="polynomial"||p.kind==="selection");
      const roots=p.kind==="polynomial"?p.real:p.roots;
      const totals=[1,0,0,0,0];
      for(let mask=1;mask<2**roots.length;mask++){
        const group=roots.filter((_,h)=>mask&(1<<h));
        totals[group.length]+=group.reduce((a,b)=>a*b,1);
      }
      if(p.kind==="selection"){
        const pair=key==="fp1RootPairPositions",size=pair?2:3;
        assert.deepEqual(p.roots,[-2,1,3,j?1:4]);
        assert.equal(p.chosen.length,size);
        assert.equal(p.total,totals[size]);assert.equal(table.rows.length,pair?6:4);
        assert.equal(p.value,p.chosen.reduce((v,h)=>v*p.roots[h],1));
        assert.equal(table.rows[i-1][0],p.chosen.map(h=>"ABCD"[h]).join(""));
        assert.equal(table.rows.reduce((s,row)=>s+Number(row[2]),0),p.total);
        assert(report.endsWith("Coefficient = "+(pair?p.total:-p.total)+"."));
      }else{
        const [lead]=p.coefficients;
        assert.equal(lead,key==="fp1RootEvenQuartic"?1+2*j:key==="fp1RootCubic"?1+j:1);
        for(const x of new Set(p.real)){
          let coefficients=p.coefficients;
          for(let h=0;h<p.real.filter(r=>r===x).length;h++){
            assert(coefficients.reduce((v,a)=>v*x+a,0)===0);
            const degree=coefficients.length-1;
            coefficients=coefficients.slice(0,degree).map((a,k)=>a*(degree-k));
          }
          assert(coefficients.reduce((v,a)=>v*x+a,0)!==0);
        }
        p.coefficients.forEach((c,h)=>assert(c===lead*totals[h]*(-1)**h));
        table.rows.forEach((row,h)=>assert.equal(Number(row[1]),totals[h+1]));
      }
    }
  }
});
