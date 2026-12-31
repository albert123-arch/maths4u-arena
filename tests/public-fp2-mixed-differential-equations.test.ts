import assert from "node:assert/strict";
import test from "node:test";
import {fp2MixedEquationsDeck as deck} from "../src/lib/public-fp2-mixed-differential-equations-deck";
import {mixedEquationTrial,fp2MixedEquationsLabs,type FP2MixedEquationsModel} from "../src/lib/public-fp2-mixed-differential-equations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 6.12 · Mixed examination problems",()=>{
  checkAdvancedHour(deck,"fp2","fp2_ode_mixed",21,[
    "~\\sqrt{9+x^2}~","6,12",2,"17/6",2,"~a+bxe^{-2x}~","2,4","2,1",20,-4,
    "6,18","4,12","-1,6","No, its minimum is negative","-3,-1","3,5","3,2","3,-2","~Y(1)=2,Y'(1)=5~","15,8",
    "-1/2","A horizontal tangent with no reversal",2,3,1,2,4,"19/2",5,-2
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"34/12")&&ok(21,"-2/4")&&ok(28,"38/4"));
  assert(!ok(1,"~9+x^2~")&&!ok(8,"1","2")&&!ok(15,"1","3"));
  assert(!ok(19,"~Y(0)=2,Y'(0)=5~")&&!ok(22,"A local maximum")&&!ok(30,"2"));
});
function close(a:number,b:number,tol=1e-8){
  assert(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),a+" vs "+b);
}
test("9231 FP2 6.12 · verify the five linked problems including both signs and a stationary point without reversal",()=>{
  for(const key of Object.keys(fp2MixedEquationsLabs) as FP2MixedEquationsModel[]){
    const lab=fp2MixedEquationsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof mixedEquationTrial>=mixedEquationTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const secondDerivative=(x:number,y:number,d:number)=>key.endsWith("Mixed")?4+6*Math.exp(-x)-3*d-2*y:
        key.endsWith("Branch")?(10-2*y*y-d*d)/y:(4*Math.log(x)-x*d-y)/(x*x);
      if(p.field.length===0){
        const k=20*i,step=k===160?-h:h;
        const v=(n:number)=>p.curve[k+(step<0?-n:n)][1];
        const d2=(45*v(0)-154*v(1)+214*v(2)-156*v(3)+61*v(4)-10*v(5))/(12*h*h);
        close(d2,secondDerivative(x,y,p.slope),0.001);
      }
      const {log,exp,sin,cos,asinh,sqrt}=Math;
      if(key.endsWith("Linear")||key.endsWith("Sensor")){
        assert.equal(p.field.length,70);
        const rate=(u:number,v:number)=>key.endsWith("Linear")?(2-u*v)/(1+u*u):4+2*u*exp(-u)-v;
        for(const [u,v,m] of p.field)close(m,rate(u,v));
        close(p.slope,rate(x,y));
      }else assert.equal(p.field.length,0);
      if(key.endsWith("Linear"))close(sqrt(1+x*x)*y-2*asinh(x),2*j);
      if(key.endsWith("Mixed"))close((y-2-2*j*exp(-2*x))*exp(x),6*x-2*j);
      if(key.endsWith("Branch")){
        assert.equal(Math.sign(y),1-2*j);
        close(y*y,5-4*cos(2*x));
      }
      if(key.endsWith("Variable"))close(x*p.slope,4-2*sin(log(x))-2*j*cos(log(x)));
      if(key.endsWith("Sensor")){
        close((y-4)*exp(x)-x*x,j);
        if(j)assert(p.slope<=0);
        if(i===2&&j)close(p.slope,0);
        if(i===4&&!j)close(p.slope,0);
      }
    }
  }
});
