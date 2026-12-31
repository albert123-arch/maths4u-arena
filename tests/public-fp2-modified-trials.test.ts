import assert from "node:assert/strict";
import test from "node:test";
import {fp2ModifiedTrialDeck as deck} from "../src/lib/public-fp2-modified-trials-deck";
import {overlapTrial,fp2ModifiedTrialLabs,type FP2ModifiedTrialModel} from "../src/lib/public-fp2-modified-trials-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 6.6 · Failure cases and modified trial functions",()=>{
  checkAdvancedHour(deck,"fp2","fp2_ode_overlap",21,[
    0,"It already solves the homogeneous equation",8,0,-5,"~pxe^{2x}~",-7,7,"3/2","2,0",
    2,"5/2",-3,"1,2","3,2","~A\\cos 3x+B\\sin 3x~",-2,"5/2","-2,3","It grows without bound",
    "~px~","-5/2","2,-3","3,2","3,1","0,4","~px^3~",9,"7/2","2,3"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(9,"6/4")&&ok(22,"-10/4")&&ok(29,"21/6"));
  assert(!ok(2,"The trial needs a negative coefficient")&&!ok(6,"~pe^{2x}~")&&!ok(10,"0","2"));
  assert(!ok(19,"3","-2")&&!ok(27,"~px^2~")&&!ok(30,"-2","3"));
});
function close(a:number,b:number,tol=1e-8){
  assert(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),a+" vs "+b);
}
test("9231 FP2 6.6 · compare failed trials with corrected outputs and check repeated and oscillatory roots",()=>{
  for(const key of Object.keys(fp2ModifiedTrialLabs) as FP2ModifiedTrialModel[]){
    const lab=fp2ModifiedTrialLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof overlapTrial>=overlapTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const secondDerivative=(x:number,y:number,d:number)=>key.endsWith("Root")?4*Math.exp(-x)-4*d-3*y:
        key.endsWith("Double")?4*j*Math.exp(-x)-2*d-y:key.endsWith("Wave")?8*(j?Math.sin(2*x):Math.cos(2*x))-4*y:4*x+5-2*d;
      if(p.field.length===0){
        const k=20*i,step=k===160?-h:h;
        const v=(n:number)=>p.curve[k+(step<0?-n:n)][1];
        const d2=(45*v(0)-154*v(1)+214*v(2)-156*v(3)+61*v(4)-10*v(5))/(12*h*h);
        close(d2,secondDerivative(x,y,p.slope),0.001);
      }
      const {exp,cos,sin}=Math;
      if(key.endsWith("Test")){
        assert.equal(p.field.length,70);
        for(const [u,v,m] of p.field)close(m,3*exp(-u)-v);
        close((p.slope+y)*exp(x),3*j);
        close(y*exp(x),3*(j?x:1));
      }else assert.equal(p.field.length,0);
      if(key.endsWith("Root"))close((y-2*x*exp(-x))*exp(3*x),j);
      if(key.endsWith("Double"))close(y*exp(x),2*x**(1+j));
      if(key.endsWith("Wave")){
        assert(Math.abs(y)<=2*x+1e-10);
        close(y,2*x*(j?-cos(2*x):sin(2*x)));
      }
      if(key.endsWith("Zero"))close(y-x*x-1.5*x,2*j*(1-exp(-2*x)));
    }
  }
});
