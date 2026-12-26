import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amMixedCircularDeck as deck} from "../src/lib/public-am-mixed-circular-deck";
import {amMixedCircularLabs,mixedExperiment,lensCases,lensGeometry,tangentSlice,type AmMixedCircularModel} from "../src/lib/public-am-mixed-circular-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
const labAt=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return mixedExperiment(q.model as AmMixedCircularModel,q.seed);
};

test("0606 9.1f · one hour, seven examples, overlap, changing constraints and boundary checks",()=>{
  checkAdditionalHour(deck,"circular-multistep-circular-models",21,[
    "2/3,8",[8,1.855],[22.36,18.55],"~256\\pi/3+32\\sqrt3~",99.92,
    [5,24],[1.855,1.287],"~6\\alpha+8\\beta~",26.57,
    "Angle APO is obtuse.|The overlap arc at P is a major arc.",
    [3,20],"1/9,1/3",8,5,[2,5],[82.5,43],[4,2],"It is impossible because the angle exceeds a full turn.",
    [10,5],"~8\\tan(0.7)~|~8/\\cos(0.7)-8~|~5.6~",4.55,20.45,
    [12,3],[56,2],[308,18],[4,64],"It decreases by ~(2-\\pi/2)r~.","148.90",[10,84],[187.73,57.42]
  ]);
  assert.equal(deck.groups.length,7);
  assert.equal(deck.groups.at(-1)?.start,28);
  const ok=(n:number,...a:string[])=>assess(deck.fullLesson[n-1],a).correct;
  assert(ok(1,"4/6","8")&&!ok(1,"1/3","4")&&!ok(2,"4","1.855")&&!ok(3,"18.55","22.36"));
  assert(!ok(5,"25.74")&&!ok(6,"9","12")&&!ok(7,"1.287","1.855")&&!ok(9,"74.57"));
  assert(!ok(11,"3","12")&&!ok(12,"1/3","1/9")&&!ok(13,"6")&&!ok(14,"4"));
  assert(!ok(15,"2","9")&&!ok(16,"82.5","33")&&!ok(17,"4","4")&&!ok(19,"10","10"));
  assert(!ok(21,"9.11")&&!ok(22,"26.45")&&!ok(23,"6","3")&&!ok(24,"64","2"));
  assert(!ok(25,"308","36")&&!ok(26,"4","72")&&!ok(28,"148.9")&&ok(28,"148.90"));
  assert(!ok(29,"4","84")&&!ok(30,"187.73","69.42"));
  for(const n of [3,30])assert.equal(labAt(n).answer,deck.fullLesson[n-1].answer);
  assert.equal(labAt(5).lens!.unionEdge.toFixed(2),"99.92");
  assert.equal(labAt(9).lens!.area.toFixed(2),"26.57");
  assert.equal(labAt(21).gap!.area.toFixed(2),"4.55");
  assert.equal(labAt(22).gap!.boundary.toFixed(2),"20.45");
  assert.equal(labAt(28).lens!.unionArea.toFixed(2),"148.90");
});

test("0606 9.1f · compare each overlap against two segment areas",()=>{
  const section=(r:number,t:number)=>r*r*(t-Math.sin(t))/2;
  for(const [r,s,d] of [...lensCases,...Array.from({length:15},(_,i)=>[10,10,i+4])]){
    const g=lensGeometry(r,s,d);
    close(Math.hypot(g.h,g.x),r);
    close(Math.hypot(g.h,d-g.x),s);
    close(Math.cos(g.a/2),(r*r+d*d-s*s)/(2*r*d));
    close(Math.cos(g.b/2),(s*s+d*d-r*r)/(2*s*d));
    close(g.area,section(r,g.a)+section(s,g.b));
    close(g.unionArea+g.area,Math.PI*(r*r+s*s));
    close(g.unionEdge+g.edge,2*Math.PI*(r+s));
    close(g.area,lensGeometry(s,r,d).area);
    assert(g.area>0&&g.area<Math.PI*Math.min(r,s)**2);
    assert(g.h>0&&g.a>0&&g.b>0);
  }
  assert(lensGeometry(6,3,4).b>Math.PI);
  assert(lensGeometry(10,17,13).a>Math.PI);
  close(lensGeometry(5,4,3).b,Math.PI);
  for(const d of [0,3,13,20])assert.throws(()=>lensGeometry(5,8,d),RangeError);
});

test("0606 9.1f · all trial values, exact ratios, overlays and boundary choices",()=>{
  const read=(s:string)=>{
    const [p,q="1"]=s.split("/");
    return +p/+q;
  };
  const seen=new Set<string>();
  for(const [key,lab] of Object.entries(amMixedCircularLabs)){
    function scan(v:number[]){
      if(v.length<lab.fields.length){
        const [,lo,hi,step]=lab.fields[v.length];
        for(let i=lo;i<=hi;i+=step)scan([...v,i]);
        return;
      }
      const d=mixedExperiment(key as AmMixedCircularModel,v);
      assert.equal(d.report,lab.result(v));
      assert.doesNotMatch(d.header+d.report,/Infinity|NaN|undefined/);
      for(const tex of d.reason)if(!seen.has(tex)){
        katex.renderToString(tex,{strict:"error",throwOnError:true});
        seen.add(tex);
      }
      if(d.mode!==2)return;
      if(d.lens){
        const g=d.lens;
        assert.equal(d.answer,[d.whole?g.unionArea:g.area,d.whole?g.unionEdge:g.edge].map(n=>n.toFixed(2)).join(","));
        if(d.equal)close(g.a,g.b);
      }else if(d.fixed){
        assert.equal(d.feasible,d.u<Math.PI*d.v*d.v);
        if(d.feasible)close(read(d.answer)*d.v*d.v/2,d.u);
        else assert.equal(d.answer,"impossible");
      }else if(d.band){
        const angle=read(d.answer),r=d.u/angle,R=(d.u+d.v)/angle;
        assert(angle>0&&angle<2*Math.PI);
        close(R-r,d.w);
        close((R*R-r*r)*angle/2,(2*d.u+d.v)*d.w/2);
      }else if(d.gap){
        const g=d.gap;
        close(g.op,Math.hypot(d.u,g.tangent));
        close(g.area+d.u*g.arc/2,g.tangent*d.u/2);
        assert(g.area>0&&g.boundary>g.arc);
        assert.equal(d.answer,[g.area,g.boundary].map(n=>n.toFixed(2)).join(","));
      }else{
        const {u:W,v:H,w:r,z:n}=d;
        assert(r<W&&r<H&&2*r<Math.hypot(W,H));
        const area=W*H-n*Math.PI*r*r/4,edge=2*(W+H)+n*r*(Math.PI/2-2);
        assert.equal(d.answer,area.toFixed(2)+","+edge.toFixed(2));
      }
    }
    scan([]);
  }
});

test("0606 9.1f · feasibility and fixed measurements",()=>{
  assert.equal(mixedExperiment("amFixedSector",[54,4,2]).answer,"impossible");
  assert.equal(mixedExperiment("amFixedSector",[54,5,2]).answer,"108/25");
  assert.equal(mixedExperiment("amFixedSector",[48,6,2]).angle,8/3);
  close(12+96/6,16+96/8);
  close((18-10)/4,2);
  assert(13/2>2*Math.PI);
  close(tangentSlice(5,Math.PI/3).op,10);
  close(8*Math.tan(.7)+8/Math.cos(.7)-8+5.6,tangentSlice(8,.7).boundary);
  assert(2>Math.PI/2);
});

test("0606 9.1f · seven examples and independent study",()=>{
  const g=lensGeometry(6,6,6);
  close(g.area,24*Math.PI-18*Math.sqrt(3));
  close(g.unionArea,48*Math.PI+18*Math.sqrt(3));
  assert.equal(lensGeometry(5,7,8).edge.toFixed(2),"19.81");
  assert.equal(72/36,2);
  assert.equal(72/144,.5);
  assert.equal((8+14)*3/2,33);
  close(tangentSlice(6,Math.PI/4).area,18-9*Math.PI/2);
  close(tangentSlice(6,Math.PI/4).boundary,6*Math.sqrt(2)+3*Math.PI/2);
  assert.equal(mixedExperiment("amCornerCuts",[16,10,4,1,2]).answer,"147.43,50.28");
  close(3*(6+15)/2,3*(25-4)/2);
  assert.equal(mixedExperiment("amEqualLens",[10,16,0,2]).answer,"32.70,25.74");
  close(4*(12+20)/2,64);
  close(12/2,6);
  close(20/2,10);
  assert.equal(mixedExperiment("amCornerCuts",[20,14,4,2,2]).answer,
    (280-8*Math.PI).toFixed(2)+","+(52+4*Math.PI).toFixed(2));
});
