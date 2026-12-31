import assert from "node:assert/strict";
import test from "node:test";
import {fp2ParametricPolarArcLengthDeck as deck} from "../src/lib/public-fp2-parametric-and-polar-arc-length-deck";
import {parametricArcTrial,fp2ParametricPolarArcLengthLabs,type FP2ParametricPolarArcLengthModel} from "../src/lib/public-fp2-parametric-and-polar-arc-length-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 4.8 · Parametric and polar arc length",()=>{
  checkAdvancedHour(deck,"fp2","fp2_integration_parametric_polar",21,[
    17,3,"25/2","1/3,5","8,4",18,16,"Speed is zero at that instant",4,8,
    21,"9/4","~-6\\sin t\\cos t~","15/2",6,13,"7/2",2,10,"It is strictly smaller",
    1,6,"Reverse the sign after the pole",12,4,"1,6",2,18,"2,8",30
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"2/6","10/2")&&ok(12,"18/8")&&ok(29,"4/2","16/2"));
  assert(!ok(4,"5","1/3")&&!ok(5,"4","8")&&!ok(10,"0")&&!ok(13,"~6\\sin t\\cos t~"));
  assert(!ok(18,"-2")&&!ok(24,"0")&&!ok(26,"2","12")&&!ok(27,"1")&&!ok(30,"10"));
});

test("9231 FP2 4.8 · check both time laws, signed turns and converging chords against independent coordinates",()=>{
  for(const key of Object.keys(fp2ParametricPolarArcLengthLabs) as FP2ParametricPolarArcLengthModel[]){
    const lab=fp2ParametricPolarArcLengthLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof parametricArcTrial>=parametricArcTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const path=(s:number)=>{
        const {sin,cos,PI,exp}=Math;
        const u=PI*s/2,t=(1+j)*PI*s;
        if(key.endsWith("Time"))return [4*cos(j?s*u:u),4*sin(j?s*u:u)];
        if(key.endsWith("Wheel"))return [t-PI-sin(t),2*sin(t/2)**2];
        if(key.endsWith("Cusps")){
          const w=(1+3*j)*u;
          return [3*cos(w)+cos(3*w),3*sin(w)-sin(3*w)];
        }
        if(key.endsWith("Spiral")){
          const b=2*exp((2*j-1)*u/2);
          return [b*cos(u),b*sin(u)];
        }
        return [1+2*cos(t)+cos(2*t),2*sin(t)+sin(2*t)];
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
