import assert from "node:assert/strict";
import test from "node:test";
import {fp2ComplementaryFunctionsDeck as deck} from "../src/lib/public-fp2-complementary-functions-deck";
import {auxiliaryTrial,fp2ComplementaryFunctionsLabs,type FP2ComplementaryFunctionsModel} from "../src/lib/public-fp2-complementary-functions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 6.3 · Complementary functions and auxiliary equations",()=>{
  checkAdvancedHour(deck,"fp2","fp2_ode_complementary",21,[
    "~3y'-5y=0~","-3/4",1,"3,-4,2",2,"-5,3","1/2,2","~Ae^{-x}+Be^{4x}~","1,-6",0,
    4,"~xe^{-3x}~","1,-2",7,"1/2","-3,4","~e^{2x}(A\\cos3x+B\\sin3x)~","1/2",5,"4,29",
    "0,2/3","~A+Bx~","3/2",10,"4,-3","~-1\\pm2i~",1,"-4,-1",-5,"1,3"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"-6/8")&&ok(7,"2/4","4/2")&&ok(21,"0","4/6"));
  assert(!ok(6,"3","-5")&&!ok(12,"~2e^{-3x}~")&&!ok(16,"4","-3"));
  assert(!ok(21,"2/3","0")&&!ok(24,"-10")&&!ok(30,"1","-3"));
});
function close(a:number,b:number,tol=1e-8){
  assert(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),a+" vs "+b);
}
test("9231 FP2 6.3 · verify each signed rate, initial data and homogeneous residual across both solution curves",()=>{
  for(const key of Object.keys(fp2ComplementaryFunctionsLabs) as FP2ComplementaryFunctionsModel[]){
    const lab=fp2ComplementaryFunctionsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof auxiliaryTrial>=auxiliaryTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const secondDerivative=(x:number,y:number,d:number)=>key.endsWith("Distinct")?2*y-d:
        key.endsWith("Repeated")?-2*d-y:key.endsWith("Conjugate")?-d-17*y/4:-2*d;
      if(p.field.length===0){
        const k=20*i,step=k===160?-h:h;
        const v=(n:number)=>p.curve[k+(step<0?-n:n)][1];
        const d2=(45*v(0)-154*v(1)+214*v(2)-156*v(3)+61*v(4)-10*v(5))/(12*h*h);
        close(d2,secondDerivative(x,y,p.slope),0.001);
      }
      if(key.endsWith("First")){
        assert.equal(p.field.length,70);
        for(const [,height,rate] of p.field)close(rate,-height/2);
        close(p.slope,-y/2);
        close(p.curve[0][1],j?-2:2);
      }else assert.equal(p.field.length,0);
      if(key.endsWith("Distinct"))close((y-Math.exp(-2*x))/Math.exp(x),1-j);
      if(key.endsWith("Repeated"))close(y*Math.exp(x)-1,2*j*x);
      if(key.endsWith("Conjugate"))close(y*Math.exp(x/2),j?Math.sin(2*x):Math.cos(2*x));
      if(key.endsWith("Construct"))close(y-Math.exp(-2*x),2*j);
    }
  }
});
