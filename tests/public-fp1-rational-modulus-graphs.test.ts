import assert from "node:assert/strict";
import test from "node:test";
import {fp1RationalModulusDeck as deck} from "../src/lib/public-fp1-rational-modulus-graphs-deck";
import {modulusTrial,fp1RationalModulusLabs,type FP1RationalModulusModel} from "../src/lib/public-fp1-rational-modulus-graphs-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {curvePieces} from "../src/lib/public-fp1-rational";
import katex from "katex";


test("9231 FP1 2.8 · Modulus graphs",()=>{
  checkAdvancedHour(deck,"fp1","fp1_rational_modulus",21,[
    3,-1,[8,5],"B is even","~x\\ge2~",2,[-2,2],0,-1,"~-\\infty~",
    -1,"-1/2",[-2,2],-2,[2,-2],[1,2],[-1,3],[1,-1],2,"The minimum remains smooth",
    4,[-2,2],2,-6,[-3,3],[1,5],2,0,[9,3],[-4,4]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(12,"-2/4")&&ok(21,"8/2"));
  assert(!ok(1,"-3")&&!ok(2,"3")&&!ok(3,"5","8")&&!ok(7,"2","-2")&&!ok(15,"2","2")&&!ok(18,"-1","1")&&!ok(24,"2")&&!ok(30,"4","-4"));
});

test("9231 FP1 2.8 · separate output reflection from input symmetry and retain the correct exclusions",()=>{
  for(const key of Object.keys(fp1RationalModulusLabs) as FP1RationalModulusModel[]){
    const lab=fp1RationalModulusLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof modulusTrial>=modulusTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      for(let x=-5;x<=5;x+=.25){
        const g=p.at(x),v=p.compare!(j?Math.abs(x):x);
        assert.equal(g===null,breaks.includes(x));
        if(j){assert.equal(g,p.at(-x));assert.equal(g,v)}
        else if(v!==null){assert(g!==null&&g>=0&&g*g===v*v)}
      }
      if(key==="fp1RatModGap")assert.deepEqual(p.holes,j?[[-2,4],[2,4]]:[[2,4]]);
      if(key==="fp1RatModPole")assert.deepEqual(p.poles,j?[-2,2]:[2]);
      if(key==="fp1RatModDiscard")assert.deepEqual(p.poles,j?[]:[-1]);
      if(key==="fp1RatModVertex"){
        const a=p.at(0)!;
        assert(Math.abs(10000*(a-p.at(-.0001)!)-1)<.001);
        assert(Math.abs(10000*(p.at(.0001)!-a)-(j?-1:1))<.001);
      }
    }
  }
});
