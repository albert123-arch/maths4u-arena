import assert from "node:assert/strict";
import test from "node:test";
import {fp1RationalRangeDeck as deck} from "../src/lib/public-fp1-rational-function-range-deck";
import {rangeTrial,fp1RationalRangeLabs,type FP1RationalRangeModel} from "../src/lib/public-fp1-rational-function-range-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {curvePieces,levelTest} from "../src/lib/public-fp1-rational";
import katex from "katex";


test("9231 FP1 2.5 · Finding the range of a function",()=>{
  checkAdvancedHour(deck,"fp1","fp1_rational_ranges",21,[
    1,2,-12,[-4,4],[3,7],1,[4,1],-1,0,"The coefficient of the square vanishes",
    0,0,[-1,1],"~0\\le y\\le2~",[1,3],0,-4,-1,[2,1],[3,7],4,"Zero is approached but never attained",-3,0,
    [-1,1],[1,3],-1,0,[-1,3],[-6,6]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(8,"-2/2")&&ok(17,"-8/2"));
  assert(!ok(3,"12")&&!ok(4,"4","-4")&&!ok(6,"2")&&!ok(12,"1")&&!ok(16,"1")&&!ok(19,"1","2")&&!ok(24,"1")&&!ok(30,"-3","3"));
});
test("A horizontal slice may give a quadratic, a line, a contradiction or an identity",()=>{
  assert.deepEqual(levelTest([0,2,0],[1,0,1],0).inputs,[0]);
  assert.equal(levelTest([1,0,2],[1,0,1],1).kind,"Inconsistent");
  assert.equal(levelTest([1,0,-4],[0,1,-2],4).inputs?.length,0);
  assert.equal(levelTest([0,2,4],[0,1,2],2).inputs,null);
  assert.throws(()=>levelTest([1,0,0],[0,0,0],1),RangeError);
});
test("9231 FP1 2.5 · count allowed intersections and test lost quadratic terms",()=>{
  for(const key of Object.keys(fp1RationalRangeLabs) as FP1RationalRangeModel[]){
    const lab=fp1RationalRangeLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof rangeTrial>=rangeTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const k=key==="fp1RatDegenerate"||key==="fp1RatOmitted"?i/2:i;
      assert.equal(p.compare!(0),k);assert(p.points!.every(([x,y])=>Math.abs(x)<=6*(p.xStep??1)&&y===k));
      const u=Math.abs(k);
      let n=0;
      if(key==="fp1RatGap")n=u<2+2*j?0:u===2+2*j?1:2;
      if(key==="fp1RatDegenerate")n=u>1?0:u===1||u===0?1:2;
      if(key==="fp1RatOmitted")n=j?(k<=1?0:k===2?1:2):Number.isInteger(k)?1:2;
      if(key==="fp1RatFalseRoot")n=k===(j?-4:4)?0:1;
      if(key==="fp1RatEndpoint"){
        const y=j?1-k:k;n=y>4||y<=0?0:y===4?1:2;
      }
      assert.equal(p.points!.length,n);
      assert(report.includes("Allowed points = "+n+"."));
      assert.equal(report.includes("In range."),n>0);
    }
  }
});
