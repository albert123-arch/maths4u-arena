import assert from "node:assert/strict";
import test from "node:test";
import {fp1RationalSquaredDeck as deck} from "../src/lib/public-fp1-rational-squared-curves-deck";
import {squaredTrial,fp1RationalSquaredLabs,type FP1RationalSquaredModel} from "../src/lib/public-fp1-rational-squared-curves-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {curvePieces} from "../src/lib/public-fp1-rational";
import katex from "katex";


test("9231 FP1 2.9 · Curves of the form y²=f(x)",()=>{
  checkAdvancedHour(deck,"fp1","fp1_rational_squared",21,[
    [-2,2],1,0,-2,"Reflect in the x-axis",[-2,2],"~x\\le-2~ or ~x\\ge2~",2,8,1,
    [-2,2],0,"Right only",-2,2,[-2,2],1,4,"-3/2",2,
    2,-2,"-1/4","~x=-2~",1,[-1,1],2,4,[-3,3],-4
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(19,"-6/4")&&ok(23,"-2/8"));
  assert(!ok(1,"2","-2")&&!ok(2,"2")&&!ok(9,"10")&&!ok(12,"2")&&!ok(17,"2")&&!ok(21,"1")&&!ok(26,"1","-1")&&!ok(30,"4"));
});

test("9231 FP1 2.9 · verify the radicand, its real intervals and both signs at every probe",()=>{
  for(const key of Object.keys(fp1RationalSquaredLabs) as FP1RationalSquaredModel[]){
    const lab=fp1RationalSquaredLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof squaredTrial>=squaredTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      assert.equal(p.probe,i);
      const single=key==="fp1RatSquareSlice"&&!!j;
      assert.equal(!p.second,single);
      if(p.second)assert(curvePieces(p,p.second).length>0);
      for(let x=-5;x<=5;x+=.25){
        const f:number|null=key==="fp1RatSquareRegion"?(4-x*x)*(j?-1:1):
          key==="fp1RatSquarePole"?x===1?null:(j?-1:1)*(1+3/(x-1)):
          key==="fp1RatSquareTail"?(j?4:4*x*x)/(1+x*x):
          key==="fp1RatSquareHoles"&&!j&&x===2?null:x+2;
        const inDomain=p.bands!.some(b=>(b.from===null||x>b.from||b.left&&x===b.from)&&(b.to===null||x<b.to||b.right&&x===b.to));
        const y=p.at(x);
        assert.equal(inDomain,f!==null&&f>=0);assert.equal(inDomain,y!==null);
        if(f===null||f<0){if(p.second)assert.equal(p.second(x),null);continue}
        assert(y!==null&&y>=0&&Math.abs(y*y-f)<1e-9);
        if(p.second)assert.equal(p.second(x),-y);
        if(Number.isInteger(x)&&Math.abs(x)<=3)assert.equal(table.rows[x+3][2],single||y===0?"1":"2");
      }
      if(key==="fp1RatSquareHoles")assert.equal(p.holes!.length,j?0:2);
    }
  }
});
