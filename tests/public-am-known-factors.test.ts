import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amKnownFactorsDeck as deck} from "../src/lib/public-am-known-factors-deck";
import {factorPair,missingCoefficient,scaledInput,testKnownInput,type AmKnownFactorsModel} from "../src/lib/public-am-known-factors-tools";
import {polyValue} from "../src/lib/public-am-polynomial-roots-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const seed=(n:number)=>deck.fullLesson[n-1].seed;
const missing=(n:number)=>missingCoefficient(deck.fullLesson[n-1].model as AmKnownFactorsModel,seed(n));
const tex=(s:string)=>katex.renderToString(s,{strict:"error",throwOnError:true});
const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8,a+" vs "+b);
function rational(t:string){
  const [num,den=1]=t.split("/").map(Number);
  return num/den;
}

test("0606 3.1b · all answer combinations, exact fractional inputs and coefficient order",()=>{
  checkAdditionalHour(deck,"factors-polynomials-known-factors",21,[
    [-3,0],-8,"-1/2,7/2","~P(-2/3)=0~","~x-1~",-4,6,"-1,1/3",[6,0],0,-3,5,"3/4","-3/2",
    "Every real k","No real k",-10,-8,"4/3",12,"-7/2",[-5,6],[-6,-8],[-10,0],-18,
    "Any pair with ~q=4-2p~ works","1/2",-4,3,[-3,18]
  ]);
  const good=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(good(3,"-0.5","14/4")&&!good(3,"0.5","3.5"));
  assert(!good(4,"~P(1)=0~"));
  assert(good(8,"-1","2/6")&&!good(8,"-1","0.3333"));
  assert(good(13,"6/8")&&!good(14,"3/2"));
  assert(!good(19,"1.33")&&good(21,"-3.5"));
  assert(!good(22,"6","-5")&&!good(30,"18","-3"));
});

test("0606 3.1b · clear rational inputs exactly, preserving a scaled bracket",()=>{
  for(let n=-6;n<=6;n++)for(let m=1;m<=4;m++)for(const row of [[1,0,0,-3],[3,2,-3,-2],[-16,16,13,30],[0,0,0,0]]){
    const d=scaledInput(row,m,n),r=-n/m;
    near(rational(d.root),r);
    near(rational(d.exact),polyValue(row,r));
    assert.equal(d.terms.reduce((a,b)=>a+b,0),d.numerator);
    assert.equal(d.exact,scaledInput(row,m*2,n*2).exact);
    tex(d.factor);
  }
  assert.equal(testKnownInput(seed(1)).exact,"0");
  assert.equal(testKnownInput(seed(3)).exact,"7/2");
  assert.equal(testKnownInput(seed(4)).root,"-2/3");
});

test("0606 3.1b · constant, higher powers and impossible or redundant zero conditions",()=>{
  for(const n of [6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,28,29]){
    const d=missing(n);
    assert.equal(d.answer,String(deck.fullLesson[n-1].answer).split(",")[0]);
    tex(d.equation);
    tex(d.input);
    if(d.solution!==null){
      near(d.at(d.solution),0);
      const final=d.coeff.slice();
      final[d.slot]=d.solution;
      near(polyValue(final,rational(d.root)),0);
    }
  }
  assert.equal(missing(15).equation,"0=0");
  assert.equal(missing(16).equation,"-3=0");
  assert.equal(missing(17).equation,"4k+40=0");
  assert.equal(missing(19).equation,"27k-36=0");
  assert.equal(missing(20).equation,"-k+12=0");
});

test("0606 3.1b · every movable position and bracket handles the signed powers exactly",()=>{
  for(const [a,b,c] of [[1,-3,6],[0,0,0],[-16,-16,16],[16,0,-8]])for(let power=0;power<=3;power++){
    for(let m=2;m<=4;m++)for(let n=-5;n<=5;n++)for(const k of [-16,-2.75,0,4.5,16]){
      const d=missingCoefficient("amFactorFraction",[a,b,c,power,m,n,k,2]);
      const p=[a,b,c];p.splice(3-power,0,k);
      const r=-n/m,value=polyValue(p,r);
      near(d.at(k),value);
      near(rational(d.trialHeight),value);
      near(d.at(k+1)-d.at(k),r**power);
      if(d.solution!==null){
        near(d.solution,rational(d.answer));
        p[d.slot]=d.solution;
        near(polyValue(p,r),0);
      }else{
        assert(n===0&&power>0);
        assert.equal(d.answer,c===0?"Every real k":"No real k");
      }
    }
  }
});

test("0606 3.1b · two independent conditions meet at the recovered pair",()=>{
  for(let r=-4;r<=4;r++)for(let s=-4;s<=4;s++)for(const a of [-4,0,1,4])for(const b of [-12,-2,0,12]){
    const d=factorPair([a,b,r,s,0,2]);
    assert.equal(d.same,r===s);
    if(d.p===null||d.q===null){
      assert(r===s);
      assert.equal(d.qFor(r,2),d.qFor(s,2));
      continue;
    }
    near(d.p,-a*(r*r+r*s+s*s)-b*(r+s));
    near(d.q,r*s*(b+a*(r+s)));
    for(const t of [r,s]){
      near(polyValue([a,b,d.p,d.q],t),0);
      near(d.qFor(t,d.p),d.q);
    }
  }
  assert.equal(factorPair(seed(26)).same,true);
  assert.equal(factorPair(seed(27)).report,"p = -3, q = 2.");
});
