import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amCircleConditionsDeck as deck} from "../src/lib/public-am-circle-conditions-deck";
import {amCircleConditionsLabs,conditionTrial,throughThree,type AmCircleConditionsModel} from "../src/lib/public-am-circle-conditions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

type Pair=[number,number];
const close=(x:number,y:number)=>assert(Math.abs(x-y)<1e-8);
const dist=([a,b]:Pair,[x,y]:Pair)=>(x-a)**2+(y-b)**2;
const labAt=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return conditionTrial(q.model as AmCircleConditionsModel,q.seed);
};

test("0606 8.1b · conditions, exact centres, number of possibilities and exit",()=>{
  checkAdditionalHour(deck,"circles-equations-of-circles",21,[
    [25,-12],"~(x+4)^2+(y-1)^2=34~",[-6,2],[6,8],[4,2,-35],
    [-1,3,13],[3.5,1.5,6.5],[-6,5],"The centre is ~(3,-1)~.|The equation is ~x^2+y^2-6x+2y=0~.",[13,-3],
    [0,18],[1,20],[-3,4],[1,10],18,0,[-3,5],[-5,1],5,
    "~AB^2=32>16=(2r)^2~",[0,3],[0,3],[1,2,10],[1.5,16.25],
    "The centre is the origin.|AC is a diameter.|AB is perpendicular to BC.",[-1,2,10],"They are distinct parallel lines.",
    [-2,2,10],[2,8],[1,3,10]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"2","-6")&&ok(7,"14/4","3/2","13/2")&&ok(17,"5","-3")&&ok(24,"3/2","130/8"));
  for(const [n,...v] of [
    [1,5,-12],[3,6,2],[4,3,4],[5,4,2,35],[6,-1,3,52],[7,3,1,6],[8,0,-1],[10,26,-3],[11,0,9],
    [12,1,16],[13,-3,16],[14,1,5],[15,72],[16,1],[17,-5,3],[18,1,1],[19,10],[21,4,-5],
    [22,0,9],[23,1,1,10],[24,3,65],[26,1,-2,10],[28,2,-2,10],[29,2,4],[30,3,1,10]
  ])assert(!ok(n,...v.map(String)));
  assert.deepEqual(labAt(6).centres,[[-1,3]]);
  assert.equal(labAt(10).r2,13);
  assert.deepEqual(labAt(17).centres,[[0,5],[0,-3]]);
  assert.equal(labAt(20).centres.length,0);
  assert.deepEqual(labAt(21).centres,[[0,3],[4,-5]]);
  assert.equal(labAt(24).summary,"O (3/2, 1) · r² = 65/4");
  assert.equal(labAt(27).centres.length,0);
  assert.deepEqual(labAt(30).centres,[[1,3]]);
});

test("0606 8.1b · every trial checks both ends, optional third point, and degenerate cases",()=>{
  const seen=new Set<string>(),counts=new Set<number>();
  for(const model of Object.keys(amCircleConditionsLabs) as AmCircleConditionsModel[]){
    const lab=amCircleConditionsLabs[model];
    function scan(v:number[]){
      if(v.length<lab.fields.length){
        const [,lo,hi,step]=lab.fields[v.length];
        for(let i=lo;i<=hi;i+=step)scan([...v,i]);
        return;
      }
      const d=conditionTrial(model,v);
      assert.doesNotMatch(d.report+d.summary,/NaN|Infinity|undefined/);
      if(d.mode!==2)return;
      const {A,B,C,centres,r2,midpoint}=d;
      for(const tex of d.reason)seen.add(tex);
      for(const p of centres){
        assert(r2>0);
        close(dist(p,B),r2);
        if(d.pin)assert.deepEqual(p,A);
        else{
          close(dist(p,A),r2);
          close(dist(p,midpoint)+dist(A,B)/4,r2);
        }
        if(d.three)close(dist(p,C),r2);
      }
      if(d.diameter)close(r2*4,dist(A,B));
      if(d.diameter||d.pin)assert.equal(centres.length,Number(dist(A,B)>0));
      if(d.possible){
        const length=Math.hypot(A[0]-B[0],A[1]-B[1]);
        assert.equal(centres.length,length>2*d.t?0:length===2*d.t?1:2);
        counts.add(centres.length);
        if(centres.length===2)close(dist(centres[0],centres[1]),4*r2-dist(A,B));
      }
      if(d.slide)assert.equal(centres.length,1);
      if(d.three){
        const cross=(A[0]-C[0])*(B[1]-C[1])-(A[1]-C[1])*(B[0]-C[0]);
        assert.equal(centres.length,Number(cross!==0));
        if(cross){
          const radius2=dist(A,B)*dist(A,C)*dist(B,C)/(4*cross*cross);
          close(r2,radius2);
          assert.equal(throughThree(B,C,A)?.squareText,throughThree(C,A,B)?.squareText);
        }
      }
    }
    scan([]);
  }
  assert.deepEqual(counts,new Set([0,1,2]));
  for(const tex of seen)katex.renderToString(tex,{strict:"error",throwOnError:true});
});

test("0606 8.1b · what a second constraint decides",()=>{
  for(const [id,step,x,y,s] of [[1,3,0,4,18],[2,-2,0,1,20],[3,2,-3,3,16],[4,1,1,1,10],[5,0,2,0,18]]){
    const d=conditionTrial("amBisectPair",[id,step,2]);
    assert.deepEqual(d.centres,[[x,y]]);
    assert.equal(d.r2,s);
    assert.equal(conditionTrial("amBisectPair",[id,-step,2]).r2,s);
  }
  for(let t=-4;t<=4;t++)assert.equal(conditionTrial("amBisectPair",[6,t,2]).centres[0][0],-1);
  assert.equal(conditionTrial("amPossibleCentres",[7,5,2]).centres.length,1);
  assert.equal(throughThree([0,0],[4,2],[2,1]),null);
});

test("0606 8.1b · examples and independent study",()=>{
  function verify(O:Pair,s:number,...points:Pair[]){
    for(const P of points)close(dist(O,P),s);
  }
  verify([-1,3],29,[4,1],[-6,5]);
  verify([-1,-1],25,[-5,2],[3,-4]);
  verify([-1,3],10,[-2,0],[2,4]);
  for(const y of [1,-5])verify([4,y],25,[0,-2],[8,-2]);
  verify([3,1],10,[0,0],[6,0],[2,4]);
  assert.deepEqual([dist([3,5],[1,1]),dist([3,5],[7,1])],[20,32]);
  verify([4,5],25,[1,1],[7,1]);
  verify([1,4],20,[-3,2],[5,6]);
  for(const y of [2,-4])verify([2,y],25,[-2,-1],[6,-1]);
  verify([3,7/3],130/9,[0,0],[6,0],[4,6]);
});
