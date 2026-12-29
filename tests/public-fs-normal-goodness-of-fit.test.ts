import assert from "node:assert/strict";
import test from "node:test";
import {fsChiNormalDeck as deck} from "../src/lib/public-fs-normal-goodness-of-fit-deck";
import {normalFitTrial,fsChiNormalLabs,type FSChiNormalModel} from "../src/lib/public-fs-normal-goodness-of-fit-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 3.6 · Testing normal distribution models",()=>{
  checkAdvancedHour(deck,"fs","stats_chi2_normal",21,[
    [-1,0],[97.5,99.5],[-1.25,-0.25],"59.129",[19.95,20.45],
    1,32,"4.55",220,"Combine this class with its neighbour in both rows",[-1,0,1],"34.1345","6.9488",
    "Do not reject the specified law on row 3","Reject the normal model with this specified spread",
    50,16,"-1.5",[2,3],"The actual values inside those classes are unknown",
    [-2,2],"5.46","19.0386",3,"It changes the model by conditioning on a restricted range",3,
    "Divide by 3 and recalculate the expected frequencies",[27,33,33,27],"9.7532","Reject this specified normal law at 5%"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"195/2","199/2")&&ok(3,"-5/4","-1/4")&&ok(18,"-3/2")&&ok(28,"27","33","33","27"));
  assert(!ok(2,"98","100")&&!ok(3,"-0.25","-1.25")&&!ok(4,"59.13")&&!ok(9,"219")&&!ok(17,"4")&&!ok(19,"3","2"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}
import {boundedPhi} from "../src/lib/public-fs-normal-goodness-of-fit-tools";

test("finite standard normal cuts agree with independent quadrature",()=>{
  for(let i=-16;i<=16;i++){
    const z=i/4;
    const a=area({lo:0,hi:z,value:x=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI)},512);
    near(boundedPhi(z),.5+a,2e-12);near(boundedPhi(z)+boundedPhi(-z),1);
  }
  assert.throws(()=>boundedPhi(Infinity));assert.throws(()=>boundedPhi(-5));
});
test("9231 FS 3.6 · distinguish true limits, model probabilities and fitted reference rows",()=>{
  for(const key of Object.keys(fsChiNormalLabs) as FSChiNormalModel[]){
    const lab=fsChiNormalLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=normalFitTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      if(key==="fsTrueBoundaries"){
        const a=(i-6-j*.5)/2;
        near(m[0].x,a);near(m[1].x,a+1);
        near(200*area(s[0],64),Number(report.split("count = ")[1].slice(0,-1)),.000501);
      }
      if(key==="fsNormalOpen"){
        near(m[0].x,(1-2*j)*(.5+i/4));
        const visible=area(s[0],256);
        near(200*(visible+.0000316712418331),Number(report.split("count = ")[1].slice(0,-1)),.000501);
      }
      if(trial.table){
        const a=trial.table.rows,e=a.map((_,k)=>c[2*k+1].value(k+1));
        e.forEach((v,k)=>near(v,e[e.length-1-k]));
        if(key==="fsKnownNormal"){near(e[0],15.8655253931457);assert(report.includes("df = "+(3-j)))}
        if(key==="fsFitBoth"){near(e[0],101*.0668072012688581);assert(report.includes("df = "+(2+j)))}
        if(key==="fsSymmetricEnds"){
          near(e[0],120*(j?.158655253931457:.0227501319481792));
          assert.equal(report.includes("Combine before"),!j);
        }
      }
    }
  }
});
