import assert from "node:assert/strict";
import test from "node:test";
import {fp2ImplicitSeriesDeck as deck} from "../src/lib/public-fp2-implicit-series-deck";
import {implicitSeriesTrial,fp2ImplicitSeriesLabs,type FP2ImplicitSeriesModel} from "../src/lib/public-fp2-implicit-series-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {curvePieces} from "../src/lib/public-fp1-rational";
import katex from "katex";


test("9231 FP2 3.8 · Maclaurin series by successive implicit differentiation",()=>{
  checkAdvancedHour(deck,"fp2","fp2_differentiation_implicit_series",21,[
    "~y'=1+y^2~",[0,2],-2,16,"2/15",2,-1,6,5,"5/24",0,3,-1,9,"3/40",
    [-2,0],[-1,1],3,"-5/8",-2,1,6,-2,3,360,"~x-x^3~","There is no finite first derivative at zero",-3,-2,3
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"16/120")&&ok(15,"9/120")&&ok(19,"-15/24"));
  assert(!ok(2,"0","0")&&!ok(5,"-2/15")&&!ok(9,"5/24")&&!ok(15,"-3/40")&&!ok(16,"0","-2")&&!ok(24,"-3")&&!ok(25,"3")&&!ok(26,"~x-x^3+3x^5~"));
});

test("9231 FP2 3.8 · check differential relations, branch selection, cubic roots and error probes",()=>{
  for(const key of Object.keys(fp2ImplicitSeriesLabs) as FP2ImplicitSeriesModel[]){
    const lab=fp2ImplicitSeriesLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof implicitSeriesTrial>=implicitSeriesTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      assert(p.kind==="rational");
      assert((p.xStep??1)>0&&(p.yStep??1)>0);
      const pieces=curvePieces(p,p.at);
      assert(pieces.length>0);
      const breaks=[...(p.poles??[]),...(p.holes??[]).map(([x])=>x),...(p.breaks??[])];
      for(const x of breaks)assert.equal(p.at(x),null);
      for(const part of pieces){
        assert(part.every(([x,y],h)=>Number.isFinite(x)&&Number.isFinite(y)&&(!h||part[h-1][0]<x)));
        assert(!breaks.some(x=>x>=part[0][0]&&x<=part.at(-1)![0]));
      }
      for(const [x,y] of p.points??[]){
        const v=p.at(x);assert(v!==null);
        assert(Math.abs(v-y)<1e-7||Math.abs((p.second?.(x)??NaN)-y)<1e-7);
      }
      const split=(v:string)=>{const [a,b="1"]=v.split("/");return Number(a)/Number(b)};
      const near=(actual:number,expected:number)=>assert(Math.abs(actual-expected)<1e-8,[key,i,j,actual,expected].join(","));
      const k=j?-1:1;
      const [f,cs,den]=({
        fp2SuccessiveSign:[(x:number)=>j?Math.sinh(x)/Math.cosh(x):Math.sin(x)/Math.cos(x),[0,1,0,k/3,0,2/15],4],
        fp2SuccessiveProduct:[(x:number)=>1/(j?Math.cosh(x):Math.cos(x)),[1,0,k/2,0,5/24],4],
        fp2SuccessiveCoefficient:[(x:number)=>j?Math.log(x+Math.sqrt(1+x*x)):Math.atan(x/Math.sqrt(1-x*x)),[0,1,0,k/6,0,3/40],5],
        fp2SuccessiveRoot:[(x:number)=>k*Math.sqrt(1+2*x)-1,[k-1,k,-k/2,k/2,-5*k/8],10],
        fp2SuccessiveCubic:[(x:number)=>{
          let y=0;for(let n=0;n<8;n++)y-=(y+y**3-x)/(1+3*y*y);return y;
        },j?[0,1,0,-1,0,3]:[0,1,0,-1],8]
      } as const)[key];
      const probe=i/den,coefficients:number[]=cs.slice();
      const y=p.at(probe)!;
      if(key==="fp2SuccessiveCubic")near(y+y**3,probe);
      if(key==="fp2SuccessiveRoot"){near(y*y+2*y,2*probe);assert.equal(Math.sign(1+y),k)}
      if(key==="fp2SuccessiveCoefficient")near(j?Math.sinh(y):Math.sin(y),probe);
      assert(p.compare&&p.probe!==undefined);
      near(p.probe,probe);
      assert.equal(table.rows.length,coefficients.length);
      let factorial=1;
      table.rows.forEach(([n,d,c],h)=>{
        factorial*=h||1;near(+n,h);near(split(c),coefficients[h]);near(split(d),coefficients[h]*factorial);
      });
      for(const u of [0,probe,-.125,.125]){
        near(p.at(u)!,f(u));near(p.compare(u)!,coefficients.reduce((s,c,k)=>s+c*u**k,0));
      }
      assert(report.includes("Terms "+coefficients.filter(Boolean).length+"."));
      assert(report.includes("Through power "+(coefficients.length-1)+"."));
      const estimate=p.compare(probe)!;
      const error=Math.abs(f(probe)-estimate);
      assert(report.includes("Estimate "+Number(estimate.toFixed(4))+"."));
      const value=Number(report.split("Absolute error ")[1].slice(0,-1));
      assert(Math.abs(value-error)<.000051);
    }
  }
});
