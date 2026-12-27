import assert from "node:assert/strict";
import test from "node:test";
import {amDefiniteIntegralsDeck as deck} from "../src/lib/public-am-definite-integrals-deck";
import {amDefiniteIntegralsLabs,boundsTrial,directedTrial,exactBounds,rectangleEstimate,splitLimits} from "../src/lib/public-am-definite-integrals-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(x:number,y:number,eps=1e-8)=>assert(Math.abs(x-y)<eps,x+" against "+y);
const read=(s:string)=>{
  const [n,d=1]=s.split("/").map(Number);
  return n/d;
};

test("0606 14.13a · rectangle bounds, signed evaluation and valid intervals",()=>{
  checkAdditionalHour(deck,"int-definite",21,[
    [8,40],[18,34],"Right ends, 14",[8,4],13,26,-3,[-2,6],
    "Both functions have the required derivative.|Both give an integral of −2.","35/3",
    "Zero because equal opposite contributions cancel.",-12,[-6,6],0,10,[3,5],8,[3,1],[-6,2],"~J(1)=12~|~J(3)=12~",
    4,"The denominator vanishes inside the interval.",-2,1,2,[1,.25],6,[20,20],15,"26/3,3"
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(10,"70/6")&&ok(26,"1","2/8")&&ok(30,"52/6","3"));
  assert(!ok(10,"11.667")&&!ok(30,"26/3")&&!ok(14,"0/0"));
  for(const [n,...a] of [[1,4,20],[2,14,30],[4,4,8],[5,12],[6,27],[7,3],[8,-2,2],[10,19/3],
    [12,12],[13,6,-6],[14,5],[15,-10],[16,5,3],[17,10],[18,3,-1],[19,6,-2],[21,2],[23,2],[24,3],
    [25,-2],[26,1,.125],[27,8],[28,16,20],[29,5],[30,28/3,3]])assert(!ok(n,...a.map(String)));
});

test("Exact rectangle arithmetic brackets every curve and refinement halves each endpoint gap",()=>{
  for(let n=1;n<=16;n++)for(let i=1;i<=amDefiniteIntegralsLabs.amStripBounds.fields[1][2];i++){
    for(let j=0;j<=2;j++){
      const d=rectangleEstimate([n,i,j,2]);
      assert.equal(d.bars.length,n);
      d.bars.forEach((v,t)=>close(v,d.f((t+[0,1,.5][j])*4/n)));
      close(read(d.estimate),d.bars.reduce((s,v)=>s+d.width*v,0));
      close(read(d.exact),[64/3,76/3,64/3,20][i-1]);
      assert(read(d.low)<read(d.exact)&&read(d.exact)<read(d.high));
      close(read(d.high)-read(d.low),read(d.gap));
      if(n<=8)close(read(rectangleEstimate([2*n,i,j,2]).gap),read(d.gap)/2);
      if(j===2)assert.equal(d.verdict,i===4?"exact":"below");
      else assert.equal(d.verdict,(i===3)===(j===0)?"above":"below");
    }
  }
});

test("Independent quadratic quadrature checks subtraction, constant shifts, reversal and every split",()=>{
  const integral=(f:(t:number)=>number,a:number,b:number)=>(b-a)*(f(a)+4*f((a+b)/2)+f(b))/6;
  for(let i=1;i<=amDefiniteIntegralsLabs.amBoundsDifference.fields[1][2];i++){
    for(let b=-3;b<=3;b++)for(let c=-3;c<=3;c++){
      const d=boundsTrial([b,i,c,2]);
      close(read(d.result),integral(d.f,d.a,b));close(read(d.last)-read(d.first),read(d.result));
      close(read(d.first)-c,read(boundsTrial([b,i,0,2]).first));
    }
  }
  for(let i=1;i<=amDefiniteIntegralsLabs.amDirectedIntegral.fields[2][2];i++){
    for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++){
      const d=directedTrial([b,a,i,2]);
      close(read(d.result),integral(d.f,a,b));close(read(d.result),-read(directedTrial([a,b,i,2]).result));
      d.cuts.slice(1).forEach((v,t)=>assert(d.f(v)*d.f(d.cuts[t])>=0));
    }
  }
  for(let i=1;i<=amDefiniteIntegralsLabs.amSplitLimits.fields[1][2];i++)for(let t=-3;t<=3;t++){
    const d=splitLimits([t,i,2]);
    close(read(d.first),integral(d.f,d.a,t));close(read(d.last),integral(d.f,t,d.b));
    close(read(d.result),read(d.first)+read(d.last));close(read(d.result),integral(d.f,d.a,d.b));
  }
});

test("Reciprocal and tangent poles are rejected even if neither endpoint is a pole",()=>{
  const poles=[[0],[1],[-1],[],[],[-Math.PI/4,Math.PI/4],[]];
  const rates=[(x:number)=>2/x,(x:number)=>1/(x-1),(x:number)=>4/(2*x+2),(x:number)=>3*Math.cos(3*x),
    (x:number)=>4*Math.sin(2*x),(x:number)=>2/Math.cos(2*x)**2,(x:number)=>4*Math.exp(2*x)];
  for(let i=1;i<=rates.length;i++)for(let k=-4;k<=4;k++){
    const d=exactBounds([k,i,2]);
    const invalid=poles[i-1].some(x=>Math.min(d.a,d.b)<=x&&x<=Math.max(d.a,d.b));
    assert.equal(d.result===null,invalid);
    if(!invalid){
      close(d.result!,d.fn(d.b)-d.fn(d.a));
      close((d.fn(d.b+1e-6)-d.fn(d.b-1e-6))/2e-6,rates[i-1](d.b),1e-6);
    }
  }
});

test("All thirty starting positions match the intended functions and limits",()=>{
  const v=(n:number)=>deck.fullLesson[n-1].seed;
  const strip=(n:number)=>rectangleEstimate(v(n));
  assert.deepEqual([1,2,3,4,5,28].map(n=>strip(n).estimate),["8","18","14","35/2","650/27","20"]);
  assert.deepEqual([6,7,8,9,10,29].map(n=>boundsTrial(v(n)).result),["26","-3","6","-2","35/3","15"]);
  assert.deepEqual([11,12,13,14,15].map(n=>directedTrial(v(n)).result),["0","-12","-6","0","10"]);
  for(const [n,u,w] of [[16,3,5],[17,1,8],[18,3,1],[19,-6,2],[20,6,6],[30,26/3,3]]){
    const d=splitLimits(v(n));
    close(read(d.first),u);close(read(d.last),w);
  }
  for(const [n,r] of [[21,4*Math.LN2],[23,-2*Math.LN2],[24,1],[25,2],[26,1],[27,6]])close(exactBounds(v(n)).result!,r);
  assert(exactBounds(v(22)).cross);
});
