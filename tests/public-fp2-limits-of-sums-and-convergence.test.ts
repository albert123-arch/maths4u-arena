import assert from "node:assert/strict";
import test from "node:test";
import {fp2LimitsOfSumsDeck as deck} from "../src/lib/public-fp2-limits-of-sums-and-convergence-deck";
import {limitTrial,fp2LimitsOfSumsLabs,type FP2LimitsOfSumsModel} from "../src/lib/public-fp2-limits-of-sums-and-convergence-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 4.11 · Limits of sums and convergence",()=>{
  checkAdvancedHour(deck,"fp2","fp2_integration_limits",21,[
    "1/8,5/8",4,"1/4",3,"1/20","~f(x)=1/(3+x)~","3/2","1/2","1/4","1/2",
    "2,7",21,13,"7/3","1/2","~\\sum_{k=0}^{n-1}1/(2k+1)~","1/4","Convergence is undecided",10,"1/2",
    "1/16","1/11,1/10",201,"1/50","They increase and are bounded above",15,"1/2","1/6",8,"1/32"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"2/16","10/16")&&ok(14,"14/6")&&ok(28,"3/18"));
  assert(!ok(2,"3")&&!ok(3,"1/3")&&!ok(7,"2/3")&&!ok(12,"7")&&!ok(13,"39"));
  assert(!ok(22,"1/10","1/11")&&!ok(23,"200")&&!ok(26,"14")&&!ok(30,"1/16"));
});

test("9231 FP2 4.11 · check every strip, endpoint, bound and refinement independently",()=>{
  for(const key of Object.keys(fp2LimitsOfSumsLabs) as FP2LimitsOfSumsModel[]){
    const lab=fp2LimitsOfSumsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof limitTrial>=limitTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      assert(p.kind==="rectanglePlot");
      const {nodes,curve,right,width,area,leftSum,rightSum}=p;
      const near=(x:number,y:number,tol=1e-8)=>assert(Math.abs(x-y)<tol,[key,i,j,x,y].join(","));
      const shift=key.endsWith("Translate"),tail=key.endsWith("Tail"),odd=key.endsWith("Odd");
      const a=shift?1:tail?i:0,b=shift?3:tail?2*i:odd?i:1;
      const f=(x:number)=>tail?x**-2:odd?(1+2*x)**-1:key.endsWith("Log")?(1+x)**-1:x**2;
      const h=(b-a)/i;
      near(h,width);assert.equal(right,!!j);
      assert.equal(nodes.length,i+1);assert.equal(curve.length,241);
      for(const points of [curve,nodes]){
        points.forEach(([x,y],k)=>{
          near(x,a+k*(b-a)/(points.length-1));near(y,f(x));
        });
      }
      const sum=(n:number,offset:number)=>Array.from({length:n},(_,k)=>f(a+(b-a)*(k+offset)/n)*(b-a)/n)
        .reduce((s,v)=>s+v,0);
      near(sum(i,0),leftSum);near(sum(i,1),rightSum);
      near(Math.abs(leftSum-rightSum),h*Math.abs(f(a)-f(b)));
      near(sum(16000,.5),area,.000002);
      let gap=Infinity;
      for(const [index,[strips,low,high]] of table.rows.entries()){
        const n=i*2**index;
        assert.equal(+strips,n);
        const lo=Math.min(sum(n,0),sum(n,1)),hi=Math.max(sum(n,0),sum(n,1));
        near(lo,+low,.000051);near(hi,+high,.000051);
        assert(lo<area&&hi>area&&hi-lo<gap);gap=hi-lo;
      }
      const chosen=right?rightSum:leftSum;
      assert(report.startsWith((chosen>area?"Upper":"Lower")+" sum "+Number(chosen.toFixed(4))+"."));
    }
  }
});
