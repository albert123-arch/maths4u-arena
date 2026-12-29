import assert from "node:assert/strict";
import test from "node:test";
import {fsPgfIntroDeck as deck} from "../src/lib/public-fs-probability-generating-functions-deck";
import {pgfIntroTrial,fsPgfIntroLabs,type FSPgfIntroModel} from "../src/lib/public-fs-probability-generating-functions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 5.1 · Introduction to probability generating functions",()=>{
  checkAdvancedHour(deck,"fs","stats_pgf_construct",21,[
    0,"3/8","1/4","3/4",4,1,"1/10","1/2","6/13",0,-.1,"The coefficient of the cubic term is negative",.15,[0,.3],2,
    "27/64","3/4",0,"13/64","Both distributions have total probability one","1/4","5/8",0,"3/4",0,0,"7/8",.3,.5,"19/40"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(7,"4/40")&&ok(11,"-1/10")&&ok(14,"0","3/10")&&ok(30,"0.475"));
  assert(!ok(1,"3")&&!ok(14,".3","0")&&!ok(16,"1/8")&&!ok(22,"3/8"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 5.1 · test the PGF at every slider position and check gaps, rescaling, validity and parity",()=>{
  for(const key of Object.keys(fsPgfIntroLabs) as FSPgfIntroModel[]){
    const lab=fsPgfIntroLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=pgfIntroTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      if(key==="fsPgfArgument"){
        const G=(z:number)=>(z+3*z*z+2*z**4+(j?2*z**3:2))/8;
        const t=i/4-1;
        for(let h=-8;h<=8;h++)near(c[0].value(h/8),G(h/8));
        near(m[0].x,t);near(m[0].y,G(t));
        near(trial.table.rows.reduce((sum,z)=>sum+Number(z[2]),0),G(t),.000003);
        near(Number(report.split(" = ")[1].split(". G(1)")[0]),G(t),.00000051);
      }else{
        const w=key==="fsPgfPowers"?[2,1,3,0,2,0,0]:key==="fsPgfScale"?[1,i,2,0,j?6:3]:key==="fsPgfCandidate"?[20,10*i,j?25:50,(j?55:30)-10*i]:[0,j?0:8-i,i,j?8-i:0];
        const total=w.reduce((a,b)=>a+b,0);
        w.forEach((v,k)=>near(c[k].value(k),v/total));
        if(key==="fsPgfPowers"){
          const selected=w.filter((_,k)=>j?k<=i:k===i).reduce((a,b)=>a+b,0);
          assert(report.endsWith("probability = "+selected/8+"."));
        }else if(key==="fsPgfScale")assert(report.includes("k = 1 / "+total+"."));
        else if(key==="fsPgfCandidate")assert.equal(report.includes("Invalid"),w[3]<0);
        else assert(report.endsWith("G(-1) = "+(i/4-1)+"."));
      }
    }
  }
});
