import assert from "node:assert/strict";
import test from "node:test";
import {fp2DifferentiationMixedDeck as deck} from "../src/lib/public-fp2-differentiation-mixed-deck";
import {diffMixedTrial,fp2DifferentiationMixedLabs,type FP2DifferentiationMixedModel} from "../src/lib/public-fp2-differentiation-mixed-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 3.9 · Mixed examination problems",()=>{
  checkAdvancedHour(deck,"fp2","fp2_differentiation_mixed",21,[
    [-3,2],"-4/5","3/4","-42/125","21/125",-1,[3,-1],1,"Minimum with second derivative positive","1/8",
    "3/4,5/4","3/5,64/125","4/5",4,"4/5","25/34","2/3",7,"Stationary point of inflection","10/3",-2,
    "Above",2,"-1/6",2,1,"6/125","2/3","1/8","48/5"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"42/250")&&ok(12,"6/10","128/250")&&ok(24,"-4/24"));
  assert(!ok(2,"-5/4")&&!ok(7,"-1","3")&&!ok(12,"3/5","16/25")&&!ok(18,"5")&&!ok(19,"Local minimum")&&!ok(22,"Below")&&!ok(30,"48"));
});

test("9231 FP2 3.9 · verify linked implicit, parametric and inverse contacts against local expansions",()=>{
  for(const key of Object.keys(fp2DifferentiationMixedLabs) as FP2DifferentiationMixedModel[]){
    const lab=fp2DifferentiationMixedLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof diffMixedTrial>=diffMixedTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
        assert.equal(key,"fp2DiffReviewRates");near(x,-1);near(y,3);assert(!p.local);continue;
      }
      assert(p.local);
      const L=p.local,h=L[41][0]-x,m=dy/dx,q=(L[41][1]+L[39][1]-2*y)/(h*h);
      const checkQuadratic=(v:number)=>near(q,v);
      if(key==="fp2DiffReviewEllipse"){
        near(x*x+x*y+y*y,7);near(2*x+y+(x+2*y)*m,0);
        checkQuadratic(-2*(1+m+m*m)/(x+2*y));
      }else if(key==="fp2DiffReviewRates"){
        near((x-y)**2,8*(x+y));near((x-y)*(1-m),4*(1+m));
        checkQuadratic((1-m)**2/(4+x-y));
      }else if(key==="fp2DiffReviewDouble"){
        near(y,j?1+2*x*x:Math.hypot(1,x));near(m,j?4*x:x/y);checkQuadratic(j?4:(1-m*m)/y);
      }else if(key==="fp2DiffReviewInverse"){
        near(j?Math.tanh(y):Math.tan(y),x);near(m,j?Math.cosh(y)**2:Math.cos(y)**2);
        checkQuadratic((j?2:-2)*x*m*m);
      }else{
        near(y,j?(Math.exp(2*x)+1)/2:Math.exp(x)*Math.cos(x));
        near(m,j?Math.exp(2*x):y-Math.exp(x)*Math.sin(x));checkQuadratic(j?2*m:2*m-2*y);
      }
    }
  }
});
