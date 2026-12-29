import assert from "node:assert/strict";
import test from "node:test";
import {fsPgfStandardDeck as deck} from "../src/lib/public-fs-standard-distribution-pgfs-deck";
import {standardTrial,fsPgfStandardLabs,type FSPgfStandardModel} from "../src/lib/public-fs-standard-distribution-pgfs-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 5.2 · PGFs of standard distributions",()=>{
  checkAdvancedHour(deck,"fs","stats_pgf_standard",21,[
    "1/4","Multiply by the square of t",6,1,"2/5",[4,.25],"81/256","27/128","27/128","3/4",
    "Trials through the first success",.4,.144,"The PGF of T is t times the PGF of F","1/128",1.5,"0.2231","3/4","0.1494",-3,
    "1/16","B","Each total probability equals one","81/256","0.3679","Poisson with mean two","1/2","Failures before the first success",.096,.936
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(6,"4","1/4")&&ok(8,"54/256")&&ok(29,"12/125"));
  assert(!ok(6,"4","3/4")&&!ok(13,".24")&&!ok(17,"0.22313")&&!ok(30,".064"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}
function fact(n:number):number{return n<2?1:n*fact(n-1)}
test("9231 FS 5.2 · uniform endpoints, exact binomial weights, waiting conventions and Poisson tails",()=>{
  for(const key of Object.keys(fsPgfStandardLabs) as FSPgfStandardModel[]){
    const lab=fsPgfStandardLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=standardTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      if(key==="fsPgfContrast"){
        const t=i/4-1;
        near(m[0].x,t);
        for(const z of g.x){
          const p=(1+4*z+6*z*z+4*z**3+z**4)/16;
          near(c[0].value(z),j?Math.exp(2*z)/Math.exp(2):p);
        }
        near(m[0].y,c[0].value(t));
        for(const [z,b,p] of trial.table.rows){
          near(+b,(.5+.5*Number(z))**4,.00000051);
          near(+p,Math.exp(2*Number(z)-2),.00000051);
        }
      }else{
        let total=0;
        for(let k=0;k<c.length;k++){
          const h=c[k].value(k);
          total+=h;
          if(key==="fsPgfUniform")near(h,k>=2*j&&k<2*j+i?1/i:0);
          else if(key==="fsPgfBinomial"){
            const p=j?3/4:1/4;
            near(h,k>i?0:fact(i)*p**k*(1-p)**(i-k)/fact(k)/fact(i-k));
          }else if(key==="fsPgfGeometric"){
            near(h,k+j===0?0:i/10*((10-i)/10)**(k+j-1));
          }else{
            const rate=i*(1+j)/2;
            near(h,Math.exp(-rate)*rate**k/fact(k));
          }
        }
        if(key==="fsPgfGeometric"||key==="fsPgfPoisson"){
          const tail=Number(report.split(" = ").at(-1)!.slice(0,-1));
          near(total+tail,1,.00000051);
          assert.equal(c.length,key==="fsPgfGeometric"?8:12);
        }else near(total,1);
      }
    }
  }
});
