import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amAmplitudePeriodDeck as deck} from "../src/lib/public-am-amplitude-period-deck";
import {amAmplitudePeriodLabs,cycleTrial,waveAngle,waveName,waveRates,waveValue,waveTrace,snapCycle,snapHeight,tangentCuts,type AmAmplitudePeriodModel} from "../src/lib/public-am-amplitude-period-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8,a+" vs "+b);
const r=(x:number)=>Math.PI*x/180;

test("0606 10.2 · cycles, midlines, scales and tangent spacing",()=>{
  checkAdditionalHour(deck,"trig-periodic-graphs",21,[
    "90° and 270°",[360,720],[540,360],"~2\\pi~|~4\\pi~",[.5,-.5],
    [5,4],[-4,2],"Amplitude|Period",[-7,5],[1,4],
    120,"240,4/3",[720,3],2,4,6,
    [180,4],"The branches have no upper or lower bound.","1/3,60",[120,1.5],"~\\sin(2x)~|~4\\cos(2x)~|~3\\tan x~",
    [5,120],[180,4],"Multiply every y-value by 6.|Replace cosine by sine.",[45,-2],[2,3],[6,3],
    [5,-7],[360,2],[4,3,120]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"1/2","-1/2")&&ok(12,"240","8/6")&&ok(19,"2/6","60")&&ok(20,"120","3/2"));
  for(const [n,...v] of [
    [2,180,360],[3,360,180],[5,.5,.5],[6,10,4],[7,-4,-2],[9,-13,11],[10,1,1],[11,1080],[12,540,3],
    [13,180,12],[14,.5],[15,.25],[16,12],[17,360,2],[19,2/3,120],[20,120,3],[22,3,72],[23,45,4],
    [25,90,-2],[26,2,6],[27,6,12],[28,3,-5],[29,720,4],[30,8,3,120]
  ])assert(!ok(n,...v.map(String)));
});

test("0606 10.2 · all cursor, period, height and comparison settings",()=>{
  const formulas=new Set<string>();
  for(const model of Object.keys(amAmplitudePeriodLabs) as AmAmplitudePeriodModel[]){
    const lab=amAmplitudePeriodLabs[model];
    function scan(v:number[]){
      if(v.length<lab.fields.length){
        const [,lo,hi,step]=lab.fields[v.length];
        for(let n=lo;n<=hi;n+=step)scan([...v,n]);
        return;
      }
      const d=cycleTrial(model,v);
      assert.doesNotMatch(d.report+d.header+d.note+d.summary,/NaN|Infinity|undefined/);
      d.reason.forEach(t=>formulas.add(t));
      const f=[Math.sin,Math.cos,Math.tan][d.fn];
      close(d.b*d.t,d.tan?180:360);
      for(const x of [13,23,53])close(f(r(d.b*x)),f(r(d.b*(x+d.t))));
      if(d.probe){
        close(d.y1,f(r(d.first)));
        close(d.y2,f(r(d.second)));
        assert.equal(d.repeats,[0,90].every(x=>Math.abs(f(r(x))-f(r(x+d.gap)))<1e-8));
        assert.equal(d.same,Math.abs(f(r(d.first))-f(r(d.second)))<1e-8);
        assert.equal(snapCycle(46+d.first/2),d.first);
      }
      if(d.tan){
        assert.match(d.summary,/no amplitude/);
        assert.deepEqual(tangentCuts(d.b,d.lo,d.hi),[d.t/2,1.5*d.t]);
      }else{
        const peak=(d.fn===0?90:0)/d.b;
        close(d.a*f(r(peak*d.b))+d.c,d.max);
        close(d.a*f(r((peak+d.t/2)*d.b))+d.c,d.min);
        close((d.max-d.min)/2,d.a);
        if(d.range)assert.equal(snapHeight(180-d.max*10,d.c),d.a);
      }
    }
    scan([]);
  }
  for(const f of formulas)katex.renderToString(f,{throwOnError:true,strict:"error"});
});

test("0606 10.2 · graph paths stay on their branches and show correct units",()=>{
  for(const a of [1,2,3,4,5,6])for(const b of waveRates)for(const fn of [0,1,2]){
    const hi=fn===2?360/b:720,limit=fn===2?7:6;
    const pieces=waveTrace(fn,a,b,0,0,hi,limit);
    assert.equal(pieces.length,fn===2?3:1);
    for(const piece of pieces){
      assert(piece.length>1);
      let prev=-1;
      for(const [x,y] of piece){
        assert(x>prev&&x>=0&&x<=hi+1e-7&&Math.abs(y)<=limit+1e-7);
        close(y,a*[Math.sin,Math.cos,Math.tan][fn](r(b*x)));
        prev=x;
      }
      if(fn===2)for(const pole of tangentCuts(b,0,hi)){
        assert(pole<piece[0][0]||pole>piece.at(-1)![0]);
        assert.equal(waveValue(fn,a,b,0,pole),null);
      }
    }
  }
  assert.equal(waveName(0,3,1.5,-2),"3sin(3x/2) − 2");
  assert.equal(waveAngle(22.5,true),"π/8");
  assert.equal(waveAngle(240,true),"4π/3");
  assert.equal(waveAngle(720,true),"4π");
  assert.equal(waveAngle(-135,true),"−3π/4");
  assert.deepEqual(tangentCuts(2,-135,135),[-135,-45,45,135]);
});

test("0606 10.2 · demonstrations and independent tasks",()=>{
  close(Math.cos(r(90)),Math.cos(r(270)));
  close(Math.cos(0)-Math.cos(Math.PI),2);
  close(7+4,11);
  close(7-4,3);
  close(r(720)/2,2*Math.PI);
  assert.deepEqual(tangentCuts(2,0,180),[45,135]);
  close(3*Math.sin(r(2*45)),3);
  close((7-(-3))/2,5);
  close(300-60,240);
  close((5+(-9))/2,-2);
  close((5-(-9))/2,7);
  close(215-35,180);
  close(4*Math.PI/(2*Math.PI),2);
  close(4*Math.PI/(2*Math.PI/1.5),3);
  assert.deepEqual(tangentCuts(4,0,90).map(a=>waveAngle(a,true)),["π/8","3π/8"]);
});
