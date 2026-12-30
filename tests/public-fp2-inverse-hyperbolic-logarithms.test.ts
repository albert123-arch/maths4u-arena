import assert from "node:assert/strict";
import test from "node:test";
import {fp2HyperbolicLogarithmsDeck as deck} from "../src/lib/public-fp2-inverse-hyperbolic-logarithms-deck";
import {logarithmTrial,fp2HyperbolicLogarithmsLabs,type FP2HyperbolicLogarithmsModel} from "../src/lib/public-fp2-inverse-hyperbolic-logarithms-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {curvePieces} from "../src/lib/public-fp1-rational";
import katex from "katex";


test("9231 FP2 1.7 · Deriving logarithmic forms",()=>{
  checkAdvancedHour(deck,"fp2","fp2_hyperbolic_logarithms",21,[
    -3,"~\\ln(\\sqrt5-2)~",2,"3/2",-1,"~\\ln(2+\\sqrt3)~",0,5,"1/4",4,3,"-1/2",2,
    "Its logarithm has argument zero","9/5",5,"~\\ln(\\sqrt2-1)~",3,"1/3","~\\ln((1+\\sqrt{1-x^2})/x)~",
    "15/8",0,"3/4","-15/16","3/4","8/17","-5/3","1/2",3,"-3/7"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"6/4")&&ok(12,"-2/4")&&ok(27,"-10/6"));
  assert(!ok(1,"3")&&!ok(8,"1/5")&&!ok(9,"4")&&!ok(13,"4")&&!ok(22,"1")&&!ok(29,"1/3"));
});

test("9231 FP2 1.7 · verify the logarithm against every valid exponential and both branch restrictions",()=>{
  for(const key of Object.keys(fp2HyperbolicLogarithmsLabs) as FP2HyperbolicLogarithmsModel[]){
    const lab=fp2HyperbolicLogarithmsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof logarithmTrial>=logarithmTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      if(key==="fp2LogSinh"||key==="fp2LogCosh"){
        const even=key==="fp2LogCosh",a=i/2,fn=even?Math.acosh:Math.asinh;
        const pts=p.points!;assert.equal(pts.length,j||even&&i===2?1:2);
        near(pts.at(-1)![0],Math.exp(fn(a)));
        if(pts.length===2)near(pts[0][0]*pts[1][0],even?1:-1);
        if(!even&&pts.length===2)assert(pts[0][0]<0);
      }
      if(key==="fp2LogTanh"){
        const x=i/4;
        if(Math.abs(i)===4)assert.equal(p.at(x),null);
        else near(p.at(x)!,j?Math.atanh(x):Math.exp(2*Math.atanh(x)));
      }
      if(key==="fp2LogReciprocal"){
        const x=i/2;
        if(j?Math.abs(x)<=1:!x)assert.equal(p.at(x),null);
        else near(p.at(x)!,j?.5*Math.log((x+1)/(x-1)):Math.log(1/x+Math.sqrt(1+1/x**2)));
      }
      if(key==="fp2LogBack"){
        assert.equal(p.points!.length,j&&i<0?0:1);
        for(const [x,y] of p.points!){near(Math.exp(y),2**i);near(j?Math.cosh(y):Math.sinh(y),x)}
      }
    }
  }
});
