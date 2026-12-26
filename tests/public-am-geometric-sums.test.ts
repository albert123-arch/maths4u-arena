import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amGeometricSumsDeck as deck} from "../src/lib/public-am-geometric-sums-deck";
import {amGeometricSumsLabs,finiteExperiment,finiteGP,gpClues,type AmGeometricSumsModel} from "../src/lib/public-am-geometric-sums-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

function row(a:number,r:number,n:number){
  const seq=[a];
  while(seq.length<n)seq.push(seq.at(-1)!*r||0);
  return seq;
}
const sum=(v:number[])=>v.reduce((a,b)=>a+b,0);
const labAt=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return finiteExperiment(q.model as AmGeometricSumsModel,q.seed);
};

test("0606 12.4d · 60 minutes, choices, exact sums, term counts and paired solutions",()=>{
  checkAdditionalHour(deck,"series-geometric-progressions",21,[
    [162,80],[40,80,75],[3,-15],-93,"Subtraction gives ~0=0~.|The sum is 20.",765,127,122,[6,0],-5.5,
    "The seventh term is zero.|Every positive number of terms gives the same sum.",6,5,[280,847],[1,3,5,7],
    [6,207.8125],[3,2,12,.5],[2,-2,8,-.5],[5,1,45],
    "The outer terms must multiply to 64.|There is no real solution.",[-8,-.5],[54,130],248,44,[4,30],[5,17],164,
    -84,5,[3,-2,12,-.5]
  ]);
  const good=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(!good(1,"54","80")&&!good(2,"80","40","75")&&!good(3,"-1","45")&&!good(4,"93"));
  assert(!good(5,"The sum is 20.")&&!good(6,"384")&&!good(7,"128")&&!good(8,"-122")&&!good(9,"0","6"));
  assert(good(10,"-11/2")&&!good(10,"11/2")&&!good(12,"5")&&!good(13,"6")&&!good(14,"280","567"));
  assert(!good(15,"1","3","5","8")&&good(16,"6","3325/16")&&!good(16,"6","207.81"));
  assert(good(17,"3","2","12","1/2")&&!good(18,"2","2","8","1/2")&&!good(19,"5","1","40"));
  assert(!good(20,"There is no real solution.")&&!good(21,"-2","-2")&&!good(22,"130","54"));
  assert(!good(23,"256")&&!good(24,"30")&&!good(24,"60")&&!good(25,"4","16")&&!good(26,"5","62"));
  assert(!good(27,"168")&&!good(28,"84")&&!good(29,"4")&&good(30,"3","-2","12","-1/2"));
  assert.equal(deck.groups.at(-1)?.start,28);
  assert.deepEqual([1,2,3,4,5,6,7,8,9,10,11,22,23,28].map(n=>labAt(n).value),[80,75,-15,-93,20,765,127,122,6,-5.5,12,130,248,-84]);
  assert.equal(labAt(1).extra,162);
  assert.deepEqual([12,13,14,15,16,29].map(n=>labAt(n).matches),[[6],[5],[],[1,3,5,7],[],[5]]);
  assert.deepEqual(labAt(14).sums.slice(3,5),[280,847]);
  assert.deepEqual(labAt(16).sums.slice(4,6),[131.875,207.8125]);
});

test("0606 12.4d · every formula mode, cancellation, signed sums, targets and boundaries",()=>{
  const seen=new Set<string>();
  for(const [key,lab] of Object.entries(amGeometricSumsLabs)){
    function scan(v:number[]){
      if(v.length<lab.fields.length){
        const [,lo,hi,step]=lab.fields[v.length];
        for(let i=lo;i<=hi;i+=step)scan([...v,i]);
        return;
      }
      const d=finiteExperiment(key as AmGeometricSumsModel,v);
      assert.equal(d.report,lab.result(v));
      // The same axis calculation is used for signed bars and cumulative targets.
      const values=d.signs?d.terms:d.sums;
      const span=Math.max(0,...values,...d.alt,d.goal)-Math.min(0,...values,...d.alt);
      if(!d.shift&&!d.pair)assert(Number.isFinite(span)&&span>0);
      assert.doesNotMatch(d.report,/NaN|Infinity|undefined/);
      for(const tex of d.reason)if(!seen.has(tex)){
        katex.renderToString(tex,{strict:"error",throwOnError:true});
        seen.add(tex);
      }
      if(d.mode!==2)return;
      if(d.pair){
        assert.equal(sum(d.terms),d.required);
        assert.equal(d.terms[1],d.middle);
        assert.equal(d.fits,d.starts.includes(d.v));
        return;
      }
      const terms=row(d.a,d.r,d.limit);
      assert.deepEqual(d.terms,terms);
      assert.deepEqual(d.sums,terms.map((_,i)=>sum(terms.slice(0,i+1))));
      if(d.shift){
        const moved=terms.map(x=>x*d.r||0);
        assert.deepEqual(moved.slice(0,-1),terms.slice(1));
        assert.equal(d.extra,moved.at(-1));
        assert.equal(sum(terms)-sum(moved),d.a-d.extra);
      }
      if(d.plan?.ap){
        const [a,step]=d.plan.ap;
        const amounts=terms.map((_,i)=>a+step*i);
        assert.deepEqual(d.alt,terms.map((_,i)=>sum(amounts.slice(0,i+1))));
      }
      assert.equal(d.valid,d.n<=terms.length);
      if(!d.valid){assert.equal(d.value,null);assert.equal(d.distance,null);return}
      const total=sum(terms.slice(0,d.n));
      assert.equal(d.value,total);
      if(d.plan?.drop)assert.equal(d.distance,d.plan.drop+2*total);
    }
    scan([]);
  }
  assert.equal(finiteGP(4,1,5),20);
  assert.equal(finiteGP(5,0,10),5);
});

test("0606 12.4d · both possible first terms, a repeated root, impossibility and mixed models",()=>{
  const expected=[["2","1/2"],["-2","-1/2"],["1"],[],["-1/2","-2"],["3","1/3"],["2","1/2"],["-2","-1/2"]];
  for(const [i,[b,total]] of gpClues.entries()){
    const result=finiteExperiment("amTermSumGP",[i+1,1,2]);
    const candidates=[];
    for(let a=-12;a<=18;a++)if(a!==0&&sum(row(a,b/a,3))===total)candidates.push(a);
    assert.deepEqual(result.starts,candidates);
    assert.deepEqual(result.rates,expected[i]);
  }
  assert.equal(labAt(20).disc,-112);
  assert.equal(labAt(24).distance,44);
  const {sums,alt}=labAt(25);
  assert.deepEqual(sums.map((x,i)=>x-alt[i]),[-1,-3,-4,0,17,63]);
  const d=labAt(27);
  assert.equal(d.sums[5]-d.sums[2]-(d.alt[5]-d.alt[2]),164);
});

test("0606 12.4d · examples and independent study",()=>{
  assert.equal(sum(row(3,2,4)),45);
  assert.equal(sum(row(8,1.5,4)),65);
  assert.equal(sum(row(3,2,5)),93);
  assert.equal(sum(row(5,2,4)),75);
  for(const [a,b,total] of [[4,8,28],[16,8,28],[1,3,13],[9,3,13],[5,10,35],[20,10,35]]){
    assert.equal(sum(row(a,b/a,3)),total);
  }
  assert.equal(sum(row(48,-.5,6)),31.5);
  assert(Math.abs(24+2*sum(row(8,1/3,4))-1288/27)<1e-12);
});
