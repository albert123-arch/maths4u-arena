import assert from "node:assert/strict";
import test from "node:test";
import {fsPgfCopiesDeck as deck} from "../src/lib/public-fs-repeated-observations-deck";
import {copiesTrial,fsPgfCopiesLabs,type FSPgfCopiesModel} from "../src/lib/public-fs-repeated-observations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 5.7 · Repeated independent observations",()=>{
  checkAdvancedHour(deck,"fs","stats_pgf_copies",21,[
    4,"1/16",0,"1/8","3/64",6,"7/32","3/16","49/256","13/32",
    4,6,"1/8","5/32",1,2,1.2,6,6,.07776,.4,.3,.3,.252,.216,-.15,[.6,.2,.2],.3,.001,1.5
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(9,"98/512")&&ok(15,"1")&&ok(27,"3/5","1/5","1/5")&&ok(29,"1/1000"));
  assert(!ok(5,"1/64")&&!ok(12,"10")&&!ok(18,"1.2")&&!ok(26,".15")&&!ok(27,".2",".6",".2"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 5.7 · verify PGF powers, compositional weights, stopping paths and inverse laws",()=>{
  for(const key of Object.keys(fsPgfCopiesLabs) as FSPgfCopiesModel[]){
    const lab=fsPgfCopiesLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=copiesTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      const p=c.map((b,k)=>b.value(k)),sum=(f:(k:number)=>number)=>p.reduce((v,w,k)=>v+w*f(k),0);
      assert(p.every(v=>v>=0));
      if(key==="fsPgfRepeatWait"){
        const n=3+j;
        let tail=0,chosen=0;
        for(let code=0;code<4096;code++){
          let left=n,m=0;
          while(left&&m<12){left-=(code>>m)&1;m++}
          if(left)tail++;
          else if(m===n+i)chosen++;
        }
        near(p[n+i],chosen/4096);near(1-sum(()=>1),tail/4096);
        assert.equal(c[n+i].second,false);
        assert(report.includes("Arrangements = "+(chosen/2**(12-n-i))+"."));
      }else{
        near(sum(()=>1),1);
        for(let l=-8;l<=8;l++){
          const t=l/8,a=i/10,b=(1-a)*(j?3/4:1/2);
          const expected=key==="fsPgfFirstTotals"?((2*t+t**3+t**4)/4)**i:
            key==="fsPgfRoutes"?((2+t+t*t)/4)**4:
            key==="fsPgfRepeatSpread"?(j ? .6+.4*t**i : (.6+.4*t)**i):(a+b*t+(1-a-b)*t*t)**3;
          near(sum(k=>t**k),expected);
        }
        if(key==="fsPgfFirstTotals"){
          near(p[i],1/2**i);near(p[i+1],0);near(p[i+2],i/2**(i+1));
        }else if(key==="fsPgfRoutes"){
          const weights=[...report.matchAll(/gives (\d+)\/256/g)];
          near(weights.reduce((a,m)=>a+Number(m[1]),0),256*p[i]);
        }else if(key==="fsPgfRepeatSpread"){
          near(sum(k=>k),.4*i);near(sum(k=>(k-.4*i)**2),.24*(j?i*i:i));
        }else{
          const a=Math.cbrt(p[0]),b=p[1]/(3*a*a);
          near(a,i/10);near(b,(1-a)*(j ? .75 : .5));near(p[6],(1-a-b)**3);
        }
      }
    }
  }
});
