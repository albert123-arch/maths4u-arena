import assert from "node:assert/strict";
import test from "node:test";
import {fp2TrigonometricPIDeck as deck} from "../src/lib/public-fp2-trigonometric-particular-integrals-deck";
import {waveTrial,fp2TrigonometricPILabs,type FP2TrigonometricPIModel} from "../src/lib/public-fp2-trigonometric-particular-integrals-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 6.5 · Trigonometric and combined particular integrals",()=>{
  checkAdvancedHour(deck,"fp2","fp2_ode_oscillations",21,[
    "~A\\cos 2x+B\\sin 2x~","-6,-12",0,"3,1","-2,1",-16,"1,2","10,-5","3,1","0,2",
    -2,4,"Every such trial belongs to the CF",5,"-3,2","2,3","5,-2","1,2","-5,5","~C\\cos 2x+D\\sin 2x+e^x+\\sin x~",
    "~u'+3u~","-1,2","2,2","0,-2","~B-A~",-5,"3,1","3,-1","-5/2","3,2,3"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(29,"-10/4")&&ok(28,"6/2","-2/2"));
  assert(!ok(1,"~A\\sin 2x~")&&!ok(5,"1","-2")&&!ok(11,"2"));
  assert(!ok(13,"Only negative A can work")&&!ok(19,"5","-5")&&!ok(30,"3","2","-3"));
});
function close(a:number,b:number,tol=1e-8){
  assert(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),a+" vs "+b);
}
test("9231 FP2 6.5 · verify phase, frequency, mixed inputs and the exponential product",()=>{
  for(const key of Object.keys(fp2TrigonometricPILabs) as FP2TrigonometricPIModel[]){
    const lab=fp2TrigonometricPILabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof waveTrial>=waveTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const secondDerivative=(x:number,y:number,d:number)=>key.endsWith("Sign")?10*Math.sin(x)-(2-4*j)*d-5*y:
        key.endsWith("Frequency")?4*Math.cos((1+2*j)*x)-5*y:2-3*Math.cos(2*x)+6*j*Math.exp(-x)-y;
      if(p.field.length===0){
        const k=20*i,step=k===160?-h:h;
        const v=(n:number)=>p.curve[k+(step<0?-n:n)][1];
        const d2=(45*v(0)-154*v(1)+214*v(2)-156*v(3)+61*v(4)-10*v(5))/(12*h*h);
        close(d2,secondDerivative(x,y,p.slope),0.001);
      }
      const {exp,sin,cos}=Math;
      if(key.endsWith("Phase")||key.endsWith("Product")){
        assert.equal(p.field.length,70);
        const rate=(z:number,w:number)=>key.endsWith("Phase")?
          5*(j?sin(z):cos(z))-2*w:exp(z)*(4*cos(z)-2*sin(z))-w;
        for(const [u,v,m] of p.field)close(m,rate(u,v));
        close(p.slope,rate(x,y));
      }else assert.equal(p.field.length,0);
      if(key.endsWith("Phase"))close(y,2*cos(x-j*Math.PI/2)+sin(x-j*Math.PI/2));
      if(key.endsWith("Sign"))close(y-2*sin(x),(2*j-1)*cos(x));
      if(key.endsWith("Frequency"))close(y*(5-(1+2*j)**2),4*cos((1+2*j)*x));
      if(key.endsWith("Sum"))close((y-2-cos(2*x))*exp(x),3*j);
      if(key.endsWith("Product"))close((y-2*exp(x)*cos(x))*exp(x),-2*j);
    }
  }
});
