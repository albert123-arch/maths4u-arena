import assert from "node:assert/strict";
import test from "node:test";
import {amLogIntegralsDeck as deck} from "../src/lib/public-am-log-integrals-deck";
import {logFactorTrial,intervalTrial,logFitTrial,logGraphTrial,amLogIntegralsLabs} from "../src/lib/public-am-log-integrals-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(x:number,y:number,eps=1e-8)=>assert(Math.abs(x-y)<eps,x+" against "+y);

test("0606 14.11b · logarithm branches, signed inner factors and exact differences",()=>{
  checkAdditionalHour(deck,"int-logarithmic",21,[
    "~\\ln(-x)+C~",[-.5,.5],3,"−3|0|2",[-4,-1],.5,[3,2],-4,-3,2,"~\\tfrac12\\ln(6x-1)+C~",
    -2,"No. The inputs are on different branches.",-.5,2,4,[4,3],[-3,4],"~2+3\\ln3~",[5,-2],-3,[1,3],[6,5],
    [2,.5],3,"~x^3-2\\ln(2x-1)+C~|~x^3-2\\ln(4x-2)+C~",[-3,2],[1.75,.75],4,[-2,5]
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(2,"-1/2","1/2")&&ok(6,"3/6")&&ok(24,"2","1/2")&&ok(28,"7/4","3/4"));
  assert(!ok(6,"1/0")&&!ok(24,"2")&&!ok(9,"-3.00001"));
  for(const [n,...a] of [[2,.5,.5],[3,1],[5,-1,-4],[6,2],[7,9,2],[8,4],[9,3],[10,-2],[12,2],[14,.5],[15,-2],
    [16,-4],[17,3,4],[18,-3,2],[20,5,2],[21,3],[22,3,1],[23,5,6],[24,2,1],[25,4],[27,-3,-2],
    [28,.75,1.75],[29,2],[30,2,5]])assert(!ok(n,...a.map(String)));
});

test("All log controls preserve derivatives on both branches and reject invalid comparisons",()=>{
  for(let i=1;i<=amLogIntegralsLabs.amLogFactor.fields[1][2];i++){
    for(let k=-15;k<=15;k++){
      const d=logFactorTrial([k,i,2]);
      assert.equal(d.matched,k===d.n*Math.sign(d.a));
      if(d.matched)assert.equal(d.selected,d.coefficient);
      const [p,q=1]=d.selected.split("/").map(Number);
      close(d.product,p*d.a/q);
    }
  }
  for(let i=1;i<=amLogIntegralsLabs.amLogInterval.fields[1][2];i++){
    for(let k=-10;k<=10;k++)for(let t=-10;t<=10;t++){
      const d=intervalTrial([k,i,t,2]);
      const valid=d.pole<Math.min(d.end,d.from)||d.pole>Math.max(d.end,d.from);
      assert.equal(d.change!==null,valid);
      if(valid){
        const f=(x:number)=>d.n/d.a*Math.log(Math.abs(d.a*x+d.b));
        close(d.change!,f(d.end)-f(d.from));
        close(d.change!,-intervalTrial([t,i,k,2]).change!);
      }
    }
  }
  for(const model of ["amLogBranch","amLogMixIntegral"] as const){
    const [,a,b]=amLogIntegralsLabs[model].fields[1];
    for(let i=a;i<=b;i++)for(let k=-6;k<=6;k++){
      const d=logGraphTrial(model,[k,i,1,2]);
      assert.equal(d.fn(d.pole),null);assert.equal(d.slope(d.pole),null);
      if(d.x===d.pole)continue;
      const h=1e-5;
      close((d.fn(d.x+h)!-d.fn(d.x-h)!)/(2*h),d.m!,1e-6);
      const raised=logGraphTrial(model,[k,i,2,2]);
      close(raised.y!-d.y!,d.branch&&d.x<0?0:1);
      close(raised.m!,d.m!);
    }
  }
  for(let i=1;i<=amLogIntegralsLabs.amLogFit.fields[1][2];i++){
    const d=logFitTrial([0,i,2]);
    assert((d.a*d.x+d.b)*(d.a*d.end+d.b)>0);
    assert.equal(d.required,d.y);close(logFitTrial([d.required,i,2]).height,d.y);
  }
});

test("The denominator, branch, target and initial readings match all thirty tasks",()=>{
  const v=(n:number)=>deck.fullLesson[n-1].seed;
  const b=(n:number)=>logGraphTrial("amLogBranch",v(n));
  close(b(1).m!,-1);close(b(2).m!,-.5);close(b(3).x,1);close(b(4).y!,-3);close(b(5).y!,-4);
  assert.deepEqual([6,7,8,9,10,11,28].map(n=>logFactorTrial(v(n)).coefficient),["1/2","3","-4","-3","2","1/2","7/4"]);
  for(const [n,a] of [[12,-2],[15,2],[16,4],[29,4]])close(intervalTrial(v(n)).change!,a*Math.LN2);
  assert(intervalTrial(v(13)).cross&&intervalTrial(v(14)).meets);
  for(const [n,c,a,w] of [[17,4,3,2],[18,-3,4,2],[19,2,3,3],[20,5,-2,3],[21,1,-3,2],[30,-2,5,2]]){
    const d=logFitTrial(v(n));
    close(d.required,c);close(d.finish-d.k,a*Math.log(w));
  }
  const m=(n:number)=>logGraphTrial("amLogMixIntegral",v(n));
  close(m(22).m!,5);close(m(23).m!,8.5);close(m(24).m!,11/5);
  close(m(25).y!,1);close(m(26).m!,4.75);close(m(27).m!,-1);
});
