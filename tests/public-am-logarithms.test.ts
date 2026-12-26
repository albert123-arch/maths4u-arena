import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amLogarithmsDeck as d} from "../src/lib/public-am-logarithms-deck";
import {bridgeData,domainData,mirrorData,naturalData} from "../src/lib/public-am-logarithms-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(value:number,expected:number)=>assert(Math.abs(value-expected)<=1e-10*Math.max(1,Math.abs(expected)));
function ratio(f:string){
  const [a,b=1]=f.split("/").map(Number);
  return a/b;
}

test("0606 6.1b · 30 checked questions, reciprocal powers, exact answers and rounding",()=>{
  checkAdditionalHour(d,"logs-bases-and-powers",21,[
    Math.log2(32),"~\\log_5 125=3~",Math.cbrt(64),Math.log10(10000),0,
    Math.log10(0.001),1.5,-0.5,-Math.log2(8)/2,-3,[-0.5,1.5],
    "It has no real value.","~1/2~|~2~",Math.log2(0.25),"~x>5/2~","~0<x<1~ or ~x>1~",
    "~e^p=1.75~","~-1<\\ln 0.75<0~",Math.log(7.3).toFixed(3),Math.log(0.42).toFixed(4),[0,1,-1],Math.round(60*Math.log(30/12)),
    -2.5,0.75,"~\\ln(e^t)~ only","~(e,1)~",
    "It passes through ~(1,0)~.|Its vertical asymptote is ~x=0~.|Its range is all real numbers.",
    -1.5,(-3+1)/2,Math.exp(-1.5).toFixed(3)
  ]);
  for(const n of [19,20,30]){
    const q=d.fullLesson[n-1];
    assert.equal(q.format,"precision");
    assert(!assess(q,[q.answer+"0"]).correct);
  }
  assert(!assess(d.fullLesson[8],["3/2"]).correct);
  assert(!assess(d.fullLesson[10],["1/2","-3/2"]).correct);
  close(12*Math.exp(Math.log(30/12)),30);
  assert(Math.exp(-1)<0.75&&0.75<1);
});

test("0606 6.1b · all whole and half step displays recover the power in either notation",()=>{
  for(let r=2;r<=10;r++)for(const squared of [0,1])for(const flipped of [0,1]){
    for(let p=-5;p<=5;p++)for(const form of [0,1]){
      const view=bridgeData([r,squared,flipped,p,form]);
      const b=(flipped?1/r:r)**(1+squared);
      close(ratio(view.base),b);
      for(const [j,{exponent,value}] of view.rows.entries()){
        close(ratio(exponent),(p-1+j)/(1+squared));
        close(b**ratio(exponent),ratio(value));
        assert(ratio(value)>0);
      }
      katex.renderToString(view.formula,{throwOnError:true,strict:"error"});
      assert.equal(view.formula.includes("\\log"),Boolean(form));
    }
  }
  const local=(n:number)=>bridgeData(d.fullLesson[n-1].seed);
  assert.deepEqual(local(9).rows[1],{exponent:"3/2",value:"8"});
  assert.deepEqual(local(11).rows[1],{exponent:"-1/2",value:"3"});
  assert.equal(local(28).base,"1/4");
  assert.deepEqual(local(28).rows[1],{exponent:"-3/2",value:"8"});
});

test("0606 6.1b · independently screen every argument and base including one and zero",()=>{
  for(let base=-1;base<=5;base+=0.5)for(let y=-2;y<=6;y+=0.25){
    const t=domainData([base,y]);
    assert.equal(t.baseOK,base===0.5||base>1);
    assert.equal(t.inputOK,y>0);
    if(t.result===null){
      assert(base<=0||base===1||y<=0);
      assert(t.report.length>0);
    }else{
      assert(t.baseOK&&t.inputOK);
      close(base**t.result,y);
    }
  }
  assert.match(domainData([1,0]).report,/cannot be 1.*must be positive/);
  assert.equal(domainData([0.5,4]).result,-2);
});

test("0606 6.1b · reverse operations without passing a rounded intermediate number",()=>{
  for(let tick=-400;tick<=800;tick++)for(const lnFirst of [0,1]){
    const value=tick/100;
    const t=naturalData([value,lnFirst]);
    if(lnFirst&&value<=0){
      assert.equal(t.middle,null);
      assert.equal(t.end,null);
      assert.match(t.report,/Stop/);
    }else{
      assert(t.middle!==null&&t.end!==null);
      close(t.end,value);
      if(lnFirst)close(Math.E**t.middle,value);
      else close(t.middle,Math.E**value);
    }
  }
});

test("0606 6.1b · reflected points satisfy both functions and line of symmetry",()=>{
  for(let t=-2;t<=1.5;t+=0.25)for(const reveal of [0,1]){
    const {y}=mirrorData([t,reveal]);
    close(Math.log(y),t);
    assert(y>0&&y>t);
    const midpoint=(y+t)/2;
    close(y-midpoint,midpoint-t);
    close((y-t)/(t-y),-1);
  }
});
