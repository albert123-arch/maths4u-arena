import assert from "node:assert/strict";
import test from "node:test";
import {fp2FirstSubstitutionDeck as deck} from "../src/lib/public-fp2-first-order-substitutions-deck";
import {ratioTrial,fp2FirstSubstitutionLabs,type FP2FirstSubstitutionModel} from "../src/lib/public-fp2-first-order-substitutions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 6.9 · Substitutions in first-order equations",()=>{
  checkAdvancedHour(deck,"fp2","fp2_ode_substitutions",21,[
    "~u+xu'~","5/2",3,-3,6,"0,3",1,"~1/u+1/(1-u)~",-2,"~x>1/2~",
    -10,"~u'=u~",-1,3,12,"-3/2","3,4",0,"-1/4",3,
    14,5,5,"~-2<x<2~","3/2","1/2",7,2,"4/3",2
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"10/4")&&ok(19,"-2/8")&&ok(29,"8/6"));
  assert(!ok(1,"~xu'~")&&!ok(6,"3","0")&&!ok(10,"~x>0~"));
  assert(!ok(17,"4","3")&&!ok(24,"~-2\\le x\\le 2~")&&!ok(29,"3/4"));
});
function close(a:number,b:number,tol=1e-8){
  assert(Math.abs(a-b)<=tol*Math.max(1,Math.abs(b)),a+" vs "+b);
}
test("9231 FP2 6.9 · recover every transformation and distinguish missing branches in the original field",()=>{
  for(const key of Object.keys(fp2FirstSubstitutionLabs) as FP2FirstSubstitutionModel[]){
    const lab=fp2FirstSubstitutionLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof ratioTrial>=ratioTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const rate=(x:number,y:number)=>key.endsWith("Ratio")?1+y/x:key.endsWith("Lost")?2*y/x-(y/x)**2:
        key.endsWith("Sum")?(x+y)**2-1:key.endsWith("Reciprocal")?y*(2-y):(x+1)*Math.exp(-y);
      assert.equal(p.field.length,70);
      for(const [u,v,m] of p.field)close(m,rate(u,v));
      close(p.slope,rate(x,y));
      if(key.endsWith("Ratio"))close(y/x-Math.log(x),j);
      if(key.endsWith("Lost"))close(y/x,j?1:x/(x+1));
      if(key.endsWith("Sum"))close((x+y)*(2-x),1-j);
      if(key.endsWith("Reciprocal")){
        if(j)close(y,0);
        else close((1/y-0.5)*Math.exp(2*x),0.5);
      }
      if(key.endsWith("Exponential"))close(Math.exp(y)-x*x/2-x,0.5+1.5*j);
    }
  }
});
