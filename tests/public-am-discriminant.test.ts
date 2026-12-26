import assert from "node:assert/strict";
import test from "node:test";
import {amDiscriminantDeck as d} from "../src/lib/public-am-discriminant-deck";
import {discriminantData} from "../src/lib/public-am-discriminant-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-9,a+" vs "+b);

// Compare the stationary height with zero, independently of the root formula in the model.
function rootCount(a:number,b:number,c:number){
  const x=-b/(2*a);
  const side=a*(a*x*x+b*x+c);
  return Math.abs(side)<1e-9?1:side<0?2:0;
}

test("0606 2.3a all objective, parameter and matching tasks have checked answers",()=>{
  const D=(a:number,b:number,c:number)=>b*b-4*a*c;
  const last=Array.from({length:9},(_,n)=>n).filter(n=>rootCount(1,-4,n)>0);
  checkAdditionalHour(d,"quadratics-simultaneous-discriminant",21,[
    [1,5],rootCount(4,12,9),rootCount(-2,4,-5),6-4,"~y=x^2+6x+8~|~y=2x^2-8~",
    [(-7)**2,4*3*2,D(3,-7,2)],D(-3,2,4),D(2,0,7),[D(4,-9,0),rootCount(4,-9,0)],D(2,6-5,-4),
    rootCount(2,-5,3),[15,16,17].map(c=>rootCount(1,8,c)),
    "The curve misses the x-axis.|The graph stays on one side of the x-axis.","Two distinct irrational real roots",2-(-0.5),
    (-4)**2/4,"~k>-9~",Math.floor(64/8)+1,[-6,6],[5**2/4,-5/2],"~t<3,\\ t\\ne0~","~1<k<3~",
    D(3,6,-6),"The parabola opens downwards.|The real roots stay fixed.|The new discriminant is 196.",
    [-4,4],"Every real input satisfies it.","~f(x)<0~",[D(3,-6-2,7),rootCount(3,-8,7)],[-4,2],last.length
  ]);
  assert(assess(d.fullLesson[14],["5/2"]).correct);
  assert(assess(d.fullLesson[19],["25/4","-5/2"]).correct);
  assert(!assess(d.fullLesson[19],["-5/2","25/4"]).correct);
  assert(!assess(d.fullLesson[19],["25/0","-5/2"]).correct);
  assert(!Number.isInteger(Math.sqrt(D(3,-8,1))));
  assert.deepEqual(last,[0,1,2,3,4]);
  for(let t=-12;t<=12;t+=0.25){
    assert.equal(rootCount(-1,6,t)===2,t>-9);
    assert.equal(rootCount(2,-8,t)===0,t>8);
    assert.equal(rootCount(1,t,9)===1,Math.abs(t)===6);
    if(t!==0)assert.equal(rootCount(t,-6,3)===2,t<3);
    assert.equal(rootCount(1,2*t,4*t-3)===0,t>1&&t<3);
  }
});

test("0606 2.3a every coefficient-slider setting has the right degree and real zeros",()=>{
  for(let a=-4;a<=4;a++)for(let b=-14;b<=14;b++)for(let c=-24;c<=24;c++){
    const {current:t,width,height,report}=discriminantData("amDiscriminant",[a,b,c]);
    assert(!/NaN|Infinity|undefined/.test(report));
    assert(Math.abs(c)<height);
    if(a===0){
      assert.equal(t.D,null);
      assert.equal(t.vertex,null);
      assert.equal(t.roots.length,b===0?0:1);
      if(!b)assert.match(report,c?/No solution/:/Every real input/);
    }else{
      assert(t.vertex&&t.D!==null);
      assert.equal(t.roots.length,rootCount(a,b,c));
      near(t.vertex.y,t.f(t.vertex.x));
      near(-4*a*t.vertex.y,t.D);
      assert(Math.abs(t.vertex.x)<width&&Math.abs(t.vertex.y)<height);
      if(t.roots.length===2){
        near(t.roots[0]+t.roots[1],-b/a);
        near(t.roots[0]*t.roots[1],c/a);
        assert(t.roots[0]<t.roots[1]);
      }
    }
    for(const x of t.roots){
      near(a*x*x+b*x+c,0);
      assert(Math.abs(x)<width);
    }
  }
});

test("0606 2.3a a vertical translation crosses the true boundary on the correct side",()=>{
  for(const down of [0,1])for(let b=-8;b<=8;b++){
    const a=down?-1:1;
    for(let c=-18;c<=18;c+=0.25){
      const {contact,current}=discriminantData("amConstant",[down,b,c]);
      assert(contact!==null);
      const t=-b/(2*a);
      near(a*t*t+b*t+contact,0);
      assert.equal(current.roots.length,rootCount(a,b,c));
      if(current.roots.length===1)assert(c===contact); // 0 and −0 represent the same height.
    }
  }
});

test("0606 2.3a changing the multiplier keeps the axes and all non-zero-scale roots fixed",()=>{
  for(const a of [-4,-1,1,3])for(const b of [-14,-6,0,3,14])for(const c of [-24,-9,0,4,9,24]){
    const base=discriminantData("amRescale",[a,b,c,1]);
    for(let m=-4;m<=4;m++){
      const {initial,current,width,height}=discriminantData("amRescale",[a,b,c,m]);
      assert.equal(width,base.width);
      assert.equal(height,base.height);
      assert(initial.D!==null);
      for(const x of [-1.5,0,2])near(current.f(x),m*initial.f(x));
      if(m===0){
        assert.equal(current.D,null);
        assert.match(current.report,/Every real input/);
      }else{
        assert.equal(current.D,m*m*initial.D);
        assert.equal(current.roots.length,initial.roots.length);
        current.roots.forEach((x,i)=>near(x,initial.roots[i]));
      }
    }
  }
});
