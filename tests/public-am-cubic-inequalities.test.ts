import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amCubicInequalitiesDeck as deck} from "../src/lib/public-am-cubic-inequalities-deck";
import {cubicInequality,type AmCubicInequalitiesModel} from "../src/lib/public-am-cubic-inequalities-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const task=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return cubicInequality(q.model as AmCubicInequalitiesModel,q.seed);
};

test("0606 4.5 · full hour, choice combinations, exact and rounded readings",()=>{
  checkAdditionalHour(deck,"equations-inequalities-graphs-cubic-inequalities",21,[
    "~-3<x<1~|~x>4~","~x\\le-2~|~0\\le x\\le3~","~x\\le-1~|~2\\le x\\le3~","1/2,3","~x=1~",[-2,-1,3],
    "~x<-3~|~1<x<2~",4,"~x<-1~|~0<x<4~",4,1,-1,"~x\\le2~","~x<-2~","~x<-2~|~-2<x<1~",
    "~x=0~|~x\\ge3~",12,"~f(x)\\ge12~","~x\\le-3~|~1\\le x\\le2~",-2,"~x<-1~|~0<x<4~",
    8,-3,[-1,2,3],2.1,1.7,[-1,3,4],"~x\\le-4~|~0\\le x\\le1~",[1,4],"~-3\\le x\\le-1~|~x\\ge4~"
  ]);
  const good=(n:number,...inputs:string[])=>assess(deck.fullLesson[n-1],inputs).correct;
  assert(!good(1,"~x>4~")&&!good(15,"~x<-2~","~x=-2~","~-2<x<1~"));
  assert(good(4,"0.5","3")&&!good(4,"3","0.5"));
  assert(good(24,"3","-1","2")&&!good(24,"-1","2","2"));
  assert(!good(25,"2.10")&&!good(25,"2.115")&&!good(26,"1.70"));
  assert(!good(29,"4","1"));
});

test("0606 4.5 · higher and lower arcs, singletons, holes and joined intervals",()=>{
  assert.deepEqual(task(1).labels,["-3 < x < 1","x > 4"]);
  assert.deepEqual(task(4).labels,["x < -2","0.5 < x < 3"]);
  assert.deepEqual(task(6).points,[-2,-1,3]);
  assert.deepEqual(task(9).labels,["x < -1","0 < x < 4"]);
  assert.equal(task(11).points.length,1);
  assert.deepEqual(task(12).labels,["x = -1","x ≥ 2"]);
  assert.deepEqual(task(13).labels,["x ≤ 2"]);
  assert.deepEqual(task(14).labels,["x < -2"]);
  assert.deepEqual(task(15).labels,["x < -2","-2 < x < 1"]);
  assert.deepEqual(task(16).labels,["x = 0","x ≥ 3"]);
  assert.deepEqual(task(28).labels,["x ≤ -4","0 ≤ x ≤ 1"]);
  assert.deepEqual(task(29).labels,["x = 1","x ≥ 4"]);
});

test("0606 4.5 · rearranging a negative scale reverses the side, including at equality",()=>{
  for(const [n,op,rhs] of [[17,0,27],[18,3,-21],[19,1,27],[20,2,-5],[21,0,-21],[30,3,-45]]){
    const d=task(n);
    for(let x=-5;x<=5;x+=0.25){
      const y=3+(n===17||n===20?2:-2)*d.curve.f(x);
      assert.equal(d.test(x),[y>rhs,y>=rhs,y<rhs,y<=rhs][op]);
    }
  }
  assert.equal(task(30).rule,"f(x) ≥ 24");
});

test("0606 4.5 · graphical readings use full precision for integer filtering",()=>{
  assert.deepEqual(task(22).accepted,[-4,-3,-2,-1,0,1,3,4]);
  assert.deepEqual(task(23).accepted,[-3]);
  assert.deepEqual(task(24).accepted,[-1,2,3]);
  assert.deepEqual(task(27).accepted,[-1,3,4]);
  assert.equal(task(25).points[2].toFixed(1),"2.1");
  assert.equal(task(26).points[0].toFixed(1),"1.7");
  assert(task(26).approximate&&!task(26).test(1.7));
  assert(task(25).test(2.11499)&&!task(25).test(2.1148));
});

test("0606 4.5 · discriminant, boundaries and gap decisions agree for all four relations",()=>{
  for(const a of [-4,-2,-0.5,0,2])for(const b of [-2,0,0.5,1])for(const c of [-2,0,1,3,4]){
    for(const flip of [0,1])for(const d of [-32,-12,-4,-0.5,0,0.5,4,12,32])for(const op of [0,1,2,3]){
      const data=cubicInequality("amCubicLevel",[a,b,c,flip,d,op,2]);
      const A=-(a+b+c),B=a*b+a*c+b*c,C=-a*b*c-(flip?-d:d);
      const disc=A*A*B*B-4*B**3-4*A**3*C-27*C*C+18*A*B*C;
      assert.equal(data.points.length,disc>0?3:disc<0||A*A===3*B?1:2);
      for(const p of data.points){
        assert(Math.abs(((p+A)*p+B)*p+C)<1e-8);
        assert.equal(data.test(p),op%2===1);
      }
      if(d===0&&!flip&&op===0)katex.renderToString(data.curve.formula,{throwOnError:true});
      for(let x=-8;x<=8;x+=0.5){
        const y=(x-a)*(x-b)*(x-c)*(flip?-1:1);
        const expected=[y>d,y>=d,y<d,y<=d][op];
        assert.equal(data.test(x),expected);
        assert.equal(data.regions.some(({lo,hi})=>
          (lo===undefined||x>lo||data.closed&&x===lo)&&(hi===undefined||x<hi||data.closed&&x===hi)),expected);
      }
    }
  }
});

test("0606 4.5 · snapped tangent levels include double and stationary triple contacts",()=>{
  for(let a=-4;a<=4;a++)for(let b=a;b<=4;b++)for(let c=b;c<=4;c++)for(const side of [1,2]){
    const d=cubicInequality("amCubicContact",[a,b,c,0,0,1,side,2]);
    const r=d.curve.turning[side-1];
    assert.equal(d.points.length,a===c?1:2);
    assert(d.points.some(p=>Math.abs(p-r)<1e-8));
    assert(d.points.some(p=>Math.abs(p-(a+b+c-2*r))<1e-8));
    assert(d.test(r));
    assert(d.closed);
  }
});
