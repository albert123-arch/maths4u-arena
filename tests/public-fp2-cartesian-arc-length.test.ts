import assert from "node:assert/strict";
import test from "node:test";
import {fp2CartesianArcLengthDeck as deck} from "../src/lib/public-fp2-cartesian-arc-length-deck";
import {cartesianArcTrial,fp2CartesianArcLengthLabs,type FP2CartesianArcLengthModel} from "../src/lib/public-fp2-cartesian-arc-length-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 4.7 · Cartesian arc length",()=>{
  checkAdvancedHour(deck,"fp2","fp2_integration_arcs",21,[
    13,"5/4","It leaves the length unchanged","13/2","9",4,"13/3","52/3",3,"38/3","~\\cosh x~","4/3","3/2","9/2",6,
    "~\\cosh^2u~","10/9,1/2",2,"15/16,1","It overestimates length",5,1,2,"3/2",5,"It cannot decrease",2,"7/6","12/5","3/4,1/2"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"10/8")&&ok(17,"20/18","3/6")&&ok(30,"6/8","2/4"));
  assert(!ok(1,"17")&&!ok(4,"-13/2")&&!ok(7,"9/2")&&!ok(13,"3/4")&&!ok(14,"9/4")&&!ok(19,"15/32","1/2")&&!ok(26,"It must double"));
});

test("9231 FP2 4.7 · verify every vertex, chord sum and limiting length by dense independent sampling",()=>{
  for(const key of Object.keys(fp2CartesianArcLengthLabs) as FP2CartesianArcLengthModel[]){
    const lab=fp2CartesianArcLengthLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof cartesianArcTrial>=cartesianArcTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      assert(p.kind==="arcPlot");
      const {vertices,curve,sum,length}=p;
      const near=(a:number,b:number,tol=1e-7)=>assert(Math.abs(a-b)<tol,[key,i,j,a,b].join(","));
      assert.equal(vertices.length,i+1);assert.equal(curve.length,321);
      const path=(u:number)=>{
        if(key.endsWith("Line"))return [8*u-4,(j?-1:1)*(6*u-3)];
        if(key.endsWith("Power")){
          const a=3*u,b=Math.sqrt(12*u**3);
          return j?[b,a]:[a,b];
        }
        const x=4*u-2;
        if(key.endsWith("Chain"))return [x,(j+1)*(Math.exp(x/(j+1))+Math.exp(-x/(j+1))-2)/2];
        if(key.endsWith("Parabola"))return [x,x*x/(2+2*j)];
        return [6*u-3,(j?-1:1)*4*Math.cos(Math.asin((6*u-3)/4))];
      };
      function polygon(n:number){
        let total=0;
        for(let k=1;k<=n;k++){
          const [x,y]=path(k/n),[a,b]=path((k-1)/n);
          total+=Math.hypot(x-a,y-b);
        }
        return total;
      }
      for(const points of [vertices,curve]){
        points.forEach(([x,y],n)=>{
          assert(Math.abs(x)<=5&&Math.abs(y)<=5);
          const [a,b]=path(n/(points.length-1));near(x,a);near(y,b);
        });
      }
      near(polygon(i),sum);near(polygon(8000),length,.000002);
      let last=0;
      for(const [n,estimate,gap] of table.rows){
        const v=polygon(+n);assert(v>=last-1e-8&&v<=length+1e-8);
        near(v,Number(estimate),.000051);near(length-v,Number(gap),.000051);last=v;
      }
      assert(report.includes("Length "+Number(length.toFixed(4))+"."));
    }
  }
});
