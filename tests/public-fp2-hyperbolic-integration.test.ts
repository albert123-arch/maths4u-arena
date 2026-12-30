import assert from "node:assert/strict";
import test from "node:test";
import {fp2HyperbolicIntegrationDeck as deck} from "../src/lib/public-fp2-hyperbolic-integration-deck";
import {hyperIntegralTrial,fp2HyperbolicIntegrationLabs,type FP2HyperbolicIntegrationModel} from "../src/lib/public-fp2-hyperbolic-integration-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 4.1 · Integrating hyperbolic functions",()=>{
  checkAdvancedHour(deck,"fp2","fp2_integration_hyperbolic",21,[
    "~\\sinh x~","7/2","-5/2","17/4","15/16",0,"8/3","-1/4","11/12","4/5",
    "3/5","4/3","2/5","7/12","There is a pole inside the interval","~\\ln(\\cosh x)~","16/9","9/16","13/12","3/2",
    -1,"1/12","3/2","10/9,-1/2","9/64","13/192","-4/5","4/3","5/3","15/16"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"30/32")&&ok(24,"20/18","-2/4")&&ok(26,"26/384"));
  assert(!ok(3,"5/2")&&!ok(8,"1/4")&&!ok(9,"5/12")&&!ok(12,"-4/3")&&!ok(18,"16/9")&&!ok(24,"-1/2","10/9")&&!ok(29,"2/3"));
});

test("9231 FP2 4.1 · check the signed slice, endpoint table and each integral by quadrature",()=>{
  for(const key of Object.keys(fp2HyperbolicIntegrationLabs) as FP2HyperbolicIntegrationModel[]){
    const lab=fp2HyperbolicIntegrationLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof hyperIntegralTrial>=hyperIntegralTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const s=(x:number)=>(Math.exp(x)-Math.exp(-x))/2,c=(x:number)=>(Math.exp(x)+Math.exp(-x))/2;
      const f=(x:number)=>{
        if(key==="fp2HyperbolicIntegrationChange")return c(x*(j+1));
        if(key==="fp2HyperbolicIntegrationOdd")return j?c(x):s(x);
        if(key==="fp2HyperbolicIntegrationSquare")return (j?s(x):c(x))**-2;
        if(key==="fp2HyperbolicIntegrationLog")return (j?c(x)/s(x):s(x)/c(x));
        return (j?c(x):s(x))**2;
      };
      near(b,i/4);
      near(a,key.endsWith("Odd")?-1:key.endsWith("Log")||key.endsWith("Square")?.25:0);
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
