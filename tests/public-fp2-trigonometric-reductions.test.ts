import assert from "node:assert/strict";
import test from "node:test";
import {fp2TrigReductionsDeck as deck} from "../src/lib/public-fp2-trigonometric-reductions-deck";
import {trigReductionTrial,fp2TrigReductionsLabs,type FP2TrigReductionsModel} from "../src/lib/public-fp2-trigonometric-reductions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 4.5 · Trigonometric and hyperbolic reduction formulae",()=>{
  checkAdvancedHour(deck,"fp2","fp2_integration_trigonometric",21,[
    2,"6/7","8/15","5/32","~S_6>S_7>S_8~","1/16","3/8","1/8,7/64","1/4","3/16",
    "~\\tan^2x=\\sec^2x-1~","1/4","-2/3,1/4","-1/4,1/2","8/3","15/16",-2,"15/32,-1/2","-225/1024,3/8","~H_{n+1}<H_n~",
    "15/32,1/2","57/64","735/1024,3/8","15/16","~K_6>K_4~","1875/1024","369/1024","16/35","1/7","80/27"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"16/30")&&ok(8,"2/16","14/128")&&ok(29,"2/14"));
  assert(!ok(1,"1")&&!ok(2,"7/6")&&!ok(6,"1/64")&&!ok(14,"-1/4","-1/2")&&!ok(17,"2")&&!ok(18,"15/32","1/2")&&!ok(23,"-225/1024","3/8"));
});

test("9231 FP2 4.5 · verify five power recurrences by quadrature, parity and endpoint substitution",()=>{
  for(const key of Object.keys(fp2TrigReductionsLabs) as FP2TrigReductionsModel[]){
    const lab=fp2TrigReductionsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof trigReductionTrial>=trigReductionTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const {a,b,curve,value}=p;
      const near=(x:number,y:number,eps=1e-7)=>assert(Math.abs(x-y)<eps,[key,i,j,x,y].join(","));
      const step=2,{sin,cos,tan,sinh,cosh}=Math;
      const h=key.endsWith("Sine")?sin:key.endsWith("Cosine")?cos:key.endsWith("Tangent")?tan:key.endsWith("Sinh")?sinh:cosh;
      const f=(x:number,n:number)=>h(x)**n;
      const term=(n:number)=>{
        if(h===tan)return tan(b)**(n-1)/(n-1);
        const v=h===sin?-cos(b):h===cos?sin(b):h===sinh?cosh(b):sinh(b);
        return v*f(b,n-1)/n;
      };
      const k=i-j*step;
      assert.equal(table.rows.length,Math.floor(i/step)+1);
      assert.equal(p.slice,curve);
      curve.forEach(([x,y],h)=>{near(x,a+(b-a)*h/240);near(y,f(x,k))});
      const N=8000;
      for(const [s,row] of table.rows.entries()){
        const n=i%step+s*step;assert.equal(+row[0],n);
        let sum=0;
        for(let u=0;u<N;u++)sum+=f(a+(b-a)*(u+.5)/N,n);
        const q=sum*(b-a)/N;
        near(q,Number(row[2]),.000051);
        if(n===k)near(q,value,2e-6);
        if(s)near(Number(row[1]),term(n),.000051);
        else assert.equal(row[1],"Base");
      }
      assert.equal(report,"Target I("+i+") = "+table.rows.at(-1)![2]+". Plotted index "+k+".");
    }
  }
});
