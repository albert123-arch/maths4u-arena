import assert from "node:assert/strict";
import test from "node:test";
import {fp1SeriesLimitsDeck as deck} from "../src/lib/public-fp1-summation-limits-deck";
import {limitTrial,fp1SeriesLimitsLabs,type FP1SeriesLimitsModel} from "../src/lib/public-fp1-summation-limits-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 3.3 · Summations with different limits",()=>{
  checkAdvancedHour(deck,"fp1","fp1_series_finite_sums",21,[
    4,9,32,7,3,3,174,1260,36,0,
    [4,3],30,3,36,"The prefix through n minus one",[70,8],92,30,[2,4],20,
    [1,8],3,12,8,72,[5,6],"The new index plus a minus one",[5,190],128,77
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(11,"8/2","3")&&ok(21,"1","16/2")&&ok(29,"256/2"));
  assert(!ok(1,"0")&&!ok(2,"8")&&!ok(6,"4")&&!ok(11,"3","4")&&!ok(21,"3","10")&&!ok(26,"5","5")&&!ok(29,"98"));
});

test("9231 FP1 3.3 · include the boundary terms and translate every index under a shift",()=>{
  for(const key of Object.keys(fp1SeriesLimitsLabs) as FP1SeriesLimitsModel[]){
    const lab=fp1SeriesLimitsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof limitTrial>=limitTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      if(p.kind==="range"){
        const constant=key==="fp1SeriesInclusive",powers=key==="fp1SeriesPrefix";
        const lo:number=constant||powers?i:i+1-j,hi:number=constant?6+j:powers?8:2*i;
        assert.equal(p.first+p.cut,lo);assert.equal(p.values.length,hi-p.first+1);
        const sum=p.values.slice(p.cut).reduce((a,b)=>a+b,0);
        const prefix=(m:number)=>j?(m*(m+1)/2)**2:m*(m+1)*(2*m+1)/6;
        const expected:number=constant?4*(hi-lo+1):powers?prefix(hi)-prefix(lo-1):i*(3*i+1)/2+j*i;
        assert.equal(sum,expected);assert(report.endsWith("Sum = "+expected+"."));
        assert.equal(table.rows.filter(r=>r[2]==="Keep").length,hi-lo+1);
        assert.equal(+table.rows[p.cut][0],lo);
        assert.equal(+table.rows.at(-1)![0],hi);
      }else if(p.kind==="compare"){
        const full:number=3*i*i+15*i+20;
        assert.equal(+p.left[1],full);assert.equal(+p.right[1],full-j*(i+1)*(i+2));
        assert.equal(p.match,!j);
        assert.equal(+table.rows[0][2]-Number(table.rows[1][2]),+p.right[1]);
      }else{
        assert(p.kind==="plot");assert.equal(p.focus,i);
        const sq=(m:number)=>m*(m+1)*(2*m+1)/6;
        assert.equal(p.actual.slice(0,i).reduce((a,b)=>a+b),sq(i+3)-sq(3));
        assert.equal(p.claim.slice(0,i).reduce((a,b)=>a+b),j?sq(i+1)-1:sq(i+3)-sq(3));
        table.rows.forEach(([label,a,b],h)=>{
          assert.equal(label,(h+1)+" and "+(h+3));assert.equal(+a,(h+4)**2);
          assert.equal(+b,(h+(j?2:4))**2);
        });
      }
    }
  }
});
