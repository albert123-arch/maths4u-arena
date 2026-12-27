import assert from "node:assert/strict";
import test from "node:test";
import {amProductRuleDeck as deck} from "../src/lib/public-am-product-rule-deck";
import {productTrial,productParts,amProductRuleLabs} from "../src/lib/public-am-product-rule-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 14.4a · average and instantaneous changes, paired readings, mixed products and exact values",()=>{
  checkAdditionalHour(deck,"d1-product-rule",21,[
    [6,5],14,12,8,"It halves.",[-12,10],-5,-12,"The value of u|The rate of v",4,
    7,6,-3,[0,-4],20,2.5,[.5,-.5],1,-.5,-1.25,"There is no point on the curve there.",
    1,5,4,1,2,2,-4,-1,[4,2]
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(16,"10/4")&&ok(17,"2/4","-1/2")&&ok(20,"-5/4"));
  assert(!ok(17,"0")&&!ok(20,"5/0")&&!ok(30,"4"));
  for(const [n,...a] of [[1,5,6],[2,2],[3,11],[4,0],[6,12,10],[7,-2],[8,0],[10,1],[11,1],[12,4],
    [13,-2],[14,0,0],[15,12],[16,2],[17,-.5,.5],[18,0],[19,.5],[20,-.25],[22,0],[23,-1],[24,2],
    [25,0],[26,1],[27,1],[28,4],[29,1],[30,4,4]])assert(!ok(n,...a.map(String)));
});

test("The finite rectangle identity and paired readings hold at every stop, including stationary sides",()=>{
  for(let u=2;u<=6;u++)for(let v=2;v<=6;v++)for(let a=0;a<=2;a++)for(let b=0;b<=2;b++){
    let previous=Infinity;
    for(let k=0;k<6;k++){
      const d=productTrial("amGrowingArea",[k,u,v,a,b,2]),h=d.step;
      assert(Math.abs(((u+h*a)*(v+h*b)-u*v)/h-d.average)<1e-10);
      assert.equal(d.m,u*b+v*a);
      assert(d.corner<=previous);previous=d.corner;
      if(a*b===0)assert.equal(d.m,d.average);
    }
  }
  for(let u=-4;u<=4;u++)for(let v=-4;v<=4;v++)for(let a=-4;a<=4;a++)for(let b=-5;b<=5;b++){
    const d=productTrial("amProductReadings",[a,u,v,b,2]);
    assert.deepEqual(d.parts,productParts([v,b,u,a]).reverse());
    const f=(x:number)=>(u+a*x)*(v+b*x);
    assert.equal(d.m,(f(1)-f(-1))/2||0);
  }
});

test("Every product graph, zero factor, pole and logarithmic boundary agrees with the independent functions",()=>{
  const curves={
    amPolynomialProduct:[(x:number)=>x*x+5*x+4,(x:number)=>2*x**3-x*x+2*x-1,(x:number)=>3*x*x-x**3,
      (x:number)=>x**3+3*x*x-4*x-12,(x:number)=>x*(x+1)**3,(x:number)=>(x+1)*Math.sqrt(3+x)],
    amWaveProduct:[(x:number)=>.5*Math.sin(2*x),(x:number)=>x*Math.sin(x),(x:number)=>x*Math.cos(2*x),
      (x:number)=>.5*(Math.sin(3*x)+Math.sin(x)),(x:number)=>Math.abs(x)>=Math.PI/2?NaN:x*Math.tan(x),
      (x:number)=>Math.sin(2*x)],
    amMixedProduct:[(x:number)=>x*Math.exp(x),(x:number)=>(2*x-1)/Math.exp(3*x),(x:number)=>(x*x+1)*Math.exp(x-1),
      (x:number)=>x*Math.log(x),(x:number)=>(x+2)*Math.log(1+x),(x:number)=>Math.exp(x)*Math.sin(x),
      (x:number)=>x*x*Math.log(x)]
  };
  for(const model of Object.keys(curves) as (keyof typeof curves)[]){
    const [,lo,hi]=amProductRuleLabs[model].fields[0];
    assert.equal(curves[model].length,amProductRuleLabs[model].fields[1][2]);
    curves[model].forEach((f,i)=>{
      for(let k=lo;k<=hi;k++){
        const x=model==="amWaveProduct"?k*Math.PI/12:k/2,h=1e-6;
        const d=productTrial(model,[k,i+1,2]);
        if(!Number.isFinite(f(x))){
          assert.equal(d.y,null);assert.equal(d.m,null);assert.equal(d.parts,null);continue;
        }
        assert(Math.abs(d.y!-f(x))<1e-10);
        assert(Math.abs(d.m!-(f(x+h)-f(x-h))/(2*h))<1e-6);
        assert(Math.abs(d.y!)<=d.frame.limit);
      }
    });
  }
});
