import assert from "node:assert/strict";
import test from "node:test";
import {fp1SeriesPatternsDeck as deck} from "../src/lib/public-fp1-summation-patterns-deck";
import {patternTrial,fp1SeriesPatternsLabs,type FP1SeriesPatternsModel} from "../src/lib/public-fp1-summation-patterns-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 3.2 · Recognising patterns in series",()=>{
  checkAdvancedHour(deck,"fp1","fp1_series_patterns",21,[
    [13,169],5,"The square of the quantity three times r plus one",[9,6],590,[6,35],8,5,116,4,
    37,2,9,-208,-304,[4,5,6],32,-18,110,72,
    6,9,126,159,"Nine times the sum of the first five squares",259,2700,7,-81,33
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"26/2","169")&&ok(16,"4","5","12/2")&&ok(29,"-162/2"));
  assert(!ok(1,"169","13")&&!ok(4,"6","9")&&!ok(13,"18")&&!ok(14,"208")&&!ok(18,"18")&&!ok(20,"36")&&!ok(30,"159"));
});

test("9231 FP1 3.2 · rebuild indexed and grouped series term by term, including omitted entries",()=>{
  for(const key of Object.keys(fp1SeriesPatternsLabs) as FP1SeriesPatternsModel[]){
    const lab=fp1SeriesPatternsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof patternTrial>=patternTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      if(p.kind==="bars"){
        assert.equal(p.values.length,i);
        const stride=key==="fp1SeriesStride";
        let base=stride?4:2;
        p.values.forEach((v,h)=>{
          assert.equal(v,stride?(j?base:base**2):j?base**2:(base-1)*(base+1));
          assert.equal(+table.rows[h][1],base);base+=stride?3:2;
        });
        const total=p.values.reduce((s,v)=>s+v);
        assert(report.endsWith("Sum = "+total+"."));
      }else{
        assert(p.kind==="groups");assert.equal(p.rows.length,i);
        const pairs=key==="fp1SeriesPairs",signs=key==="fp1SeriesTriples";
        assert.equal(p.omitLast,!pairs&&!signs&&!j);
        let base=0,full=0;
        p.rows.forEach((row,h)=>{
          let sum=0;
          for(const v of row){
            base++;
            const sign:number=pairs?(base%2===j?1:-1):signs&&!j&&base%3===0?-1:1;
            assert.equal(v,sign*base**(pairs?3:2));
            if(!p.omitLast||base%3!==0)sum+=v;
          }
          full+=sum;assert.equal(+table.rows[h][1],sum);assert.equal(+table.rows[h][2],full);
        });
        assert(report.endsWith("Sum = "+full+"."));
        if(pairs)assert.equal(full,(j?-1:1)*i*i*(4*i+3));
        else{
          const square=(n:number)=>n*(n+1)*(2*n+1)/6;
          assert.equal(full,square(3*i)-(j?0:signs?18:9)*square(i));
        }
      }
    }
  }
});
