import assert from "node:assert/strict";
import test from "node:test";
import {fp1SeriesAdvancedDifferencesDeck as deck} from "../src/lib/public-fp1-advanced-method-of-differences-deck";
import {advancedTrial,fp1SeriesAdvancedDifferencesLabs,type FP1SeriesAdvancedDifferencesModel} from "../src/lib/public-fp1-advanced-method-of-differences-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 3.5 · More advanced method of differences",()=>{
  checkAdvancedHour(deck,"fp1","fp1_series_advanced_differences",21,[
    2,4,42,"7/30",6,2,4,[6,7],"163/420","23/120",
    2,-3,1,0,"319/420","The square root of the quantity r plus one, minus the square root of r",1,9,24,"1/2",
    2,3,120,"17/105","31/840","Consecutive triple products share two factors","13/1008",6,-2,4
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"14/60")&&ok(9,"326/840")&&ok(15,"638/840")&&ok(20,"0.5"));
  assert(!ok(1,"1")&&!ok(4,"7/15")&&!ok(8,"7","6")&&!ok(12,"3")&&!ok(19,"25")&&!ok(27,"13/336"));
});

function read(x:string){
  if(x.startsWith("√"))return Math.sqrt(Number(x.slice(1)));
  const [p,q=1]=x.split("/").map(Number);
  return p/q;
}
test("9231 FP1 3.5 · check each shifted fraction, coefficient column and conjugate against the original sum",()=>{
  for(const key of Object.keys(fp1SeriesAdvancedDifferencesLabs) as FP1SeriesAdvancedDifferencesModel[]){
    const lab=fp1SeriesAdvancedDifferencesLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof advancedTrial>=advancedTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      if(p.kind==="coefficients"){
        let target=0,missing=0,combined=0;
        for(let r=1;r<=i;r++){
          target+=6/(r*(r+1)*(r+3));missing+=j/(r+3);
        }
        p.totals.forEach((num,h)=>{
          const d:number=h+1;
          assert.equal(num,(d<=i?2:0)-(d>=2&&d<=i+1?3:0)+(d>=4?1-j:0));
          assert.equal(num,p.rows.reduce((s,row)=>s+row[h],0));
          assert(Math.abs(num/d-read(table.rows[h][2]))<1e-12);combined+=num/d;
        });
        assert(Math.abs(target-combined-missing)<1e-12);
        const results=report.match(/-?\d+(?:\/\d+)?/g)!.map(read);
        assert(Math.abs(results[0]-target)<1e-12&&Math.abs(results[1]-combined)<1e-12&&Math.abs(results[2]-missing)<1e-12);
      }else{
        assert(p.kind==="cancel");
        const radical=key==="fp1SeriesRadical",four=key==="fp1SeriesFourFactors",gap=key==="fp1SeriesSpaced";
        assert.equal(p.shift,gap?2:1);
        assert.equal(p.terms.length,i+p.shift);
        let total=0;
        table.rows.forEach(([idx,a,b],h)=>{
          const r:number=h+1+(radical?3*j:gap||four?j:0);
          assert.equal(+idx,r);
          const term:number=radical?1/(Math.sqrt(r+1)+Math.sqrt(r)):gap?4/(r*(r+2)*(r+4)):
            four?3/(r*(r+1)*(r+2)*(r+3)):(2-j)/(r*(r+1)*(r+2));
          const slot=radical?i-1-h:h;
          assert.equal(a,p.terms[slot]);assert.equal(b,p.terms[slot+p.shift]);
          assert(Math.abs(read(a)-read(b)-term)<1e-12);
          total+=term;
        });
        assert(Math.abs(read(report.split(radical?"Sum ≈ ":"Sum = ")[1].slice(0,-1))-total)<(radical ? .0000051:1e-12));
      }
    }
  }
});
