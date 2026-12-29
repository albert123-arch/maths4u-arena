import assert from "node:assert/strict";
import test from "node:test";
import {fsCumulativeDeck as deck} from "../src/lib/public-fs-cumulative-distribution-deck";
import {cdfTrial,fsCumulativeLabs,type FSCumulativeModel} from "../src/lib/public-fs-cumulative-distribution-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 1.3 · Cumulative distribution functions",()=>{
  checkAdvancedHour(deck,"fs","stats_crv_cdf",21,[
    "1/4","0, x²/4, 1","1/2","7/16","3/8","1/2","1/2 + (x − 1)/4","13/16","1/2",-1,
    "3/4","27/16","The derivative at 2 does not exist","7/8,3/4","13/16",0,"3/8","1/2","1/2","There is no probability between 2 and 5",
    "1/2","1/4","Accumulated probability would decrease","1/2","1/4,-1/2","1/2,1/4","-1/3","1/4","3/8","7/15"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"2/8")&&ok(5,"6/16")&&ok(12,"54/32")&&ok(14,"14/16","6/8")&&ok(25,"2/8","-3/6")&&ok(30,"14/30"));
  assert(!ok(1,"1/2")&&!ok(3,"9/16")&&!ok(4,"1")&&!ok(5,"1/2")&&!ok(6,"0")&&!ok(8,"9/16")&&!ok(9,"5/8")&&!ok(10,"1"));
  assert(!ok(11,"1/8")&&!ok(12,"-27/16")&&!ok(14,"3/4","7/8")&&!ok(15,"13/32")&&!ok(16,"1/4")&&!ok(17,"3/4"));
  assert(!ok(18,"5/8")&&!ok(19,"1/8")&&!ok(21,"1")&&!ok(22,"3/4")&&!ok(24,"-1/2")&&!ok(25,"-1/2","1/4"));
  assert(!ok(26,"1/4","1/2")&&!ok(27,"1/3")&&!ok(28,"3/4")&&!ok(29,"1/4")&&!ok(30,"7/16"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 1.3 · densities, cumulative values, changing slopes, one-sided limits and plateaux",()=>{
  for(const key of Object.keys(fsCumulativeLabs) as FSCumulativeModel[]){
    const lab=fsCumulativeLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=cdfTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      const p=m.at(-1)!;
      if(key==="fsAreaOrdinate"){
        const t=Math.max(0,Math.min(2,i/2-1)),F=t*t/4;
        near(p.x,i/2-1);
        if(j)near(p.y,F);
        else near(area(s[0]),F);
        assert(report.includes("Cumulative height = "+F+"."));
      }else if(key==="fsCarryJoin"){
        const a=j?.25:.5,b=(1-a)/2;
        near(c[0].value(1),c[1].value(1));near(c[1].value(3),1);
        near(p.y,Math.min(1,p.x)*a+Math.max(0,Math.min(p.x-1,2))*b);
      }else if(key==="fsCdfTangent"){
        const t=i/8;
        near(c[1].value(t),c[0].value(t));
        const {lo:l,hi:h,value:v}=c[1],rate=(v(h)-v(l))/(h-l);
        near(rate,3*(j?1-t:t)**2);
        near(rate,(c[0].value(t+.00001)-c[0].value(t-.00001))/.00002,1e-7);
      }else if(key==="fsCdfGap"){
        const a=j?.75:.25;
        near(c[0].value(1),a);near(c[1].value(1.5),a);near(c[2].value(2),a);near(c[2].value(4),1);
        near(p.y,Math.min(1,p.x)*a+Math.max(0,p.x-2)*(1-a)/2);
      }else{
        near(c[0].value(0),0);near(c[1].value(2),1);
        near(c[1].value(1)-c[0].value(1),i/8-.5);
        assert.equal(m.length,i===4?1:2);
        assert(report.includes(i===4?"Continuous CDF":i<4?"Downward step":"Point mass"));
      }
    }
  }
});
