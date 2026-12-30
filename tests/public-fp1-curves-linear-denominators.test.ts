import assert from "node:assert/strict";
import test from "node:test";
import {fp1RationalLinearDeck as deck} from "../src/lib/public-fp1-curves-linear-denominators-deck";
import {linearCurveTrial,fp1RationalLinearLabs,type FP1RationalLinearModel} from "../src/lib/public-fp1-curves-linear-denominators-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {curvePieces} from "../src/lib/public-fp1-rational";
import katex from "katex";


test("9231 FP1 2.3 · Curves with linear denominators",()=>{
  checkAdvancedHour(deck,"fp1","fp1_rational_asymptotes",21,[
    [1,1],1,"-1/2","Both branches increase",-9,[-2,2],-4,0,"5/9","The original function has no value there",
    [0,-2],[-3,-1],[2,-2],3,"The turns belong to separate branches","1/4",3,2,0,0,
    [1,0],0,[1,5],4,2,2,9,[1,-1],[3,4],-5
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"-0.5")&&ok(9,"10/18")&&ok(16,"0.25"));
  assert(!ok(5,"9")&&!ok(6,"2","-2")&&!ok(7,"4")&&!ok(8,"2")&&!ok(11,"-2","0")&&!ok(24,"-4")&&!ok(27,"3")&&!ok(29,"-1","-4"));
});

test("9231 FP1 2.3 · check stationary points, branch directions and tangent slopes numerically",()=>{
  for(const key of Object.keys(fp1RationalLinearLabs) as FP1RationalLinearModel[]){
    const lab=fp1RationalLinearLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof linearCurveTrial>=linearCurveTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const h=p.poles![0];
      for(const sign of [-1,1])assert(pieces.some(part=>part.some(([x])=>sign*(x-h)>0)));
      const grad=(v:number)=>(p.at(v+.00001)!-p.at(v-.00001)!)/.00002;
      if(key==="fp1RatTranslated"){
        for(const x of [i-1,i+1])assert(Math.abs(grad(x)-(j?2:-2))<1e-6);
      }else if(key==="fp1RatTangent"){
        if(i){
          assert(Math.abs(p.compare!(i)!-p.at(i)!)<1e-8);
          assert(Math.abs(grad(i)-(p.compare!(1)!-p.compare!(0)!))<1e-6);
        }else assert(!p.compare);
      }else if(key==="fp1RatExtrema"){
        const m=j?-1:1;
        for(const [x] of p.points!)assert(Math.abs(grad(x))<1e-6);
        assert(grad(i-m-.1)>0&&grad(i-m+.1)<0);
        assert(grad(i+m-.1)<0&&grad(i+m+.1)>0);
      }else if(key==="fp1RatBound"){
        for(const x of [-10,-2,-1,1,2,10])assert(grad(x)>i);
        assert(Math.abs(grad(2)-(p.compare!(1)!-p.compare!(0)!))<1e-6);
      }else{
        const d=i*i-4*(j?4:1);
        assert.equal(p.points!.filter(([,y])=>y===0).length,d<0?0:d===0?1:2);
        for(const [x] of p.points!.slice(0,2))assert(Math.abs(grad(x))<1e-6);
      }
    }
  }
});
