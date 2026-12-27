import assert from "node:assert/strict";
import test from "node:test";
import {amExponentialIntegralsDeck as deck} from "../src/lib/public-am-exponential-integrals-deck";
import {amExponentialIntegralsLabs,expScaleTrial,expIntegralGraph,expPointTrial,expChanges} from "../src/lib/public-am-exponential-integrals-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(x:number,y:number,eps=1e-8)=>assert(Math.abs(x-y)<eps,x+" against "+y);
function fromFraction(s:string){
  const [n,d=1]=s.split("/").map(Number);
  return n/d;
}
test("0606 14.12c · linear exponents, signs, constants and exact consecutive changes",()=>{
  checkAdditionalHour(deck,"int-exponential",21,[
    "~e^x+C~",[6,4],-3.5,[1.25,-.75],"~-2e^{3x-2}+C~|~-2e^{-2}e^{3x}+C~",[-3,6],[2,3],
    "~-\\tfrac13e^{2-3x}+C~","The curve is always below zero.|The gradient is positive and decreasing.",
    "-3,-1/3",[3,7],0,[4,-5],2,"~2e^{2x+2}-4~",[3,6],[2,1],[-4,-12],"4,4/3",[-4,8],.5,
    "~3e^{2x}+2x^2-x+C~",[4,6],[1,1],[-1,7],[-2,-2],[3,5],-2.5,[24,3],[3,1.5]
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(3,"-7/2")&&ok(10,"-6/2","-2/6")&&ok(19,"4","8/6")&&ok(30,"3","3/2"));
  assert(!ok(10,"-3","-.333")&&!ok(19,"4")&&!ok(12,"1/0"));
  for(const [n,...a] of [[2,12,4],[3,3.5],[4,1.25,.75],[6,3,6],[7,-2,-1],[10,3,1/3],[11,3,10],[12,1],[13,4,-9],
    [14,3],[16,3,9],[17,-2,-1],[18,4,12],[19,4,1/3],[20,4,8],[21,2],[23,-4,6],[24,1,2],[25,-3,7],[26,-2,-4],
    [27,3,3],[28,2.5],[29,6,3],[30,3,-1.5]])assert(!ok(n,...a.map(String)));
});

test("Trial graphs meet exactly for the inverse factor, including negative rates",()=>{
  for(let i=1;i<=amExponentialIntegralsLabs.amExponentialScale.fields[1][2];i++){
    let count=0;
    for(let k=-12;k<=12;k++){
      const d=expScaleTrial([k,i,2]);
      close(fromFraction(d.trial)*d.a,d.product);
      assert.equal(d.report.endsWith("match"),d.product===d.w);
      if(d.product===d.w){assert.equal(d.trial,d.coefficient);count++;}
    }
    assert.equal(count,1);
  }
  for(const model of ["amExponentialRate","amExponentialSum"] as const){
    for(let i=1;i<=amExponentialIntegralsLabs[model].fields[1][2];i++)for(let k=-4;k<=4;k++){
      const d=expIntegralGraph(model,[k,i,-3,2]),moved=expIntegralGraph(model,[k,i,3,2]);
      close(d.x,fromFraction(d.input.replace("−","-")));
      close(d.u(d.x),k*Math.sign(d.a)/2);
      close((d.fn(d.x+1e-5)-d.fn(d.x-1e-5))/2e-5,d.gradient,1e-6);
      close(moved.height-d.height,6);close(moved.gradient,d.gradient);
      assert(Math.abs(d.height)<=d.top&&Math.abs(d.gradient)<=d.bottom);
    }
  }
});

test("Exact endpoint powers and each interval ratio agree with direct substitution",()=>{
  for(let i=1;i<=amExponentialIntegralsLabs.amExponentialPoint.fields[1][2];i++){
    let count=0;
    for(let k=-5;k<=5;k++){
      const d=expPointTrial([k,i,2]);
      close(d.u(d.start),0);close(d.fn(d.start),d.height);close(d.fn(d.end),d.result);
      assert(Math.abs(d.height)<=d.limit&&Math.abs(d.result)<=d.limit&&d.left<d.right);
      assert.equal(d.y===d.height,k===d.need);
      if(d.y===d.height)count++;
    }
    assert.equal(count,1);
  }
  for(let i=1;i<=amExponentialIntegralsLabs.amExponentialIntervals.fields[1][2];i++){
    for(let k=-3;k<=3;k++){
      const d=expChanges([k,i,2]),height=(n:number)=>d.base(d.h*n);
      close(d.first,height(k+1)-height(k));close(d.second,height(k+2)-height(k+1));
      close(fromFraction(d.one),d.first);close(fromFraction(d.two),d.second);
      close(d.second/d.first,Math.exp(d.a*d.h));close(d.ratio,d.second/d.first);
      assert.equal(Math.sign(d.first),Math.sign(d.w));
    }
  }
});

test("The thirty initial models use the intended coefficients, input shifts and signs",()=>{
  const v=(n:number)=>deck.fullLesson[n-1].seed;
  const scale=(n:number)=>expScaleTrial(v(n));
  assert.deepEqual([1,2,3,4,5,28].map(n=>scale(n).coefficient),["1","4","-7/2","5/4","-2","-5/2"]);
  assert.equal(scale(2).product,6);
  const rate=(n:number)=>expIntegralGraph("amExponentialRate",v(n));
  assert.deepEqual([6,7,8,9,10].map(n=>rate(n).coefficient),["-3","2","-1/3","-5","-3"]);
  close(rate(6).gradient,6);close(rate(7).height,3);close(rate(9).height,-5);close(rate(10).x,-1/3);
  for(const [n,c,y] of [[11,3,7],[12,1,0],[13,4,-5],[14,4,2],[15,-4,2],[30,3,1.5]]){
    const d=expPointTrial(v(n));
    close(d.need,c);close(d.result-d.k+c,y);
  }
  for(const [n,a,b] of [[16,3,6],[17,2,1],[18,-4,-12],[19,4,4/3],[20,4,8],[21,-.75,-.375],[29,6,18]]){
    const d=expChanges(v(n));
    close(d.first,a);close(d.second,b);
  }
  for(const [n,y,m] of [[22,3,5],[23,4,2],[24,3,1],[25,-3,7],[26,-2,-4],[27,5,0]]){
    const d=expIntegralGraph("amExponentialSum",v(n));
    close(d.height,y);close(d.gradient,m);
    if(n===27)assert(d.slope(-.1)<0&&d.slope(.1)>0);
  }
});
