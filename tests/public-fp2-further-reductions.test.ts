import assert from "node:assert/strict";
import test from "node:test";
import {fp2FurtherReductionsDeck as deck} from "../src/lib/public-fp2-further-reductions-deck";
import {furtherReductionTrial,fp2FurtherReductionsLabs,type FP2FurtherReductionsModel} from "../src/lib/public-fp2-further-reductions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 4.6 · Further reduction formulae",()=>{
  checkAdvancedHour(deck,"fp2","fp2_integration_further_reductions",21,[
    6,[5,-4],"4/3","28/15","1/2,1/2",6,"28/15","96/35",50,64,1,-1,"1/4,-2",[-6,6],[-12,24],
    4,"1/4","1/4,3/32","1/16","At index zero the coefficient of the target vanishes",0,[5,-4],"16/35","80/99","1/9","6/7","9/14",2,"1/8",30
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"8/6")&&ok(13,"2/8","-2")&&ok(23,"48/105"));
  assert(!ok(1,"8")&&!ok(2,"5","4")&&!ok(11,"0")&&!ok(12,"1")&&!ok(16,"5")&&!ok(18,"1/4","3/8")&&!ok(24,"10/11")&&!ok(30,"-30"));
});

test("9231 FP2 4.6 · integrate every intermediate power, checking secant boundaries and reverse indexing",()=>{
  for(const key of Object.keys(fp2FurtherReductionsLabs) as FP2FurtherReductionsModel[]){
    const lab=fp2FurtherReductionsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof furtherReductionTrial>=furtherReductionTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const step=key.endsWith("Sec")||key.endsWith("Twice")?2:1;
      const f=(x:number,n:number)=>{
        if(key.endsWith("Sec"))return Math.sqrt(1+Math.tan(x)**2)**n;
        if(key.endsWith("Twice"))return Math.cos(x)*x**n;
        if(key.endsWith("Zero"))return ((1+x)*(1-x))**n;
        if(key.endsWith("Negative"))return 1/(1+x*x)**(n+1);
        return (1+x*x)**n;
      };
      const term=(n:number)=>{
        if(key.endsWith("Sec"))return Math.tan(b)*f(b,n-2)/(n-1);
        if(key.endsWith("Twice"))return b**n*Math.sin(b);
        if(key.endsWith("Zero"))return 0;
        if(key.endsWith("Negative"))return b*f(b,n-1)/(2*n);
        return b*f(b,n)/(2*n+1);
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
