import assert from "node:assert/strict";
import test from "node:test";
import {fp1RationalDivisionDeck as deck} from "../src/lib/public-fp1-rational-division-asymptotes-deck";
import {divisionTrial,fp1RationalDivisionLabs,type FP1RationalDivisionModel} from "../src/lib/public-fp1-rational-division-asymptotes-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {curvePieces} from "../src/lib/public-fp1-rational";
import katex from "katex";


test("9231 FP1 2.2 · Polynomial division and asymptotes",()=>{
  checkAdvancedHour(deck,"fp1","fp1_rational_division",21,[
    [2,6],-2,0,[-1,3],-6,[1,2],[-1,2,-2],"-9/2",6,"A straight line missing the point (1, 3)",
    [1,0],-2,-1,0,2,[2,1],"-1/2",21,"~f(x)-(2x+1)\\to0~",3,2,-3,[-4,6],-2,12,-1,0,"-5/2",[1,-2,3],"-1/2"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(8,"-4.5")&&ok(17,"-2/4")&&ok(28,"-10/4"));
  assert(!ok(1,"6","2")&&!ok(5,"6")&&!ok(8,"-9")&&!ok(14,"1")&&!ok(18,"20")&&!ok(24,"2")&&!ok(29,"1","2","3")&&!ok(30,"1/2"));
});

test("9231 FP1 2.2 · verify every division identity and the limiting signed gap",()=>{
  for(const key of Object.keys(fp1RationalDivisionLabs) as FP1RationalDivisionModel[]){
    const lab=fp1RationalDivisionLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof divisionTrial>=divisionTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const line=p.asymptote??((x:number)=>(j?-x:x)+2);
      for(const x of [-100,-5,-.25,1.5,4,100]){
        const y=p.at(x),a=line(x);
        assert(y!==null&&a!==null);
        if(key==="fp1RatLeading"){
          const h=j?-1:1;
          assert.equal(a,i);assert(Math.abs((y-a)*(x-h)-4-i*h)<1e-10);
        }else if(key==="fp1RatDivide"){
          assert.equal(a,(j?-x:x)+2);assert(Math.abs((y-a)*(x-1)-i)<1e-10);
          assert.equal(p.holes?.length??0,i===0?1:0);
          for(const sign of [-1,1])assert(pieces.some(part=>part.some(([x,y])=>
            sign*(x-1)>0&&Math.abs(y)<=5*(p.yStep??1))),"each branch needs room inside the frame");
        }else if(key==="fp1RatCrossing"){
          assert.equal(a,2*j);assert.equal(p.at(i),a);assert(Math.abs((y-a)*(x*x+1)-2*(x-i))<1e-9);
        }else if(key==="fp1RatEndDistance"){
          assert.equal(p.probe,j?-i:i);assert.equal(a,x-1);assert(Math.abs((y-a)*x-2)<1e-10);
        }else{
          assert.equal(a,x-2);assert(Math.abs((y-a)*(x-i)-(j?-3:2))<1e-10);
        }
        if(Math.abs(x)===100)assert(Math.abs(y-a)<.08);
      }
    }
  }
});
