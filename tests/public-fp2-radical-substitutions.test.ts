import assert from "node:assert/strict";
import test from "node:test";
import {fp2RadicalSubstitutionsDeck as deck} from "../src/lib/public-fp2-radical-substitutions-deck";
import {radicalTrial,fp2RadicalSubstitutionsLabs,type FP2RadicalSubstitutionsModel} from "../src/lib/public-fp2-radical-substitutions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 4.2 · Trigonometric and hyperbolic substitutions",()=>{
  checkAdvancedHour(deck,"fp2","fp2_integration_techniques",21,[
    7,"Cosine is positive on this interval","-1/4","5/12","1/3","~3\\cosh u~",3,4,"7/2","3/2",
    "~x=-4\\cosh u~",2,"3/2",-1,"No because the radicand is negative on an interval",
    [3,4],2,"1/12","1/6","1/3","~9\\cos^2u~",4,"1/3,-1/2","15/2,8","-9/2","61/3","3/80","1/12",3,"3/2"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"-2/8")&&ok(23,"2/6","-2/4")&&ok(27,"6/160"));
  assert(!ok(4,"1/12")&&!ok(5,"3")&&!ok(14,"1")&&!ok(16,"4","3")&&!ok(18,"1/4")&&!ok(25,"9/2")&&!ok(30,"2/3"));
});

test("9231 FP2 4.2 · verify every substitution against its original interval and independent quadrature",()=>{
  for(const key of Object.keys(fp2RadicalSubstitutionsLabs) as FP2RadicalSubstitutionsModel[]){
    const lab=fp2RadicalSubstitutionsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof radicalTrial>=radicalTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const {sqrt,cos}=Math;
      const f=(x:number)=>{
        if(key.endsWith("Circle"))return j?1:1/sqrt(4-x*x);
        if(key.endsWith("Plus"))return j?1:1/Math.hypot(2,x);
        if(key.endsWith("Minus"))return j?1:1/sqrt((x-2)*(x+2));
        if(key.endsWith("Shift"))return j?.5:1/(4+(x-1)**2);
        return j?2+2*cos(2*x):sqrt((2-x)*(2+x));
      };
      const twin=radicalTrial(key,[i,1-j,2]).panel;
      assert(twin.kind==="integralPlot");near(twin.value,p.value);
      assert.equal(p.variable,j?"u":"x");
      if(j)near(b,i/4);
      if(!j&&key.endsWith("Minus"))assert(a>2);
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
