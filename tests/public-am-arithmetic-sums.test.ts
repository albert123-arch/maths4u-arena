import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amArithmeticSumsDeck as deck} from "../src/lib/public-am-arithmetic-sums-deck";
import {amArithmeticSumsLabs,sumExperiment,sumAP,sumClues,totalPlans,type AmArithmeticSumsModel} from "../src/lib/public-am-arithmetic-sums-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

function row(a:number,d:number,n:number){
  const terms=[a];
  while(terms.length<n)terms.push(terms.at(-1)!+d);
  return terms;
}
const add=(v:number[])=>v.reduce((s,x)=>s+x,0);
const labAt=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return sumExperiment(q.model as AmArithmeticSumsModel,q.seed);
};

test("0606 12.4b · 60 minutes, 30 answer keys, choices, order and signed fractions",()=>{
  checkAdditionalHour(deck,"series-arithmetic-progressions",21,[
    [20,100,50],[-5,15],[2,14],"The sum is zero.|Opposite ends cancel in pairs.",
    "216 counts two copies.|The mean of the eight terms is 13.5.",[57,434],253,[20,141],198,
    "~7(-9+17)~|~7[-18+13(2)]~",[6,4],125,36,-20,57.5,[96,31],[5,3],[20,-3,-7],[-2.5,1.5],
    "The sum adds no new restriction.|Both ~d=2~ and ~d=-2~ are possible.","No AP satisfies both records.",
    10,[10,175],[9,10],7,[3,7],[12,204],[2,87.5],80,[13,2,405]
  ]);
  const good=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(!good(1,"20","100","100")&&!good(2,"5","45")&&!good(3,"4","28"));
  assert(!good(5,"216 counts two copies.")&&!good(6,"61","462")&&!good(7,"506")&&!good(8,"20","282"));
  assert(!good(9,"612")&&!good(10,"~7(-9+17)~")&&!good(11,"4","6")&&!good(12,"108"));
  assert(!good(13,"22.5")&&!good(14,"20")&&good(15,"115/2")&&!good(16,"31","96"));
  assert(!good(17,"3","5")&&!good(18,"20","3","7")&&good(19,"-5/2","3/2"));
  assert(!good(22,"-21")&&!good(23,"9","144")&&!good(24,"10","9")&&!good(25,"9"));
  assert(!good(26,"3","3")&&!good(27,"0","0")&&good(28,"2","175/2")&&!good(29,"64")&&!good(30,"13","2","41"));
  assert.equal(deck.groups.at(-1)?.start,28);
  assert.deepEqual([labAt(6).last,labAt(6).full],[57,434]);
  assert.deepEqual([12,13,14,15,16,29].map(n=>labAt(n).value),[125,36,-20,57.5,31,80]);
  assert.deepEqual([11,17,18,19,30].map(n=>[labAt(n).initial,labAt(n).solution]),[[6,4],[5,3],[20,-3],[-2.5,1.5],[13,2]]);
});

test("0606 12.4b · every experiment, signed bars, block cuts, both formulas and cumulative targets",()=>{
  const seen=new Set<string>();
  for(const [model,lab] of Object.entries(amArithmeticSumsLabs)){
    function scan(v:number[]){
      if(v.length<lab.fields.length){
        const [,lo,hi,step]=lab.fields[v.length];
        for(let i=lo;i<=hi;i+=step)scan([...v,i]);
        return;
      }
      const p=sumExperiment(model as AmArithmeticSumsModel,v);
      assert.equal(p.report,lab.result(v));
      assert.doesNotMatch(p.report,/Infinity|NaN|undefined/);
      for(const tex of p.reason)if(!seen.has(tex)){
        katex.renderToString(tex,{strict:"error",throwOnError:true});
        seen.add(tex);
      }
      if(p.mode!==2)return;
      const terms=row(p.a,p.d,p.plan?.limit??p.n);
      assert.deepEqual(p.terms,terms);
      assert.deepEqual(p.running,terms.map((_,i)=>add(terms.slice(0,i+1))));
      assert.equal(p.valid,p.n<=terms.length);
      if(!p.valid){assert.match(p.report,/plan ends/);return}
      assert.equal(p.last,terms[p.n-1]);
      assert.equal(p.full,add(terms.slice(0,p.n)));
      assert.equal(p.removed,add(terms.slice(0,p.skip)));
      assert.equal(p.value,add(terms.slice(p.skip,p.n)));
      if(p.mirror)assert(terms.every((t,i)=>t+terms[p.n-i-1]===2*p.full/p.n));
      if(p.choose)assert.equal(p.full,p.n*(2*p.a+(p.n-1)*p.d)/2);
      if(p.clues)assert.equal(terms[p.k-1],p.term);
      if(p.plan)assert.equal(p.goal,p.plan.perDay?17*p.n:p.plan.goal);
    }
    scan([]);
  }
  assert.equal(sumAP(-7,3,0),0);
});

test("0606 12.4b · solve the paired clues by stepping and search all days in each plan",()=>{
  for(const [i,[k,t,n,total]] of sumClues.entries()){
    const matches=[];
    for(let d=-5;d<=5;d+=.5){
      const a=t-(k-1)*d;
      if(add(row(a,d,n))===total)matches.push([a,d]);
    }
    const result=sumExperiment("amTermAndSum",[i+1,0,2]);
    assert.equal(result.state,matches.length>1?"many":matches.length?"unique":"none");
    if(matches.length===1)assert.deepEqual([result.initial,result.solution],matches[0]);
    else assert.deepEqual([result.initial,result.solution],[null,null]);
  }
  assert.equal(labAt(20).state,"many");
  assert.equal(labAt(21).state,"none");
  const matches=totalPlans.map(({a,d,limit,goal,perDay})=>{
    const terms=row(a,d,limit);
    return terms.flatMap((_,i)=>add(terms.slice(0,i+1))===(perDay?17*(i+1):goal)?[i+1]:[]);
  });
  assert.deepEqual(matches,[[10],[],[9,10],[7],[3,7],[12],[8]]);
  assert.deepEqual(labAt(23).running.slice(8,10),[144,175]);
  assert.equal(sumExperiment("amTotalTarget",[4,9,2]).valid,false);
});

test("0606 12.4b · worked examples and independent study",()=>{
  assert.equal(add(row(2,4,4)),32);
  assert.equal(add(row(8,-2,10)),-10);
  assert.equal(add(row(7,2,7).slice(3)),64);
  assert.equal(add(row(5,4,6)),90);
  assert.deepEqual([add(row(5,2,7)),add(row(5,2,8))],[77,96]);
  assert.equal(add(row(9,0,8)),72);
  const terms=row(11,2,12);
  assert.deepEqual([terms[2],add(terms.slice(0,10)),add(terms.slice(5))],[15,200,189]);
  assert.deepEqual([add(row(7,4,8)),add(row(7,4,9))],[168,207]);
});
