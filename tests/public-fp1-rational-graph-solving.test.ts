import assert from "node:assert/strict";
import test from "node:test";
import {fp1RationalGraphSolvingDeck as deck} from "../src/lib/public-fp1-rational-graph-solving-deck";
import {graphSolveTrial,fp1RationalGraphSolvingLabs,type FP1RationalGraphSolvingModel} from "../src/lib/public-fp1-rational-graph-solving-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {curvePieces} from "../src/lib/public-fp1-rational";
import katex from "katex";


test("9231 FP1 2.6 · Using graphs to solve equations and inequalities",()=>{
  checkAdvancedHour(deck,"fp1","fp1_rational_graph_solving",21,[
    [-1,2],3,0,[3,1],-7,[2,5],"~2<x\\le5~",2,1,"~x\\le-1\\text{ or }x>2~",
    2,"~(-1,1)~",4,3,"~-1<x<1~",0,1,-1,3,"~x>0~",
    2,"~-1\\le x<2\\text{ or }x>2~",0,3,6,-3,1,1,3,"All real inputs"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"-14/2")&&ok(14,"6/2"));
  assert(!ok(1,"2","-1")&&!ok(3,"2")&&!ok(6,"2","4")&&!ok(11,"1")&&!ok(16,"1")&&!ok(19,"4")&&!ok(23,"1")&&!ok(25,"7")&&!ok(29,"2"));
});

test("9231 FP1 2.6 · compare every interval and isolated contact with direct substitution",()=>{
  for(const key of Object.keys(fp1RationalGraphSolvingLabs) as FP1RationalGraphSolvingModel[]){
    const lab=fp1RationalGraphSolvingLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof graphSolveTrial>=graphSolveTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      if(key==="fp1RatLineMeet"){
        const m=j?-1:1,d=(i-m)**2+4*m*(i+2);
        assert.equal(p.points?.length,d<0?0:d===0?1:2);
        p.points!.forEach(([x,y])=>assert(Math.abs(y-(m*x+i))<1e-9));
      }else{
        const bands=p.bands!;
        const contains=(x:number)=>bands.some(({from:a,to:b,left,right})=>
          (a===null||x>a||left&&x===a)&&(b===null||x<b||right&&x===b));
        for(let n=-64;n<=64;n++){
          const x:number=n/8,v:number|null=p.at(x),h:number=p.compare!(x)!;
          const selected:boolean=v!==null&&(key==="fp1RatThreeBranches"?v<h:v>h);
          assert.equal(contains(x),selected||!!j&&v===h,key+" "+[i,j,x]);
        }
        for(const [x] of p.points!)assert.equal(contains(x),!!j);
        for(const x of breaks)assert(!contains(x));
      }
    }
  }
});
