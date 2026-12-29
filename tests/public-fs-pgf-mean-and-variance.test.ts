import assert from "node:assert/strict";
import test from "node:test";
import {fsPgfMomentsDeck as deck} from "../src/lib/public-fs-pgf-mean-and-variance-deck";
import {pgfMomentTrial,fsPgfMomentsLabs,type FSPgfMomentsModel} from "../src/lib/public-fs-pgf-mean-and-variance-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 5.4 · Expected value, variance and unknown parameters",()=>{
  checkAdvancedHour(deck,"fs","stats_pgf_moments",21,[
    "7/4","15/4",3,"The way the function changes with t","11/2",3,"27/4","3/16",[1,.75],[8,.25],
    1.5,4.5,3.75,7.5,"1/2",.6,.3,[.5,.2],[.1,.6,.3],-.1,
    2,2.5,4,"1/4",[2,0],4,[7,5],.4,.2,.56
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(10,"8","1/4")&&ok(19,"1/10","3/5","3/10")&&ok(30,"14/25"));
  assert(!ok(5,"15/4")&&!ok(9,".75","1")&&!ok(20,".1")&&!ok(27,"5","7"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}
function checkMoments(report:string,mu:number,v:number){
  const values=report.slice(report.indexOf("Mean")).split(" = ").slice(1).map(x=>parseFloat(x));
  near(values[0],mu,.00000051);near(values[1],v+mu*mu-mu,.00000051);near(values[2],v,.00000051);
}
test("9231 FS 5.4 · verify slope, factorial moments, probability constraints and variance independently",()=>{
  for(const key of Object.keys(fsPgfMomentsLabs) as FSPgfMomentsModel[]){
    const lab=fsPgfMomentsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=pgfMomentTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      assert(trial.table);
      if(key==="fsPgfDerivative"){
        const z=i/8;
        near(m[0].x,z);
        near(m[0].y,c[0].value(z));
        const a=[2,3,0,1,2];
        for(const [power,atZ,atOne] of trial.table.rows){
          const k=Number(power),coeff=k*(j?k-1:1)*a[k]/8;
          near(+atZ,coeff*z**Math.max(k-1-j,0),.00000051);
          near(+atOne,coeff);
        }
        near(m[0].y,trial.table.rows.reduce((a,r)=>a+Number(r[1]),0),.000003);
        near(c[0].value(1),j?3.75:1.75);
      }else if(key==="fsPgfTangent"){
        const mu=10/i-1+j,v=(1-i/10)*100/(i*i);
        checkMoments(report,mu,v);
        for(const z of g.x){
          near(c[0].value(z),i*(j?z:1)/(10-(10-i)*z));
          near(c[1].value(z),1+mu*(z-1));
          assert(c[1].value(z)<=c[0].value(z)+1e-10);
        }
        near((1-c[0].value(1-1e-7))/1e-7,mu,.000003);
      }else{
        const p=c.map((b,k)=>b.value(k));
        const sum=(f:(k:number)=>number)=>p.reduce((v,w,k)=>v+w*f(k),0);
        near(sum(()=>1),1);
        const mu=sum(k=>k),v=sum(k=>(k-mu)**2);
        if(key==="fsPgfSolveMass"){
          near(mu,j?1.2:.8);near(p[2],i/10);
          assert.equal(report.includes("Invalid law."),i<(j?2:0)||i>(j?6:4));
        }else if(key==="fsPgfBinMoments"){
          near(mu,i*(j?3:1)/4);near(v,3*i/16);
        }else{
          near(mu,2);near(v,i*(j?4:1)/8);
        }
        if(p.every(w=>w>=0))checkMoments(report,mu,v);
        else assert(!report.includes("Variance"));
      }
    }
  }
});
