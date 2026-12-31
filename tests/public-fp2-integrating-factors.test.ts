import assert from "node:assert/strict";
import test from "node:test";
import {fp2IntegratingFactorsDeck as deck} from "../src/lib/public-fp2-integrating-factors-deck";
import {factorTrial,fp2IntegratingFactorsLabs,type FP2IntegratingFactorsModel} from "../src/lib/public-fp2-integrating-factors-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 6.1 · First-order differential equations and integrating factors",()=>{
  checkAdvancedHour(deck,"fp2","fp2_ode_first",21,[
    "Both separable and linear",3,2,"~y'=x(1+y^2)~",-8,3,"~y=(3x^2+C)/(x+2)~",6,"11/4",1,
    "3/4,8",-4,"~7x^2~","1,-2","1/2,2",-3,"5/2",4,"3,-2",5,-1,5,-1,2,
    "3,-1",2,"~x>0~","1/2","4,3",7
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(9,"22/8")&&ok(11,"6/8","8")&&ok(28,"2/4"));
  assert(!ok(2,"0")&&!ok(11,"8","3/4")&&!ok(12,"4")&&!ok(13,"~x^{-2}~"));
  assert(!ok(16,"3")&&!ok(22,"3")&&!ok(27,"All real x"));
});
function close(a:number,b:number,tol=1e-8){
  assert(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),a+" vs "+b);
}
test("9231 FP2 6.1 · verify each family, slope field and derivative before and after changing a constant",()=>{
  for(const key of Object.keys(fp2IntegratingFactorsLabs) as FP2IntegratingFactorsModel[]){
    const lab=fp2IntegratingFactorsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof factorTrial>=factorTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      assert(p.kind==="ode");
      assert(p.lo<p.hi&&p.bottom<p.top);
      assert.equal(p.curve.length,161);
      assert.deepEqual(p.point,p.curve[20*i]);
      assert.equal(p.alternative.length,p.curve.length);
      for(const [x,y] of [...p.curve,...p.alternative]){
        assert(x>=p.lo-1e-10&&x<=p.hi+1e-10&&y>p.bottom&&y<p.top);
      }
      const [x,y]=p.point;
      const h=(p.hi-p.lo)/160;
      if(i>0&&i<8){
        const z=20*i,w=(k:number)=>p.curve[z+k][1];
        const diff=(w(-2)-8*w(-1)+8*w(1)-w(2))/(12*h);
        close(p.slope,diff,0.0002);
      }
      const row=table.rows.find(r=>Math.abs(Number(r[0])-x)<0.00051);
      assert(row);
      close(Number(row[1]),y,0.00051);
      close(Number(row[2]),p.slope,0.00051);
      const gradient=(x:number,y:number)=>key.endsWith("Both")?2*x*(1-y):
        key.endsWith("Product")?(2*x-y)/x:key.endsWith("Divide")?(3*x-2*y)/x:key.endsWith("Decay")?4-2*y:x-y;
      assert.equal(p.field.length,70);
      for(const [x,y,m] of p.field)close(m,gradient(x,y));
      close(p.slope,gradient(x,y));
      if(key.endsWith("Both"))close((y-1)*Math.exp(x*x),j-1);
      if(key.endsWith("Product"))close(x*y-x*x,1-2*j);
      if(key.endsWith("Divide"))close((y-x)*x*x,2-4*j);
      if(key.endsWith("Decay"))close((y-2)*Math.exp(2*x),4*j-2);
      if(key.endsWith("Initial"))close((y+1-x)*Math.exp(x),2*j);
    }
  }
});
