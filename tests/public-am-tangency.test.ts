import test from "node:test";
import assert from "node:assert/strict";
import {amTangencyDeck as d} from "../src/lib/public-am-tangency-deck";
import {tangencyData,type AmTangencyModel} from "../src/lib/public-am-tangency-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(u:number,v:number)=>assert(Math.abs(u-v)<1e-8,u+" versus "+v);
const integers=(lo:number,hi:number)=>Array.from({length:hi-lo+1},(_,i)=>lo+i);
function count(a:number,b:number,c:number,m:number,k:number){
  // The stationary vertical separation tests intersection independently of D.
  const x=(m-b)/(2*a);
  const side=a*((a*x*x+b*x+c)-(m*x+k));
  return Math.abs(side)<1e-10?1:side<0?2:0;
}

test("0606 2.3b all answers, parameter choices, matching and boundary conditions",()=>{
  const slopes=integers(-6,6),last=integers(-3,3).map(m=>count(1,0,3,m,2));
  const disc=(a:number,b:number,c:number)=>b*b-4*a*c;
  checkAdditionalHour(d,"quadratics-simultaneous-tangency",21,[
    [2-5,3-1],[1,2],"~2x^2-2x+3=0~",[2,4*2-3],
    "The difference is a perfect square.|The line touches the curve.",
    [disc(1,-3,2),count(1,-4,6,-1,4)],[-1,-4+6],disc(2,-4,3),[2,-2].map(m=>count(1,2,-1,m,-2)),disc(3,6,3),
    3-1,"~k>-2~",[7,8,9].map(k=>count(-1,2,4,-2,k)),[2-9/4,3/2],
    integers(-6,4).filter(k=>count(1,4,1,0,k)>0).length,Math.floor(-7/4)+1,
    3-(-1)*2,slopes.filter(m=>count(1,0,0,m,-4)===1),-2,"There are always two distinct intersections.",
    "~0<m<4~",slopes.filter(m=>count(-1,0,4,m,5)===1),
    [3-2,2-1],[1-2*4,-2],3-(-1),2+3,0,
    [disc(2,-4,1),count(2,1,3,5,2)],[6-1,1,5-2],[2,1,0].map(n=>last.filter(x=>x===n).length)
  ]);
  assert(assess(d.fullLesson[13],["-1/4","3/2"]).correct);
  assert(!assess(d.fullLesson[13],["-1/4","3/0"]).correct);
  assert(!assess(d.fullLesson[29],["2","3","2"]).correct);
  for(let p=-8;p<=8;p+=0.25){
    assert.equal(count(1,-2,7,4,p)===2,p>-2);
    assert.equal(count(1,0,0,p,3),2);
    assert.equal(count(1,0,0,p,-p)===0,p>0&&p<4);
  }
  for(let x=0;x<=4;x+=0.25)assert(2*x+5-(-x*x+4*x+1)>=3);
  assert.equal(count(1,3,2,1,1),1);
  assert.equal(count(2,4,1,-4,-7),1);
  assert.deepEqual(tangencyData("amMeet",d.fullLesson[26].seed).onCurve.filter(p=>Math.abs(p.x)<=1),[]);
});

function verify(model:AmTangencyModel,values:number[]){
  const t=tangencyData(model,values);
  assert.equal(t.roots.length,count(t.a,t.b,t.c,t.m,t.k));
  assert.equal(t.D,t.delta.D);
  assert.doesNotMatch(t.report,/NaN|undefined|Infinity/);
  for(const x of [-2,-0.5,0,2.5])close(t.f(x)-t.line(x),t.delta.f(x));
  for(const {x,y} of t.onCurve){
    close(t.f(x),y);
    close(t.delta.f(x),0);
    assert(Math.abs(x)<t.width);
    if(!t.difference)assert(Math.abs(y)<t.height);
  }
  if(t.roots.length===1){
    close(2*t.a*t.roots[0]+t.b,t.m);
    close(t.k,t.threshold);
  }
  return t;
}

test("0606 2.3b switching views preserves intersection inputs for both orientations and all stretches",()=>{
  for(const down of [0,1])for(const stretch of [1,2,3])for(const b of [-4,-1,0,4])for(const c of [-8,0,8]){
    for(const m of integers(-6,6))for(const k of [-12,-3,0,3,12]){
      const seed=[down,b,c,m,k,stretch];
      const plot=verify("amMeet",[...seed,0]),gap=verify("amMeet",[...seed,1]);
      assert.equal(plot.width,gap.width);
      assert.deepEqual(plot.roots,gap.roots);
    }
  }
});

test("0606 2.3b the contact button reaches every parallel family boundary and both sides classify correctly",()=>{
  for(const down of [0,1])for(const b of integers(-4,4))for(const c of integers(-8,8))for(const m of integers(-6,6)){
    const seed=[down,b,c,m];
    const k=tangencyData("amParallel",[...seed,0,0]).threshold;
    assert(k>=-33&&k<=33&&Number.isInteger(k*4));
    assert.equal(verify("amParallel",[...seed,k,0]).roots.length,1);
    if(k> -33)assert.equal(verify("amParallel",[...seed,k-0.25,0]).roots.length,down?2:0);
    if(k<33)assert.equal(verify("amParallel",[...seed,k+0.25,0]).roots.length,down?0:2);
  }
});

test("0606 2.3b the pivot stays on each line and in the visible window",()=>{
  for(const down of [0,1])for(const m of integers(-6,6))for(const p of integers(-3,3))for(const q of integers(-8,8)){
    const v=verify("amPivot",[down,-2,5,m,p,q,0]);
    close(v.line(p),q);
    assert(Math.abs(p)<v.width&&Math.abs(q)<v.height);
  }
});
