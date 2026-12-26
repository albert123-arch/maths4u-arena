import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amSyntheticDeck as deck} from "../src/lib/public-am-synthetic-deck";
import {divideCubic,quotientText} from "../src/lib/public-am-long-division-tools";
import {coefficientSystem,factorOrder,matchProduct,syntheticRow} from "../src/lib/public-am-synthetic-tools";
import {polyValue} from "../src/lib/public-am-polynomial-roots-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const seed=(n:number)=>deck.fullLesson[n-1].seed;
const row=(n:number)=>syntheticRow(n<17?"amSyntheticRow":"amSyntheticScale",seed(n));
const tex=(s:string)=>katex.renderToString(s,{strict:"error",throwOnError:true});
const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8,a+" vs "+b);
function rational(t:string){
  const [num,den=1]=t.split("/").map(Number);
  return num/den;
}

test("0606 3.2b · exact coefficient comparisons, row order, fractions and all distractors",()=>{
  checkAdditionalHour(deck,"factors-polynomials-known-factors",21,[
    "~b-6=-1~",-4,0,"5/3",[5,6],[2,3,-7],[-5,6],"The coefficient of x",[3,-2,4],[3,0,5],
    [-4,0],[-3,-2],[1,3,-4],"~1,-1,-2,0~",[14,-8],[0,-12],[1,4,-3],"1/3,3","~2x^2+x-4~",
    "-1/8,39/8",[1,1,-2],[7,2],[2,-1],[-10,-5],3,[-2,2],[2,5],[2,-3,-2],[2,-1,-6],[2,-3]
  ]);
  const good=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(good(4,"10/6")&&!good(4,"1.67")&&!good(5,"6","5"));
  assert(!good(7,"6","-5")&&!good(10,"3","5","0")&&!good(12,"3","-2"));
  assert(!good(17,"2","8","-6")&&good(18,"2/6","3"));
  assert(!good(18,"0.333","3")&&!good(20,"-1/8","39/16")&&good(20,"-0.125","4.875"));
  assert(!good(22,"2","7")&&!good(29,"4","-2","-12"));
});

test("0606 3.2b · grid diagonals, exact targets and trial changes",()=>{
  for(let m=1;m<=3;m++)for(let n=-5;n<=5;n++)for(const a of [-6,0,6])for(const c of [-12,0,12]){
    for(const B of [-30,-1,0,1,30])for(const k of [-12,-1,0,11]){
      const d=matchProduct([m,n,a,c,B,k,2]);
      near(m*rational(d.b)+n*a,B);
      assert.equal(d.top[1]+d.bottom[0],d.actual);
      assert.equal(d.gap+d.actual,B);
      assert.equal(matchProduct([m,n,a,c,B,k+1,2]).actual-d.actual,m);
      for(const x of [-3,0,2])near(polyValue(d.coeff,x),(m*x+n)*(a*x*x+k*x+c));
    }
  }
  assert.equal(matchProduct(seed(1)).actual,-4);
  assert.equal(matchProduct(seed(4)).b,"5/3");
});

test("0606 3.2b · compare coefficients, synthetic division and long division give the same exact results",()=>{
  for(const A of [-9,-1,0,2,9])for(const B of [-24,0,24])for(const C of [-36,0,36])for(const D of [-48,0,48]){
    for(let m=1;m<=3;m++)for(let n=-5;n<=5;n++){
      const p=[A,B,C,D],d=coefficientSystem([...p,m,n,4]),long=divideCubic(p,m,n);
      const z=m===1?syntheticRow("amSyntheticRow",[...p,-n,4]):syntheticRow("amSyntheticScale",[...p,m,n,4]);
      assert.deepEqual(d.answers,[...long.quotient,long.R]);
      assert.deepEqual([...z.output,z.R],d.answers);
      assert([...d.terms,d.remainder,...z.row,...z.products,...z.terms].every(Number.isSafeInteger));
      assert.equal(d.needed[3],d.remainder);
      for(let i=0;i<3;i++){
        near(d.needed[i],m*d.terms[i]);
        near(d.known[i+1],n*d.terms[i]);
        near(z.row[i],m*d.terms[i]);
      }
      near(rational(z.R),polyValue(p,-n/m));
      for(const x of [-2,0,3])near(polyValue(p,x),(m*x+n)*polyValue(z.terms,x)/z.scale+rational(z.R));
      if(D===0)tex(quotientText(d.terms,d.scale));
    }
  }
});

test("0606 3.2b · a missing power is explicit, scaling the first three entries preserves the remainder",()=>{
  assert.deepEqual(coefficientSystem(seed(7)).answers,["1","-5","6","0"]);
  assert.deepEqual(coefficientSystem(seed(10)).answers,["2","3","0","5"]);
  assert.deepEqual(row(13).coeff,[1,0,-13,12]);
  assert.deepEqual(row(14).row,[1,-1,-2,0]);
  assert.deepEqual(row(16).row,[1,4,0,-12]);
  assert.equal(row(18).root,"1/3");
  const d=row(20);
  assert.deepEqual(d.row.map(d.show),["1","7/2","-1/4","39/8"]);
  assert.deepEqual(d.output,["1/2","7/4","-1/8"]);
  assert.equal(d.R,"39/8");
  assert.equal(row(21).root,"2/3");
  assert.deepEqual(row(29).output,["2","-1","-6"]);
});

test("0606 3.2b · changing root order preserves the last factor even at repeated or zero roots",()=>{
  for(let m=1;m<=3;m++)for(let n=-5;n<=5;n++)for(let r=-4;r<=4;r++)for(let s=-4;s<=4;s++){
    const d=factorOrder([m,n,r,s,0,2]),other=factorOrder([m,n,r,s,1,2]);
    assert.deepEqual(d.coeff,other.coeff);
    assert.deepEqual(d.other,other.quad);
    assert.equal(d.linear,other.linear);
    assert.equal(d.quotient===other.quotient,r===s);
    for(const z of [d,other]){
      const h=syntheticRow("amSyntheticRow",[...z.coeff,z.first,4]);
      assert.equal(h.R,"0");
      assert.deepEqual(h.output,z.quad.map(String));
      assert.equal(polyValue(z.quad,z.second),0);
      for(const x of [-5,0,1,4])near(polyValue(z.coeff,x),(x-r)*(x-s)*(m*x+n));
    }
  }
  assert.equal(factorOrder(seed(25)).quotient,"x^{2}+x-6");
  assert.equal(factorOrder(seed(30)).linear,"2x-3");
});
