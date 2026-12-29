import assert from "node:assert/strict";
import test from "node:test";
import {fsPiecewiseDensityDeck as deck} from "../src/lib/public-fs-piecewise-density-deck";
import {piecewiseTrial,fsPiecewiseDensityLabs,type FSPiecewiseDensityModel} from "../src/lib/public-fs-piecewise-density-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 1.2 · Piecewise probability density functions",()=>{
  checkAdvancedHour(deck,"fs","stats_crv_piecewise_pdf",21,[
    "3/4","Every interval probability stays the same","5/8","9/16","8/5","2/3","1/2","5/12","1/5,3/20","1/3,2/3",
    "1/2","-1/6","(4 − x)/6","2/3","7/5","1/3","7/12",[1,2],"4/5","Division by zero",
    "3/4","6/7","19/28","4/9","49/64","135/512",1,"3/7","31/56","1/4"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(9,"4/20","6/40")&&ok(10,"2/6","4/6")&&ok(12,"-3/18")&&ok(22,"18/21")&&ok(30,"2/8"));
  assert(!ok(1,"0")&&!ok(3,"3/8")&&!ok(4,"3/4")&&!ok(5,"3/5")&&!ok(6,"1/2")&&!ok(7,"2/3")&&!ok(8,"5/6"));
  assert(!ok(9,"3/20","1/5")&&!ok(10,"2/3","1/3")&&!ok(11,"1/4")&&!ok(12,"1/6")&&!ok(14,"1/3"));
  assert(!ok(15,"0.35")&&!ok(16,"1/2")&&!ok(17,"1/3")&&!ok(18,"2","1")&&!ok(19,"2/3"));
  assert(!ok(21,"3/8")&&!ok(22,"3/4")&&!ok(23,"19/32")&&!ok(24,"2/9")&&!ok(25,"7/8"));
  assert(!ok(26,"45/512")&&!ok(27,"3/7")&&!ok(28,"1/3")&&!ok(29,"25/56")&&!ok(30,"1/7"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 1.2 · split integrals, open joins, support gaps and conditional areas",()=>{
  for(const key of Object.keys(fsPiecewiseDensityLabs) as FSPiecewiseDensityModel[]){
    const lab=fsPiecewiseDensityLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=piecewiseTrial(key,[i,j,2]),{chart:g,report}=trial;
      const {X,Y,trace,fill}=graphScale(g),{curves:c,shades:s=[],marks:m=[]}=g;
      assert.equal(lab.result([i,j,2]),report);
      katex.renderToString(trial.formula,{strict:"error",throwOnError:true});
      for(const q of [...c,...s]){
        assert(q.lo<=q.hi&&X(q.lo)>=71.999&&X(q.hi)<=396.001);
        for(let k=0;k<=16;k++){
          const x=q.lo+(q.hi-q.lo)*k/16;
          const y=Y(q.value(x));
          assert(y>=62.999&&y<=274.001,key+" "+i+" "+j+" @"+x+" "+y);
        }
        assert.doesNotMatch(trace(q),/NaN|Infinity/);
      }
      for(const b of s)assert.doesNotMatch(fill(b),/NaN|Infinity/);
      for(const p of m)assert(X(p.x)>=71.999&&X(p.x)<=396.001&&Y(p.y)>=62.999&&Y(p.y)<=274.001);
      const cut=i/4,total=c.reduce((v,b)=>v+area(b),0);
      const A=s.reduce((v,b)=>v+area(b),0);
      const last=Number(report.match(/= (-?[\d.]+)\.$/)?.[1]);
      if(key==="fsSplitScale"){
        near(total,(j?2:1.5)*i/6);
        near(A,total);
        assert.equal(report.includes("Valid density"),i===(j?3:4));
        near(m.at(-1)!.y,(j?1.5:1)*i/6);
        continue;
      }
      near(total,1);
      if(key==="fsJumpValue"){
        assert.equal(m.find(p=>p.open)!.y,j?.75:.25);
        near(A,cut<=1?cut/4:.25+.75*(cut-1));
        assert(report.startsWith("Height = "+(cut<1||j&&cut===1?.25:.75)+". Left area = "+A+"."));
      }else if(key==="fsTentShape"){
        const h=i/2,p=j?3:1;
        near(c[0].value(p),c[1].value(p));
        near(A,h<=p?h*h/(4*p):1-(4-h)**2/(4*(4-p)));
        near(last,A,.000051);
      }else if(key==="fsGapArea"){
        const u=i/2-.5,h=j?2/3:1/3;
        const E=u<0?0:u<1?h*u:u<2?h:u<3?h+(1-h)*(u-2):1;
        near(A,E);near(last,E,.000051);
        assert.equal(m.filter(p=>p.open).length,4);
      }else{
        near(A,j?.875:1);
        const N=area(s[0])+area(s[1]);
        near(N,Math.max(0,(cut<1?cut*cut/2:1-(2-cut)**2/2)-(j?.125:0)));
        near(last,N/A,.000051);
      }
    }
  }
});
