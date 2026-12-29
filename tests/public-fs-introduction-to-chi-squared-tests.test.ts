import assert from "node:assert/strict";
import test from "node:test";
import {fsChiIntroductionDeck as deck} from "../src/lib/public-fs-introduction-to-chi-squared-tests-deck";
import {chiIntroductionTrial,fsChiIntroductionLabs,type FSChiIntroductionModel} from "../src/lib/public-fs-introduction-to-chi-squared-tests-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 3.1 · Introduction to chi-squared tests",()=>{
  checkAdvancedHour(deck,"fs","stats_chi2_introduction",21,[
    "The lane probabilities are 0.25, 0.50 and 0.25",40,70,"80/3",3,"18/5","6/5",2,3,[14,26],
    24,"4.1","The signed sum is always zero when the totals agree","10.4","6.5",2,"0.99",
    "Discrepancies of either sign increase the squared statistic","Only the analysis with two degrees of freedom",
    "0.01 < p < 0.05","At least one assignment probability differs from one third",30,"20/3",
    "Reject the equal allocation model at 5% only","9.6","A duplicate supplies no new independent observation",
    "There is insufficient evidence against the proposed model at 5%",30,"8.067",
    "There is evidence against equal booking probabilities at 5%"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"160/6")&&ok(6,"3.6")&&ok(7,"1.2")&&ok(10,"26","14")&&ok(17,"99/100")&&ok(23,"200/30"));
  assert(!ok(2,"20")&&!ok(3,"17.5")&&!ok(4,"27")&&!ok(5,"4")&&!ok(6,"2.25")&&!ok(7,"-1.2"));
  assert(!ok(8,"1/2")&&!ok(9,"0")&&!ok(10,"14","14")&&!ok(11,"20")&&!ok(12,"82"));
  assert(!ok(14,"20.8")&&!ok(15,"86.5")&&!ok(16,"3")&&!ok(17,"0.995")&&!ok(22,"3"));
  assert(!ok(23,"10/3")&&!ok(25,"4.8")&&!ok(28,"19")&&!ok(29,"8.066"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}
import {chiCut,goodness} from "../src/lib/public-fs-chi";

test("Check frequency validity, additivity of contributions and ordered cuts",()=>{
  assert.throws(()=>goodness([0,8],[0,8]));
  assert.throws(()=>goodness([12,20],[10,21]));
  assert.throws(()=>goodness([4.5,5.5],[5,5]));
  assert.throws(()=>chiCut(0));
  const q=goodness([3,17,10],[5,15,10]);
  assert.equal(q.df,2);assert.equal(q.small,false);near(q.stat,16/15);
  assert(goodness([3,17,10],[4.99,15.01,10],1).small);
  for(let d=1;d<=10;d++)assert(chiCut(d,10)<chiCut(d,5)&&chiCut(d,5)<chiCut(d,1));
});

test("9231 FS 3.1 · verify bar pairs, table contributions, final totals and reference tails",()=>{
  for(const key of Object.keys(fsChiIntroductionLabs) as FSChiIntroductionModel[]){
    const lab=fsChiIntroductionLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=chiIntroductionTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      if(trial.table){
        const rows=trial.table.rows,n=rows.length;
        assert.equal(c.length,2*n);assert.equal(s.length,c.length);
        assert.equal(new Set(rows.map(r=>r[0])).size,n);
        let N=0,E=0,stat=0;
        for(let k=0;k<n;k++){
          const o=c[2*k].value(k+1),e=c[2*k+1].value(k+1);
          assert(Number.isInteger(o)&&o>=0&&e>0);
          near(Number(rows[k][1]),o);
          near(Number(rows[k][2]),e,.000501);
          near(Number(rows[k][3]),(o-e)**2/e,.0000501);
          near(area(s[2*k]),.35*o);near(area(s[2*k+1]),.35*e);
          assert.equal(c[2*k+1].second,true);
          N+=o;E+=e;stat+=o**2/e;
        }
        near(N,E,1e-7);
        if(report.includes("χ² = "))near(Number(report.match(/χ² = (\d+(?:\.\d+)?)/)?.[1]),stat-N,.000051);
      }
      if(key==="fsChiReference"){
        assert.equal(trial.table,undefined);
        near(area({...s[0],hi:100},1200),.05,.00002);
        near(area({...c[0],hi:100},1800),1,1e-7);
        assert.equal(report.endsWith("Reject H₀."),m.at(-1)!.x>=s[0].lo);
      }else{
        assert(trial.table);
        if(key==="fsProbabilityCounts")near(c[3].value(2),10*(i+2)/(j?3:2));
        if(key==="fsScaledDeparture")near(Number(report.split(" = ")[1].split(". ")[0]),i*i/(j?20:10),.000051);
        if(key==="fsSumContributions")assert.equal(report.endsWith("Reject H₀."),(i*i+16)*(1+j)/10>7.815);
        if(key==="fsAllocationVerdict")assert.equal(report.endsWith("Reject H₀."),Math.exp(-((i+5)**2)/30)<(j?.01:.05));
      }
    }
  }
});
