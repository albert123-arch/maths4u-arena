import assert from "node:assert/strict";
import test from "node:test";
import {amModulusWavesDeck as deck} from "../src/lib/public-am-modulus-waves-deck";
import {cubicProbe,turnProbe,modulusWaveTrial,scaleProbe} from "../src/lib/public-am-modulus-waves-tools";
import {cubicPieces} from "../src/lib/public-am-cubic-graphs-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 1.4b · recover factors, zero spacing, periods and signs",()=>{
  checkAdditionalHour(deck,"functions-modulus-graphs",21,[
    [-2,0,2],"~x<-2~|~0<x<2~",[-3,3],[-2,1],"It becomes a flat minimum.",
    3,"~2(x+1)^2(x-2)~",[-3,3],[2,-8],8,
    [2,180],4,[45,135,225,315],"~\\pi/3~",7,[90,45],
    [3,1],"The heights at 0° and 180° are 1 and 3.",[30,150],[1,5],[270,0],
    [3,2],"~2\\cos 3x~","~2\\sin x~|~-2\\sin x~",[3,1],3,180,
    12,"Its maximum is 3.|Its period is 360°.|It has two zeros per turn.",[3,2]
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(1,"2","-2","0")&&ok(8,"3","-3")&&ok(13,"315","135","225","45")&&ok(19,"150","30"));
  for(const [n,...z] of [[1,-2,2],[3,3,-3],[4,1,-2],[6,-3],[8,3],[9,2,8],[10,4],[11,-2,360],[12,5],
    [13,45,225],[15,6],[16,0,45],[17,3,-1],[19,210,330],[20,-5,-1],[21,270,1],[22,3,4],
    [25,3,2],[26,6],[27,90],[28,6],[30,3,4]])assert(!ok(n,...z.map(String)));
});

test("Recover all four cubic cards and verify exact cubic segments on both sides of each root",()=>{
  const rules=[(x:number)=>x**3-4*x,(x:number)=>x**3-3*x+2,(x:number)=>x**3-3*x-2,(x:number)=>x**3];
  for(const [card,f] of rules.entries())for(const negative of [0,1]){
    for(let x=-2.5;x<=2.5;x+=.5){
      assert.equal(cubicProbe(226+72*x),x);
      const d=modulusWaveTrial("amFoldCubicSigns",[card,negative,x,1,2]);
      assert(d.kind==="cubic");
      assert.equal(d.y+0,(negative?-1:1)*f(x)+0);
      assert.equal(d.corners,[3,1,1,0][card]);
      for(const fold of [true,false]){
        const parts=cubicPieces(d.d,-2.5,2.5,fold);
        assert.equal(parts.length,d.zeros.length+1);
        for(const p of parts)for(const u of [0,.25,.5,.75,1]){
          const v=1-u,y=v**3*p.start+3*v*v*u*p.left+3*v*u*u*p.right+u**3*p.end;
          const expected=(negative?-1:1)*f(p.l*v+p.r*u);
          assert(Math.abs(y-(fold?Math.abs(expected):expected))<1e-9);
        }
      }
    }
    for(const scale of [1,2,3])for(const trial of [1,2,3]){
      const d=modulusWaveTrial("amReadCubic",[card,scale,trial,negative,2]);
      assert(d.kind==="cubic");
      assert.equal(d.mark,scale*Math.abs(f(d.x)));
      assert(d.mark>0);
      assert.equal(d.result==="Both graphs match",scale===trial);
      assert.equal(scaleProbe(120*trial-14),trial);
    }
  }
  assert.equal(scaleProbe(0),1);
  assert.equal(scaleProbe(440),3);
});

test("Signed waves, exact zeros, range and minimum period including all shift cases",()=>{
  for(let x=0;x<=360;x+=15)assert.equal(turnProbe(46+x),x);
  assert.equal(turnProbe(8),0);
  assert.equal(turnProbe(426),360);
  for(const family of [0,1])for(const a of [1,2,3])for(const b of [1,2,3]){
    for(const c of a===2&&b===1?[-3,-2,-1,0,1,2,3]:[0]){
      const wave=(t:number)=>a*(family?Math.cos:Math.sin)(t*b*Math.PI/180)+c;
      const image=(x:number)=>Math.abs(wave(x));
      const inputs=Array.from({length:361},(_,i)=>i),values=inputs.map(image);
      const zeros=inputs.filter(t=>image(t)<1e-9);
      const period=inputs.find(t=>t>0&&inputs.every(x=>Math.abs(image(x)-image(x+t))<1e-9));
      for(let x=0;x<=360;x+=15){
        const d=c?modulusWaveTrial("amShiftFold",[family,c,x,0,1,2]):
          modulusWaveTrial("amFoldCycles",[family,a,b,x,1,1,2]);
        assert(d.kind==="wave");
        assert(Math.abs(d.y-wave(x))<1e-9);
        assert(Math.abs(Math.min(...values)-d.low)<1e-9);
        assert(Math.abs(Math.max(...values)-d.high)<1e-9);
        assert.equal(d.period,period);
        assert.deepEqual(d.zeros,zeros);
      }
    }
  }
});

test("Each dashed wave has just one matching positive trial across a complete turn",()=>{
  for(let card=0;card<6;card++){
    let hits=0;
    for(const fn of [0,1])for(const a of [1,2,3])for(const b of [1,2,3]){
      const d=modulusWaveTrial("amReadCycles",[card,fn,a,b,1,2]);
      assert(d.kind==="wave");
      const y=(j:number,k:number,h:number,x:number)=>k*Math.abs(Math.sin(h*x*Math.PI/180+j*Math.PI/2));
      const match=Array.from({length:25},(_,i)=>15*i).every(x=>
        Math.abs(y(fn,a,b,x)-y(d.family,d.height,d.rate,x))<1e-9);
      assert.equal(d.result==="Both graphs match",match);
      if(match)hits++;
    }
    assert.equal(hits,1);
  }
});
