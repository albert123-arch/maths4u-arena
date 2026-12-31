import assert from "node:assert/strict";
import test from "node:test";
import {fp2HarmonicPowersDeck as deck} from "../src/lib/public-fp2-powers-of-sine-and-cosine-deck";
import {harmonicTrial,fp2HarmonicPowersLabs,type FP2HarmonicPowersModel} from "../src/lib/public-fp2-powers-of-sine-and-cosine-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {curvePieces} from "../src/lib/public-fp1-rational";
import katex from "katex";


test("9231 FP2 5.5 · Powers of sine and cosine",()=>{
  checkAdvancedHour(deck,"fp2","fp2_complex_harmonics",21,[
    "~z+z^{-1}~","3,84",10,"9,3","-1/4",-128,"10,-10","10,-5,1",-20,"2/3",
    70,"5/16","7","4,6,12","3/32,1/4",-20,"3,-4,1","7/32","5/8,3/8","5/32",
    "5/48","203/30","8/45","5/16","5/6","21/64","5/16,1/160",2,"35,-56","1/16"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"-2/8")&&ok(15,"6/64","4/16")&&ok(25,"10/12"));
  assert(!ok(2,"84","3")&&!ok(6,"128")&&!ok(8,"10","5","1")&&!ok(9,"20"));
  assert(!ok(11,"140")&&!ok(17,"3","4","1")&&!ok(21,"5/16")&&!ok(30,"3/16"));
});

test("9231 FP2 5.5 · independently reconstruct the residual wave before and after the last term",()=>{
  for(const key of Object.keys(fp2HarmonicPowersLabs) as FP2HarmonicPowersModel[]){
    const lab=fp2HarmonicPowersLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof harmonicTrial>=harmonicTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const sine=key.includes("Sin"),n=key.endsWith("Six")?6:key.endsWith("Five")?5:key.endsWith("Four")?4:3;
      assert.equal(p.probe,i-6);
      assert.equal(table.rows.length,Math.floor(n/2)+j);
      for(let v=-60;v<=60;v++){
        const t=v*Math.PI/60,result=(sine?Math.sin(t):Math.cos(t))**n;
        const gap=j?0:(sine?-1:1)*(sine&&n%2?Math.sin(n*t):Math.cos(n*t))/2**(n-1);
        assert(Math.abs(p.at(v/10)!-result)<1e-12);
        assert(Math.abs(p.compare!(v/10)!+gap-result)<1e-12);
      }
      const subtotal=table.rows.reduce((s,r)=>s+Number(r[2]),0);
      assert(Math.abs(subtotal-p.compare!(i-6)!)<.00021);
      if(j)assert.match(report,/Gap 0\.$/);
    }
  }
});
