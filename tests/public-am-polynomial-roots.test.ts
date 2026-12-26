import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amPolynomialRootsDeck as deck} from "../src/lib/public-am-polynomial-roots-deck";
import {collectPolynomials,degreeLabel,factorProbe,polyText,polyValue,powerSlots,rootProduct,timesFactor} from "../src/lib/public-am-polynomial-roots-tools";
import {additionalBook} from "../src/lib/public-additional-lessons";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const seed=(n:number)=>deck.fullLesson[n-1].seed;
const tex=(s:string)=>katex.renderToString(s,{strict:"error",throwOnError:true});

test("0606 3.1a · chapter, exact roots, coefficient order and choice combinations",()=>{
  checkAdditionalHour(deck,"factors-polynomials-operations",21,[
    "~3-4x^2~|~x^3/5+2~",2,[-3,0,4,9],[4,2],0,[3,5,-2,-2],7,[1,-3],3,
    "All non-constant coefficients match and the constants differ",[-3,4],[5,4],3,"1/2,-3",-3,[0,-7],
    [1,1,-10,8],18,[-3,0,2],"~-2x^3+3x^2+11x-6~",4,[-2,0],-4,"~x-1~|~x+1~|~x-4~",
    "1/2,0","Only ~x-2~ is a factor",[-2,-1,1,2],[2,-3],[-2,8,-2,-12],"~x+3~|~x-2~|~x-3~"
  ]);
  assert.equal(additionalBook.chapters[3],"Factors of polynomials");
  assert(additionalBook.chapterStarts.some(c=>c.path===deck.path));
  const good=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(!good(3,"-3","4","0","9"));
  assert(good(6,"3","5","-2","-2")&&!good(6,"3","5","-2","2"));
  assert(good(14,"-3","2/4")&&!good(14,"-3","2"));
  assert(good(25,"0.5","0")&&!good(25,"0","0.5"));
  assert(!good(27,"1","4")&&!good(30,"~x+3~","~x-2~"));
});

test("0606 3.1a · slots, non-polynomial powers and zero leading columns",()=>{
  assert.equal(polyText([0,0,0,0]),"0");
  assert.equal(polyText([-1,0,1,-2]),"-x^{3}+x-2");
  assert.equal(degreeLabel([0,0,0,0]),"Zero polynomial · degree undefined");
  assert.equal(degreeLabel([0,0,0,-3]),"Degree 0 · leading coefficient -3");
  assert.deepEqual(powerSlots(seed(2)).slots,[0,0,-5,0,7]);
  for(const a of [-9,0,2,9])for(const c of [-9,-1,0,1,9])for(let extra=0;extra<=4;extra++){
    const d=powerSlots([a,0,c,0,extra]);
    tex(d.input);
    assert.equal(d.outside,extra===1||extra===2);
    if(!d.outside)for(const x of [-3,-1,0,2]){
      const added=extra===4?-2*x**3:extra===3?2*x**4:0;
      assert(polyValue(d.slots,x)===a*x**3+c*x+added);
    }
  }
});

test("0606 3.1a · whole-row subtraction changes signs for every power",()=>{
  for(const n of [6,7,8,9,10,28])for(const minus of [0,1]){
    const {first,second,total}=collectPolynomials([...seed(n).slice(0,8),minus,2]);
    tex(polyText(total));
    for(let x=-4;x<=4;x++)assert.equal(polyValue(total,x),polyValue(first,x)+(minus?-1:1)*polyValue(second,x));
  }
  assert.deepEqual(collectPolynomials(seed(7)).total,[1,-5,7,-7]);
  assert.deepEqual(collectPolynomials(seed(8)).total,[0,0,-3,9]);
  assert.deepEqual(collectPolynomials(seed(10)).total,[0,0,0,9]);
  assert.deepEqual(collectPolynomials(seed(28)).total,[0,-3,7,-7]);
});

test("0606 3.1a · root products preserve zeros, degree and expansion at every scale",()=>{
  for(let a=-4;a<=4;a+=0.5)for(let b=a;b<=4;b+=0.5)for(let c=b;c<=4;c+=0.5){
    for(const k of [-4,-3,-2,-1,1,2,3,4]){
      const d=rootProduct([a,b,c,Math.abs(k),Number(k<0),2]);
      assert.equal(d.distinct.length,new Set([a,b,c]).size);
      assert.equal(d.total.length,4);
      assert.equal(d.total[0],k);
      assert(d.total[1]===-k*(a+b+c)&&d.total[2]===k*(a*b+a*c+b*c)&&d.total[3]===-k*a*b*c);
      for(const x of [a,b,c,-3.5,0,1,4]){
        assert(polyValue(d.total,x)===k*(x-a)*(x-b)*(x-c));
        assert(polyValue(d.pair,x)===k*(x-a)*(x-b));
      }
      if(k===-1){tex(d.product);tex(polyText(d.total));}
    }
  }
  assert.deepEqual(rootProduct(seed(14)).total,[2,5,-3]);
  assert.deepEqual(rootProduct(seed(20)).total,[-2,3,11,-6]);
  assert.deepEqual(timesFactor([1,1,-6],0),[1,1,-6,0]);
});

test("0606 3.1a · direct substitution, repeated and fractional roots, factor decisions",()=>{
  for(const n of [22,23,24,25,26,30])for(let t=-5;t<=5;t+=0.5){
    const d=factorProbe([...seed(n).slice(0,4),t,2]);
    tex(d.factor);
    assert.equal(d.parts.reduce((sum,x)=>sum+x,0),d.value);
    assert.equal(d.report.endsWith(" is a factor."),d.value===0);
  }
  assert.equal(factorProbe(seed(23)).value,-4);
  assert.equal(factorProbe(seed(25)).value,0);
  assert.equal(factorProbe([1,-3,-2,8,-2,2]).value,-8);
  assert.equal(factorProbe([1,-2,-9,18,-2,2]).value,20);
  assert.equal(factorProbe([1,1,-1,-1,-1,2]).value,0);
});
