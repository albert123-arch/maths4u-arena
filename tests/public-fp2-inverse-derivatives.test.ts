import assert from "node:assert/strict";
import test from "node:test";
import {fp2InverseDerivativesDeck as deck} from "../src/lib/public-fp2-inverse-derivatives-deck";
import {inverseDerivativeTrial,fp2InverseDerivativesLabs,type FP2InverseDerivativesModel} from "../src/lib/public-fp2-inverse-derivatives-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 3.5 · Differentiating inverse functions",()=>{
  checkAdvancedHour(deck,"fp2","fp2_differentiation_inverse_functions",21,[
    "The angle lies strictly between minus and plus half pi","5/3","-5/3","The tangent is vertical",-3,
    "~1/\\sqrt{1+x^2}~","12/13","1/5",0,"1/5","~x>1~","4/3",
    "No because the inner value is outside the inverse domain","-3/2","-80/27",1,"25/16","25/8","-1,-1/3","-16/9",
    0,-1,"4/5",1,-2,"1/2",-1,"5/2","5/3","-16/15"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(14,"-6/4")&&ok(19,"-1","-2/6")&&ok(30,"-32/30"));
  assert(!ok(3,"5/3")&&!ok(5,"-1")&&!ok(7,"144/169")&&!ok(11,"~x\\ge1~")&&!ok(18,"25/16")&&!ok(19,"-1/3","-1")&&!ok(24,"-1")&&!ok(27,"1"));
});

test("9231 FP2 3.5 · verify inverse relations, endpoint tangents, branch choices and cancellations",()=>{
  for(const key of Object.keys(fp2InverseDerivativesLabs) as FP2InverseDerivativesModel[]){
    const lab=fp2InverseDerivativesLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof inverseDerivativeTrial>=inverseDerivativeTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const {sin,cos,sinh,cosh,tan,tanh,PI}=Math;
      if(key==="fp2SlopeCircle"){
        assert(y>=(j?0:-PI/2)&&y<=(j?PI:PI/2));
        near(x,j?cos(y):sin(y));near(dx,dy*(j?-sin(y):cos(y)));
        assert.equal(dx===0,Math.abs(i)===4);
      }else if(key==="fp2SlopePlus"){
        near(x,j?tan(y):sinh(y));near(dx,dy*(j?1+x*x:cosh(y)));
      }else if(key==="fp2SlopeBranch"){
        assert(y>=0);near(cosh(y),(j+1)*x);near(sinh(y)*dy,(j+1)*dx);
        assert.equal(dx===0,i===0);
      }else if(key==="fp2SlopeStrip"){
        assert(Math.abs((j+1)*x)<1);
        near(tanh(y),(j+1)*x);near(dy,(j+1)*dx*cosh(y)**2);
      }else{
        const f=(a:number)=>a*Math.log(a+Math.sqrt(1+a*a))-j*Math.sqrt(1+a*a);
        near(y,f(x));near(dy/dx,(f(x+.00001)-f(x-.00001))/.00002);
      }
      assert.equal(report.includes("Vertical"),dx===0);
    }
  }
});
