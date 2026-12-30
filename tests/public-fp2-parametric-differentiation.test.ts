import assert from "node:assert/strict";
import test from "node:test";
import {fp2ParametricDerivativesDeck as deck} from "../src/lib/public-fp2-parametric-differentiation-deck";
import {parametricTrial,fp2ParametricDerivativesLabs,type FP2ParametricDerivativesModel} from "../src/lib/public-fp2-parametric-differentiation-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 3.3 · Parametric differentiation and stationary points",()=>{
  checkAdvancedHour(deck,"fp2","fp2_differentiation_parametric",21,[
    2,"1,1/2",-4,"3/8","3/2","~x=0~",[1,2],"-3/2",0,[-2,2],
    "-1/2","-1/8","1/8","-1/8","~\\pi/2,3\\pi/2~",1,"3/2,5/2",0,2,"3/2",
    "An indeterminate ratio",[0,2],1,"1/4",-4,"~y^2=x^3,\\ x\\ge0~","~x=0~","63/32",16,8
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"1","2/4")&&ok(17,"6/4","10/4")&&ok(28,"126/64"));
  assert(!ok(4,"3/2")&&!ok(6,"~y=0~")&&!ok(10,"2","-2")&&!ok(12,"1/8")&&!ok(21,"A gradient of zero")&&!ok(23,"0")&&!ok(28,"63/8"));
});

test("9231 FP2 3.3 · recover all Cartesian gradients, singular contacts and local quadratic terms",()=>{
  for(const key of Object.keys(fp2ParametricDerivativesLabs) as FP2ParametricDerivativesModel[]){
    const lab=fp2ParametricDerivativesLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof parametricTrial>=parametricTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      assert(p.kind==="tangentPlot");
      const {paths,tangent,normal,point:[x,y],velocity:[dx,dy]}=p;
      const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-7,[key,i,j,a,b].join(","));
      assert(paths.length&&Math.abs(x)<=5&&Math.abs(y)<=5);
      assert(Math.hypot(dx,dy)>1e-9);
      for(const [a,b] of tangent)near((a-x)*dy,(b-y)*dx);
      for(const [a,b] of normal??[])near((a-x)*dx+(b-y)*dy,0);
      for(const path of paths){
        assert(path.length>10);assert(path.flat().every(Number.isFinite));
      }
      if(p.local){
        const [[a,b],,[c,d]]=[p.local[39],p.local[40],p.local[41]];
        near((d-b)/(c-a),dy/dx);
        near(p.local[40][0],x);near(p.local[40][1],y);
      }
      if(!dx){
        assert.equal(p.local,undefined);assert.match(report,/Vertical/);
        if(key==="fp2ParamVertical")near(i,0);
        else{assert.equal(key,"fp2ParamAngle");near(Math.abs(x),4)}
        continue;
      }
      assert(p.local);
      const L=p.local,h=L[41][0]-x,m=dy/dx,q=(L[41][1]+L[39][1]-2*y)/(h*h);
      const checkQuadratic=(v:number)=>near(q,v);
      if(key==="fp2ParamRate"){
        const k=j?4:1;near(y,x*x/k);near(m,2*x/k);checkQuadratic(2/k);
      }else if(key==="fp2ParamVertical"){
        const t=i/2,b=j?1:-3;
        near(y*y,x*(x+b)**2);near(m,(3*x+b)/(2*t));checkQuadratic((3*x-b)/(4*t**3));
      }else if(key==="fp2ParamAngle"){
        near(x*x+4*y*y,16);near(x+4*y*m,0);checkQuadratic(-1/(y**3));
      }else if(key==="fp2ParamLog"){
        near(y,Math.exp(x)+(j?-1:1)*Math.exp(-x));near(m,2*Math.exp(x)-y);checkQuadratic(y);
      }else{
        near(y,j?x:x*x);near(m,j?1:2*x);checkQuadratic(j?0:2);
        if(!i)assert.match(report,/Use elimination/);
      }
    }
  }
});
