import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amExponentialDeck as d} from "../src/lib/public-am-exponential-deck";
import {baseData,bases,shiftData,slopeData,steps} from "../src/lib/public-am-exponential-tools";
import {chapterOf,lessonBook} from "../src/lib/public-lesson";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(x:number,y:number)=>assert(Math.abs(x-y)<1e-10*Math.max(1,Math.abs(y)),x+" ≠ "+y);

test("0606 6.1a · chapter navigation, 30 independent answers, precision and all card combinations",()=>{
  const book=lessonBook(d);
  assert.equal(book.chapters["6"],"Logarithmic and exponential functions");
  assert.deepEqual(book.chapterStarts.filter(l=>chapterOf(l.section)==="6").map(l=>l.path),[d.path]);
  const slope=(b:number,h:number)=>(Math.pow(b,h)-Math.pow(b,-h))/(2*h);
  const times=[0,1,2,3],first=times.find(t=>4/Math.E**t-1<0)!;
  checkAdditionalHour(d,"logs-exp-graphs",21,[
    [0,1],"1/9,1,9","~\\sqrt3~","~1/3,\\ 1/e,\\ 1/2~",Math.exp(-0.5).toFixed(3),
    0.5,slope(2,0.5).toFixed(3),slope(3,0.1).toFixed(3),"~e~",Math.exp(1).toFixed(4),"~y=x+1~",
    [-4,1-4],"It decreases.|Its range is ~y>3~.",[-3+2,1],0,"Increasing below ~y=4~",
    [-2+5,-5],-2,"~y=e^x+2~",[-2,1,2,3,4].filter(c=>c<3).map(c=>"~c="+c+"~").join("|"),"~y=2e^{-2x}-2~","~0<x<1~",
    (4+3/Math.E).toFixed(3),"~B~","~3\\leq P<5~","~2/e-3\\leq y\\leq2e-3~",[3,-1],
    "~3~",[2-4,2],first
  ]);
  for(const n of [5,7,8,10,23]){
    const question=d.fullLesson[n-1];
    assert.equal(question.format,"precision");
    assert(!assess(question,[question.answer+"0"]).correct);
  }
});

test("0606 6.1a · exact powers and shrinking chords for every base",()=>{
  for(const [i,b] of [2,Math.E,3,0.5].entries()){
    assert.equal(bases[i],b);
    for(let x=-2;x<=2;x+=0.5){
      const data=baseData([i,x,1]);
      close(data.readings[i]*baseData([i,-x,0]).readings[i],1);
      close(data.readings[i],Math.exp(x*Math.log(b)));
      katex.renderToString(data.formula,{throwOnError:true,strict:"error"});
    }
    let prev=Infinity;
    for(const [zoom,h] of steps.entries()){
      const {left,right,gradient}=slopeData([i,zoom]);
      close(left*right,1);
      close(gradient,Math.sinh(h*Math.log(b))/h);
      const error=Math.abs(gradient-Math.log(b));
      assert(error<prev);
      prev=error;
    }
    assert(prev<0.000023);
  }
});

test("0606 6.1a · all signed stretches, rates, asymptotes and test heights",()=>{
  for(const k of [-4,-3,-2,-1,1,2,3,4])for(const n of [-3,-2,-1,1,2,3]){
    for(let a=-6;a<=6;a++)for(let c=-6;c<=6;c++){
      const t=shiftData([Math.abs(k),Number(k<0),Math.abs(n),Number(n<0),a,c]);
      if(!c)katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      assert.equal(t.y0,a+k);
      assert.equal(t.f(0),t.y0);
      assert.equal(t.increasing,t.f(1)>t.f(-1));
      assert.equal(t.increasing,k*n>0);
      assert.equal(t.x!==null,k>0?c>a:c<a);
      for(const u of [-3,-1,0,1,3]){
        close(t.f(u),a+k*Math.E**(n*u));
        assert.equal(Math.sign(t.f(u)-a),Math.sign(k));
      }
      if(t.x!==null){
        assert(Math.abs(t.x)<3);
        close(t.f(t.x),c);
      }
    }
  }
});

test("0606 6.1a · question-specific parameters and restricted signals",()=>{
  const seed=(n:number)=>d.fullLesson[n-1].seed;
  const expected=[
    [1,1,-4],[1,-2,3],[-3,1,2],[-2,3,-1],[-1,-1,4],[3,1,-5],[2,-2,1],
    [1,2,2],[-2,2,3],[2,-2,-2],[4,-2,-1],[3,-1,4],[3,-3,4],[-2,-1,5],
    [2,1,-3],[3,-1,2],[-4,-3,2],[4,-1,-1]
  ];
  const shifted=d.fullLesson.filter(q=>q.model==="amExpShift");
  assert.equal(shifted.length,expected.length);
  for(const [i,q] of shifted.entries()){
    const {k,n,a}=shiftData(q.seed);
    assert.deepEqual([k,n,a],expected[i],q.title);
  }
  const crossing=shiftData(seed(22)).x;
  assert(crossing!==null&&crossing>0&&crossing<1);
  for(let t=0;t<7;t+=0.125){
    const slow=shiftData(seed(23)).f(t),fast=shiftData(seed(24)).f(t);
    assert(t===0?slow===fast:fast>4&&fast<slow);
    const charging=shiftData(seed(25)).f(t);
    assert(charging>=3&&charging<5);
  }
  close(shiftData(seed(26)).f(-1),2/Math.E-3);
  close(shiftData(seed(26)).f(1),2*Math.E-3);
  close(shiftData(seed(27)).f(1),2+3/Math.E);
});
