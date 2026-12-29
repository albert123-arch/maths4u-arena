import assert from "node:assert/strict";
import test from "node:test";
import {fsPiecewiseTransformDeck as deck} from "../src/lib/public-fs-piecewise-transformations-deck";
import {pieceTransformTrial,fsPiecewiseTransformLabs,type FSPiecewiseTransformModel} from "../src/lib/public-fs-piecewise-transformations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 1.9 · Transformations of piecewise distributions",()=>{
  checkAdvancedHour(deck,"fs","stats_crv_piecewise",21,[
    [1,3,7],"1/4","7/8","1/2 + (y − 3)/8","1/4,1/8",[2,3],"3/4","3/8","1/2",[6,10],
    "-3/2,3/2","1/2","1/(4√y)","3/4","1/4",1,"1/4","3/4","(1 + √y)/4","1/16",
    "3/16","5/16","1/2",1,"1/8","27/64","F(y) − F(−y)",[1,2],"7/8","3/4,1/4"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"3/12")&&ok(5,"2/8","3/24")&&ok(11,"-1.5","1.5")&&ok(21,"9/48")&&ok(30,"6/8","2/8"));
  assert(!ok(1,"0","1","3")&&!ok(2,"1/2")&&!ok(3,"3/8")&&!ok(5,"1/2","1/4")&&!ok(6,"3","2"));
  assert(!ok(7,"1/4")&&!ok(8,"1/4")&&!ok(9,"3/8")&&!ok(10,"10","6")&&!ok(11,"0","3/2")&&!ok(12,"1/4"));
  assert(!ok(14,"3/8")&&!ok(15,"1/8")&&!ok(16,"3")&&!ok(17,"1/8")&&!ok(18,"1")&&!ok(20,"1/8"));
  assert(!ok(21,"5/16")&&!ok(22,"3/16")&&!ok(23,"5/8")&&!ok(24,"1/2")&&!ok(25,"1/16")&&!ok(26,"9/16"));
  assert(!ok(28,"2","1")&&!ok(29,"3/4")&&!ok(30,"1/4","3/4"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 1.9 · moving joins, exchanged blocks, clipped branches and asymmetric contributions",()=>{
  for(const key of Object.keys(fsPiecewiseTransformLabs) as FSPiecewiseTransformModel[]){
    const lab=fsPiecewiseTransformLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=pieceTransformTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      const p=m.at(-1)!,A=s.reduce((v,b)=>v+area(b),0);
      if(key==="fsMapBreakpoint"){
        const t=i/2-.5;
        near(p.y,Math.min(1,Math.max(0,t))*.5+Math.max(0,Math.min(3,t)-1)*.25);
        near(p.x,j?2*t+1:t);
        for(let k=0;k<3;k++)near(c[k].value(c[k].hi),c[k+1].value(c[k+1].lo));
      }else if(key==="fsReflectGap"){
        const start=4-i/2;
        const P=(4-Math.max(2,start))*.375+Math.max(0,1-start)*.25;
        near(j?A:p.y,P);
        if(j)near(area(c[0])+area(c[2]),1);
        near(c[1].value(2.5),j?0:.75);
      }else if(key==="fsSymmetricPreimage"){
        near(A,i/8);
        near(p.x,i/4);
        assert(report.includes("Output cut = "+(j?p.x:p.x**2)+"."));
      }else if(key==="fsClippedSquare"){
        const r=i/4;
        near(j?p.y:A,(r+Math.min(1,r))/4);
        if(j){
          near(p.x,r*r);near(c[0].value(1),c[1].value(1));
          near(c[r<=1?0:1].value(p.x),p.y);
        }
        assert.equal(report.includes("Left edge fixed"),i>4);
      }else{
        near(A,(i/8)**(j?3:1));near(area(c[0]),1);
        near(area(s[1])-area(s[0]),j?0:(i/8)**2/2);
      }
    }
  }
});
