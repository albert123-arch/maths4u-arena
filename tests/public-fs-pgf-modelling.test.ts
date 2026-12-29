import assert from "node:assert/strict";
import test from "node:test";
import {fsPgfModellingDeck as deck} from "../src/lib/public-fs-pgf-modelling-deck";
import {pgfModelTrial,fsPgfModellingLabs,type FSPgfModellingModel} from "../src/lib/public-fs-pgf-modelling-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 5.8 · Unfamiliar distributions and exam modelling",()=>{
  checkAdvancedHour(deck,"fs","stats_pgf_modelling",21,[
    "1/8","3/8","1/128","12/7","10/7","1/8","1/16","1/15","15/8","26/15",
    "Take a weighted sum of the two PGFs","9/32","7/8","3/8","3/4","2/3","3/16","3/4","3/16","5/3",
    "1/4","7/4","11/16","5/16","1/16","13/16","11/8","1/2",5,"1/3"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"2/256")&&ok(10,"52/30")&&ok(29,"10/2")&&ok(30,"5/15"));
  assert(!ok(6,"1/16")&&!ok(8,"1/8")&&!ok(12,"3/8")&&!ok(26,"5/16")&&!ok(29,"4"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 5.8 · reconstruct scanner paths, stopping rules, mixtures, conditional laws and deadlines",()=>{
  for(const key of Object.keys(fsPgfModellingLabs) as FSPgfModellingModel[]){
    const lab=fsPgfModellingLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=pgfModelTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      const p=c.map((b,k)=>b.value(k));
      const sum=(f:(k:number)=>number)=>p.reduce((v,w,k)=>v+w*f(k),0),mean=sum(k=>k);
      if(key==="fsPgfAlternate"){
        let left=1;
        for(let r=1;r<=8;r++){
          const prob=(r+j)%2 ? .5 : .75;
          near(p[r],left*prob);left*=1-prob;
        }
        near(sum(()=>1)+left,1);
        near(parseFloat(report.split("Mean = ")[1]),(mean+8*left)/(1-left),.00000051);
      }else if(key==="fsPgfConditional"){
        for(let r=1;r<=8;r++){
          if(r%2===j)near(p[r],0);
          else near(p[r]*(j?1/3:2/3),1/2**r);
        }
        near(sum(()=>1),255/256);
      }else{
        near(sum(()=>1),1);
        near(parseFloat(report.split("Mean = ")[1]),mean,.00000051);
        if(key==="fsPgfLimit"){
          const runs=Array<number>(i+1).fill(0);
          for(let mask=j;mask<2**i;mask++)runs[mask?1+Math.log2(mask&-mask):i]++;
          runs.forEach((n,r)=>near(p[r],n/(2**i-j)));
        }else if(key==="fsPgfSelect"){
          for(const t of [-1,0,.5,1]){
            const a=(1+3*t*t)/4,b=(1+t)/2;
            near(sum(k=>t**k),j?a*b:(i*a+(8-i)*b)/8);
          }
        }else{
          const z=j?[0,0,4,4,5,2,1]:[0,8,4,4,0,0,0];
          p.forEach((v,r)=>near(v,z[r]/16));
          near(parseFloat(report.split("Through "+i+" = ")[1]),sum(k=>k<=i?1:0));
          near(parseFloat(report.split("Variance = ")[1]),sum(k=>(k-mean)**2));
        }
      }
    }
  }
});
