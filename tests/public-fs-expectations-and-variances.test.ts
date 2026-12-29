import assert from "node:assert/strict";
import test from "node:test";
import {fsMomentsDeck as deck} from "../src/lib/public-fs-expectations-and-variances-deck";
import {momentTrial,fsMomentsLabs,type FSMomentsModel} from "../src/lib/public-fs-expectations-and-variances-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {graphScale,type Band} from "../src/lib/public-fs-graph";

test("9231 FS 1.5 · Expectations and variances of functions",()=>{
  checkAdvancedHour(deck,"fs","stats_crv_moments",21,[
    "2/3","1/2","1/12","1/18","2/7","1/2","1/12","2/3","1/12",4,
    "4x⁴",-1,"4/3","1/12","6,1/3","3/8,3/8","5/6","13/48","19/3","0.520",
    "14/9","5/2","13/162","The mean of the roots is 14/9","1/2","2/3","2 ln(2)/3 − 4/9",11,"3/7","48/7"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"4/6")&&ok(4,"2/36")&&ok(15,"6","3/9")&&ok(16,"6/16","9/24")&&ok(23,"26/324")&&ok(30,"96/14"));
  assert(!ok(1,"1/2")&&!ok(2,"4/9")&&!ok(3,"1/3")&&!ok(4,"1/2")&&!ok(5,"1/6"));
  assert(!ok(6,"1/12")&&!ok(7,"1/2")&&!ok(8,"1/2")&&!ok(9,"1/36")&&!ok(10,"13"));
  assert(!ok(12,"1")&&!ok(13,"-4/3")&&!ok(14,"1/3")&&!ok(15,"1/3","6")&&!ok(16,"3/4","1/4"));
  assert(!ok(17,"9/16")&&!ok(18,"5/6")&&!ok(19,"4")&&!ok(20,"0.52")&&!ok(21,"5/2")&&!ok(22,"196/81"));
  assert(!ok(23,"-13/162")&&!ok(25,"0")&&!ok(26,"3/2")&&!ok(28,"6")&&!ok(29,"3/5")&&!ok(30,"12/175"));
});

function near(q:number,ans:number,err=1e-9){assert(Math.abs(q-ans)<err,q+" vs "+ans)}
function area({lo:a,hi:b,value,base}:Band,n=16){
  const g=(x:number)=>value(x)-(base?.(x)??0);
  let sum=g(a)+g(b);
  for(let i=1;i<2*n;i++)sum+=(i%2?4:2)*g(a+i*(b-a)/(2*n));
  return sum*(b-a)/(6*n);
}

test("9231 FS 1.5 · weighted moments, centres and variances independently integrated across all controls",()=>{
  for(const key of Object.keys(fsMomentsLabs) as FSMomentsModel[]){
    const lab=fsMomentsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i=lo;i<=hi;i+=step)for(let j=low;j<=high;j+=by){
      const trial=momentTrial(key,[i,j,2]),{chart:g,report}=trial;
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
      const val=(n:number)=>Number(report.split(" = ")[n].split(". ")[0].replace(/\.$/,""));
      const A=s.reduce((v,b)=>v+area(b,256),0);
      if(key==="fsMeanArea"){
        near(A,2*(i/8)**(3+j)/(3+j));
        near(A,val(1),.000051);near(area(c[0]),val(2),.000051);
      }else if(key==="fsLossMinimum"){
        near(A,(i/12-(j?2/3:.5))**2+(j?1/18:1/12));
        near(A,val(2),.000051);
        assert.equal(report.includes("At minimum"),i===(j?8:6));
      }else if(key==="fsNonlinearSpread"){
        const a=(i-4)/2;
        near(A,j?a*a/3:a/2);
        near(A,val(1+j),.000051);
        near(a*a/12,val(3),.000051);
      }else if(key==="fsBranchMean"){
        near(area(c[0])+area(c[1]),j?5/6:3/4);
        near(area(s[0]),val(1),.000051);
        near(area(s[1]),val(2),.000051);
        near(A,val(3),.000051);
      }else{
        near(A,val(1),.000051);
        near(area(c[0],256),j?2.5:14/9);
        near(val(2),j?2.5:14/9,.000051);
      }
    }
  }
});
