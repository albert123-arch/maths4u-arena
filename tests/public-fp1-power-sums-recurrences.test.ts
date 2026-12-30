import assert from "node:assert/strict";
import test from "node:test";
import {fp1RootsPowerSumsDeck as deck} from "../src/lib/public-fp1-power-sums-recurrences-deck";
import {powerTrial,fp1RootsPowerSumsLabs,type FP1RootsPowerSumsModel} from "../src/lib/public-fp1-power-sums-recurrences-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 1.4 · Power sums and recurrence relations",()=>{
  checkAdvancedHour(deck,"fp1","fp1_roots_power_sums",21,[
    [2,3],5,[47,123],33,"-1/2",6,[12,8],6,32,"Each root satisfies the original polynomial equation",6,130,0,514,64,1,"3/2","9/8","One root is zero","1/2",[1,2,-2],5,9,9,1,17,"The opposite roots cancel and the power of one remains",-10,-12,"1/3"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"-2/4")&&ok(17,"1.5")&&ok(30,"2/6"));
  assert(!ok(1,"3","2")&&!ok(5,"1/2")&&!ok(7,"8","12")&&!ok(12,"34")&&!ok(18,"8/9")&&!ok(20,"0")&&!ok(24,"18")&&!ok(29,"-4"));
});

test("9231 FP1 1.4 · verify updates directly from the roots and expose invalid starting values",()=>{
  for(const key of Object.keys(fp1RootsPowerSumsLabs) as FP1RootsPowerSumsModel[]){
    const lab=fp1RootsPowerSumsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof powerTrial>=powerTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      if(key==="fp1RootsSecondOrder"){
        assert(p.kind==="bars");
        const d=j?1:Math.sqrt(5),s=(n:number)=>Math.round(((3+d)/2)**n+((3-d)/2)**n);
        assert.equal(p.values[0]+p.values[1],s(i));
        table.rows.forEach((row,h)=>assert.equal(+row[1],s(h)));
      }else if(key==="fp1RootsCountZero"){
        assert(p.kind==="plot");
        p.actual.forEach((v,h)=>assert.equal(v,(-1)**h+1+2**h));
        assert.equal(p.claim[3]-p.actual[3],4*j);
        for(let h=4;h<=i;h++)assert.equal(p.claim[h],2*p.claim[h-1]+p.claim[h-2]-2*p.claim[h-3]);
      }else if(key==="fp1RootsSkip"){
        assert(p.kind==="bars");
        p.values.forEach((v,h)=>assert.equal(v,j?0:2*(1+4**h)));
        assert.equal(p.mark,i);
      }else if(key==="fp1RootsBackwards"){
        assert(p.kind==="compare");assert.equal(p.match,!j);
        assert.equal(+p.left[1],j?1:1+2**i);
        if(j)assert.equal(p.right[1],"Blocked");
        else {const [a,b]=p.right[1].split("/").map(Number);assert.equal(a/b,1+2**(-i))}
      }else{
        assert(p.kind==="compare");
        const actual=i%2?1:1+2*2**(i/2);
        assert.equal(+p.left[1],actual);assert.equal(+p.right[1],actual*(1+j));
      }
    }
  }
});
