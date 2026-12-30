import assert from "node:assert/strict";
import test from "node:test";
import {fp2HyperbolicInverseDeck as deck} from "../src/lib/public-fp2-inverse-hyperbolic-functions-deck";
import {inverseTrial,fp2HyperbolicInverseLabs,type FP2HyperbolicInverseModel} from "../src/lib/public-fp2-inverse-hyperbolic-functions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {curvePieces,sketch} from "../src/lib/public-fp1-rational";
import {inverseValue,type Hyperbolic} from "../src/lib/public-fp2-hyperbolic";
import katex from "katex";


test("9231 FP2 1.6 · Inverse functions and principal branches",()=>{
  checkAdvancedHour(deck,"fp2","fp2_hyperbolic_inverse",21,[
    "15/8",0,"~-\\ln3~","1/2","All real x",[1,0],1,2,"~0<x\\le1~","5/4",[-1,1],"1/2,1",2,0,"~-\\ln2~",
    0,2,"-3/7",[2,3],"All non-zero real values",3,-2,[-3,7],-3,"7/9",6,7,1,[-3,3],[-2,1]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"30/16")&&ok(12,"2/4","2/2")&&ok(18,"-6/14"));
  assert(!ok(4,"2")&&!ok(6,"0","1")&&!ok(8,"1")&&!ok(17,"4")&&!ok(21,"-3")&&!ok(28,"2")&&!ok(30,"1","-2"));
});

test("9231 FP2 1.6 · verify equal-scale point reversal and the domains of six inverses",()=>{
  for(const key of Object.keys(fp2HyperbolicInverseLabs) as FP2HyperbolicInverseModel[]){
    const lab=fp2HyperbolicInverseLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof inverseTrial>=inverseTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      if(key==="fp2InverseCompose"){
        assert(p.kind==="rational");
        const result=j?Math.asinh(Math.sinh(i)):Math.acosh(Math.cosh(i));assert(Math.abs(result-p.at(i)!)<1e-8);continue;
      }
      assert(p.kind==="inversePair");
      const [name,factor]:[Hyperbolic,number]=key==="fp2InverseMirror"?["sinh",j?2:1]:
        key==="fp2InversePrincipal"?[j?"sech":"cosh",1]:
        key==="fp2InverseStrip"?["tanh",j?.5:1]:[j?"coth":"cosech",1];
      const parts=curvePieces(sketch(p.fn,{xStep:5/6,yStep:5/6}),p.fn);
      assert.equal(parts.length,key==="fp2InverseBranches"?2:1);
      assert.equal(p.output,p.fn(p.input));
      if(p.output!==null)assert(Math.max(Math.abs(p.input),Math.abs(p.output))<=5);
      for(const x of [-3,-1,-.5,0,.5,1,3]){
        const y=p.fn(x),excluded=key==="fp2InversePrincipal"&&x<0||key==="fp2InverseBranches"&&x===0;
        if(excluded){assert.equal(y,null);continue}
        assert(y!==null);const back=inverseValue(name,y);
        assert(back!==null&&Math.abs(back-factor*x)<1e-8);
      }
      for(const v of [-2,-1,0,1,2]){
        const ok=name==="sinh"||name==="cosh"&&v>=1||name==="tanh"&&Math.abs(v)<1||
          name==="sech"&&v>0&&v<=1||name==="cosech"&&v!==0||name==="coth"&&Math.abs(v)>1;
        assert.equal(inverseValue(name,v)!==null,ok);
      }
    }
  }
});
