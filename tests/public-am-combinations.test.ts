import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amCombinationsDeck as deck} from "../src/lib/public-am-combinations-deck";
import {choiceExperiment,groupCount,type AmCombinationsModel} from "../src/lib/public-am-combinations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const problem=(n:number)=>{
  const card=deck.fullLesson[n-1];
  return choiceExperiment(card.model as AmCombinationsModel,card.seed);
};
const product=(xs:number[])=>xs.reduce((a,b)=>a*b,1);
const key=(word:string)=>[...word].sort().join("");
// Count subsets by bit masks independently of the calculator's factorial quotient.
function histogram(n:number){
  const counts=Array(n+1).fill(0);
  for(let mask=0;mask<2**n;mask++)counts[mask.toString(2).replaceAll("0","").length]++;
  return counts as number[];
}

test("0606 11.2b · all choices, membership, symmetry, fractions and case totals",()=>{
  checkAdditionalHour(deck,"count-group-choices",21,[
    [2,24],"CBADFEG|BACGFED","~\\frac{7!}{3!\\,4!}~",[576,70],[24,35],120,495,55,1365,4368,
    "~\\frac{13\\times12\\times11}{6}~|~13\\times2\\times11~",[2,36],165,14,[1,1,0],[4,495],
    [15,20],[3,4,35],"3/2,126","4/7,120",[6,924],[6,15,21],"~{}^7C_2+{}^7C_3~",[56,70,126],
    [36,120],210,[1,0],364,[462,462],[330,462,792]
  ]);
  const good=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(!good(1,"24","2")&&!good(2,"CBADFEG")&&!good(4,"24","70"));
  assert(!good(8,"110")&&!good(9,"32760")&&!good(12,"7","36"));
  assert(!good(15,"0","1","0")&&!good(18,"4","3","35"));
  assert(good(19,"1.5","126")&&good(20,"8/14","120")&&!good(20,"0.571","120"));
  assert(!good(22,"15","6","21")&&!good(27,"0","1")&&!good(30,"462","330","792"));
  for(const q of deck.fullLesson){
    const d=problem(q.n);
    for(const tex of [d.title,...d.reason])katex.renderToString(tex,{throwOnError:true,strict:"error"});
  }
});

test("0606 11.2b · the two internal orders account for exactly all copies of every group",()=>{
  for(let n=1;n<=8;n++){
    const expected=histogram(n);
    for(let r=0;r<=n;r++)for(let move=0;move<4;move++){
      const d=choiceExperiment("amChoiceBlocks",[n,r,move,2]);
      assert.equal(d.total,expected[r]);
      assert.equal(d.copies*d.total,product(Array.from({length:n},(_,i)=>i+1)));
      assert.equal(key(d.kept+d.out),d.pool);
      assert.equal(d.changed,move===3&&r>0&&r<n);
      assert.equal(key(d.kept)===d.first,!d.changed);
    }
  }
  assert.equal(problem(4).copies,576);
});

test("0606 11.2b · each cancellation preserves an exact integer value, including the empty products",()=>{
  for(let n=1;n<=16;n++){
    const expected=histogram(n);
    for(let r=0;r<=16;r++)for(let steps=0;steps<=7;steps++){
      const d=choiceExperiment("amChoiceReduce",[n,r,steps,2]);
      assert.equal(d.total,expected[r]??0);
      if(r>n){assert(!d.valid);assert(!d.reason.join("").includes("!"));continue;}
      assert.equal(d.top.length,Math.min(r,n-r));
      assert.equal(product(d.top),d.total*product(d.bottom));
      for(const [i,f] of d.bottom.entries())assert.equal(f,i<=steps?1:i+1);
      if(steps>=d.limit)assert.equal(product(d.bottom),1);
    }
  }
  assert.equal(problem(10).total,4368);
  assert.equal(groupCount(0,0),1);
  assert.equal(groupCount(7,-1),0);
});

test("0606 11.2b · switching the chosen and omitted sets is a bijection for every rotation",()=>{
  for(let n=1;n<=14;n++)for(let r=0;r<=n;r++)for(let offset=0;offset<14;offset++){
    const d=choiceExperiment("amChoiceFlip",[n,r,offset,0,0]),f=choiceExperiment("amChoiceFlip",[n,r,offset,1,2]);
    assert.equal(d.kept,f.out);
    assert.equal(d.out,f.kept);
    assert.equal(d.kept.length,d.r);
    assert.equal(f.kept.length,n-r);
    assert.equal(d.total,f.total);
    assert.equal(key(d.kept+d.out),d.pool);
  }
});

test("0606 11.2b · neighbouring bars agree with the ratio and symmetric peak sizes",()=>{
  for(let n=1;n<=12;n++){
    const expected=histogram(n);
    for(let r=0;r<=n;r++){
      const d=choiceExperiment("amChoiceBars",[n,r,2]);
      assert.deepEqual(d.counts,expected);
      if(r<n)assert.equal(d.counts[r+1]*(r+1),d.total*(n-r));
      else assert.equal(d.total,1);
      assert.equal(d.total===Math.max(...expected),Math.abs(n-2*r)<=1);
    }
  }
});

test("0606 11.2b · the two branches are disjoint and exhaustive even at both endpoints",()=>{
  for(let n=1;n<=12;n++){
    const all=histogram(n),old=histogram(n-1);
    for(let r=0;r<=12;r++){
      const d=choiceExperiment("amChoiceSplit",[n,r,2]);
      assert.equal(d.include,old[r-1]??0);
      assert.equal(d.omit,old[r]??0);
      assert.equal(d.include+d.omit,all[r]??0);
      assert.equal(d.total,d.include+d.omit);
    }
  }
  const q=problem(30);
  assert.deepEqual([q.include,q.omit,q.total],[330,462,792]);
});
