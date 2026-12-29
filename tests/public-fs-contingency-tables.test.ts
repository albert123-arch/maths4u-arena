import assert from "node:assert/strict";
import test from "node:test";
import {fsChiIndependenceDeck as deck} from "../src/lib/public-fs-contingency-tables-deck";
import {independenceTrial,fsChiIndependenceLabs,type FSChiIndependenceModel} from "../src/lib/public-fs-contingency-tables-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 3.7 · Contingency tables and independence",()=>{
  checkAdvancedHour(deck,"fs","stats_chi2_contingency",21,[
    "Time group and drink choice are independent",[24,16],"21/50",12,
    "Repeated responses from one visitor may be dependent",18,[18,27,45],45,2,"5/2",24,1,5,
    "There is evidence of association between gate and travel mode","6.4",2,[20,5],[15,10],"25/4",
    "Both the statistic and reference row stay the same",20,4,"9.8","Significant at 5% but not at 1%",7,
    "More Art and fewer Lab choices than expected under independence",
    "Several cells may contain responses from the same person",[30,45,75],"25/3",
    "There is evidence of association between stall and colour"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"24","16")&&ok(3,"0.42")&&ok(19,"6.25")&&ok(29,"50/6"));
  assert(!ok(2,"16","24")&&!ok(3,"0.7")&&!ok(7,"45","27","18")&&!ok(12,"3")&&!ok(19,"6.3")&&!ok(25,"6"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}
import {independence,transpose} from "../src/lib/public-fs-contingency";

test("independence needs positive margins and checks the full rectangular table",()=>{
  const labels=["A","B"];
  for(const o of [[[0,0],[1,1]],[[2,0],[3,0]],[[2,3],[2]],[[1,2],[4,-1]],[[2,1],[2,.5]]]){
    assert.throws(()=>independence(o,labels,labels));
  }
  const o=[[14,7,8],[20,21,10]],names=["X","Y","Z"];
  const a=independence(o,labels,names),b=independence(transpose(o),names,labels);
  near(a.stat,b.stat);assert.equal(a.df,b.df);assert.deepEqual(a.e,transpose(b.e));
  assert.deepEqual(a.rows,[29,51]);assert.equal(a.n,80);near(a.e[0][2],29*18/80);
});
test("9231 FS 3.7 · preserve the margins while changing the internal association and the comparison level",()=>{
  for(const key of Object.keys(fsChiIndependenceLabs) as FSChiIndependenceModel[]){
    const lab=fsChiIndependenceLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=independenceTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      if(trial.table?.caption.startsWith("Observed /")){
        const table=trial.table,r=table.rows.length-1,w=table.head.length-2;
        const o=table.rows.slice(0,r).map(row=>row.slice(1,-1).map(v=>Number(v.split(" / ")[0])));
        const rows=o.map(row=>row.reduce((a,b)=>a+b)),cols=o[0].map((_,k)=>o.reduce((a,b)=>a+b[k],0)),N=rows.reduce((a,b)=>a+b);
        assert.equal(m.length,0);assert.equal(c.length,2*r*w);assert.equal(s.length,c.length);
        assert.deepEqual(table.rows.at(-1)!.slice(1).map(Number),[...cols,N]);
        let delta=-N,small=0;
        for(let u=0;u<r;u++){
          assert.equal(Number(table.rows[u].at(-1)),rows[u]);
          for(let v=0;v<w;v++){
            const k=u*w+v,E=rows[u]*cols[v]/N,x=o[u][v];
            if(E<5)small++;
            near(c[2*k].value(k+1),x);near(c[2*k+1].value(k+1),E);
            near(area(s[2*k]),.35*x);near(area(s[2*k+1]),.35*E);
            near(Number(table.rows[u][v+1].split(" / ")[1]),E,.000501);
            delta+=N*x*x/(rows[u]*cols[v]);
          }
        }
        if(small){
          assert(report.includes("Expected cells below 5 = "+small));
          assert(!report.includes("χ² = "));
        }else{
          assert(report.includes("df = "+(r-1)*(w-1)+"."));
          near(Number(report.match(/χ² = (\d+(?:\.\d+)?)/)?.[1]),delta,.000051);
        }
      }
      assert(trial.table);
      if(key==="fsMarginGrid"){
        near(c[0].value(1),42+(j?-i:i));near(c[1].value(1),42);
        assert.equal(report.includes("Reject H₀"),i>=5);
      }
      if(key==="fsRowProducts"){
        near(c[2].value(2),18+(j?i:-i));near(c[3].value(2),18);
        assert.equal(report.includes("Reject H₀"),i>=(j?7:6));
      }
      if(key==="fsTwoByTwo")assert.equal(report.includes("Reject H₀"),(i+1)**2*(1+j)/5>3.841);
      if(key==="fsRotateTable"){
        assert.equal(trial.table.rows.length,3+j);
        assert.equal(report,independenceTrial(key,[i,1-j,2]).report);
      }
      if(key==="fsChoiceTest")assert.equal(report.includes("Reject H₀"),(i+1)**2/5>(j?13.277:9.488));
    }
  }
});
