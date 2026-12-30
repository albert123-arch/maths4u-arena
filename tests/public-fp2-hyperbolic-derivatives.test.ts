import assert from "node:assert/strict";
import test from "node:test";
import {fp2HyperbolicDerivativesDeck as deck} from "../src/lib/public-fp2-hyperbolic-derivatives-deck";
import {hyperDerivativeTrial,fp2HyperbolicDerivativesLabs,type FP2HyperbolicDerivativesModel} from "../src/lib/public-fp2-hyperbolic-derivatives-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 3.4 · Differentiating hyperbolic functions",()=>{
  checkAdvancedHour(deck,"fp2","fp2_differentiation_functions",21,[
    "~\\cosh x~","3/4","5/3",[-7,4],"-1/3",1,"16/25","-12/25","12/25",-1,
    "~-\\operatorname{cosech}^2x~","-16/9","-20/9","~x\\ne0~",0,2,"18/25","5/8",4,"16/25",
    3,"-1/2",0,4,5,"17/8",-2,-9,4,12
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"6/8")&&ok(8,"-24/50")&&ok(26,"34/16"));
  assert(!ok(4,"4","-7")&&!ok(7,"-16/25")&&!ok(13,"20/9")&&!ok(14,"Every real x")&&!ok(17,"9/25")&&!ok(28,"-3"));
});

test("9231 FP2 3.4 · validate exact identities and two numerical rates at every contact",()=>{
  for(const key of Object.keys(fp2HyperbolicDerivativesLabs) as FP2HyperbolicDerivativesModel[]){
    const lab=fp2HyperbolicDerivativesLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof hyperDerivativeTrial>=hyperDerivativeTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const s=(u:number)=>(Math.exp(u)-Math.exp(-u))/2,c=(u:number)=>s(u)+Math.exp(-u);
      const f=(u:number)=>{
        if(key==="fp2DiffExponent")return j?c(u):s(u);
        if(key==="fp2DiffRatio")return (j?1:s(u))/c(u);
        if(key==="fp2DiffPole")return (j?1:c(u))/s(u);
        if(key==="fp2DiffInner")return s((j+1)*u)/c((j+1)*u);
        return 2*c(u)+(j?1:-1)*s(u);
      };
      const h=.000001;
      near(y,f(x));near(dy/dx,(f(x+h)-f(x-h))/(2*h));
      for(const path of paths)for(const [a,b] of path)near(f(a),b);
      if(key==="fp2DiffPole"){
        assert(dy<0&&paths.length===2);
        for(const path of paths)assert(path.every(([a])=>a*path[0][0]>0));
      }
      if(key==="fp2DiffMinimum"&&i===(j?-2:2)){near(y,Math.sqrt(3));near(dy,0)}
      if(key==="fp2DiffRatio"&&!j)near(dy,1-y*y);
      for(const [step,l,r] of table.rows){
        const h=Number(step);assert(Math.abs(Number(l)-(f(x)-f(x-h))/h)<.00006);
        assert(Math.abs(Number(r)-(f(x+h)-f(x))/h)<.00006);
      }
    }
  }
});
