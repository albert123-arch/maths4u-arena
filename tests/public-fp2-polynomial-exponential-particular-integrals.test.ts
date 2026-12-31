import assert from "node:assert/strict";
import test from "node:test";
import {fp2PolynomialExponentialPIDeck as deck} from "../src/lib/public-fp2-polynomial-exponential-particular-integrals-deck";
import {particularTrial,fp2PolynomialExponentialPILabs,type FP2PolynomialExponentialPIModel} from "../src/lib/public-fp2-polynomial-exponential-particular-integrals-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 6.4 · Polynomial and exponential particular integrals",()=>{
  checkAdvancedHour(deck,"fp2","fp2_ode_forcing",21,[
    "12/5","~w'+4w=0~",-5,"~-3+Ce^{3x}~",2,"~ax+b~","2,1",-1,"-3,2","8,14",
    "3/2",-6,7,"3,-2,-5","1,2,-1",1,3,"-5/4","The trial solves the homogeneous equation","5/2",
    "3,2","3,-1,4",2,"2,10","~Ce^{-x}+2x-2+e^{2x}~","3,-4",5,"2,-2",5,"2,-4,0"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"24/10")&&ok(11,"6/4")&&ok(18,"-10/8"));
  assert(!ok(3,"5")&&!ok(6,"~ax~")&&!ok(9,"2","-3"));
  assert(!ok(12,"6")&&!ok(22,"3","1","4")&&!ok(30,"2","-4","1"));
});
function close(a:number,b:number,tol=1e-8){
  assert(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),a+" vs "+b);
}
test("9231 FP2 6.4 · check forced solutions, residuals and the change by one complementary term",()=>{
  for(const key of Object.keys(fp2PolynomialExponentialPILabs) as FP2PolynomialExponentialPIModel[]){
    const lab=fp2PolynomialExponentialPILabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof particularTrial>=particularTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const secondDerivative=(x:number,y:number,d:number)=>key.endsWith("Linear")?4*x+1-3*d-2*y:
        key.endsWith("Quadratic")?x*x-2*d-y:key.endsWith("Exponential")?12*Math.exp(x)-3*d-2*y:8*x+5*Math.exp(x)-4*y;
      if(p.field.length===0){
        const k=20*i,step=k===160?-h:h;
        const v=(n:number)=>p.curve[k+(step<0?-n:n)][1];
        const d2=(45*v(0)-154*v(1)+214*v(2)-156*v(3)+61*v(4)-10*v(5))/(12*h*h);
        close(d2,secondDerivative(x,y,p.slope),0.001);
      }
      if(key.endsWith("Constant")){
        assert.equal(p.field.length,70);
        for(const [,v,m] of p.field)close(m,6-2*v);
        close(p.slope,6-2*y);
        close((y-3)*Math.exp(2*x),2*j);
      }else assert.equal(p.field.length,0);
      if(key.endsWith("Linear"))close((y-2*x+2.5)*Math.exp(x),3*j);
      if(key.endsWith("Quadratic"))close((y-x*x+4*x-6)*Math.exp(x),-3*j*x);
      if(key.endsWith("Exponential"))close((y-2*Math.exp(x))*Math.exp(2*x),-2*j);
      if(key.endsWith("Combined"))close(y-2*x-Math.exp(x),2*j*Math.cos(2*x));
    }
  }
});
