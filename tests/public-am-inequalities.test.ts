import assert from "node:assert/strict";
import test from "node:test";
import {amInequalitiesDeck as d} from "../src/lib/public-am-inequalities-deck";
import {inequalityData} from "../src/lib/public-am-inequalities-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const satisfies=(y:number,op:number)=>[y<0,y<=0,y>0,y>=0][op];

test("0606 2.5 · every answer, exact limits, sign choices, ordered tests and the timed route",()=>{
  const f=(x:number)=>x*x+x-12;
  const ints=(lo:number,hi:number,fn:(n:number)=>boolean)=>Array.from({length:hi-lo+1},(_,i)=>lo+i).filter(fn);
  checkAdditionalHour(d,"quadratics-simultaneous-signs-and-inequalities",21,[
    "~x<2~",[-4,3],[-5,0,4].map(f),"~-4<x<3~",[-4,3],
    "~x<1~ or ~x>5~",ints(0,6,x=>x*x-6*x+5<=0).length,"~x\\leq-3~ or ~x\\geq1/2~",[-0.5,2],
    [-3,-2,0,4,5].filter(x=>(x+2)*(x-4)>=0).map(x=>"~x="+x+"~").join("|"),"~x<0~",
    "~-3<x<2~","~x\\leq-2~ or ~x\\geq2~",Math.sqrt(25+24)/2,"~x<-1~ or ~x>4~",[1,2],
    "~x\\ne2~",-1,"No real numbers","All real numbers","~q=0~|~q=4~","~k>9~",
    "~2-\\sqrt5\\leq x\\leq2+\\sqrt5~","~x\\leq-1-\\sqrt7~ or ~x\\geq-1+\\sqrt7~",
    ints(1,5,x=>x*(6-x)>5),ints(0,6,t=>12+2*t-2*t**2>=8).length,ints(-3,3,n=>4*n**2>1).length,
    "~-3/2<x<2~","~x\\ne3~",ints(-5,5,x=>x*x+2*x-8>=0).length
  ]);
});

test("0606 2.5 · the polynomial and relation in each initial experiment match its question",()=>{
  const rows=[
    [-3,-6,24,2],[1,1,-12,0],[1,1,-12,0],[1,1,-12,0],[1,1,-12,0],
    [1,-6,5,2],[1,-6,5,1],[2,5,-3,3],[2,-3,-2,2],[1,-2,-8,3],[1,-3,0,2],
    [-1,-1,6,2],[-1,0,4,1],[-2,5,3,3],[1,-3,-4,2],[-1,3,-2,3],
    [1,-4,4,2],[-1,-2,-1,3],[1,-4,8,0],[-1,-2,-3,0],[1,-2,2,1],[1,6,9,2],
    [1,-4,-1,1],[1,2,-6,3],[-1,6,-5,2],[-2,2,4,3],[4,0,-1,2],
    [2,-1,-6,0],[-1,6,-9,0],[1,2,-8,3]
  ];
  for(const [i,{model,seed}] of d.fullLesson.entries()){
    if(model!=="amSigns"&&model!=="amShade"&&model!=="amIntegers")assert.fail(model);
    const t=inequalityData(model,seed),[a,b,c,op]=rows[i];
    assert.equal(seed[4],op);
    for(let x=-8;x<=8;x+=0.25){
      const y=a*x*x+b*x+c;
      assert(t.f(x)===y);
      assert.equal(t.accepts(x),satisfies(y,op));
    }
    for(const root of t.roots){
      assert(Math.abs(a*root*root+b*root+c)<1e-10);
      assert.equal(t.f(root),0);
      assert.equal(t.accepts(root),satisfies(0,op));
    }
  }
});

test("0606 2.5 · swapped and coincident roots, direction, integer windows and boundary inclusion",()=>{
  for(let u=-5;u<=5;u+=0.5)for(let v=-5;v<=5;v+=0.5)for(const a of [-4,1])for(let op=0;op<4;op++){
    const seed=[u,v,Math.abs(a),Number(a<0),op,0];
    const t=inequalityData("amSigns",seed),allowed=(x:number)=>satisfies(a*(x-u)*(x-v),op);
    assert.deepEqual(t.roots,Array.from(new Set([u,v])).sort((x,y)=>x-y));
    assert.equal(t.include,allowed(u));
    assert.equal(t.parts.length,t.roots.length+1);
    for(const {l,r,sign,allowed:on} of t.parts){
      const x=(2*l+r)/3;
      assert.equal(on,allowed(x));
      assert.equal(sign,a*(x-u)*(x-v)>0?"+":"−");
    }
    const centre=a>0?3:-3;
    const w=inequalityData("amIntegers",[...seed.slice(0,5),centre,5]);
    const list=Array.from({length:11},(_,i)=>centre-5+i).filter(allowed);
    assert.deepEqual(w.selected,list);
    assert.equal(w.solution,list.length?"{"+list.join(", ").replaceAll("-","−")+"}":"No solutions");
  }
});

test("0606 2.5 · crossing the axis, strict and inclusive double roots, exact surds",()=>{
  const describe=(q:number,down:number)=>[0,1,2,3].map(op=>inequalityData("amShade",[2,q,1,down,op,2]).solution);
  const none="No solutions",all="All real x",gap="x ≠ 2",single="x = 2";
  assert.deepEqual(describe(-1,0),[none,none,all,all]);
  assert.deepEqual(describe(-1,1),[all,all,none,none]);
  assert.deepEqual(describe(0,0),[none,single,gap,all]);
  assert.deepEqual(describe(0,1),[gap,all,none,single]);
  assert.deepEqual(describe(5,0),["2 − √5 < x < 2 + √5","2 − √5 ≤ x ≤ 2 + √5","x < 2 − √5 or x > 2 + √5","x ≤ 2 − √5 or x ≥ 2 + √5"]);
  for(let q=-4;q<=25;q+=0.25)for(let h=-3;h<=3;h+=0.5){
    const t=inequalityData("amShade",[h,q,3,1,2,0]);
    assert.equal(t.roots.length,1+Math.sign(q));
    for(const x of t.roots)assert(Math.abs(3*q-3*(x-h)**2)<1e-10);
    for(let x=-8;x<=8;x+=0.25)assert.equal(t.accepts(x),q>(x-h)**2);
  }
});
