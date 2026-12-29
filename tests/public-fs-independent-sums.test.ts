import assert from "node:assert/strict";
import test from "node:test";
import {fsPgfSumsDeck as deck} from "../src/lib/public-fs-independent-sums-deck";
import {sumTrial,fsPgfSumsLabs,type FSPgfSumsModel} from "../src/lib/public-fs-independent-sums-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 5.5 · Sums of independent random variables",()=>{
  checkAdvancedHour(deck,"fs","stats_pgf_sums",21,[
    "15/32","Factoring the expectation of the product","9/64","3/8",0,2,"5/16","3/16","3/4",0,
    6,"64/729","160/729","8/729","245/729",2,"0.1353","0.2707","0.2240",1.8,
    2,"1/3","1/9","5/18","19/108","7/18","2/9",1,"2/3","1/9"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"30/64")&&ok(9,"12/16")&&ok(19,"0.2240")&&ok(29,"4/6"));
  assert(!ok(4,"9/64")&&!ok(15,"160/729")&&!ok(19,"0.224")&&!ok(24,"1/9"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 5.5 · check independent sums by PGF identities and dependent totals by direct outcomes",()=>{
  for(const key of Object.keys(fsPgfSumsLabs) as FSPgfSumsModel[]){
    const lab=fsPgfSumsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=sumTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      const p=c.map((b,k)=>b.value(k)),sum=p.reduce((a,b)=>a+b,0);
      assert(p.every(v=>v>=0));
      if(key==="fsPgfDivide"||key==="fsPgfAddRates"){
        near(+report.split("Beyond 8 = ")[1].slice(0,-1),1-sum,.00000051);
        for(let k=0;k<9;k++){
          if(key==="fsPgfDivide"){
            const val=j?(k===0?0:2/3**k):(k<2?0:2*(2**(1-k)-3**(1-k)));
            near(p[k],val);
          }else if(k)near(k*p[k],(2+j)*p[k-1]);
          else near(p[0],Math.exp(-2-j));
          assert.equal(c[k].second,i!==k);
        }
      }else{
        near(sum,1);
        for(let l=-8;l<=8;l++){
          const t=l/8,q=i/8;
          const val=key==="fsPgfDependent"?(j?1-q+q*t*t:(1-q+q*t)**2)
            :key==="fsPgfPairs"?(1+2*t+t**3)*(2+t+t**3)/16
            :((2+t)*(j?1+2*t:2+t)/9)**3;
          near(p.reduceRight((a,b)=>a*t+b,0),val);
        }
        if(key==="fsPgfPairs"){
          near(16*p[i],[2,5,2,3,3,0,1][i]);
          assert.equal(report.includes("none"),i===5);
          near(+report.split("Selected = ")[1].slice(0,-1),j?p.slice(0,i+1).reduce((a,b)=>a+b,0):p[i]);
        }else if(key==="fsPgfClosure")assert(report.includes(Math.round(p[i]*729)+" / 729."));
        else assert(report.includes("= "+p[1]+"."));
      }
    }
  }
});
