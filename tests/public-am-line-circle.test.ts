import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amLineCircleDeck as deck} from "../src/lib/public-am-line-circle-deck";
import {amLineCircleLabs,lineCut,sectionTrial,type AmLineCircleModel} from "../src/lib/public-am-line-circle-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(x:number,y:number)=>assert(Math.abs(x-y)<1e-8,x+" vs "+y);
const labAt=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return sectionTrial(q.model as AmLineCircleModel,q.seed);
};

test("0606 8.2 · coordinates, contact, chords and moving lines",()=>{
  checkAdditionalHour(deck,"circles-intersections-with-a-line",21,[
    [-4,2],[-2,6],[7,-2],"~y=3~",[3,15],
    [-4,-3],[-1,1],"~(-1,7)~|~(3,-1)~",[-4,3],"~(-u,-u)~ and ~(u,u)~",[-1,-1],
    [28,2],[-2,2],[-36,0],"Tangent at ~(-1,-1)~",[.2,.4],
    8,[-.5,.5,98],20,[18,8],"~y=2x~",[-4,4],
    [-4,4],"~-1<k<7~",[-9,1],19,"~k<-17~ or ~k>3~",[-6,2],[3,5],[-1,9]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"2","-4")&&ok(16,"2/10","4/10")&&ok(18,"-2/4","1/2","98")&&ok(30,"9","-1"));
  for(const [n,...v] of [
    [1,-3,3],[2,-4,4],[3,-2,7],[5,3,16],[6,-4,4],[7,1,1],[9,-4,-1],[11,4,4],
    [12,7,2],[13,2,-2],[14,36,2],[16,-1,-2],[17,4],[18,.5,-.5,98],[19,5],
    [20,18,2],[22,-3,3],[23,0,4],[25,-8,0],[26,21],[28,-2,6],[29,-4,-2],[30,-9,1]
  ])assert(!ok(n,...v.map(String)));
  assert.deepEqual(labAt(1).points,[[-4,6],[2,6]]);
  assert.deepEqual(labAt(2).points,[[2,-2],[2,6]]);
  assert.deepEqual(labAt(8).points,[[-1,7],[3,-1]]);
  assert.deepEqual([12,13,14].map(n=>labAt(n).delta),[28,0,-36]);
  assert.deepEqual(labAt(15).points,[[-1,-1]]);
  close(labAt(16).points[1][1],.4);
  close(labAt(18).length**2,98);
  close(labAt(19).distance2,20);
  close(labAt(20).length**2,8);
  assert.deepEqual(labAt(29).points,[[-4,-2],[3,5]]);
});

test("0606 8.2 · every editable graph matches the independent perpendicular distance and equations",()=>{
  const formulas=new Set<string>(),counts=new Set<number>();
  for(const model of Object.keys(amLineCircleLabs) as AmLineCircleModel[]){
    const lab=amLineCircleLabs[model];
    function scan(v:number[]){
      if(v.length<lab.fields.length){
        const [,lo,hi,step]=lab.fields[v.length];
        for(let i=lo;i<=hi;i+=step)scan([...v,i]);
        return;
      }
      const d=sectionTrial(model,v);
      assert.doesNotMatch(d.report+d.summary+d.line,/NaN|Infinity|undefined|\+-/);
      if(d.mode!==2)return;
      const {a,b,s,m,k,vertical,foot,points}=d;
      d.reason.forEach(t=>formulas.add(t));
      const value=vertical?(k-a)**2:(m*a+k-b)**2/(1+m*m);
      close(value,d.distance2);
      assert.equal(points.length,value<s?2:value===s?1:0);
      counts.add(points.length);
      if(vertical)close(foot[1],b);
      else close((foot[0]-a)+m*(foot[1]-b),0);
      for(const [x,y] of points){
        close((x-a)**2+(y-b)**2,s);
        if(vertical)close(x,k);
        else close(y,m*x+k);
        const root=vertical?y:x;
        close(d.A*root**2+d.B*root+d.C,0);
      }
      if(points.length===2){
        const [[x,y],[u,w]]=points;
        close((x+u)/2,foot[0]);
        close((y+w)/2,foot[1]);
        close(Math.hypot(x-u,y-w),d.length);
        close(d.length**2,4*(s-value));
      }else close(d.length,0);
      if(d.moving){
        assert(Number.isInteger(d.lower)&&Number.isInteger(d.upper)&&d.lower>=-18&&d.upper<=18);
        assert.equal(points.length,k===d.lower||k===d.upper?1:k>d.lower&&k<d.upper?2:0);
      }
    }
    scan([]);
  }
  assert.deepEqual(counts,new Set([0,1,2]));
  for(const tex of formulas)katex.renderToString(tex,{strict:"error",throwOnError:true});
});

test("0606 8.2 · both boundaries and strict inequalities",()=>{
  for(const [n,l,h] of [[23,-4,4],[24,-1,7],[25,-9,1],[26,-6,14],[27,-17,3],[30,-1,9]]){
    const d=labAt(n);
    assert.deepEqual([d.lower,d.upper],[l,h]);
    const cut=(k:number)=>lineCut(d.a,d.b,d.s,d.m,k);
    assert.deepEqual([l-1,l,d.central,h,h+1].map(k=>cut(k).points.length),[0,1,2,1,0]);
    close(cut(d.central).length,2*Math.sqrt(d.s));
  }
  const {a,b,s,m}=labAt(26);
  assert.equal(Array.from({length:37},(_,i)=>i-18).filter(k=>lineCut(a,b,s,m,k).length>0).length,19);
  for(const k of [-4,4])close(lineCut(0,0,25,0,k).length,6);
});

test("0606 8.2 · demonstrations and homework",()=>{
  assert.deepEqual(lineCut(2,-1,25,0,2).points,[[-2,2],[6,2]]);
  assert.deepEqual(lineCut(0,0,13,1,-1).points,[[-2,-3],[3,2]]);
  assert.equal(lineCut(0,0,8,1,2).delta,48);
  assert.equal(lineCut(0,0,25,0,-4).length,6);
  for(const k of [-10,10])assert.equal(lineCut(0,0,20,2,k).delta,0);
  assert.deepEqual(lineCut(0,0,9,-1,3).points,[[0,3],[3,0]]);
  const bridge=lineCut(0,0,25,2,-5);
  assert.deepEqual(bridge.points,[[0,-5],[4,3]]);
  close(bridge.length,4*Math.sqrt(5));
  for(const k of [-2,2])assert.equal(lineCut(1,1,2,1,k).delta,0);
  assert.equal(lineCut(1,1,2,1,0).points.length,2);
  assert.equal(lineCut(1,1,2,0,-1,true).points.length,0);
});
