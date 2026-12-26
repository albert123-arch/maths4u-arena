import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amCountEquationsDeck as deck} from "../src/lib/public-am-count-equations-deck";
import {countEquation,countTargets,type AmCountEquationsModel} from "../src/lib/public-am-count-equations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const problem=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return countEquation(q.model as AmCountEquationsModel,q.seed);
};
// Build unordered counts recursively from the two disjoint cases for the last person.
const triangle=[[1]];
for(let i=1;i<=17;i++){
  const old=triangle.at(-1)!;
  triangle.push(Array.from({length:i+1},(_,k)=>(old[k-1]??0)+(old[k]??0)));
}
const fact=(n:number)=>Array.from({length:n},(_,i)=>i+1).reduce((s,i)=>s*i,1);

test("0606 11.3d · integer domains, exact keys, two roots, all solutions and timed route",()=>{
  checkAdditionalHour(deck,"count-reverse-counts",21,[
    8,[-11,12],"~n(n-1)=182~",[9,10],9,10,[13,91],"12",[45,55],[15,91],
    14,[1,9],10,8,5,[2,1],2,8,9,[9,126],4,"No whole-number pool",[2,6],5,[0,9],[56,70],7,12,8,[14,2002,3003]
  ]);
  const good=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(good(1,"16/2")&&!good(1,"-7")&&!good(2,"12","-11")&&!good(4,"72","90"));
  assert(!good(7,"13","13")&&!good(9,"10","11")&&!good(11,"15")&&!good(12,"0","9"));
  assert(!good(13,"12")&&!good(15,"7")&&!good(16,"2","0")&&!good(17,"0.5"));
  assert(!good(20,"9","252")&&!good(21,"5")&&!good(22,"7 people"));
  assert(good(23,"6","2")&&!good(23,"2","2")&&good(25,"9","0")&&!good(27,"4"));
  assert(!good(28,"11")&&!good(29,"10")&&!good(30,"14","3003","2002"));
  assert.equal(countTargets.length,new Set(countTargets).size);
  for(const q of deck.fullLesson){
    const d=problem(q.n);
    for(const tex of [d.formula,...d.reason])katex.renderToString(tex,{strict:"error",throwOnError:true});
    if(!d.ratio)assert(d.goal>0);
  }
});

test("0606 11.3d · consecutive pool counts increase strictly and bracket unattainable targets",()=>{
  for(let n=0;n<=16;n++)for(const r of [2,3])for(const [i,t] of countTargets.entries()){
    const d=countEquation("amOrderTarget",[n,r,i,2]);
    assert.equal(d.valid,n>=r);
    assert.equal(d.value,n<r?0:fact(n)/fact(n-r));
    assert.equal(d.met,d.value===t);
    for(const trial of d.trials){
      const k=trial.size;
      assert.equal(trial.count,k<r?0:fact(k)/fact(k-r));
    }
    if(d.valid)assert(d.trials[0].count<d.value&&d.trials[2].count>d.value);
  }
  assert.deepEqual(problem(4).trials.map(t=>t.count),[56,72,90]);
});

test("0606 11.3d · new pairs correspond to distinct edges from a new person",()=>{
  const edges=new Set<string>();
  for(let n=0;n<=16;n++){
    const before=edges.size;
    for(let other=1;other<n;other++)edges.add(other+"-"+n);
    assert.equal(edges.size-before,Math.max(0,n-1));
    for(const [i,target] of countTargets.entries()){
      const d=countEquation("amPairTarget",[n,i,2]);
      assert.equal(d.valid,n>=2);
      assert.equal(d.value,edges.size);
      assert.equal(d.met,target===edges.size);
    }
  }
});

test("0606 11.3d · quotient cancellation keeps the exact value and rejects negative factorials",()=>{
  for(let n=0;n<=16;n++)for(const [k,[top,tail]] of [[n+1,n],[n+2,n],[n+1,n-1],[n,n-2],[n,n-3],[n+2,n-1]].entries()){
    for(const [i,target] of countTargets.entries()){
      const d=countEquation("amFactorialBalance",[n,k,i,2]);
      assert.equal(d.valid,tail>=0);
      assert.equal(d.top,top);
      assert.equal(d.tail,tail);
      if(tail<0){assert(!d.met);assert.deepEqual(d.terms,[]);continue;}
      assert.equal(d.value*fact(tail),fact(top));
      assert.equal(d.terms.length,top-tail);
      assert.equal(d.met,d.value===target);
    }
  }
  assert(!problem(16).valid);
  const boundary=countEquation("amFactorialBalance",[2,3,countTargets.indexOf(2),2]);
  assert(boundary.met&&boundary.tail===0);
});

test("0606 11.3d · reduced comparisons match direct adjacent binomial counts in the whole trial range",()=>{
  for(let n=0;n<=16;n++)for(let r=0;r<=7;r++)for(let p=1;p<=5;p++)for(let q=1;q<=5;q++){
    const d=countEquation("amRatioBalance",[n,r,p,q,2]);
    assert.equal(d.valid,n>r);
    if(!d.valid){assert(!d.met);continue;}
    const a=triangle[n][r+1]*q,b=triangle[n][r]*p;
    assert.equal(d.met,a===b);
    assert.equal(d.relation,a===b?"=":a<b?"<":">");
    assert.equal(d.left*b,d.right*a);
  }
});

test("0606 11.3d · every size solution, central maximum, complementary roots and endpoints",()=>{
  for(let n=2;n<=14;n++)for(const [i,target] of countTargets.entries()){
    const matches=triangle[n].flatMap((v,r)=>v===target?[r]:[]);
    for(let r=0;r<=14;r++){
      const d=countEquation("amReverseSize",[n,r,i,2]);
      assert.deepEqual(d.counts,triangle[n]);
      assert.deepEqual(d.matches,matches);
      assert.equal(d.valid,r<=n);
      assert.equal(d.met,matches.includes(r));
      if(d.met)assert(matches.includes(n-r));
    }
  }
  assert.deepEqual([23,24,25,26,27].map(i=>problem(i).matches),[[2,6],[5],[0,9],[],[4,7]]);
});
