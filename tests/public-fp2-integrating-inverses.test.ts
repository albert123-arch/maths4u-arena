import assert from "node:assert/strict";
import test from "node:test";
import {fp2IntegratingInversesDeck as deck} from "../src/lib/public-fp2-integrating-inverses-deck";
import {mixedIntegralTrial,fp2IntegratingInversesLabs,type FP2IntegratingInversesModel} from "../src/lib/public-fp2-integrating-inverses-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 4.3 · Integration of inverse functions and mixed techniques",()=>{
  checkAdvancedHour(deck,"fp2","fp2_integration_inverse",21,[
    "~u=\\sin^{-1}x,\\ dv=dx~",-1,1,"1/12,1/2","3/10",-1,"4/3,-2/3","~x\\cosh^{-1}x-\\sqrt{x^2-1}~","5/4,-3/4","-1/3",
    "-1/2","1/4,-1/2","1/4","3/4,-1","1/4,-1/2","~e^b\\sin b~",-1,"1/2,1/2","2/5,1/5","2/5,-1/5",
    2,"1/3",1,1,"3/4","1/6","~\\pi~","1/2","1/2","2/3"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"2/24","3/6")&&ok(14,"6/8","-1")&&ok(26,"2/12"));
  assert(!ok(2,"1")&&!ok(7,"4/3","-5/3")&&!ok(12,"-1/2","1/4")&&!ok(17,"0")&&!ok(19,"1/5","2/5")&&!ok(24,"1/2")&&!ok(30,"1/3"));
});

test("9231 FP2 4.3 · verify by quadrature, complementary areas, returning integrals and half angles",()=>{
  for(const key of Object.keys(fp2IntegratingInversesLabs) as FP2IntegratingInversesModel[]){
    const lab=fp2IntegratingInversesLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof mixedIntegralTrial>=mixedIntegralTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      assert(p.kind==="integralPlot");
      const {a,b,lo,hi,value,curve,slice}=p;
      const near=(x:number,y:number,epsilon=1e-7)=>assert(Math.abs(x-y)<epsilon,[key,i,j,x,y].join(","));
      const f=(x:number)=>{
        if(key.endsWith("Angles"))return j?Math.acos(x):Math.asin(x);
        if(key.endsWith("Radicals"))return Math.log(x+Math.sqrt(x*x+(j?-1:1)));
        if(key.endsWith("Ratios"))return j?.5*Math.log((1+x)/(1-x)):Math.atan(x);
        if(key.endsWith("Parts"))return Math.exp(x)*(j?Math.cos(x):Math.sin(x));
        return j?2/(3+x*x):1/(2+Math.cos(x));
      };
      const twin=mixedIntegralTrial(key,[i,1-j,2]).panel;
      assert(twin.kind==="integralPlot");
      if(key.endsWith("Angles"))near(twin.value+value,b*Math.PI/2);
      if(key.endsWith("Parts"))near(twin.value+value,Math.exp(b)*Math.sin(b));
      if(key.endsWith("Half"))near(twin.value,value);
      assert(lo<=a&&a<b&&b<=hi);
      for(const [line,start,stop] of [[curve,lo,hi],[slice,a,b]] as const){
        assert.equal(line.length,241);near(line[0][0],start);near(line[240][0],stop);
        line.forEach(([x,y],n)=>{near(y,f(x));if(n)assert(x>line[n-1][0])});
      }
      let sum=0;
      const N=16000;
      for(let n=0;n<N;n++)sum+=f(a+(b-a)*(n+.5)/N);
      near(value,sum*(b-a)/N,2e-6);
      const rows=table.rows;
      near(Number(rows[2][2])-Number(rows[0][2]),value,.000101);
      for(let n=0;n<3;n++)near(Number(rows[n][1]),f(a+n*(b-a)/2),.000051);
      assert(report.includes("Integral "+Number(value.toFixed(4))+"."));
    }
  }
});
