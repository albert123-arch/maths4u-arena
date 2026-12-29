import assert from "node:assert/strict";
import test from "node:test";
import {fsNonparamCompareDeck as deck} from "../src/lib/public-fs-comparing-statistical-tests-deck";
import {comparisonTrial,fsNonparamCompareLabs,type FSNonparamCompareModel} from "../src/lib/public-fs-comparing-statistical-tests-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 4.9 · Comparing and evaluating statistical tests",()=>{
  checkAdvancedHour(deck,"fs","stats_nonparam_comparison",21,[
    17,6,4,"One-sample sign test","The sign test targets a median",[7,6],"9/256","7/128",
    "The signed-rank test also uses ordered magnitudes","Only the signed-rank test","The within-learner differences",
    "13/6","377/30","13/6","Wilcoxon rank-sum test",5,1,4,4,"Allow a suitable recovery interval between treatments",
    50,55,5,"Four randomly sampled blocks from each district","One-sample t-test",
    "An association between travel method and journey time","Selective reporting can increase the false-positive risk",
    "Paired sign test",9,"Randomly assign four drivers to each order"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(7,"18/512")&&ok(8,"14/256")&&ok(13,"754/60")&&ok(14,"26/12"));
  assert(!ok(3,"6")&&!ok(6,"6","7")&&!ok(7,"8/256")&&!ok(8,"9/256")&&!ok(14,"0")&&!ok(23,"0"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 4.9 · diagnose skew, sensitivity to distance, broken pairing, order and sampling bias",()=>{
  for(const key of Object.keys(fsNonparamCompareLabs) as FSNonparamCompareModel[]){
    const lab=fsNonparamCompareLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=comparisonTrial(key,[i,j,2]),{chart:g,report}=trial;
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
        assert(trial.table.rows.length===c.length&&s.length===c.length);
        for(let k=0;k<c.length;k++){
          const h=c[k].value(k+1);
          near(area(s[k]),.56*h);near(c[k].lo,k+.72);near(c[k].hi,k+1.28);
        }
        assert.equal(m.length,0);
      }
      assert(trial.table);
      const {rows}=trial.table;
      const values=rows.map((_,k)=>c[k].value(k+1));
      if(key==="fsTailReading"){
        assert.equal(values[8],29+9*i);
        assert.equal(rows.filter(r=>r[2]==="+").length,j?4:6);
        assert(report.includes("Median = 17."));
      }else if(key==="fsTwoProcedures"){
        const counts=[1,2,3,5,7,10,14,19,25];
        assert.equal(report,"Sign p = "+(1+j)*(i?9:1)+" / 256. Signed-rank p = "+(1+j)*counts[i]+" / 256.");
        rows.forEach((row,k)=>near(+row[1],2*values[k]));
      }else if(key==="fsPairPrecision"){
        rows.forEach(([id,a,bid,b,d],k)=>{
          assert.equal(+bid,(k+j)%6+1);assert.equal(+id,k+1);
          near(+b-(+a),+d);near(+d,values[k]);
        });
        assert.equal(values.reduce((x,y)=>x+y),13);
        const variance=(values.reduce((x,y)=>x+y*y,0)-169/6)/5;
        near(Number(report.split("Sample variance = ")[1].slice(0,-1)),variance,.000051);
        if(j)assert(variance>100);else near(variance,377/30);
      }else if(key==="fsOrderConfound"){
        near(values.reduce((a,b)=>a+b)/8,3+(2+4*j)*(2*i-8)/8);
        assert.equal(rows.filter(row=>row[2]==="B").length,i);
      }else{
        const size=rows.reduce((x,y)=>x+Number(y[2]),0);
        near(size,j?400:40);near(values.reduce((x,y)=>x+y)/8,40+2.5*i);
        assert(report.includes("Bias = "+(2.5*i-10)+"."));
      }
    }
  }
});
