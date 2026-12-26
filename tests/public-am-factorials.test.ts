import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amFactorialsDeck as deck} from "../src/lib/public-am-factorials-deck";
import {factorial,factorialExperiment,orderingAt,type AmFactorialsModel} from "../src/lib/public-am-factorials-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const facts=[1,1,2,6,24,120,720,5040,40320,362880,3628800,39916800,479001600];
const problem=(n:number)=>{
  const card=deck.fullLesson[n-1];
  return factorialExperiment(card.model as AmFactorialsModel,card.seed);
};
const symbols="ABCDEFGHI";

test("0606 11.2a · complete answers, exact ratios, zero and ordered places",()=>{
  checkAdditionalHour(deck,"count-factorial-notation",21,[
    6,"ABFCDE",720,[7,5040],5040,1,[7,6],"~0!=1!~|~2!=2\\times1!~",600,[0,1],72,1320,"1/56",
    "~(n+2)(n+1)~",8,15,[4,210],"~8!/5!~",3024,[1,720,0],[8,5],[5,1680],[6,120],"~5!~",[6,6720],
    [5040,5040],[2,30],48,840,[120,336]
  ]);
  const good=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(!good(1,"5")&&!good(3,"120")&&!good(6,"0")&&!good(7,"6","6"));
  assert(good(10,"1","0")&&!good(10,"1")&&!good(10,"1","1"));
  assert(good(13,"3/168")&&!good(13,"56")&&!good(13,"0.018"));
  assert(!good(16,"90")&&!good(19,"504")&&!good(20,"0","720","0"));
  assert(!good(22,"4","1344")&&!good(25,"6720","6")&&!good(30,"6","6720"));
  for(const q of deck.fullLesson){
    const d=problem(q.n);
    for(const tex of [d.title,...d.reason])katex.renderToString(tex,{throwOnError:true,strict:"error"});
  }
});

test("0606 11.2a · every insertion has an inverse and no two gaps give the same order",()=>{
  for(let n=1;n<=8;n++){
    const outcomes=new Set<string>();
    for(let i=0;i<n;i++){
      const d=factorialExperiment("amInsertCard",[n,i,1]);
      assert.equal(d.inserted[i],symbols[n-1]);
      assert.equal(d.inserted.replace(symbols[n-1],""),symbols.slice(0,n-1));
      assert.equal(d.answer,String(facts[n]));
      outcomes.add(d.inserted);
    }
    assert.equal(outcomes.size,n);
    assert.equal(outcomes.size*facts[n-1],facts[n]);
  }
  assert.equal(problem(2).inserted,"ABFCDE");
});

test("0606 11.2a · empty arrangement, descending steps and factorial fractions in both directions",()=>{
  for(let n=0;n<=12;n++){
    assert.equal(factorial(n),facts[n]);
    if(n<=9)assert.equal(factorialExperiment("amFactorSteps",[n,2]).answer,String(facts[n]));
    for(let k=0;k<=12;k++)for(const rev of [0,1]){
      const d=factorialExperiment("amCancelTail",[n,k,rev,2]);
      assert.equal(d.small,Math.min(n,k));
      assert.equal(d.numerator*facts[d.k],d.denominator*facts[d.n]);
      assert.equal(Math.min(d.numerator,d.denominator),1);
      const [top,bottom=1]=d.answer.split("/").map(Number);
      assert.equal(top*facts[rev?n:k],bottom*facts[rev?k:n]);
      assert.equal(d.answer==="1",n===k||Math.max(n,k)===1);
    }
  }
});

test("0606 11.2a · falling products stop at the last required slot and guard impossible requests",()=>{
  for(let n=1;n<=9;n++)for(let r=0;r<=9;r++){
    const d=factorialExperiment("amOrderedSlots",[n,r,2]);
    assert.equal(d.choices.length,r);
    assert.equal(d.choices.reduce((v,k)=>v*k,1),Number(d.answer));
    if(r>n){
      assert.equal(d.total,0);
      assert(!d.reason.join("").includes("!"));
      assert(!d.valid);
      continue;
    }
    assert.equal(d.choices.at(-1),r?n-r+1:undefined);
    assert.equal(d.total*facts[n-r],facts[n]);
    if(r===0)assert.equal(d.total,1);
  }
  assert.equal(problem(19).total,3024);
  assert.deepEqual(problem(21).choices,[8,7,6,5,4]);
});

test("0606 11.2a · complete rows read by rank are lexicographic and cover each distinct order once",()=>{
  for(let n=0;n<=8;n++){
    const pool=symbols.slice(0,n);
    let previous="";
    for(let i=0;i<facts[n];i++){
      const row=orderingAt(pool,i);
      assert.equal([...row].sort().join(""),pool);
      assert(!i||previous<row);
      previous=row;
    }
    assert.equal(previous,[...pool].reverse().join(""));
  }
});

test("0606 11.2a · every prefix has the same number of completions, including empty starts and endings",()=>{
  for(let n=3;n<=8;n++)for(let r=0;r<=8;r++)for(let shift=0;shift<8;shift++){
    const d=factorialExperiment("amPrefixRows",[n,r,shift,0]);
    if(r>n){assert.equal(d.examples.length,0);assert.equal(d.total,0);continue;}
    assert.equal(d.front.length,r);
    assert.equal(d.completions,facts[n-r]);
    assert.equal(d.total*d.completions,facts[n]);
    assert.equal(d.examples.length,Math.min(6,d.completions));
    assert.equal(new Set(d.examples).size,d.examples.length);
    for(const word of d.examples){
      assert(word.startsWith(d.front));
      assert.equal([...word].sort().join(""),symbols.slice(0,n));
    }
  }
  assert.deepEqual(problem(23).examples,["ABCDEF","ABCDFE","ABCEDF","ABCEFD","ABCFDE","ABCFED"]);
  assert.equal(problem(30).completions,120);
  assert.equal(problem(30).total,336);
});
