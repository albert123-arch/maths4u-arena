import assert from "node:assert/strict";
import test from "node:test";
import {fp2HyperbolicDefinitionsDeck as deck} from "../src/lib/public-fp2-exponential-definitions-deck";
import {definitionTrial,fp2HyperbolicDefinitionsLabs,type FP2HyperbolicDefinitionsModel} from "../src/lib/public-fp2-exponential-definitions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {curvePieces} from "../src/lib/public-fp1-rational";
import katex from "katex";


test("9231 FP2 1.1 · Exponential definitions and exact values",()=>{
  checkAdvancedHour(deck,"fp2","fp2_hyperbolic_exponential",21,[
    "3/4","5/3","-15/8",[0,1],"12/5,13/5","4/5","8/17","-3/5","-12/13,5/13","~\\cosh x~ is always positive",
    "4/3","-5/4",4,"-8/15","All real x except zero",4,2,"4/9","13/5,12/5",3,
    4,9,3,"1/2","1/8","~-5/7~","4/3","5/3","15/17,17/15","-15/8"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"6/8")&&ok(9,"-24/26","10/26")&&ok(30,"-30/16"));
  assert(!ok(3,"15/8")&&!ok(5,"13/5","12/5")&&!ok(13,"6")&&!ok(15,"All real x")&&!ok(23,"-3")&&!ok(24,"-1/2"));
});

test("9231 FP2 1.1 · compare exact slider values, reciprocal poles and exponential reconstruction",()=>{
  for(const key of Object.keys(fp2HyperbolicDefinitionsLabs) as FP2HyperbolicDefinitionsModel[]){
    const lab=fp2HyperbolicDefinitionsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof definitionTrial>=definitionTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const read=(s:string)=>{const [a,b=1]=s.split("/").map(Number);return a/b};
      const close=(a:number,b:number)=>assert(Math.abs(a-b)<1e-9,[key,i,j,a,b].join(","));
      const z=i<0?1/(1-i):1+i;close(p.probe!,Math.log(z));
      assert.equal(p.poles?.length??0,key==="fp2BasicPole"?1:0);
      if(key==="fp2BasicPole")assert.equal(pieces.length,2);
      assert(report.includes(table.rows[1][2]+"."));
      for(const [arg,rec,result] of table.rows){
        const t=read(arg),x=Math.log(t),f=p.at(x);
        close(t*read(rec),1);
        if(t===1&&key==="fp2BasicPole"){
          assert.equal(f,null);assert.equal(result,"Excluded");continue;
        }
        const s=(t-1/t)/2,c=(t+1/t)/2,h=s/c;
        const expected=key==="fp2HalfSum"?(j?c:s):key==="fp2BasicRatio"?(j?1/c:h):
          key==="fp2BasicPole"?(j?1/h:1/s):key==="fp2BasicSum"?(j?c-s:c+s):
          j?(1-h)/(1+h):(1+h)/(1-h);
        assert(f!==null);close(f,expected);close(read(result),expected);
      }
    }
  }
});
