import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amQuadraticModulusDeck as deck} from "../src/lib/public-am-quadratic-modulus-deck";
import {quadraticFold,quadraticTrace,type AmQuadraticModulusModel} from "../src/lib/public-am-quadratic-modulus-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const near=(l:number,r:number)=>assert(Math.abs(l-r)<1e-8,l+" ≠ "+r);
const example=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return quadraticFold(q.model as AmQuadraticModulusModel,q.seed);
};

test("0606 4.1b · quadratic reflection, signed levels and a restricted hour",()=>{
  checkAdditionalHour(deck,"equations-inequalities-graphs-quadratic-modulus",21,[
    [-8,8],[-1,3],"A local maximum at height 6","-3|4",[9,8],[-4,-2,2,4],[-2,0,2,4],[-2,-1,1,2],[-2,2],
    "-1/2,2",[-5,-1,1,5],"-3/2,-1/2,1/2,3/2","~-2\\pm\\sqrt7~|~-2\\pm\\sqrt3~",[-1,3],0,
    "-5/3,-1,1/3,1",[-4,0,4],1,"~0<d<9~",2,5,[2,4,3,2],[-1,3,5],"~1+\\sqrt3~",
    "~\\sqrt2~|~4~",1,[4,3],[-4,-2,0,2],[8,-3],[1,5]
  ]);
  const correct=(n:number,...answers:string[])=>assess(deck.fullLesson[n-1],answers).correct;
  assert(correct(16,"1","2/6","-1","-10/6"));
  assert(!correct(16,"1","0.33","-1","-1.67"));
  assert(!correct(17,"-4","0","0","4"));
  assert(!correct(23,"-3","3","5"));
  assert(!correct(30,"-1","7"));
  assert(!correct(22,"2","3","4","2"));
});

test("0606 4.1b · exact values agree with the models and the restricted intervals",()=>{
  assert.deepEqual(example(1).rows.map(r=>r.y),[-5,-8,-9]);
  assert.deepEqual(example(2).zeros,[-1,3]);
  assert.deepEqual(example(3).rows.map(r=>Math.abs(r.y)),[5,6,5]);
  for(const n of [6,7,8,9,10,11,12,14,16,17,23,28,30]){
    const answers=example(n).points.filter(p=>p.keep).map(p=>p.tex);
    assert.equal(answers.join(","),deck.fullLesson[n-1].answer);
  }
  for(const n of [15,18,20])assert.equal(example(n).count,Number(deck.fullLesson[n-1].answer));
  assert.deepEqual(example(24).points.filter(p=>p.keep).map(p=>p.x),[1+Math.sqrt(3)]);
  assert.deepEqual(example(25).points.filter(p=>p.keep).map(p=>p.x),[Math.sqrt(2),4]);
  assert.deepEqual(example(26).points.filter(p=>p.keep&&Number.isInteger(p.x)).map(p=>p.x),[1]);
  assert.equal(example(27).points.filter(p=>p.keep&&p.x!==2).length,3);
  assert.equal(quadraticFold("amQuadWindow",[1,0,0,-5,4,1,1,2]).count,1);
  assert.equal(quadraticFold("amQuadWindow",[1,0,0,-5,4,3,-3,2]).count,0);
});

test("0606 4.1b · count by squared distances and check each intersection by substitution",()=>{
  const checked=new Set<string>();
  for(const a of [-4,-2,-1,1,3,4])for(const b of [-10,-3,-2,0,1,5,10])for(const c of [-16,-3,0,1,8,16]){
    for(let d=-4;d<=16;d++){
      const {p,k,points,levels,count}=quadraticFold("amQuadLevels",[Math.abs(a),Number(a<0),b,c,d,2]);
      const heights=d<0?[]:d===0?[0]:[d,-d];
      assert.deepEqual(levels.map(l=>l.y),heights);
      const expected=heights.flatMap(h=>{
        const gap=(h-k)/a;
        return gap<0?[]:gap===0?[p]:[p-Math.sqrt(gap),p+Math.sqrt(gap)];
      }).sort((l,r)=>l-r);
      assert.equal(count,expected.length);
      assert.equal(count,new Set(points.map(pt=>pt.x)).size);
      for(const [i,pt] of points.entries()){
        near(pt.x,expected[i]);
        near(a*pt.x**2+b*pt.x+c,pt.y);
        near(Math.abs(pt.y),d);
        if(!checked.has(pt.tex)){
          katex.renderToString(pt.tex,{throwOnError:true,strict:"error"});
          checked.add(pt.tex);
        }
      }
    }
  }
});

test("0606 4.1b · a tangent yields one distinct root, including a shared zero level",()=>{
  for(let d=-4;d<=16;d++){
    const count=(p:number,k:number)=>quadraticFold("amQuadCounts",[1,0,p,k,d,1]).count;
    assert.equal(count(2,-9),d<0?0:d===0||d>9?2:d===9?3:4);
    assert.equal(count(-1,4),d<4?0:d===4?1:2);
    assert.equal(count(-3,-8)===3,d===8);
    assert.equal(count(0,0),d<0?0:d===0?1:2);
  }
  const data=quadraticFold("amQuadCounts",[2,0,2,-5,5,2]);
  assert.equal(data.count,3);
  assert.equal(data.levels[1].D,0);
  assert.equal(data.levels[1].points[0].x,2);
});

test("0606 4.1b · exact quadratic Bézier segments pass through every reflected branch",()=>{
  const id=(n:number)=>n;
  for(let n=1;n<=30;n++)for(const fold of [false,true]){
    const data=example(n),path=quadraticTrace(data,-15,15,fold,id,id);
    const [first,...pieces]=path.slice(1).split("Q");
    let [u,v]=first.split(" ").map(Number);
    assert.equal(pieces.length,fold?data.zeros.length+1:1);
    for(const piece of pieces){
      const [h,k,r,s]=piece.split(" ").map(Number);
      assert(u<r);
      for(const t of [0,0.1,0.25,0.5,0.85,1]){
        const x=(1-t)**2*u+2*t*(1-t)*h+t*t*r,y=(1-t)**2*v+2*t*(1-t)*k+t*t*s;
        const height=data.a*x**2+data.b*x+data.c;
        near(y,fold?Math.abs(height):height);
      }
      u=r;
      v=s;
    }
    assert.equal(u,15);
  }
});
