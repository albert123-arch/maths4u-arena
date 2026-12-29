import assert from "node:assert/strict";
import test from "node:test";
import {fsPgfTransformDeck as deck} from "../src/lib/public-fs-pgf-transformations-deck";
import {transformTrial,fsPgfTransformLabs,type FSPgfTransformModel} from "../src/lib/public-fs-pgf-transformations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 5.6 · Transformations and linear combinations",()=>{
  checkAdvancedHour(deck,"fs","stats_pgf_transform",21,[
    "3/8","Replace t by its square and multiply the result by the square of t",[2,6],0,1,
    "1/2","Read the constant coefficient",-3,"7/8",3,"3/8","17/64","3/32","31/16","31/32",
    2,"7/32","1/8","5/16",3,"9/32","1/8","1/32","5/16","9/16",2,"1/32",1,"5/32","27/32"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"2","6")&&ok(8,"-6/2")&&ok(19,"10/32")&&ok(30,"0.84375"));
  assert(!ok(6,"-1/2")&&!ok(8,"3")&&!ok(12,"3/8")&&!ok(24,"1/8")&&!ok(30,"9/16"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 5.6 · verify Laurent identities, support translation, highlighted events and both variance rules",()=>{
  for(const key of Object.keys(fsPgfTransformLabs) as FSPgfTransformModel[]){
    const lab=fsPgfTransformLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=transformTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      if(trial.table?.caption==="Coefficients by power"){
        const rows=trial.table.rows;
        assert.equal(rows.length,c.length);assert.equal(rows.length,s.length);
        for(let k=0;k<c.length;k++){
          const r=+rows[k][0],h=c[k].value(r);
          near(c[k].lo,r-.32);near(c[k].hi,r+.32);
          near(area(s[k]),.64*h);
          near(Number(rows[k][1]),h,Math.max(.00000051,Math.abs(h)<.000001?Math.abs(h)*.006:0));
          assert.equal(c[k].second,rows[k][2]==="No");
        }
      }
      const x=(t:number)=>(1+3*t+4*t*t)/8,y=(t:number)=>(2+t+t*t)/4;
      const r=c.map(b=>Math.round(b.lo+.32)),p=c.map((b,k)=>b.value(r[k]));
      for(const z of [-2,-1,-.5,.5,1,2]){
        const target=key==="fsPgfMap"?z**i*x(z**(1+j)):key==="fsPgfReflect"?z**i*x(z**(-1-j)):
          key==="fsPgfCopy"?(j?x(z)**2:x(z*z)):key==="fsPgfCombination"?z*x(z*z)*y(j?1/z:z):z**(2*j)*x(z)*y(1/z);
        near(p.reduce((v,w,k)=>v+w*z**r[k],0),target);
      }
      const aim=key==="fsPgfMap"?i+1+j:key==="fsPgfReflect"?i-1-j:key==="fsPgfDifference"?i-3:i;
      c.forEach((b,k)=>assert.equal(b.second,r[k]!==aim));
      const mean=p.reduce((v,w,k)=>v+w*r[k],0);
      if(key==="fsPgfCopy"){
        near(mean,11/4);
        const v=p.reduce((v,w,k)=>v+w*(r[k]-mean)**2,0);
        near(v,j?31/32:31/16);
        assert(report.includes("Variance = "+v+"."));
      }
      if(key==="fsPgfMap"||key==="fsPgfReflect"){
        const negative=p.reduce((v,w,k)=>v+(r[k]<0?w:0),0);
        assert(report.endsWith("Mean = "+mean+". P(S < 0) = "+negative+"."));
      }else assert(report.includes(" = "+p[r.indexOf(aim)]+"."));
    }
  }
});
