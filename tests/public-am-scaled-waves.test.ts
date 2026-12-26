import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amScaledWavesDeck as deck} from "../src/lib/public-am-scaled-waves-deck";
import {amScaledWavesLabs,sketchTrial,windowValues,sketchCards,fractionCards,snapQuarter,snapBoundary,snapSketchY,type AmScaledWavesModel} from "../src/lib/public-am-scaled-waves-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8,a+" vs "+b);
const r=(x:number)=>Math.PI*x/180;
const labAt=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return sketchTrial(q.model as AmScaledWavesModel,q.seed);
};

test("0606 10.3a · landmark placement, translations, restricted arcs and recovered rules",()=>{
  checkAdditionalHour(deck,"trig-scaled-waves",21,[
    [1,3,1],"1, −2, −5, −2, 1",[135,-4],[90,2],[1,-1,1],
    [180,-1],[90,270],"Its minimum is zero.|It touches the x-axis once.|Its midline is ~y=2~.",[1,7],[-3,-7],
    [180,3],[3,-4],[720,-2],[3,12],[720,2160],[270,540],"8/3,-5",
    [1,3],[-4,-1,2],"~3\\sqrt2/2-2~",[2,-1],[180,-3],
    [3,2,-1],"~y=4\\cos(3x)+2~",[2,.5,-3],[4,1.5],[5,.5,1],
    [60,-2],[-60,60],[2,2,1]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(17,"16/6","-5")&&ok(25,"2","1/2","-3")&&ok(26,"4","3/2")&&ok(27,"5","1/2","1"));
  for(const [n,...v] of [
    [1,0,2,0],[3,270,-4],[4,30,2],[5,1,3,1],[6,183,-4],[7,0,180],[9,-1,7],[10,-3,7],
    [11,45,3],[12,1,-4],[13,45,-2],[14,3,6],[15,90,270],[16,120,240],[17,3/8,-5],
    [18,-1,3],[19,2,-1,-4],[21,1,-1],[22,180,-5],[23,6,2,-1],[25,2,2,-3],[26,4,2/3],
    [27,5,2,1],[28,30,-2],[29,60,-60],[30,2,1,1]
  ])assert(!ok(n,...v.map(String)));
  assert.deepEqual(labAt(2).samples.map(p=>p.y),[1,-2,-5,-2,1]);
  assert.equal(labAt(17).angle(labAt(17).x),"8π/3");
  assert.equal(labAt(15).x,2160);
  close(labAt(20).min,3*Math.SQRT1_2-2);
  assert.deepEqual(labAt(21).samples.filter(p=>p.y===-1).map(p=>p.x),[-90,90]);
  assert.equal(labAt(22).min,-3);
  assert.equal(labAt(29).max,2);
  assert.equal(labAt(30).target,"2cos(2x) + 1");
});

test("0606 10.3a · all five laboratory controls and every marked point",()=>{
  const tex=new Set<string>(),identified=new Set<string>();
  for(const model of Object.keys(amScaledWavesLabs) as AmScaledWavesModel[]){
    const lab=amScaledWavesLabs[model];
    function scan(v:number[]){
      if(v.length<lab.fields.length){
        const [,lo,hi,step]=lab.fields[v.length];
        for(let i=lo;i<=hi;i+=step)scan([...v,i]);
        return;
      }
      const d=sketchTrial(model,v);
      assert.doesNotMatch(d.header+d.note+d.summary+d.report,/NaN|Infinity|undefined/);
      assert.equal(lab.result(v),d.report);
      if(d.mode!==2)return;
      d.reason.forEach(t=>tex.add(t));
      const f=(x:number)=>d.a*(d.fn?Math.cos:Math.sin)(r(x*d.b))+d.c;
      for(const {x,y} of d.samples){
        assert(x>=d.lo&&x<=d.hi);
        close(y,f(x));
        assert(y>=d.min&&y<=d.max);
      }
      if(!d.crop){
        assert.equal(d.samples.length,5);
        close(d.samples[0].y,d.samples[4].y);
        close(d.samples[4].x*d.b,360);
        close((d.max-d.min)/2,d.a);
        close((d.max+d.min)/2,d.c);
      }
      if(d.sketch||d.frac){
        close(d.x*d.b,d.index*90);
        close(d.y,f(d.x));
        assert.equal(snapQuarter(46+d.index*90),d.index);
      }
      if(d.sketch){
        assert.equal(snapSketchY(180-v[2]*12),v[2]);
        assert.equal(d.hit,d.y===v[2]);
      }
      if(d.fit){
        const [i,a,b,c]=d.trial;
        const matches=[0,11,17,23].every(x=>Math.abs(f(x)-(a*(i?Math.cos:Math.sin)(r(b*x))+c))<1e-8);
        assert.equal(d.hit,matches);
        if(matches)identified.add(d.target);
      }
    }
    scan([]);
  }
  assert.equal(identified.size,sketchCards.length);
  for(const t of tex)katex.renderToString(t,{strict:"error",throwOnError:true});
});

test("0606 10.3a · fractional scales and restricted ranges verified by independent samples",()=>{
  assert.deepEqual(fractionCards.slice(0,5).map(w=>1/w[2]),[2,3,4,6,8]);
  const q=sketchTrial("amFractionWave",[9,1,1,2]);
  assert.equal(q.angle(q.x),"3π/5");
  assert.match(q.reason[0],/frac\{3\\pi\}\{5\}/);
  for(const w of sketchCards)for(let l=-6;l<=0;l++)for(let h=1;h<=6;h++){
    const [fn,a,b,c]=w,lo=45*l/b,hi=45*h/b;
    const d=windowValues(w,lo,hi);
    const ys=Array.from({length:(h-l)*45+1},(_,i)=>a*(fn?Math.cos:Math.sin)(r(45*l+i))+c);
    close(d.min,Math.min(...ys));
    close(d.max,Math.max(...ys));
    close(d.samples[0].x,lo);
    close(d.samples.at(-1)!.x,hi);
    assert.equal(snapBoundary(226+30*l),l);
    assert.equal(snapBoundary(226+30*h),h);
  }
});

test("0606 10.3a · examples, one-sided endpoints and independent sketch checks",()=>{
  const points=(fn:number,a:number,b:number,c:number)=>windowValues([fn,a,b,c],0,360/b).samples;
  assert.deepEqual(points(0,2,3,-1).map(p=>p.y),[-1,1,-1,-3,-1]);
  close(3*Math.sin(r(270))+3,0);
  assert.deepEqual(points(1,2,1.5,1).map(p=>p.x),[0,60,120,180,240]);
  close(5*Math.cos(r(60))+1,3.5);
  assert.deepEqual(points(1,4,4,1).map(p=>p.y),[5,1,-3,1,5]);
  close(2*Math.sin(r(240*.75))+1,1);
  const task=points(1,3,.75,-1);
  assert.deepEqual(task.map(p=>p.x),[0,120,240,360,480]);
  assert.deepEqual(task.map(p=>p.y),[2,-1,-4,-1,2]);
  const sub=windowValues([0,4,2,1],-45,0);
  assert.deepEqual([sub.min,sub.max],[-3,1]);
  const recovered=points(0,5,1/3,2);
  assert.deepEqual(recovered.map(p=>p.y),[2,7,2,-3,2]);
  close(r(recovered[4].x),6*Math.PI);
});
