import assert from "node:assert/strict";
import test from "node:test";
import {fp2RectangleBoundsDeck as deck} from "../src/lib/public-fp2-rectangle-estimates-and-bounds-for-sums-deck";
import {boundsTrial,fp2RectangleBoundsLabs,type FP2RectangleBoundsModel} from "../src/lib/public-fp2-rectangle-estimates-and-bounds-for-sums-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 4.10 · Rectangle estimates and bounds for sums",()=>{
  checkAdvancedHour(deck,"fp2","fp2_integration_rectangles",21,[
    "3/2,13/2",24,"27/2","16,30",8,"Left endpoint sum","13/12,11/6","~1/(n+k)~","4/5","The minimum is inside the strip",
    14,"125/3","215/3","335/3,485/3","52/3","~\\int_1^7 dx/x~",1,"9/4,8/3","4/21,1/3","9/220",
    "1/10",46,40,"7/2,1/8",120,"It is at most 0.04",1,"27/4,43/4","5/66,1/10",161
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"32/2","90/3")&&ok(18,"18/8","16/6")&&ok(28,"54/8","86/8"));
  assert(!ok(2,"12")&&!ok(4,"30","16")&&!ok(9,"8/5")&&!ok(22,"45")&&!ok(23,"41"));
  assert(!ok(24,"7/2","1/4")&&!ok(29,"1/10","5/66")&&!ok(30,"160"));
});

test("9231 FP2 4.10 · check every strip, endpoint, bound and refinement independently",()=>{
  for(const key of Object.keys(fp2RectangleBoundsLabs) as FP2RectangleBoundsModel[]){
    const lab=fp2RectangleBoundsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof boundsTrial>=boundsTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      assert(p.kind==="rectanglePlot");
      const {nodes,curve,right,width,area,leftSum,rightSum}=p;
      const near=(x:number,y:number,tol=1e-8)=>assert(Math.abs(x-y)<tol,[key,i,j,x,y].join(","));
      const ramp=key.endsWith("Ramp"),squares=key.endsWith("Squares"),harmonic=key.endsWith("Harmonic");
      const a=ramp||squares||key.endsWith("Decay")?0:1;
      const b=ramp?4:squares?i:harmonic?i+1:2;
      const f=(x:number)=>ramp?(x+2)/2:squares?x**2:key.endsWith("Decay")?1/Math.exp(x):1/x;
      const h=(b-a)/i;
      near(h,width);assert.equal(right,!!j);
      assert.equal(nodes.length,i+1);assert.equal(curve.length,241);
      for(const points of [curve,nodes]){
        points.forEach(([x,y],k)=>{
          near(x,a+k*(b-a)/(points.length-1));near(y,f(x));
        });
      }
      const sum=(n:number,offset:number)=>Array.from({length:n},(_,k)=>f(a+(b-a)*(k+offset)/n)*(b-a)/n)
        .reduce((s,v)=>s+v,0);
      near(sum(i,0),leftSum);near(sum(i,1),rightSum);
      near(Math.abs(leftSum-rightSum),h*Math.abs(f(a)-f(b)));
      near(sum(16000,.5),area,.000002);
      let gap=Infinity;
      for(const [index,[strips,low,high]] of table.rows.entries()){
        const n=i*2**index;
        assert.equal(+strips,n);
        const lo=Math.min(sum(n,0),sum(n,1)),hi=Math.max(sum(n,0),sum(n,1));
        near(lo,+low,.000051);near(hi,+high,.000051);
        assert(lo<area&&hi>area&&hi-lo<gap);gap=hi-lo;
      }
      const chosen=right?rightSum:leftSum;
      assert(report.startsWith((chosen>area?"Upper":"Lower")+" sum "+Number(chosen.toFixed(4))+"."));
    }
  }
});
