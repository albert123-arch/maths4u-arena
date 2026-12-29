import assert from "node:assert/strict";
import test from "node:test";
import {fp1SeriesMixedDeck as deck} from "../src/lib/public-fp1-summation-mixed-deck";
import {seriesMixedTrial,fp1SeriesMixedLabs,type FP1SeriesMixedModel} from "../src/lib/public-fp1-summation-mixed-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 3.7 · Mixed examination problems",()=>{
  checkAdvancedHour(deck,"fp1","fp1_series_mixed",21,[
    44,10,[3,-1],1,10,[6,3],[8,4],216,540,70,
    "One divided by the quantity r plus one, minus one divided by the quantity r plus four",[7,8,9],"13/12","47/60","73/168",
    "1/2",1,15,5,1,6,"15/34",6,14,2,7,"The proposed index passes and its predecessor fails",496,"3/2",6
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(7,"8","8/2")&&ok(13,"26/24")&&ok(15,"146/336")&&ok(29,"1.5"));
  assert(!ok(3,"3","1")&&!ok(6,"6","4")&&!ok(12,"9","8","7")&&!ok(16,"2")&&!ok(24,"13")&&!ok(30,"7"));
});

function read(x:string){
  const [p,q=1]=x.split("/").map(Number);
  return p/q;
}
test("9231 FP1 3.7 · test linked deductions from direct polynomial terms, finite cancellation and exact limits",()=>{
  for(const key of Object.keys(fp1SeriesMixedLabs) as FP1SeriesMixedModel[]){
    const lab=fp1SeriesMixedLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof seriesMixedTrial>=seriesMixedTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      if(p.kind==="bars"||p.kind==="range"){
        const cut=p.kind==="bars"?0:p.cut;
        p.values.forEach((v,h)=>assert.equal(v,(h+1)*(3*h+2+(p.kind==="bars"?j:0))));
        const sum=p.values.slice(cut).reduce((a,b)=>a+b);
        const expected:number=p.kind==="bars"?i*i*(i+1)+j*i*(i+1)/2:i*i*(7*i+3)+j*i*(3*i-1);
        assert.equal(sum,expected);assert(report.endsWith("Total = "+sum+"."));
      }else if(p.kind==="cancel"){
        const total=table.rows.reduce((s,[r,a,b])=>{
          const term=3/(Number(r)+1)/(Number(r)+4);
          assert(Math.abs(read(a)-read(b)-term)<1e-12);
          return s+term;
        },0);
        assert.equal(p.shift,3);
        const results=report.match(/\d+(?:\/\d+)?/g)!.map(read);
        assert(Math.abs(results[0]-total)<1e-12);
        assert.equal(results[1],j?47/60:13/12);
        assert(Math.abs(total+results[2]-results[1])<1e-12);
      }else{
        assert(p.kind==="compare");
        if(key==="fp1SeriesConstantLimit"){
          let sum=0;
          table.rows.forEach(([r,s,tail])=>{
            sum+=i/(2*Number(r)+1)/(2*Number(r)+3);
            assert(Math.abs(read(s)-sum)<1e-12);
            assert(Math.abs(sum+read(tail)-read(p.left[1]))<1e-12);
          });
          assert.equal(p.match,i===(j?5:15));
        }else{
          assert.equal(p.match,i>=7-j);
          assert.equal(+table.rows.find(r=>r[2]==="Yes")![0],7-j);
          const tail=15/(4*i+6);assert.equal(read(p.left[1]),tail);
          assert.equal(p.match,j?tail<=.5:tail<.5);
        }
      }
    }
  }
});
