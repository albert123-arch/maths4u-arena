import assert from "node:assert/strict";
import test from "node:test";
import {fp2ImplicitSecondDeck as deck} from "../src/lib/public-fp2-implicit-second-derivatives-deck";
import {implicitSecondTrial,fp2ImplicitSecondLabs,type FP2ImplicitSecondModel} from "../src/lib/public-fp2-implicit-second-derivatives-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 3.2 · Second derivatives of implicit functions",()=>{
  checkAdvancedHour(deck,"fp2","fp2_differentiation_geometry",21,[
    "~(y')^2+yy''~","-1/2","1/2",-25,-2,"-1/3","1/3","-25/64","-9/4","25/64",
    "-1/2","1/8","-1/8",8,12,[-3,3],"Local maximum","No because the first derivative is non-zero","1/4","1/3",
    [0,0],"Positive then positive","Local minimum","Local maximum","-1/8","1/8",1,"16/27","12/125","-1/2"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"2/4")&&ok(8,"-50/128")&&ok(26,"2/16"));
  assert(!ok(2,"1/2")&&!ok(4,"-5")&&!ok(12,"-1/8")&&!ok(15,"4")&&!ok(17,"Local minimum")&&!ok(22,"Negative then positive")&&!ok(29,"12/25"));
});

test("9231 FP2 3.2 · check tangent variation and every quadratic coefficient against both derivative equations",()=>{
  for(const key of Object.keys(fp2ImplicitSecondLabs) as FP2ImplicitSecondModel[]){
    const lab=fp2ImplicitSecondLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof implicitSecondTrial>=implicitSecondTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      assert(p.local);
      const L=p.local,h=L[41][0]-x,m=dy/dx,q=(L[41][1]+L[39][1]-2*y)/(h*h);
      const checkQuadratic=(v:number)=>near(q,v);
      if(key==="fp2SecondProduct"){
        near(y*y,4*x);near(m*y,2);checkQuadratic(-m*m/y);
      }else if(key==="fp2SecondCircle"){
        near(x*x+y*y,9);near(x+y*m,0);checkQuadratic(-(1+m*m)/y);
      }else if(key==="fp2SecondCollect"){
        near(x*y+y*y,4);near(y+m*(x+2*y),0);checkQuadratic(8/(x+2*y)**3);
      }else if(key==="fp2SecondTurning"){
        near(y*y-x*x,4);near(m*y,x);checkQuadratic((1-m*m)/y);
        if(!x)assert(report.startsWith(j?"Maximum":"Minimum"));
      }else{
        const n=3+j;
        near(y+y**3,x**n);near(m*(1+3*y*y),n*x**(n-1));
        checkQuadratic((n*(n-1)*x**(n-2)-6*y*m*m)/(1+3*y*y));
        for(const [u,v] of paths.flat())near(v+v**3,u**n);
        assert.equal(report.startsWith("Test inconclusive"),!x);
      }
    }
  }
});
