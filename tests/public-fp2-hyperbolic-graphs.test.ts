import assert from "node:assert/strict";
import test from "node:test";
import {fp2HyperbolicGraphsDeck as deck} from "../src/lib/public-fp2-hyperbolic-graphs-deck";
import {hyperbolicGraphTrial,fp2HyperbolicGraphsLabs,type FP2HyperbolicGraphsModel} from "../src/lib/public-fp2-hyperbolic-graphs-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {curvePieces} from "../src/lib/public-fp1-rational";
import katex from "katex";


test("9231 FP2 1.2 · Graphs, symmetry and transformations",()=>{
  checkAdvancedHour(deck,"fp2","fp2_hyperbolic_graphs",21,[
    "-9/7","17/8",0,"~y\\le1~","Sinh tends to negative infinity and cosh to positive infinity",7,[1,7],[0,1],0,1,2,-2,
    "~y<-1~ or ~y>1~","~y\\to-\\infty~",6,[2,-1],[-2,1],"3/2",2,"~\\sinh(\\lvert x\\rvert)=\\lvert\\sinh x\\rvert~",
    0,1,2,1,0,-3,4,"1/4",4,-3
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"-18/14")&&ok(18,"6/4")&&ok(28,"2/8"));
  assert(!ok(3,"1")&&!ok(4,"~y<1~")&&!ok(7,"7","1")&&!ok(10,"2")&&!ok(13,"All non-zero y")&&!ok(21,"1")&&!ok(27,"2"));
});

test("9231 FP2 1.2 · test symmetries, strict bounds, translated poles, folds and every level count",()=>{
  for(const key of Object.keys(fp2HyperbolicGraphsLabs) as FP2HyperbolicGraphsModel[]){
    const lab=fp2HyperbolicGraphsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof hyperbolicGraphTrial>=hyperbolicGraphTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const f=(x:number)=>p.at(x)!;
      if(key==="fp2Symmetry"||key==="fp2Bounded"){
        const x=i/2;near(p.probe!,x);near(f(-x),(j?1:-1)*f(x));
        if(key==="fp2Bounded"){
          assert(j?f(x)>0&&f(x)<=1:Math.abs(f(x))<1);
          near(p.asymptote!(0)!,j?0:-1);near(p.compare!(0)!,1);
        }else near(f(x),(Math.exp(x)+(j?1:-1)*Math.exp(-x))/2);
      }
      if(key==="fp2MovingPole"){
        assert.deepEqual(p.poles,[i]);assert.equal(pieces.length,2);
        near(f(i+1),-f(i-1));assert(f(i+1)>j);
        near(f(i+25),j);near(f(i-25),-j);
        assert.equal(table.rows[1][1],"Excluded");
      }
      if(key==="fp2FoldSinh"){
        near(p.probe!,i);near(f(i),j?1:-1);near(f(i+.7),f(i-.7));
        assert(j?f(i)>f(i+.7):f(i)<f(i+.7));
      }
      if(key==="fp2GraphMeet"){
        near(p.compare!(0)!,i);
        const count=(k:number)=>{
          if(!j&&k<=-1)return 0;
          const c=j?k+2:2/(k+1);
          return c<1?0:c===1?1:2;
        };
        for(const [v,c] of table.rows)assert.equal(count(+v),+c);
        assert.equal(p.points?.length,count(i));assert(report.endsWith(" "+count(i)+"."));
        for(const [x,y] of p.points!) {near(y,i);near(f(x),f(-x))}
      }
    }
  }
});
