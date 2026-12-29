import assert from "node:assert/strict";
import test from "node:test";
import {fp1SeriesDifferencesDeck as deck} from "../src/lib/public-fp1-method-of-differences-deck";
import {differenceTrial,fp1SeriesDifferencesLabs,type FP1SeriesDifferencesModel} from "../src/lib/public-fp1-method-of-differences-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 3.4 · Method of differences",()=>{
  checkAdvancedHour(deck,"fp1","fp1_series_differences",21,[
    1,2,4,"6/7",11,"1/2",2,5,[2,-2],"-5/4",
    [5,6],3,"2/3","17/30","25/21",[2,3,4],2,[7,10],6,"109/56",
    1,2,9,"2/9","5/11",6,"An increase of one in the index already matches the next denominator","1/6","11/21",2
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"12/14")&&ok(6,"0.5")&&ok(10,"-1.25")&&ok(29,"22/42"));
  assert(!ok(4,"7/6")&&!ok(6,"2")&&!ok(9,"-2","2")&&!ok(11,"6","5")&&!ok(15,"50/21")&&!ok(21,"2"));
});

function read(x:string){
  const [p,q=1]=x.split("/").map(Number);
  return p/q;
}
test("9231 FP1 3.4 · validate fractional rows and opposite contributions against the original terms",()=>{
  for(const key of Object.keys(fp1SeriesDifferencesLabs) as FP1SeriesDifferencesModel[]){
    const lab=fp1SeriesDifferencesLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof differenceTrial>=differenceTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      if(p.kind==="compare"){
        assert.equal(key,"fp1SeriesFractionScale");
        assert(Math.abs(read(p.left[1])-1/(i*(i+2)))<1e-12);
        assert(Math.abs(read(p.right[1])-(1+j)/(i*(i+2)))<1e-12);
        assert.equal(p.match,!j);
      }else{
        assert(p.kind==="cancel");assert.equal(table.rows.length,i);
        const two=key==="fp1SeriesDoubleGap",three=key==="fp1SeriesTripleGap",odd=key==="fp1SeriesOddGap";
        assert.equal(p.shift,two?2:three?3:1);assert.equal(p.terms.length,i+p.shift);
        let total=0;
        table.rows.forEach(([label,a,b],h)=>{
          const r:number=h+(three?2+2*j:odd?1+j:1);
          const term:number=two?(2-j)/r/(r+2):three?3/r/(r+3):odd?2/(4*r*r-1):1/r/(r+1);
          assert.equal(+label,r);assert.equal(a,p.terms[h]);assert.equal(b,p.terms[h+p.shift]);
          assert(Math.abs(read(a)-read(b)-term)<1e-12);total+=term;
        });
        const keep=Math.min(i,p.shift);
        const boundary=p.terms.slice(0,keep).reduce((v,x)=>v+read(x),0)-p.terms.slice(-keep).reduce((v,x)=>v+read(x),0);
        assert(Math.abs(total-boundary)<1e-12);
        assert(Math.abs(read(report.split("Sum = ")[1].slice(0,-1))-total)<1e-12);
      }
    }
  }
});
