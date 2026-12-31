import assert from "node:assert/strict";
import test from "node:test";
import {fp2IndependentChangeDeck as deck} from "../src/lib/public-fp2-change-independent-variable-deck";
import {independentTrial,fp2IndependentChangeLabs,type FP2IndependentChangeModel} from "../src/lib/public-fp2-change-independent-variable-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 6.11 · Changing the independent variable",()=>{
  checkAdvancedHour(deck,"fp2","fp2_ode_independent",21,[
    "~Y''=(g')^2y''+g''y'~",-6,5,"-1/2","7,3",5,"-5,7","-1,4","1,-1",10,
    -12,-1,2,"-1,1","3/4",-12,1,"~Y''+9Y=0~",11,0,
    3,2,"~(2-3\\ln x)/x~",4,4,"3,-1",1,3,6,1
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"-2/4")&&ok(15,"6/8")&&ok(29,"12/2"));
  assert(!ok(1,"~Y''=g''y''~")&&!ok(8,"4","-1")&&!ok(11,"12"));
  assert(!ok(16,"-3")&&!ok(23,"~x(2-3\\ln x)~")&&!ok(26,"3","1"));
});
function close(a:number,b:number,tol=1e-8){
  assert(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),a+" vs "+b);
}
test("9231 FP2 6.11 · verify the original equations, changed slopes, intervals and particular terms",()=>{
  for(const key of Object.keys(fp2IndependentChangeLabs) as FP2IndependentChangeModel[]){
    const lab=fp2IndependentChangeLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof independentTrial>=independentTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const secondDerivative=(x:number,y:number,d:number)=>key.endsWith("Scale")?(2-x*d)/(x*x):key.endsWith("Repeated")?(3*x*d-4*y)/(x*x):
        key.endsWith("Inverse")?(2-2*x**3*d)/x**4:key.endsWith("Square")?(-y-2*d)/(4*x):(5*x-x*d-4*y)/(x*x);
      if(p.field.length===0){
        const k=20*i,step=k===160?-h:h;
        const v=(n:number)=>p.curve[k+(step<0?-n:n)][1];
        const d2=(45*v(0)-154*v(1)+214*v(2)-156*v(3)+61*v(4)-10*v(5))/(12*h*h);
        close(d2,secondDerivative(x,y,p.slope),0.001);
      }
      assert.equal(p.field.length,0);
      assert(x>0);
      const {log,cos,sin,sqrt}=Math;
      if(key.endsWith("Scale"))close(x*p.slope,2*log(x)+2*j);
      if(key.endsWith("Repeated"))close((x*p.slope-2*y)/(x*x),2*j-1);
      if(key.endsWith("Inverse"))close(-x*x*p.slope,2/x-2*j);
      if(key.endsWith("Square"))close(2*sqrt(x)*p.slope,2*j*cos(sqrt(x)-1)-sin(sqrt(x)-1));
      if(key.endsWith("Forcing"))close(x*(p.slope-1),2*(j*cos(2*log(x))-sin(2*log(x))));
    }
  }
});
