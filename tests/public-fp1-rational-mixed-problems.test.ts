import assert from "node:assert/strict";
import test from "node:test";
import {fp1RationalMixedDeck as deck} from "../src/lib/public-fp1-rational-mixed-problems-deck";
import {rationalMixedTrial,fp1RationalMixedLabs,type FP1RationalMixedModel} from "../src/lib/public-fp1-rational-mixed-problems-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {curvePieces} from "../src/lib/public-fp1-rational";
import katex from "katex";


test("9231 FP1 2.10 · Mixed examination problems",()=>{
  checkAdvancedHour(deck,"fp1","fp1_rational_parameters",21,[
    4,3,1,[-1,3],0,4,0,-2,[1,4],25,
    0,1,0,[-1,3],[-4,1],"1/3",[-3,3],1,0,[-1,1],
    [1,3],"~1\\le x<2~ or ~x\\ge3~",5,[6,7],2,3,"No real k",[1,1],[-2,2],"~x>-1~"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(16,"2/6")&&ok(10,"50/2"));
  assert(!ok(1,"-4")&&!ok(4,"3","-1")&&!ok(7,"2")&&!ok(13,"16")&&!ok(16,"3")&&!ok(18,"2")&&!ok(20,"1","-1")&&!ok(26,"4"));
});

test("9231 FP1 2.10 · check parameter thresholds, exceptional levels, folds and sign charts",()=>{
  for(const key of Object.keys(fp1RationalMixedLabs) as FP1RationalMixedModel[]){
    const lab=fp1RationalMixedLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof rationalMixedTrial>=rationalMixedTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      if(key==="fp1RatMixRebuild"){
        const h=j?-1:1;
        assert.equal(p.at(h),null);assert.equal(p.holes!.length,Number(!i));
        assert.equal(p.points!.length,i>0?2:0);
        for(const [x,y] of p.points!)assert(Math.abs(1-i/(x-h)**2)<1e-9&&Math.abs(y-2*(x-h))<1e-9);
        continue;
      }
      if(key==="fp1RatMixContact")assert(trial.formula.endsWith("{x}"));
      const level=key==="fp1RatMixReflect"?i/2:i;
      assert.equal(p.compare!(0),level);assert(p.points!.every(([x,y])=>Math.abs(x)<6&&y===level));
      const h=j?4:2,u=Math.abs(i);
      if(key==="fp1RatMixContact")assert.equal(p.points!.length,u<h?0:u===h?1:2);
      if(key==="fp1RatMixRange"){
        const a=Math.abs(i-1);
        assert.equal(p.points!.length,a>h/2?0:a===h/2||a===0?1:2);
      }
      if(key==="fp1RatMixReflect")assert.equal(p.points!.length,(j?[2,2,0,0,0]:[1,2,1,2,2])[i]);
      if(key==="fp1RatMixSigns"){
        assert.equal(p.bands!.length,2);assert.equal(p.points!.length,2);
        for(let x=-5;x<=5;x+=.125){
          const hit:boolean=p.bands!.some(b=>(b.from===null||x>b.from||b.left&&x===b.from)&&(b.to===null||x<b.to||b.right&&x===b.to));
          const u=x-2;
          assert.equal(hit,u!==0&&(j?u-1/u<=i:u-1/u>=i));
        }
      }
    }
  }
});
