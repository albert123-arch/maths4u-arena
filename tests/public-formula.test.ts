import test from "node:test";
import assert from "node:assert/strict";
import {formulaDeck as deck} from "../src/lib/public-formula-deck";
import {checkLesson} from "./public-lesson-checks";

test("E2.5 and E1.18 from signed coefficients to permitted solutions",()=>{
  checkLesson(deck,[
    [3,-7,-4],[9,41,4],
    [2,-3.5],[2,7,3],-1.5,
    [3,6],[-7,-4],[0,13],[-6,6],[-7,5],
    "4,-1/3","2/3,-1/2","3/2,2/3","-1/2,3","-3,2/5",
    0,18,"−3|8","(2x − 5)²",52,
    [3,1,7,1],[-4,2,5,1],[3,1,41,2],[-3,1,11,2],[3,2,6,3],[-1,1,6,2],
    "0.46,6.54","-3.19,-0.31","-1.120,1.786","-5.61,1.61","-0.907,2.573","-0.88,0.68",
    "(5 + √37)/6",
    [-3,4],"1/2,5","-4,2/3",0,"1,-4/3",[-1,6],
    [-3,2],[7,97],[-4,4],[-4,3],[2,3],2,
    "2.62","2.09",3,"Neither root",
    84,[4,14],2
  ],[1,3,6,11,16,21,27,33,34,40,46,50],[1,2,3,4,6,9,11,14,16,19,21,23,25,27,29,31,33,34,36,38,41,43,45,46,48,50,51,52],4);
});
import {admissible,branches,plot} from "../src/lib/public-formula-tools";
import {assess} from "../src/lib/public-number-tools";

test("Exact fractions in either order, surd simplification and precision",()=>{
  const cards=deck.fullLesson;
  for(const q of cards.filter(t=>t.format==="set")){
    const [a,b,c]=q.seed;
    for(const val of q.answer.split(",")){
      const [num,den=1]=val.split("/").map(Number);
      assert.equal(a*num*num+b*num*den+c*den*den,0,q.title);
    }
    assert.ok(assess(q,q.answer.split(",").reverse()).correct);
  }
  assert.ok(!assess(cards[10],["4","-0.333"]).correct);
  for(const q of cards.slice(20,26)){
    const [a,b,c]=q.seed,[p,n,r,t]=q.answer.split(",").map(Number);
    assert.equal(2*a*p,-b*t);
    assert.equal(a*(p*p-n*n*r),c*t*t);
    for(let k=2;k*k<=r;k++)assert.notEqual(r%(k*k),0);
    for(let k=2;k<=t;k++)assert.ok(t%k||p%k||n%k);
  }
  for(const q of cards.filter(t=>t.format==="precision")){
    const [a,b,c]=q.seed,f=(x:number)=>a*x*x+b*x+c;
    for(const val of q.answer.split(",")){
      const radius=0.5*10**(-val.split(".")[1].length);
      assert.ok(f(Number(val)-radius)*f(Number(val)+radius)<0);
    }
  }
  assert.ok(!assess(cards[28],["-1.12","1.786"]).correct);
});
test("The graph and formula give the same intersections across the coefficient controls",()=>{
  for(let a=-6;a<=6;a++)for(let b=-22;b<=22;b++)for(let c=-45;c<=45;c++){
    const v=[a,b,c],{D,roots}=branches(v),g=plot(v);
    if(!a){assert.equal(g,null);assert.equal(roots.length,0);continue;}
    assert.ok(g);
    assert.equal(roots.length,D<0?0:D===0?1:2);
    assert.ok(g.turn>=54&&g.turn<=310&&g.end>=54&&g.end<=310);
    if(D<0)assert.ok(Math.abs(g.turn-182)>35);
    if(D===0)assert.equal(g.turn,182);
    for(const [i,x] of roots.entries()){
      assert.ok(Math.abs((a*x+b)*x+c)<1e-9);
      const t=(g.dots[i]-43)/338;
      assert.ok(t>=0&&t<=1);
      const y=((1-t)**2+t*t)*g.end+2*t*(1-t)*(2*g.turn-g.end);
      assert.ok(Math.abs(y-182)<1e-8);
    }
  }
  assert.deepEqual(branches([-2,5,3]).lines,["= −1/2","= 3"]);
  assert.ok(admissible(0,1)&&admissible(1.23,1));
  const {roots}=branches([3,2,-7]);
  assert.equal(roots[0].toFixed(2),"1.23");
  assert.ok(!roots.some(r=>admissible(r,1)));
});
