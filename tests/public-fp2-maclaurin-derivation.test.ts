import assert from "node:assert/strict";
import test from "node:test";
import {fp2MaclaurinDerivationDeck as deck} from "../src/lib/public-fp2-maclaurin-derivation-deck";
import {maclaurinTrial,fp2MaclaurinDerivationLabs,type FP2MaclaurinDerivationModel} from "../src/lib/public-fp2-maclaurin-derivation-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {curvePieces} from "../src/lib/public-fp1-rational";
import katex from "katex";


test("9231 FP2 3.6 · Deriving Maclaurin series",()=>{
  checkAdvancedHour(deck,"fp2","fp2_differentiation_maclaurin",21,[
    [7,-2],7,"-15/2","-4/3","2",2,"1/24","-1/2,1/24","27/8",6,
    "Fifth","4/15","1/6","1/3",3,[3,4],"-1/3",5,"-1/2","-1/2",[0,1,-1],"143/1500","-167/750",
    "~x-x^2/2+x^3/3~","No because the logarithm has no real value there","~P_2(x)=x-x^2/2~","-1/4",-24,"2/3","73/50"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"-8/6")&&ok(8,"-3/6","2/48")&&ok(22,"286/3000"));
  assert(!ok(2,"14")&&!ok(3,"-5/24")&&!ok(7,"1")&&!ok(10,"4")&&!ok(12,"32")&&!ok(15,"4")&&!ok(18,"5/24")&&!ok(23,"-137/750"));
});

test("9231 FP2 3.6 · check values, derivative tables, factorials and absolute errors",()=>{
  for(const key of Object.keys(fp2MaclaurinDerivationLabs) as FP2MaclaurinDerivationModel[]){
    const lab=fp2MaclaurinDerivationLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof maclaurinTrial>=maclaurinTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const [f,cs,low]=({
        fp2MacScale:[(x:number)=>Math.exp(2*x),[1,2,2,4/3],3],
        fp2MacEven:[(x:number)=>(Math.exp(x)+Math.exp(-x))/2,[1,0,.5,0,1/24],4],
        fp2MacOdd:[Math.sin,[0,1,0,-1/6,0,1/120],4],
        fp2MacProduct:[(x:number)=>Math.exp(x)*(1+x),[1,2,3/2,2/3,5/24],4],
        fp2MacError:[(x:number)=>Math.log(1+x),[0,1,-.5,1/3],3]
      } as const)[key];
      const probe=key==="fp2MacError"?i/5:i/4,coefficients:number[]=cs.slice(0,j?cs.length:low);
      if(key==="fp2MacError")assert.equal(p.at(-1),null);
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
