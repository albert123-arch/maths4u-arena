import assert from "node:assert/strict";
import test from "node:test";
import {fp2ReductionFormulaeDeck as deck} from "../src/lib/public-fp2-reduction-formulae-deck";
import {reductionTrial,fp2ReductionFormulaeLabs,type FP2ReductionFormulaeModel} from "../src/lib/public-fp2-reduction-formulae-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 4.4 · Introduction to reduction formulae",()=>{
  checkAdvancedHour(deck,"fp2","fp2_integration_reduction",21,[
    "~u=x^n,\\ dv=e^x\\,dx~",1,[-2,6],[9,-24],"~0<I_n<I_{n-1}~",-1,[2,-1],[2,2],"-1/3","Strictly between 1 and 2",
    1,-1,[-2,6],"~R_n=I_n/e~","1/2,-1/2",-1,1,3,8,"1/2,-1/2",2,1,"-2/3,1/4","-1/4,1/2","1/5",-4,"5/4","1/4,-1/4",-2,"1/6"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(9,"-3/9")&&ok(23,"-4/6","2/8")&&ok(30,"2/12"));
  assert(!ok(2,"0")&&!ok(4,"9","24")&&!ok(6,"1")&&!ok(12,"1")&&!ok(15,"1/2","1/2")&&!ok(22,"0")&&!ok(26,"4"));
});

test("9231 FP2 4.4 · verify every index, both boundary terms and the parity of the base by direct integration",()=>{
  for(const key of Object.keys(fp2ReductionFormulaeLabs) as FP2ReductionFormulaeModel[]){
    const lab=fp2ReductionFormulaeLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof reductionTrial>=reductionTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const step=key.endsWith("Parity")?2:1;
      const f=(x:number,n:number)=>{
        if(key.endsWith("Parity"))return x**n/(1+x*x);
        if(key.endsWith("Log"))return Math.log(x)**n;
        if(key.endsWith("Reverse"))return Math.exp(-x)*(1-x)**n;
        return Math.exp(x)*x**n;
      };
      const term=(n:number)=>{
        if(step===2)return 1/(n-1);
        if(key.endsWith("Reverse"))return 1;
        if(key.endsWith("Log"))return Math.E;
        return f(b,n)-f(a,n);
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
