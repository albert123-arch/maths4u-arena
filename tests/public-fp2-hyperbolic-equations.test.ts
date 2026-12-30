import assert from "node:assert/strict";
import test from "node:test";
import {fp2HyperbolicEquationsDeck as deck} from "../src/lib/public-fp2-hyperbolic-equations-deck";
import {equationsTrial,fp2HyperbolicEquationsLabs,type FP2HyperbolicEquationsModel} from "../src/lib/public-fp2-hyperbolic-equations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {curvePieces} from "../src/lib/public-fp1-rational";
import katex from "katex";


test("9231 FP2 1.5 · Solving hyperbolic equations",()=>{
  checkAdvancedHour(deck,"fp2","fp2_hyperbolic_equations",21,[
    2,1,"~x=\\ln2~",[2,3],"1/3",2,"~x=0~ or ~x=\\ln2~",0,[1,4],4,2,3,4,2,0,
    "1/2","1/3,3",0,2,3,"~x=\\pm\\ln(2+\\sqrt3)~",0,0,0,"~x=-\\ln(1+\\sqrt2)~",3,4,"1/4",3,"1/3"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"2/6")&&ok(17,"2/6","9/3")&&ok(30,"2/6"));
  assert(!ok(1,"-1")&&!ok(2,"2")&&!ok(4,"3","2")&&!ok(11,"1/2")&&!ok(14,"1")&&!ok(17,"3","1/3")&&!ok(20,"-3"));
});

test("9231 FP2 1.5 · check every root, open endpoint, level tangency and reciprocal exclusion",()=>{
  for(const key of Object.keys(fp2HyperbolicEquationsLabs) as FP2HyperbolicEquationsModel[]){
    const lab=fp2HyperbolicEquationsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof equationsTrial>=equationsTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const markers=p.points!;
      assert.equal(markers.length,new Set(markers.map(z=>z[0])).size);
      const counts=(n:number)=>{
        if(key==="fp2EqPositive")return 1+Number(n>0&&n!==2);
        if(key==="fp2EqBalance"){
          const a=j?4:2;return n<2*Math.sqrt(a)?0:n===2*Math.sqrt(a)?1:2;
        }
        if(key==="fp2EqEven"){
          const roots=new Set([j?1:2,n/2]);
          return [...roots].reduce((a,b)=>a+(b<1?0:b===1?1:2),0);
        }
        if(key==="fp2EqBound")return 1+Number(n!==1-j&&Math.abs(n)<2);
        return j?Number(n!==0):n===1?2:n===2?1:0;
      };
      for(const [k,,count] of table.rows)assert.equal(counts(+k),+count);
      assert(report.endsWith("Solutions: "+counts(i)+"."));
      assert.equal(markers.length,key==="fp2EqPositive"&&j?new Set([2,i]).size:counts(i));
      for(const [x,y] of markers){
        if(key==="fp2EqPositive"){assert(j||x>0);near(y,0)}
        if(key==="fp2EqBalance")near((j?5:3)*Math.cosh(x)-(j?3:1)*Math.sinh(x),i);
        if(key==="fp2EqEven")near((Math.cosh(x)-(j?1:2))*(Math.cosh(x)-i/2),0);
        if(key==="fp2EqBound"){assert(Math.abs(x)<1);near(Math.tanh(Math.atanh(x)),x)}
        if(key==="fp2EqReciprocal")near(i*(j?Math.sinh(x):Math.cosh(x)),2);
      }
    }
  }
});
