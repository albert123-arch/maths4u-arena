import assert from "node:assert/strict";
import test from "node:test";
import {fp2EquationModelsDeck as deck} from "../src/lib/public-fp2-differential-equation-models-deck";
import {timeModelTrial,fp2EquationModelsLabs,type FP2EquationModelsModel} from "../src/lib/public-fp2-differential-equation-models-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 6.8 · Mathematical models and long-term behaviour",()=>{
  checkAdvancedHour(deck,"fp2","fp2_ode_models",21,[
    9,"~y/10~",-5,72,4,"1/2","1/2",12,2,5,3,1,-6,"It falls at first and eventually grows without bound",16,
    13,"2/3","5,15","Second",5,2,"~4+2\\sin x~","3/2","3,3","7,3",3,"1/2","5/2","2/3","12,10"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(6,"3/6")&&ok(23,"6/4")&&ok(29,"4/6"));
  assert(!ok(3,"5")&&!ok(14,"It tends to 4 cm")&&!ok(18,"15","5"));
  assert(!ok(22,"~4~")&&!ok(28,"100")&&!ok(30,"10","12"));
});
function close(a:number,b:number,tol=1e-8){
  assert(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),a+" vs "+b);
}
test("9231 FP2 6.8 · verify mass flux, extrema, unstable growth and transient bounds",()=>{
  for(const key of Object.keys(fp2EquationModelsLabs) as FP2EquationModelsModel[]){
    const lab=fp2EquationModelsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof timeModelTrial>=timeModelTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const secondDerivative=(x:number,y:number,d:number)=>key.endsWith("Growth")?-8-d+2*y:j?15-2*d-5*y:12-4*y;
      if(p.field.length===0){
        const k=20*i,step=k===160?-h:h;
        const v=(n:number)=>p.curve[k+(step<0?-n:n)][1];
        const d2=(45*v(0)-154*v(1)+214*v(2)-156*v(3)+61*v(4)-10*v(5))/(12*h*h);
        close(d2,secondDerivative(x,y,p.slope),0.001);
      }
      const {exp,cos,sin}=Math;
      if(key.endsWith("Growth")||key.endsWith("Damping"))assert.equal(p.field.length,0);
      else{
        const rate=(z:number,w:number)=>key.endsWith("Balance")?10-w/4:
          key.endsWith("Peak")?6*exp(-z)-w:6+7*cos(z)+sin(z)-w;
        assert.equal(p.field.length,70);
        for(const [u,v,m] of p.field)close(m,rate(u,v));
        close(p.slope,rate(x,y));
      }
      if(key.endsWith("Balance"))close((y-40)*exp(x/4),60*j-40);
      if(key.endsWith("Peak")){
        close(y*exp(x),6*x+3*j);
        assert.equal(Math.sign(p.slope),Math.sign(2-j-i));
      }
      if(key.endsWith("Growth")){
        close((y-4-(1-j/2)*exp(-2*x))*exp(-x),j/2);
        if(!i)close(p.slope,-2+1.5*j);
      }
      if(key.endsWith("Damping"))assert(Math.abs(y-3)<=2*exp(-j*x)+1e-10);
      if(key.endsWith("Periodic"))close((y-6-3*cos(x)-4*sin(x))*exp(x),-4*j);
    }
  }
});
