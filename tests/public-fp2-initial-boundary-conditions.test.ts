import assert from "node:assert/strict";
import test from "node:test";
import {fp2BoundaryDataDeck as deck} from "../src/lib/public-fp2-initial-boundary-conditions-deck";
import {boundaryTrial,fp2BoundaryDataLabs,type FP2BoundaryDataModel} from "../src/lib/public-fp2-initial-boundary-conditions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 6.7 · Initial and boundary conditions",()=>{
  checkAdvancedHour(deck,"fp2","fp2_ode_conditions",21,[
    -4,-7,"~1+Ce=6~",3,"7/2","4,-4","1,2","3/2,5/2","~A-B=-2~","1,-2",
    "-2,-2","2,5",2,"4,2",3,"3,-4",0,"Infinitely many","3,2","-3,4",
    12,"The terms containing F cancel",7,7,"3,6",6,4,"3,4","3,-2",27
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"14/4")&&ok(8,"6/4","10/4"));
  assert(!ok(1,"4")&&!ok(3,"~C=5~")&&!ok(8,"5/2","3/2"));
  assert(!ok(18,"Exactly one")&&!ok(25,"6","3")&&!ok(30,"3"));
});
function close(a:number,b:number,tol=1e-8){
  assert(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),a+" vs "+b);
}
test("9231 FP2 6.7 · verify each input, fitted data and rank of the endpoint constraints",()=>{
  for(const key of Object.keys(fp2BoundaryDataLabs) as FP2BoundaryDataModel[]){
    const lab=fp2BoundaryDataLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof boundaryTrial>=boundaryTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const secondDerivative=(x:number,y:number,d:number)=>key.endsWith("Slope")?4*x+6-3*d-2*y:key.endsWith("Repeated")?2-2*d-y:
        key.endsWith("Endpoints")?-y:4+4*j-4*y;
      if(p.field.length===0){
        const k=20*i,step=k===160?-h:h;
        const v=(n:number)=>p.curve[k+(step<0?-n:n)][1];
        const d2=(45*v(0)-154*v(1)+214*v(2)-156*v(3)+61*v(4)-10*v(5))/(12*h*h);
        close(d2,secondDerivative(x,y,p.slope),0.001);
      }
      const {exp}=Math;
      if(key.endsWith("Point")){
        assert.equal(p.field.length,70);
        for(const [u,v,m] of p.field)close(m,2*u+5-2*v);
        close(p.slope,2*x+5-2*y);
        close((y-x-2)*exp(2*x),4-8*j);
        close(p.curve[40][1],Math.LN2+3-2*j);
      }else assert.equal(p.field.length,0);
      if(key.endsWith("Slope")){
        close(p.curve[0][1],3);
        if(!i)close(p.slope,-3*j);
      }
      if(key.endsWith("Repeated")){
        close(p.curve[0][1],0);
        if(!i)close(p.slope,4*j);
        if(j&&i===4)close(p.slope,0);
      }
      if(key.endsWith("Endpoints")){
        close(p.curve[0][1],2);
        close(p.curve[160][1],-2);
        close(p.curve[80][1],1-2*j);
      }
      if(key.endsWith("Input")){
        close(p.curve[0][1],1);
        if(!i)close(p.slope,2);
        close(p.curve[80][1],1+2*j);
        close(p.curve[160][1],1);
      }
    }
  }
});
