import assert from "node:assert/strict";
import test from "node:test";
import {fsPgfExtractDeck as deck} from "../src/lib/public-fs-probabilities-from-pgfs-deck";
import {extractTrial,fsPgfExtractLabs,type FSPgfExtractModel} from "../src/lib/public-fs-probabilities-from-pgfs-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 5.3 · Recovering probabilities from PGFs",()=>{
  checkAdvancedHour(deck,"fs","stats_pgf_coefficients",21,[
    2,"32/243","40/243","64/81",7,"4/9",4,"16/243","8/9","1/9",
    1,"1/3","4/3","0.4962","16/9",[2,-2],"1/3","19/108","11/18","The combined coefficients and their sum",
    0,"3/8","5/16","5/32",0,"5/16","5/64","Positive even integers","1/8","1/8"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"192/243")&&ok(16,"2","-2")&&ok(30,".125"));
  assert(!ok(3,"80/243")&&!ok(14,"0.49623")&&!ok(16,"-2","2")&&!ok(21,"5/16"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 5.3 · check every coefficient by multiplying back, including support gaps and cumulative caps",()=>{
  for(const key of Object.keys(fsPgfExtractLabs) as FSPgfExtractModel[]){
    const lab=fsPgfExtractLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=extractTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      const gap=key==="fsPgfOddPick";
      let sum=0,selected=0;
      assert.equal(c.length,9);
      const p=(k:number)=>k<0?0:c[k].value(k);
      for(let k=0;k<9;k++){
        sum+=p(k);
        if(k<=i&&(gap||j||i===k))selected+=p(k);
        assert.equal(c[k].second,!(k===i||(!gap&&j===1&&k<i)));
        assert(p(k)>=0);
        if(key==="fsPgfShiftPick")near(243*p(k),[0,0,32,80,80,40,10,1,0][k]);
        else if(key==="fsPgfSquaredPick")near(9*p(k)-6*p(k-1)+p(k-2),k===0?4:0);
        else if(key==="fsPgfSplitPick")near(6*p(k)-5*p(k-1)+p(k-2),k===0?2:0);
        else if(gap){
          if(j)near(2*p(k)-p(k-2),k===2?1:0);
          else near(8*p(k)-4*p(k-2),k===1?3:k===3?1:0);
        }else{
          let fac=1;
          for(let l=1;l<=k;l++)fac*=l;
          near(p(k)*3*Math.exp(2),2**k*(1+k)/fac);
        }
      }
      const nums=report.slice(report.indexOf("Coefficient")).split(" = ").slice(1).map(part=>parseFloat(part));
      near(nums[0],p(i),.00000051);near(nums[1],selected,.00000051);near(nums[2],1-sum,.00000051);
    }
  }
});
