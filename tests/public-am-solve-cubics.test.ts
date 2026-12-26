import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amSolveCubicsDeck as deck} from "../src/lib/public-am-solve-cubics-deck";
import {solveCubic,type AmSolveCubicsModel} from "../src/lib/public-am-solve-cubics-tools";
import {polyValue} from "../src/lib/public-am-polynomial-roots-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const seed=(n:number)=>deck.fullLesson[n-1].seed;
const problem=(n:number)=>solveCubic(deck.fullLesson[n-1].model as AmSolveCubicsModel,seed(n));
const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8,a+" vs "+b);

test("0606 3.3 · every real solution, exact choices, set order and multiplicity checks",()=>{
  checkAdditionalHour(deck,"factors-polynomials-cubic-roots",21,[
    [-3,2,3],[-2,1,5],"-4,1/2,3","-3/2,1","-2/3,1/2,3",[-3,1,4],[-4,-2,2],[-3,0,4],"-1,-1/2,4",
    "~-3,0,3~",[-4,2,4],[-1,3],[2,-4],[-2,3],[-3,0],[0,2],"~1,\\ 2-\\sqrt{3},\\ 2+\\sqrt{3}~",
    -3,[2,6],[1,5],[0,2],2,[-1,2,4],[-2,10],[0,2,3],[-1,3],[2,3],"-2,-3/2,4",
    "~-2,\\ 3-\\sqrt{3},\\ 3+\\sqrt{3}~",[-5,1,3]
  ]);
  const good=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(good(1,"2","3","-3")&&!good(1,"-3","2"));
  assert(good(5,"3","0.5","-4/6")&&!good(5,"3","0.5","-0.667"));
  assert(!good(8,"-3","4")&&!good(12,"3","3")&&!good(13,"-4","2"));
  assert(!good(17,"~2-\\sqrt{3},\\ 2+\\sqrt{3}~")&&!good(24,"10","-2"));
  assert(good(28,"-1.5","4","-2")&&!good(30,"3","3","-5"));
  for(const card of deck.fullLesson){
    const d=problem(card.n);
    if(card.format==="set"){
      const values=card.answer.split(",").map(v=>{const [p,q=1]=v.split("/").map(Number);return p/q;}).sort((a,b)=>a-b);
      assert.equal(values.length,d.distinct.length);
      values.forEach((v,i)=>near(v,d.distinct[i]));
    }
    for(const tex of [d.input,d.divisor,d.quadratic,d.pair.tex,d.lhs+"="+d.rhs])katex.renderToString(tex,{throwOnError:true,strict:"error"});
  }
});

function validate(d:ReturnType<typeof solveCubic>){
  const [a,b,c]=d.coeff;
  assert.equal(new Set(d.distinct).size,d.distinct.length);
  assert.equal(d.multiplicity.reduce((s,n)=>s+n,0),d.pair.D<0?1:3);
  for(const [i,r] of d.distinct.entries()){
    near(polyValue(d.coeff,r),0);
    near(polyValue(d.left,r),d.u*r+d.v);
    const first=(3*a*r+2*b)*r+c,second=6*a*r+2*b;
    assert.equal(d.multiplicity[i],Math.abs(first)>1e-8?1:Math.abs(second)>1e-8?2:3);
    assert(d.l<r&&r<d.h);
  }
  for(const r of d.markers){
    near(d.f(r),d.g(r));
    assert(d.bottom<d.g(r)&&d.g(r)<d.top);
  }
}

test("0606 3.3 · linear roots, shared roots and quadratic discriminants reproduce the full cubic",()=>{
  for(let m=1;m<=3;m++)for(let n=-5;n<=5;n++)for(let a=1;a<=3;a++)for(let b=-9;b<=9;b++){
    for(const c of [-18,-9,-3,-1,0,1,2,4,9,18]){
      const d=solveCubic("amSolveGiven",[m,n,a,b,c,2]);
      validate(d);
      const shared=a*n*n-b*n*m+c*m*m===0;
      const count=1+(d.pair.D<0?0:d.pair.D===0?1:2)-Number(shared);
      assert.equal(d.distinct.length,count);
      for(const x of [-5,0,2])near(d.f(x),(m*x+n)*(a*x*x+b*x+c));
    }
  }
});

test("0606 3.3 · only a successful trial can change the quadratic quotient",()=>{
  for(let r=-4;r<=4;r++)for(let t=-5;t<=5;t++)for(const [a,b,c] of [[1,-1,-12],[2,-7,-4],[3,0,0],[1,3,4],[1,0,-2]]){
    const d=solveCubic("amSolveProbe",[r,a,b,c,t,2]);
    validate(d);
    assert.equal(d.valid,(t-r)*(a*t*t+b*t+c)===0);
    assert(d.bottom<d.height&&d.height<d.top);
    if(!d.valid){assert.match(d.report,/Try another input/);continue;}
    assert(d.linear===t);
    for(const x of [-3,0,5])near(polyValue(d.quad,x)*(x-t),d.f(x));
  }
  assert.equal(problem(6).height,20);
  assert.deepEqual(problem(7).quad,[1,6,8]);
  assert.equal(problem(8).valid,false);
});

test("0606 3.3 · merging roots, exact irrational pairs and no additional real roots",()=>{
  for(let r=-4;r<=4;r++)for(let s=-4;s<=4;s++){
    const d=solveCubic("amSolveRepeat",[r,s,2]);
    validate(d);
    assert.equal(d.distinct.length,r===s?1:2);
    assert.equal(d.multiplicity[d.distinct.indexOf(s)],r===s?3:2);
  }
  for(let c=-18;c<=18;c++)for(const a of [1,2,3])for(const b of [-9,-4,0,3,9])for(const view of [0,1,2]){
    const d=solveCubic("amSolveExact",[1,a,b,c,view]);
    validate(d);
    assert.equal(d.quadraticOnly,view===1);
    if(view===1)for(const x of [-1,0,2])near(d.f(x),a*x*x+b*x+c);
  }
  assert.equal(problem(17).pair.text,"x = 2±√3");
  assert.equal(problem(18).pair.D,-28);
  assert.equal(problem(19).pair.text,"x = (2±√6)/2");
  assert.deepEqual(problem(22).multiplicity,[2,1]);
});

test("0606 3.3 · moving both graphs equally preserves all intersection inputs",()=>{
  for(const n of [23,24,25,26,27,30])for(let u=-6;u<=6;u++)for(let v=-12;v<=12;v++){
    const values=seed(n).slice(0,4);
    const p=solveCubic("amSolveMeeting",[...values,u,v,0]),q=solveCubic("amSolveMeeting",[...values,u,v,2]);
    validate(p);validate(q);
    assert.deepEqual(p.distinct,problem(n).distinct);
    assert.deepEqual(p.distinct,q.distinct);
    for(const x of [-5,0,1,4])near(p.f(x)-p.g(x),q.f(x));
  }
  assert.equal(problem(24).f(-2),10);
  assert.equal(problem(26).f(-1),3);
});
