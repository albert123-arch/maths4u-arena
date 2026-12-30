import assert from "node:assert/strict";
import test from "node:test";
import {fp2StandardExpansionsDeck as deck} from "../src/lib/public-fp2-standard-expansions-deck";
import {expansionTrial,fp2StandardExpansionsLabs,type FP2StandardExpansionsModel} from "../src/lib/public-fp2-standard-expansions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {curvePieces} from "../src/lib/public-fp1-rational";
import katex from "katex";


test("9231 FP2 3.7 · Using and manipulating standard expansions",()=>{
  checkAdvancedHour(deck,"fp2","fp2_differentiation_standard_expansions",21,[
    "~-2x/5~","8/3","-81/4","-4/3","~-1/2\\le x<1/2~","1 and 3","-1/3",0,"-7/24","1/3",
    "Only odd powers","-1/3","5/24","-1/3",5,4,4,1,"-135/8","-7/4",
    3,"1/30","1/12","2/3","~F(x)~","-1/18","25/192","-9/2","2/3",-1
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"-8/6")&&ok(9,"-14/48")&&ok(24,"8/12"));
  assert(!ok(2,"2/3")&&!ok(5,"~-1/2<x<1/2~")&&!ok(12,"1/3")&&!ok(15,"4")&&!ok(19,"81/8")&&!ok(21,"0")&&!ok(23,"-1/12")&&!ok(25,"~-F(x)~"));
});

test("9231 FP2 3.7 · check manipulations, coefficient tables, integrals and error probes",()=>{
  for(const key of Object.keys(fp2StandardExpansionsLabs) as FP2StandardExpansionsModel[]){
    const lab=fp2StandardExpansionsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof expansionTrial>=expansionTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const [f,cs,low,den]=({
        fp2ExpandReplace:[(x:number)=>Math.log(1+2*x),[0,2,-2,8/3,-4],4,10],
        fp2ExpandMultiply:[(x:number)=>Math.sin(x)*Math.exp(x),[0,1,1,1/3,0,-1/30],5,4],
        fp2ExpandDivide:[(x:number)=>Math.sin(x)/Math.cos(x),[0,1,0,1/3,0,2/15],4,4],
        fp2ExpandRate:[(x:number)=>1/(1+2*x+x*x),[1,-2,3,-4,5],4,8],
        fp2ExpandAccumulate:[(x:number)=>{
          let total=0;for(let n=0;n<10000;n++)total+=Math.atan((n+.5)*x/10000);return total*x/10000;
        },[0,0,.5,0,-1/12,0,1/30],5,5]
      } as const)[key];
      const probe=i/den,coefficients:number[]=cs.slice(0,j?cs.length:low);
      if(key==="fp2ExpandReplace")assert.equal(p.at(-.5),null);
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
