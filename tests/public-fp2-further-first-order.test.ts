import assert from "node:assert/strict";
import test from "node:test";
import {fp2FurtherFirstOrderDeck as deck} from "../src/lib/public-fp2-further-first-order-deck";
import {variableTrial,fp2FurtherFirstOrderLabs,type FP2FurtherFirstOrderModel} from "../src/lib/public-fp2-further-first-order-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 6.2 · Further first-order equations",()=>{
  checkAdvancedHour(deck,"fp2","fp2_ode_further_first",21,[
    3,"11/5","6/5","1,1","~-2<x<2~","~\\sec x~",1,"4,-1",1,"-3,2",
    "~\\cosh x~",3,7,"3,5","1/4","-1/2","1,-1","-5/2","-3/2","-1,1",
    3,3,-1,4,"39/32","No, the only finite limit is zero",0,2,3,"11/5"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"22/10")&&ok(15,"2/8")&&ok(25,"78/64"));
  assert(!ok(5,"All real x")&&!ok(6,"~\\cos x~")&&!ok(10,"3","2"));
  assert(!ok(17,"-1","1")&&!ok(23,"1")&&!ok(30,"5/11"));
});
function close(a:number,b:number,tol=1e-8){
  assert(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),a+" vs "+b);
}
test("9231 FP2 6.2 · compare variable factors, constants, derivatives and slope fields on valid intervals",()=>{
  for(const key of Object.keys(fp2FurtherFirstOrderLabs) as FP2FurtherFirstOrderModel[]){
    const lab=fp2FurtherFirstOrderLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof variableTrial>=variableTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const gradient=(x:number,y:number)=>key.endsWith("Rational")?1-2*x*y/(1+x*x):
        key.endsWith("Circular")?2*Math.cos(x)-y/Math.tan(x):
        key.endsWith("Hyperbolic")?1-y*Math.tanh(x):
        key.endsWith("Parts")?2*Math.log(x)-y/x:Math.cosh(x)-y*Math.cosh(x)/Math.sinh(x);
      assert.equal(p.field.length,70);
      for(const [x,y,m] of p.field)close(m,gradient(x,y));
      close(p.slope,gradient(x,y));
      const {sin,sinh,cosh,log}=Math;
      if(key.endsWith("Rational"))close(y*(1+x*x)-x-x**3/3,4*j-2);
      if(key.endsWith("Circular")){
        assert(x>0&&x<Math.PI);
        close(y*sin(x)-sin(x)**2,1-j);
      }
      if(key.endsWith("Hyperbolic"))close(y*cosh(x)-sinh(x),2*j);
      if(key.endsWith("Parts")){
        assert(x>0);
        close(x*y-x*x*log(x)+x*x/2,2*(1-j));
      }
      if(key.endsWith("Limit")){
        assert(x>0);
        close(y*sinh(x)-sinh(x)**2/2,j);
      }
    }
  }
});
