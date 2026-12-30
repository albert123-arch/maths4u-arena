import assert from "node:assert/strict";
import test from "node:test";
import {fp1RationalReciprocalDeck as deck} from "../src/lib/public-fp1-rational-reciprocal-graphs-deck";
import {reciprocalGraphTrial,fp1RationalReciprocalLabs,type FP1RationalReciprocalModel} from "../src/lib/public-fp1-rational-reciprocal-graphs-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {curvePieces} from "../src/lib/public-fp1-rational";
import katex from "katex";


test("9231 FP1 2.7 · Reciprocal graphs",()=>{
  checkAdvancedHour(deck,"fp1","fp1_rational_relationships",21,[
    "-2/3","-1/2","~g(x)>1~",[-3,1],"1/7",[-2,2],"~-\\infty~",1,"Both fall without bound",-1,
    1,-2,"-1/3","1/6",0,2,"Minimum at ~(0,-2)~",-7,"3/8",0,
    "1/2","-1/16",4,[1,1],2,4,"1/2",[2,5],"-2/5",-2
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"-4/6")&&ok(19,"6/16")&&ok(22,"-2/32"));
  assert(!ok(2,"-2")&&!ok(4,"1","-3")&&!ok(6,"2","-2")&&!ok(8,"2")&&!ok(15,"2")&&!ok(18,"7")&&!ok(28,"5","2")&&!ok(30,"2"));
});

test("9231 FP1 2.7 · retain both kinds of exclusion and preserve unit heights",()=>{
  for(const key of Object.keys(fp1RationalReciprocalLabs) as FP1RationalReciprocalModel[]){
    const lab=fp1RationalReciprocalLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof reciprocalGraphTrial>=reciprocalGraphTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
        const f=p.compare!(x),g=p.at(x);
        if(f===0||f===null){assert.equal(g,null);assert(breaks.includes(x));continue}
        assert(g!==null&&Math.abs(f*g-1)<1e-10);
        assert.equal(f===g,Math.abs(f)===1);
        if(key==="fp1RatInvertSlope")assert(Math.abs(g-p.asymptote!(x)!-1/((j?4:2)*x))<1e-10);
      }
      if(key==="fp1RatInvertHole"){
        assert.deepEqual(p.holes,[[1,0]]);assert.deepEqual(p.poles,[-2]);
      }
      if(key==="fp1RatInvertZero")assert.deepEqual(p.poles,j?[0]:[-2,2]);
      if(key==="fp1RatInvertTurn")assert.equal(p.at(0),j?-2:2);
    }
  }
});
