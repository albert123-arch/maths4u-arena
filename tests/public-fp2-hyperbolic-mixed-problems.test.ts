import assert from "node:assert/strict";
import test from "node:test";
import {fp2HyperbolicMixedDeck as deck} from "../src/lib/public-fp2-hyperbolic-mixed-problems-deck";
import {mixedHyperbolicTrial,fp2HyperbolicMixedLabs,type FP2HyperbolicMixedModel} from "../src/lib/public-fp2-hyperbolic-mixed-problems-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {curvePieces} from "../src/lib/public-fp1-rational";
import katex from "katex";


test("9231 FP2 1.8 · Inverse identities and mixed examination problems",()=>{
  checkAdvancedHour(deck,"fp2","fp2_hyperbolic_mixed",21,[
    "2/3","2/5","-1/2","-1/5","~(1-p^2)(1-q^2)~","~B-A~","13/12",2,"2/3,6","~x\\ge\\ln2~",
    2,4,3,"~\\ln(5+\\sqrt{24})~",5,5,[0,0],[1,5],0,"~-\\sqrt5~","4/5","-24/25","1/2",1,"17/8","15/8","4/5","2/7",2,5
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"4/6")&&ok(4,"-2/10")&&ok(9,"4/6","12/2"));
  assert(!ok(3,"1/2")&&!ok(6,"~A-B~")&&!ok(12,"2")&&!ok(17,"1","0")&&!ok(19,"2")&&!ok(23,"2")&&!ok(30,"1"));
});

test("9231 FP2 1.8 · compare all inverse branches, folded levels and positive-root intersections",()=>{
  for(const key of Object.keys(fp2HyperbolicMixedLabs) as FP2HyperbolicMixedModel[]){
    const lab=fp2HyperbolicMixedLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof mixedHyperbolicTrial>=mixedHyperbolicTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      assert(p.kind==="rational");
      assert((p.xStep??1)>0&&(p.yStep??1)>0);
      const pieces=curvePieces(p,p.at);
      assert(pieces.length>0);
      const breaks=[...(p.poles??[]),...(p.holes??[]).map(([x])=>x),...(p.breaks??[])];
      for(const x of breaks)assert.equal(p.at(x),null);
      for(const part of pieces){
        assert(part.every(([x,y],h)=>Number.isFinite(x)&&Number.isFinite(y)&&(!h||part[h-1][0]<x)));
        assert(!breaks.some(x=>x>=part[0][0]&&x<=part.at(-1)![0]));
      }
      for(const [x,y] of p.points??[]){
        const v=p.at(x);assert(v!==null);
        assert(Math.abs(v-y)<1e-7||Math.abs((p.second?.(x)??NaN)-y)<1e-7);
      }
      const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8,[key,i,j,a,b].join(","));
      if(key==="fp2MixedInverse"){
        const x=i/4,q=j?-.5:.5;
        near(Math.tanh(p.at(x)!),(x+q)/(1+x*q));
        for(const [a,b,c] of table.rows){
          assert(Math.abs(+b)<1);assert(Math.abs(Math.tanh(+c)-(+b))<.00011);assert(Math.abs(+a)<1);
        }
      }
      if(key==="fp2MixedSign"){
        const x=p.probe!;near(p.at(x)!,Math.acosh(Math.cosh(x-Math.LN2)));
        assert.equal(Math.abs(p.compare!(x)!-p.at(x)!)<1e-9,report.startsWith("Match"));
      }
      if(key==="fp2MixedFold"||key==="fp2MixedCross"){
        const points=p.points!,expected=key==="fp2MixedFold"?(j?[0,2,4,3,2,2]:[0,2,3,2,2,2])[i+1]:j?(i===-3?2:0):1;
        assert.equal(points.length,expected);
        assert.equal(new Set(points.map(([x])=>x)).size,expected);
        for(const [x,y] of points){
          near(p.compare!(x)!,y);assert(Math.abs(y)<=6*(p.yStep??1));
          if(key==="fp2MixedCross")near((j?-1:1)*Math.exp(2*x)-2*i*Math.exp(x),5);
        }
      }
      if(key==="fp2MixedDouble"){
        const x=i/4;near(p.at(x)!,2*x/(1+x*x));assert.equal(report.startsWith("Mismatch"),!!j&&i!==0);
        assert.equal(p.at(-1),null);assert.equal(p.at(1),null);
      }
    }
  }
});
