import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amCircleEquationsDeck as deck} from "../src/lib/public-am-circle-equations-deck";
import {amCircleEquationsLabs,circleCentre,circleCoefficients,circleTrial,generalForm,orbitMark,squareCases,standardForm,type AmCircleEquationsModel} from "../src/lib/public-am-circle-equations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const labAt=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return circleTrial(q.model as AmCircleEquationsModel,q.seed);
};

test("0606 8.1a · six examples, both circle forms, exact fractions and the boundary cases",()=>{
  checkAdditionalHour(deck,"circles-equations-of-circles",21,[
    [4,-3,5],"~(x+5)^2+(y-1)^2=36~",[-7,-1],[1,7,25],[-3,2,49],
    [25,0],"Inside",[0,6],"~(-2,0)~|~(2,4)~",[-4,2],
    [6,-8,9],[6,-5],[-5,2,-8],[8,-2,5],"Its radius is 5.|Its expanded equation has zero constant.",
    [3,-4,4],"~(-5,1)~, ~\\sqrt{13}~",[-6,5],[1.5,-2.5,6.5],
    "~(x+2)^2+(y-4)^2=25~|~x^2+y^2+4x-8y-5=0~",[1,1,5],
    12,[-1,4],"~F<0~",-10,[2,16],"The required sum of two squares is negative.",
    [-6,10,18],[2,-5,5],[-8,13]
  ]);
  assert.equal(deck.groups.length,6);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(8,"6","0")&&ok(19,"6/4","-10/4","26/4"));
  for(const [n,...v] of [
    [1,-4,3,5],[1,4,-3,25],[3,-1,-7],[4,1,-3,25],[5,3,-2,7],[6,5,0],[8,0,0],[10,-4,-2],
    [11,6,-8,25],[12,-6,-5],[13,-10,4,-8],[14,-8,2,5],[16,-3,4,4],[18,6,25],[19,3,-5,13],
    [21,1,5,1],[22,13],[23,1,-4],[25,10],[26,16,2],[28,6,-10,18],[29,4,-10,5],[30,-8,5]
  ])assert(!ok(n,...v.map(String)));
  assert.equal(labAt(2).standard,"(x+5)²+(y-1)²=36");
  assert.equal(labAt(6).relation,"on");
  assert.equal(labAt(7).relation,"inside");
  assert.equal(labAt(19).expanded,"2x²+2y²-6x+10y+4=0");
  assert.equal(labAt(20).standard,"(x+2)²+(y-4)²=25");
  assert.equal(labAt(23).kind,"one point");
  assert.equal(labAt(27).kind,"empty set");
  assert.equal(labAt(29).radius,5);
});

test("0606 8.1a · round trips and equivalence under non-zero scaling",()=>{
  for(const [D,E,F] of squareCases){
    const {a,b,square}=circleCentre(D,E,F);
    assert.deepEqual(circleCoefficients(a,b,square),{D,E,F});
    for(const x of [-4,0,3])for(const y of [-3,0,2]){
      const side=x*x+y*y+D*x+E*y+F;
      assert.equal((x-a)**2+(y-b)**2-square,side);
      for(const k of [1,2,-3])assert.equal(side*k||0,k*x*x+k*y*y+k*D*x+k*E*y+k*F||0);
    }
  }
  assert.equal(standardForm(0,-3,5),"x²+(y+3)²=5");
  assert.equal(generalForm(-1,1,0),"x²+y²-x+y=0");
  assert.equal(generalForm(0,12,11,-3),"-3x²-3y²-36y-33=0");
});

test("0606 8.1a · every slider state, two directions of travel, all three kinds of locus",()=>{
  const tex=new Set<string>(),kinds=new Set<string>();
  for(const model of Object.keys(amCircleEquationsLabs) as AmCircleEquationsModel[]){
    const lab=amCircleEquationsLabs[model];
    function visit(v:number[]){
      if(v.length<lab.fields.length){
        const [,lo,hi,step]=lab.fields[v.length];
        for(let i=lo;i<=hi;i+=step)visit([...v,i]);
        return;
      }
      const d=circleTrial(model,v);
      assert.doesNotMatch(d.report+d.given+d.checks,/NaN|Infinity|undefined|\+-/);
      kinds.add(d.kind);
      if(d.mode!==2)return;
      const {a,b,x,y,D,E,F,distance,square}=d;
      assert.equal(a*a+b*b+F+D*a+E*b,-square||0);
      if(d.orbit){
        assert.equal(orbitMark(x-a,y-b),v[3]);
        assert(Math.abs(Math.hypot(x-a,y-b)-v[2])<1e-9);
      }
      if(d.point){
        const diff=x*x+y*y+D*x+E*y+F;
        assert.equal(diff,distance-square);
        assert.equal(d.relation,diff===0?"on":diff>0?"outside":"inside");
      }
      if(d.complete)assert.deepEqual([D,E,F],squareCases[v[0]-1]);
      if(d.family)assert.equal(d.kind,v[1]<a*a+b*b?"circle":v[1]===a*a+b*b?"one point":"empty set");
      d.reason.forEach(t=>tex.add(t));
    }
    visit([]);
  }
  assert.deepEqual(kinds,new Set(["circle","one point","empty set"]));
  for(const t of tex)katex.renderToString(t,{strict:"error",throwOnError:true});
});

test("0606 8.1a · six demonstrations and independent study",()=>{
  assert.equal(Math.hypot(-2+2,7-3),4);
  for(const x of [-3,5])assert.equal(Math.hypot(x-1,1+2),5);
  assert.deepEqual(circleCoefficients(2,-5,29),{D:-4,E:10,F:0});
  assert.deepEqual(circleCentre(3,-7,4.5),{a:-1.5,b:3.5,square:10});
  assert.deepEqual([9,13,14].map(F=>circleCentre(4,-6,F).square),[4,0,-1]);
  assert.equal(5*5+5*5-4*5-10*5+20,0);
  assert.deepEqual(circleCoefficients(4,-1,36),{D:-8,E:2,F:-19});
  assert(4**2+4**2<36);
  assert.deepEqual(circleCentre(6,-2,-6),{a:-3,b:1,square:16});
  assert.equal(circleCoefficients(-4,1,9).F,8);
  assert.equal(circleCentre(8,-2,17).square,0);
  assert(circleCentre(8,-2,18).square<0);
});
