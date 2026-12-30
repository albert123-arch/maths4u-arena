import assert from "node:assert/strict";
import test from "node:test";
import {fp1RationalIntroductionDeck as deck} from "../src/lib/public-fp1-rational-functions-introduction-deck";
import {rationalIntroTrial,fp1RationalIntroductionLabs,type FP1RationalIntroductionModel} from "../src/lib/public-fp1-rational-functions-introduction-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {curvePieces} from "../src/lib/public-fp1-rational";
import katex from "katex";


test("9231 FP1 2.1 · Introduction to rational functions",()=>{
  checkAdvancedHour(deck,"fp1","fp1_rational_introduction",21,[
    2,[-1,3],"It is one for every real x except one",0,[-2,2],[-1,-0.5],0,1,-1,-8,
    [2,4],-4,1,-9,"The limit is zero but the point is missing",[-4,4],8,"The value tends to negative infinity",
    4,2,[-1,2],2,1,"-1/3",0,3,2,[-2,1],"2/3",-1
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(24,"-2/6")&&ok(29,"4/6")&&ok(6,"-1","-0.5"));
  assert(!ok(2,"3","-1")&&!ok(7,"1")&&!ok(9,"5")&&!ok(11,"2","0")&&!ok(16,"4","-4")&&!ok(21,"2","-1")&&!ok(30,"1"));
});
test("A pole between sampled inputs never becomes a line joining the branches",()=>{
  const pole=1/3,at=(x:number)=>x===pole?null:1/(x-pole);
  const pieces=curvePieces({kind:"rational",at,poles:[pole]},at);
  assert.equal(pieces.length,2);
  assert(pieces[0].every(([x,y])=>x<pole&&y<0));
  assert(pieces[1].every(([x,y])=>x>pole&&y>0));
});
test("9231 FP1 2.1 · separate branches and retain exclusions after cancellation",()=>{
  for(const key of Object.keys(fp1RationalIntroductionLabs) as FP1RationalIntroductionModel[]){
    const lab=fp1RationalIntroductionLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof rationalIntroTrial>=rationalIntroTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      if(key==="fp1RatDomain"){
        assert.equal(p.at(i),null);assert.equal(p.at(i-1),j?1:-1);
        assert.equal(p.holes?.length??0,j);assert.equal(p.poles?.length??0,1-j);
      }else if(key==="fp1RatIntercepts"){
        const h=j?-2:2;
        assert.equal(p.at(i)===null,i===h);
        assert.equal(p.at(0),i===0?0:i/h);
        assert.equal(p.points?.length,i&&i!==h?2:1);
      }else if(key==="fp1RatCancellation"){
        assert.equal(p.at(i),null);
        if(j)assert.equal(p.asymptote?.(2),2+i);
        else assert.deepEqual(p.holes,[[i,2*i]]);
        for(const d of [-2,-.25,.125,1])assert.equal(p.at(i+d),2*i+d+j/d);
      }else if(key==="fp1RatSides"){
        const d=2**(-i);
        assert.equal(p.at(1-d),(2*j-1)*2**i);
        assert.equal(p.at(1+d),(1-2*j)*2**i);
        assert.equal(p.at(1),null);
      }else{
        assert.equal(p.at(2),null);assert.equal(p.at(-1),j?-1/3:null);
        assert.deepEqual(p.holes,j?[]:[[2,1/3]]);
        if(i!==2&&i!==-1)assert.equal(p.at(i),1/(i-(j?2:-1)));
      }
    }
  }
});
