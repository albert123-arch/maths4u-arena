import assert from "node:assert/strict";
import test from "node:test";
import {amSuppliedIntegralsDeck as deck} from "../src/lib/public-am-supplied-integrals-deck";
import {amSuppliedIntegralsLabs,givenScale,productTrial,proofTrial,radicalTrial,suppliedBounds} from "../src/lib/public-am-supplied-integrals-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(x:number,y:number,eps=1e-7)=>assert(Math.abs(x-y)<eps,x+" against "+y);
const derivative=(f:(x:number)=>number,x:number)=>(f(x+1e-5)-f(x-1e-5))/2e-5;

test("0606 14.13b · recover a scaled function, correct a product and check the interval",()=>{
  checkAdditionalHour(deck,"int-reverse-chain",21,[
    "7/6",[3,-3],2,.5,"~-\\tfrac23G(x)+C~",2,3,[-1,2],"The integrand is undefined at the endpoint 3.",0,
    1,[.5,-1],1,1,"~e-2~","The derivative matches at x = 1.|Expanding the integrand gives an alternative method.",
    2,.5,"The inner derivative is negative for positive x. Negate the trial.",[1,1],
    "There are two breaks, so ordinary subtraction is invalid.",10,-1,124,2,"2/3",1,[-.5,.5],-2,1
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(1,"14/12")&&ok(12,"1/2","-1")&&ok(26,"4/6")&&ok(28,"-2/4","1/2"));
  assert(!ok(1,"7/0")&&!ok(26,".667")&&!ok(28,"-1/2"));
  for(const [n,...a] of [[1,7],[2,3,0],[3,-2],[4,2],[6,5],[7,1],[8,1,-2],[10,4],[11,0],[12,.5,1],[13,-1],[14,0],
    [17,.5],[18,2],[20,0,0],[22,9],[23,1],[24,125],[25,3],[26,-2/3],[27,2],[28,.5,-.5],[29,2],[30,-1]])
    assert(!ok(n,...a.map(String)));
});

test("Each multiplier has one solution, including negative rates, and radical endpoints exclude zero denominators",()=>{
  for(let i=1;i<=amSuppliedIntegralsLabs.amGivenScale.fields[1][2];i++){
    let count=0;
    for(let k=-6;k<=6;k++){
      const d=givenScale([k,i,2]),[p,q=1]=d.factor.split("/").map(Number);
      let match=true;
      for(const x of [-.9,-.5,.1,.67,1]){
        close(derivative(d.fn,x)*p/q,d.slope(x),1e-6);
        if(Math.abs(d.goal(x)-d.slope(x))>1e-6)match=false;
      }
      assert.equal(match,d.match);
      if(match)count++;
    }
    assert.equal(count,1);
  }
  for(let i=1;i<=amSuppliedIntegralsLabs.amRadicalEnds.fields[1][2];i++)for(let k=-4;k<=4;k++){
    const d=radicalTrial([k,i,2]);
    assert.equal(d.result===null,i===4&&Math.abs(k)>=3);
    if(d.result!==null){
      close(d.result,d.fn(k)!-d.fn(d.a)!);
      for(const t of [d.a,(k+d.a)/2,k])close(derivative(x=>d.fn(x)!,t),d.slope(t)!);
    }
  }
});

test("Product correction and proposed repairs agree with independent differences",()=>{
  for(let i=1;i<=amSuppliedIntegralsLabs.amProductRemainder.fields[1][2];i++)for(let k=-4;k<=4;k++){
    const d=productTrial([k,i,2]);
    close(derivative(x=>d.g(x)-d.h(x),d.b),d.f(d.b));
    const sample=Array.from({length:501},(_,n)=>d.f(d.a+n*(d.b-d.a)/500)*(n===0||n===500?1:n%2?4:2));
    close(sample.reduce((a,b)=>a+b,0)*(d.b-d.a)/1500,d.result);
  }
  for(let i=1;i<=amSuppliedIntegralsLabs.amProofCheck.fields[1][2];i++){
    let missed=0;
    for(let k=-4;k<=4;k++)for(const fix of [0,1]){
      const d=proofTrial([k,i,fix,2]);
      const v=derivative(d.fn,d.x);
      close(v,d.slope(d.x));assert.equal(Math.abs(v-d.goal(d.x))<1e-6,d.agree);
      if(fix)assert(d.agree);
      else if(!d.agree)missed++;
    }
    assert(missed>0);
  }
});

test("Ordinary subtraction is available only when the full path is continuous",()=>{
  for(let i=1;i<=amSuppliedIntegralsLabs.amEvalGiven.fields[1][2];i++){
    for(let k=-4;k<=4;k++)for(let c=-2;c<=2;c++){
      const d=suppliedBounds([k,i,c,2]);
      const invalid=i===1?k>=-1:i===6?k<=-1:i===7?Math.abs(k)===4:false;
      assert.equal(d.result===null,invalid);
      if(!invalid){
        close(d.result!,d.fn(d.b)-d.fn(d.a));
        close(derivative(d.fn,d.b),d.rate(d.b),1e-5);
      }
    }
  }
});

test("The thirty prompts open at their intended functions, limits and trial coefficients",()=>{
  const v=(n:number)=>deck.fullLesson[n-1].seed;
  assert.deepEqual([1,2,3,4,5,28].map(n=>{
    const d=givenScale(v(n));
    return d.to/d.from;
  }),[1/6,3,-2,.5,-2/3,-.5]);
  assert.deepEqual([6,7,8,9,10,29].map(n=>radicalTrial(v(n)).result),[2,3,2,null,0,-2]);
  for(const [n,r] of [[11,1],[12,Math.PI/2-1],[13,1],[14,1],[15,Math.E-2]])close(productTrial(v(n)).result,r);
  for(const n of [16,17,18,19,20]){
    const d=proofTrial(v(n));assert.equal(d.i,n-15);assert.equal(d.agree,n!==18&&n!==20);
  }
  assert(suppliedBounds(v(21)).across);
  for(const [n,r] of [[22,Math.log(10)],[23,-1],[24,124],[25,2],[26,2/3],[27,1],[30,1]])close(suppliedBounds(v(n)).result!,r);
});
