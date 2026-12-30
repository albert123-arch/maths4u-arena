import assert from "node:assert/strict";
import test from "node:test";
import {fp2HyperbolicIdentitiesDeck as deck} from "../src/lib/public-fp2-hyperbolic-identities-deck";
import {identityTrial,fp2HyperbolicIdentitiesLabs,type FP2HyperbolicIdentitiesModel} from "../src/lib/public-fp2-hyperbolic-identities-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {curvePieces} from "../src/lib/public-fp1-rational";
import katex from "katex";


test("9231 FP2 1.3 · Fundamental identities and Osborne’s rule",()=>{
  checkAdvancedHour(deck,"fp2","fp2_hyperbolic_identities",21,[
    1,11,9,"~4+\\sinh^2x~",-1,"576/625","5/13","-7/25",1,"1/2","144/25","-17/15","2/3",5,0,
    "-4/3","15/17","5/4","5/13,-5/12",1,"~\\cosh^2x-\\sinh^2x=1~",19,"17/8",1,9,1,"65/72","21/29","-24/7",9
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(6,"1152/1250")&&ok(13,"4/6")&&ok(19,"10/26","-10/24"));
  assert(!ok(3,"1")&&!ok(7,"-5/13")&&!ok(8,"7/25")&&!ok(12,"17/15")&&!ok(19,"-5/12","5/13")&&!ok(20,"2")&&!ok(29,"24/7"));
});

test("9231 FP2 1.3 · compare exponential proofs against the curves and test restrictions and signs",()=>{
  for(const key of Object.keys(fp2HyperbolicIdentitiesLabs) as FP2HyperbolicIdentitiesModel[]){
    const lab=fp2HyperbolicIdentitiesLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof identityTrial>=identityTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      if(key==="fp2IdentitySign"){
        const [[a,b]]=p.points!,t=i+1;
        near(a,(t+1/t)/2);near(b,(j?-1:1)*(t-1/t)/2);near(a*a-b*b,1);
        assert.equal(p.at(.9),null);assert.equal(p.second!(.9),null);
        near(p.second!(2)!,-Math.sqrt(3));continue;
      }
      const x=i/4,t=Math.exp(x),s=(t-1/t)/2,c=(t+1/t)/2;
      near(p.probe!,x);
      if(key==="fp2IdentityCore")near(p.at(x)!,j?Math.cosh(2*x):1);
      if(key==="fp2IdentityBounded"){
        near(p.at(x)!,j?1/(c*c):s*s/(c*c));near(p.at(x)!+p.compare!(x)!,1);
      }
      if(key==="fp2IdentityGap"){
        assert.equal(p.at(0),null);assert.equal(pieces.length,2);
        if(j)assert.deepEqual(p.poles,[0]);else assert.deepEqual(p.holes,[[0,1]]);
        if(i)near(p.at(x)!,j?(c/s)**2:(c*c-1)/(s*s));
      }
      if(key==="fp2IdentityRule"){
        near(p.compare!(x)!,(t*t+1/(t*t))/2);
        near(p.compare!(x)!-p.at(x)!,4*j*s*s);
        assert.equal(report.startsWith("Match"),!i||!j);
      }
    }
  }
});
