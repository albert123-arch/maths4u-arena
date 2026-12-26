import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amCircleTangentsDeck as deck} from "../src/lib/public-am-circle-tangents-deck";
import {amCircleTangentsLabs,tangentTrial,normalEquation,closestRim,trialDirections,type AmCircleTangentsModel} from "../src/lib/public-am-circle-tangents-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

type Point=[number,number];
const close=(u:number,v:number)=>assert(Math.abs(u-v)<1e-8);
const dist=([x,y]:Point,[a,b]:Point)=>(x-a)**2+(y-b)**2;
const labAt=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return tangentTrial(q.model as AmCircleTangentsModel,q.seed);
};

test("0606 8.3 · gradients, contact equations, parallel tangents, external points",()=>{
  checkAdditionalHour(deck,"circles-equations-of-tangents",21,[
    "0.75,-4/3",.75,"~x=2~",-2,[1,-6,.75],
    [27,-.75],"~4x-3y=7~",[-.75,-2.5],"25/3,-25/4","The proposed line passes through the point.|The correct tangent is ~y=2~.","4/3,13/3",
    [-2,-4],-26,[-4,6],[-23,27],[10,50],
    [4,3],[-2,2],[4,2],[4,-1,5],[-2,25],[37,7],
    4,[2,6],[-.75,.75],24,"One tangent, ~x=-4~.",
    [-.75,3.25],27,"3,31/5"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"6/8","-8/6")&&ok(11,"8/6","26/6")&&ok(25,"3/4","-3/4")&&ok(30,"3","6.2"));
  for(const [n,...v] of [
    [1,.75,-.75],[2,-.75],[4,8],[5,-5,1,.75],[6,27,.75],[8,-.75,2.5],[9,25,-25],
    [11,-1,3],[12,-6,-2],[13,26],[14,-6,4],[15,23,27],[16,50,10],[17,3,4],[18,2,-2],[19,4,1],
    [20,4,-1,25],[21,-7,25],[22,-13,-1],[23,16],[24,2,3],[25,.75,.75],[26,18],[28,.75,3.25],[29,-23],[30,3,3.2]
  ])assert(!ok(n,...v.map(String)));
  assert.equal(labAt(3).equation,"x = 2");
  assert.equal(labAt(4).equation,"y = -2");
  assert.equal(labAt(7).equation,"4x-3y = 7");
  assert.deepEqual(labAt(10).next,[-5,-3]);
  assert.equal(labAt(11).equation,"4x-3y = -13");
  assert.equal(labAt(13).second,"3x+4y = -26");
  assert.equal(labAt(18).line,"4x-3y = -14");
  assert.equal(labAt(19).line,"3x+4y = -21");
  assert.equal(labAt(29).second,"3x+4y = 27");
  for(const p of labAt(30).contacts)close(p[0],6.2);
});

test("0606 8.3 · every grid position and line trial respects the radius and contact conditions",()=>{
  const tex=new Set<string>(),counts=new Set<number>();
  for(const model of Object.keys(amCircleTangentsLabs) as AmCircleTangentsModel[]){
    const lab=amCircleTangentsLabs[model];
    function scan(v:number[]){
      if(v.length<lab.fields.length){
        const [,lo,hi,step]=lab.fields[v.length];
        for(let i=lo;i<=hi;i+=step)scan([...v,i]);
        return;
      }
      const d=tangentTrial(model,v);
      assert.doesNotMatch(d.report+d.header+d.note+d.summary,/NaN|Infinity|undefined/);
      if(d.mode!==2)return;
      d.reason.forEach(t=>tex.add(t));
      const {P,Q,O,u,v:w,dx,dy,contacts,E,r}=d;
      if(d.outside){
        counts.add(contacts.length);
        assert.equal(contacts.length,dist(O,E)>r*r?2:dist(O,E)===r*r?1:0);
        for(const T of contacts){
          close(dist(O,T),r*r);
          close(dist(E,T),d.length2);
          close((T[0]-O[0])*(T[0]-E[0])+(T[1]-O[1])*(T[1]-E[1]),0);
        }
        return;
      }
      assert.equal(closestRim(u,w),v[1]);
      assert.equal(dist(P,O),25);
      assert.equal(dist(P,Q),100);
      assert.equal(P[0]+Q[0],2*O[0]);
      assert.equal(P[1]+Q[1],2*O[1]);
      const [x,y]=trialDirections[d.exact];
      assert.equal(x*u+y*w,0);
      if(d.test){
        close(dist(d.next,O),25);
        close((d.next[0]-P[0])*dy,(d.next[1]-P[1])*dx);
        assert.equal(d.dot===0,d.exact===v[2]);
        assert.equal(d.dot===0,dist(d.next,P)===0);
      }else if(d.foot){
        close(dist(d.M,O),(5+d.shifted/5)**2);
        close((d.M[0]-O[0])*dx+(d.M[1]-O[1])*dy,0);
        close(u*d.M[0]+w*d.M[1],u*P[0]+w*P[1]+d.shifted);
      }else close(d.dot,0);
    }
    scan([]);
  }
  for(const t of tex)katex.renderToString(t,{strict:"error",throwOnError:true});
  assert.deepEqual(counts,new Set([0,1,2]));
});

test("0606 8.3 · vertical and horizontal lines, normalisation, distances",()=>{
  assert.equal(normalEquation(-5,0,10),"x = -2");
  assert.equal(normalEquation(0,-5,-15),"y = 3");
  assert.equal(normalEquation(0,5,0),"y = 0");
  assert.equal(normalEquation(-3,-4,-24),"3x+4y = 24");
  assert.throws(()=>normalEquation(0,0,1),RangeError);
  close(dist(labAt(19).M,labAt(19).O),16);
  close(dist(labAt(22).M,labAt(22).O),5.2**2);
  assert.equal(tangentTrial("amContactFoot",[6,1,0,2]).line,"4x+3y = 37");
  for(const [x,y] of labAt(25).contacts)close((y/(x-5))**2,9/16);
  assert.equal(labAt(27).contacts.length,1);
});

test("0606 8.3 · six demonstrations and homework",()=>{
  function verify(O:Point,P:Point,u:number,v:number,c:number){
    assert.equal(u*P[0]+v*P[1],c);
    assert.equal((P[0]-O[0])*v,(P[1]-O[1])*u);
    assert.equal(dist(O,P),25);
  }
  verify([-1,2],[3,5],4,3,27);
  verify([1,-2],[4,2],3,4,20);
  verify([2,1],[5,5],3,4,35);
  verify([2,1],[-1,-3],3,4,-15);
  verify([1,1],[5,4],4,3,32);
  assert.equal(2*Math.sqrt(13**2-5**2),24);
  verify([0,1],[4,4],4,3,28);
  verify([2,-3],[5,1],3,4,19);
  verify([2,-3],[-1,-7],3,4,-31);
  assert.equal(dist([-2,4],[-8,4]),36);
  const ext=tangentTrial("amOutsideTangent",[1,6,10,2]);
  for(const [x,y] of ext.contacts){
    close(Math.abs(y/(x-10)),.75);
    close(Math.hypot(x-10,y),8);
  }
});
