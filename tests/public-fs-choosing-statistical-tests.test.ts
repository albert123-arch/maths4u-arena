import assert from "node:assert/strict";
import test from "node:test";
import {fsChooseTestDeck as deck} from "../src/lib/public-fs-choosing-statistical-tests-deck";
import {chooseTestTrial,fsChooseTestLabs,type FSChooseTestModel} from "../src/lib/public-fs-choosing-statistical-tests-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 2.11 · Choosing and evaluating statistical tests",()=>{
  checkAdvancedHour(deck,"fs","stats_inference_choose_test",21,[
    "One-sample z-test","Student t on row 5",2,"Do not reject using the t reference",
    "The test addresses a different population parameter","Paired t-test on five signed differences","5/2","2.828",
    "Use the paired result and report evidence of a change","A real matching link determined by the study design",
    16,"The common variance model is unsuitable","2/5","14/15","Only that the formulas give the same number for these sizes",
    "1.04","25/26","The distribution of the small group’s mean remains a concern",
    "Responses within households may be dependent","Independent normal samples with known population variances",
    10,"1.960","Insufficient evidence of a change at 5%","Population mean A minus population mean B exceeds 4",
    "Evidence at 5% but insufficient evidence at 1%","The data provide insufficient evidence of a difference",
    "The estimated gain is positive but far below the practical target","Lower-tailed paired t-test","-9/4",
    "Evidence of a reduction in population mean time"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(7,"2.5")&&ok(13,"0.4")&&ok(14,"28/30")&&ok(16,"26/25")&&ok(29,"-2.25"));
  assert(!ok(3,"1/3")&&!ok(7,"2")&&!ok(8,"0.451")&&!ok(11,"17")&&!ok(13,"0.6325"));
  assert(!ok(14,"2/5")&&!ok(16,"1")&&!ok(17,"1/26")&&!ok(21,"5")&&!ok(22,"1.645")&&!ok(29,"2.25"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 2.11 · verify the size of the full rule and recompute standard errors from matched data",()=>{
  for(const key of Object.keys(fsChooseTestLabs) as FSChooseTestModel[]){
    const lab=fsChooseTestLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=chooseTestTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      if(key==="fsPairedEvidence"){
        const a=m.map(q=>q.x),b=m.map(q=>q.y),d=m.map(q=>q.y-q.x);
        const V=(x:number[])=>x.reduce((s,y)=>s+y*y,0)/4-x.reduce((s,y)=>s+y,0)**2/20;
        const se=Math.sqrt((j?V(a)+V(b):V(d))/5);
        near(Number(report.split("SE = ")[1].split(". ")[0]),se,.000051);
        near(Number(report.split("Statistic = ")[1].slice(0,-1)),(i-4)/2/se,.000051);
        assert.equal(report.startsWith("Invalid"),!!j);
      }else if(key==="fsPoolingAudit"){
        const n=40+i*10,b=160-n,w=j?4:36;
        near(m[0].y**2,((n-1)*4+(b-1)*w)*160/(158*n*b));
        near(m[1].y**2,4/n+w/b);
        assert.equal(Math.abs(m[0].y-m[1].y)<1e-8,j===1||i===4);
      }else if(key==="fsUnequalSamples"){
        const n=m[0].x,N=j?900:100;
        near(m[0].y,4/n+4/N);
        near(area(s[0],128),4*Math.log(n/4),1e-7);
        near(Number(report.split("Share from B = ")[1].slice(0,-2)),100*N/(N+n),.0051);
      }else{
        const level=key==="fsTailAudit"&&j?.1:.05;
        const z=m.at(-1)!.x;
        const centre=area({...c[0],lo:0,hi:Math.abs(s[0].hi)},128);
        near(.5-centre,level/s.length,2e-7);
        const p=(.5-area({...c[0],lo:0,hi:Math.abs(z)},128))*s.length;
        assert.equal(report.endsWith("Reject H₀."),p<=level);
        assert.equal(report.includes("Invalid rule"),key==="fsTailAudit"&&!!j);
      }
    }
  }
});
