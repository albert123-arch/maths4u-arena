import assert from "node:assert/strict";
import test from "node:test";
import {fp2DependentChangeDeck as deck} from "../src/lib/public-fp2-change-dependent-variable-deck";
import {dependentTrial,fp2DependentChangeLabs,type FP2DependentChangeModel} from "../src/lib/public-fp2-change-dependent-variable-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 6.10 · Changing the dependent variable",()=>{
  checkAdvancedHour(deck,"fp2","fp2_ode_dependent",21,[
    "6,1","4,2",15,"3,-1",4,2,"~y''-6y'+9y~",3,"4,3/2",8,
    "9,-12",18,-5,"-3/2",5,-2,4,3,4,"~x<3~",
    "3,-6",7,"1,2","1/4","-1/4","-5/2",8,"3,0",-3,-4
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(9,"4","6/4")&&ok(14,"-6/4")&&ok(26,"-10/4"));
  assert(!ok(2,"2","4")&&!ok(11,"9","12")&&!ok(13,"5"));
  assert(!ok(20,"All real x")&&!ok(25,"1/4")&&!ok(30,"5"));
});
function close(a:number,b:number,tol=1e-8){
  assert(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),a+" vs "+b);
}
test("9231 FP2 6.10 · check second derivatives and the sign, product and logarithm used to recover the solution",()=>{
  for(const key of Object.keys(fp2DependentChangeLabs) as FP2DependentChangeModel[]){
    const lab=fp2DependentChangeLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof dependentTrial>=dependentTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const secondDerivative=(x:number,y:number,d:number)=>key.endsWith("Product")?6-2*d/x:key.endsWith("Weight")?-2*d-2*y:
        key.endsWith("Square")?(1-d*d)/y:key.endsWith("Root")?(8*y**1.5+d*d)/(2*y):-1-d*d;
      if(p.field.length===0){
        const k=20*i,step=k===160?-h:h;
        const v=(n:number)=>p.curve[k+(step<0?-n:n)][1];
        const d2=(45*v(0)-154*v(1)+214*v(2)-156*v(3)+61*v(4)-10*v(5))/(12*h*h);
        close(d2,secondDerivative(x,y,p.slope),0.001);
      }
      assert.equal(p.field.length,0);
      const {exp,sin,cos,sqrt}=Math;
      if(key.endsWith("Product")){
        close(x*y,x**3+(1+2*j)*x+1-2*j);
        close(y+x*p.slope,3*x*x+1+2*j);
      }
      if(key.endsWith("Weight")){
        close(exp(x)*y,cos(x)+2*j*sin(x));
        close(exp(x)*(p.slope+y),-sin(x)+2*j*cos(x));
      }
      if(key.endsWith("Square")){
        close(y*y,x*x+4);
        close(2*y*p.slope,2*x);
        assert.equal(Math.sign(y),1-2*j);
      }
      if(key.endsWith("Root")){
        assert(y>0);
        close(sqrt(y),(x-1)**2+1+j);
        close(p.slope/(2*sqrt(y)),2*x-2);
      }
      if(key.endsWith("Log")){
        close(exp(y),cos(x)+j*sin(x));
        close(exp(y)*p.slope,j*cos(x)-sin(x));
      }
    }
  }
});
