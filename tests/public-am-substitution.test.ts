import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amSubstitutionDeck as deck} from "../src/lib/public-am-substitution-deck";
import {amSubstitutionLabs,substitutionData,type AmSubstitutionModel} from "../src/lib/public-am-substitution-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const task=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return substitutionData(q.model as AmSubstitutionModel,q.seed);
};
const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8*Math.max(1,Math.abs(b)),a+" ≠ "+b);

test("0606 4.3 · distinct substitutions, range checks, exact keys and the timed route",()=>{
  checkAdditionalHour(deck,"equations-inequalities-graphs-quadratic-substitution",21,[
    "~u=x^3~","~u^2-7u+12=0,\\quad u\\ge0~",[3,-14,5],[1,4],[4,2],[-3,-1,1,3],
    "~-\\sqrt6/2~|~\\sqrt6/2~",[-2,0,2],[0,1,3,4],0,[4,25],9,[-27,8],[-8,-1,1,8],[-1,1],[0,125],
    "1/8,4","~1/(3e)~|~e^2/3~","1/6,9/2",20,"~e^{-3}/16~",[1,2],"~x=\\ln3~",[0,1],
    "~0~|~\\ln(2/3)~",1,0,[-2,1],"1/16,2",[-1,2]
  ]);
  const correct=(n:number,...vals:string[])=>assess(deck.fullLesson[n-1],vals).correct;
  assert(!correct(2,"~u^2-7u+12=0,\\quad u>0~"));
  assert(!correct(12,"16"));
  assert(!correct(13,"-3","2"));
  assert(correct(17,"4","2/16"));
  assert(correct(19,"18/4","2/12"));
  assert(!correct(29,"1/4","8"));
  assert(!correct(30,"1/2","4"));
});

test("0606 4.3 · reversing the same candidates can change the number of original inputs",()=>{
  const map=(choice:number)=>substitutionData("amPatternMap",[1,-5,4,choice,2]);
  assert.deepEqual(map(0).roots,[-2,-1,1,2]);
  assert.deepEqual(map(1).roots,[1,Math.cbrt(4)]);
  assert.deepEqual(map(2).roots,[1,16]);
  near(map(3).roots[1],Math.exp(4));
  near(map(4).roots[1],Math.log(4));
  assert.deepEqual(task(8).roots,[-2,0,2]);
  assert.deepEqual(task(9).roots,[0,1,3,4]);
  assert.equal(task(10).candidates.length,1);
  assert.deepEqual(task(10).roots,[]);
  assert.deepEqual(task(12).roots,[9]);
  assert.deepEqual(task(13).roots,[-27,8]);
  assert.deepEqual(task(14).roots,[-8,-1,1,8]);
  assert.deepEqual(task(15).roots,[-1,1]);
  assert.deepEqual(task(16).roots,[0,125]);
  assert.deepEqual(task(28).roots,[-2,1]);
});

test("0606 4.3 · the argument, the logarithm and a positive power have different ranges",()=>{
  assert.deepEqual(task(17).roots,[1/8,4]);
  near(task(18).roots[0],1/(3*Math.E));
  near(task(18).roots[1],Math.exp(2)/3);
  assert.deepEqual(task(19).roots,[1/6,9/2]);
  assert.deepEqual(task(20).roots,[20]);
  near(task(21).roots.reduce((p,x)=>p*x,1),Math.exp(-3)/16);
  assert.deepEqual(task(22).roots,[1,2]);
  near(task(23).roots[0],Math.log(3));
  assert.deepEqual(task(24).roots,[0,1]);
  near(task(25).roots[0],Math.log(2/3));
  near(task(26).roots[0],Math.log(3));
  assert.deepEqual(task(27).roots,[]);
  assert.deepEqual(task(29).roots,[1/16,2]);
  assert.deepEqual(task(30).roots,[-1,2]);
  const zero=substitutionData("amReciprocalMap",[1,-4,0,1,2]);
  assert.deepEqual(zero.candidates.map(c=>c.ok),[false,true]);
  assert.deepEqual(zero.roots,[2]);
});

test("0606 4.3 · print the coefficient separately from a numerical exponential base",()=>{
  assert.equal(task(22).input,"2^x+8\\cdot 2^{-x}=6");
  assert.equal(task(24).input,"2\\cdot 3^x+6\\cdot 3^{-x}=8");
  assert.equal(task(30).input,"2\\cdot 2^x+4\\cdot 2^{-x}=9");
  assert.equal(task(30).intermediate,"2u+4u^{-1}=9");
  assert.equal(task(30).equation,"2u^2-9u+4=0");
  assert.equal(task(3).inner,"\\ln(x)");
  assert.equal(task(9).inner,"(x-2)^2");
});

test("0606 4.3 · substitute every recovered input back into its original expression",()=>{
  const seen=new Set<string>();
  for(const model of Object.keys(amSubstitutionLabs) as AmSubstitutionModel[]){
    const [,lo,hi]=amSubstitutionLabs[model].fields[3];
    for(let k=lo;k<=hi;k++)for(const a of [1,2,4])for(const b of [-18,-4,-1,0,2,6,18])for(const c of [-24,-6,0,1,4,9,24]){
      const data=substitutionData(model,[a,b,c,k,...(model==="amLogMap"?[6]:[]),2]);
      const {kind,base,multiplier,shift,D,candidates,roots}=data;
      assert.equal(candidates.length,D<0?0:D===0?1:2);
      assert.equal(roots.length,new Set(roots).size);
      for(const {u,ok,roots:xs} of candidates){
        near(a*u*u+b*u+c,0);
        assert.equal(ok,xs.length>0);
        for(const x of xs){
          assert(Number.isFinite(x));
          const actual=kind==="square"?(x-shift)**2:kind==="cube"?x**3:kind==="root"?Math.sqrt(x):
            kind==="cubeRoot"?Math.cbrt(x):kind==="twoThirds"?Math.cbrt(x)**2:
            kind==="log"?Math.log(multiplier*x)/Math.log(base):base**x;
          near(actual,u);
          if(model==="amReciprocalMap")near(a*base**x+c*base**(-x),-b);
        }
      }
      for(const tex of [data.input,data.intermediate,data.inner,data.range,data.domain,data.equation,
        ...candidates.flatMap(row=>[row.tex,row.formula])])if(tex&&!seen.has(tex)){
        katex.renderToString(tex,{throwOnError:true,strict:"error"});
        seen.add(tex);
      }
    }
  }
});
