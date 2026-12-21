import test from "node:test";
import assert from "node:assert/strict";
import katex from "katex";
import {primesDeck as deck} from "../src/lib/public-prime-deck";
import {typesDeck} from "../src/lib/public-number-deck";
import {factorsDeck} from "../src/lib/public-factor-deck";
import {assess,limits} from "../src/lib/public-number-tools";
import {sectionIndex} from "../src/lib/public-lesson";
import {isPrimeModel,primeList,primeResult,crossedBy,trialResult,tree,product,matches,splits,type Branch} from "../src/lib/public-prime-tools";

const {groups,fullLesson:cards,hour}=deck;
const seq=(n:number)=>Array.from({length:n},(_,i)=>i+1);
const isPrimeByCounting=(n:number)=>seq(n).filter(i=>n%i===0).length===2;
const windowPrimes=(a:number,b:number)=>seq(b).filter(i=>i>=a&&isPrimeByCounting(i));
const gcd=(a:number,b:number):number=>b?gcd(b,a%b):a;
const counts=(a:number,b:number)=>[gcd(a,b),a*b/gcd(a,b)];
const leaves=(b:Branch):number[]=>b.children?b.children.flatMap(leaves):[b.n];
const numeric=(t:string)=>Number(t.replace("−","-"));

test("C1.1 / E1.1 timed route, full course, examples, safe seed ranges and KaTeX",()=>{
  assert.equal(deck.codes,"C1.1 / E1.1");
  assert.equal(groups.reduce((s,g)=>s+g.min,0),60);
  assert.deepEqual(hour,[1,5,9,11,16,20,26,30,35,38,44,47,51,57,61,68,70,77,80,81,82]);
  assert.equal(groups.length,deck.examples.length+1);
  assert.deepEqual(cards.map(q=>q.n),seq(82));
  const all=[...cards,...typesDeck.fullLesson,...factorsDeck.fullLesson];
  assert.equal(new Set(all.map(q=>q.prompt)).size,all.length);
  assert.equal(new Set(cards.map(q=>q.title)).size,82);
  const models=["trial","sieve","twoSquares","tree","ladder","powers","overlap","divisibility"];
  const text=[deck.objective,deck.success,deck.hook,deck.homework,...deck.notes!.flat(),...deck.examples.flat()];
  for(const q of cards){
    const i=sectionIndex(groups,q.n);
    assert.equal(hour.includes(q.n),groups[i].picks.includes(q.n));
    if(i<8)assert.equal(q.model,models[i],q.title);
    assert.equal(q.title.startsWith("Exit"),q.n>=80);
    assert.ok(q.hint.length>=12&&q.steps.length===2);
    text.push(q.prompt,q.title,q.hint,...q.steps,...q.choices??[]);
    assert.ok(isPrimeModel(q.model));
    const fields=limits(q.model,q.seed);
    assert.equal(fields.length,q.seed.length);
    fields.forEach(([,lo,hi],j)=>assert.ok(q.seed[j]>=lo&&q.seed[j]<=hi,q.title));
    assert.doesNotMatch(primeResult(q.model,q.seed),/undefined|NaN|Infinity/);
  }
  for(const line of text){
    assert.doesNotMatch(line,/textbook|coursebook|private|cambridge|[\u0400-\u04ff]/i);
    const bits=line.split("~");
    assert.equal(bits.length%2,1);
    for(let i=1;i<bits.length;i+=2)katex.renderToString(bits[i],{strict:"error",throwOnError:true});
  }
});

test("independent answers, prime products and all field types",()=>{
  const productInput:Record<number,string>={
    26:"7 × 2² × 3",29:"7*7*2",30:"2x3x5²",31:"2^3 * 3^3",32:"3×7×11",33:"5*7*2^3",
    38:"2*3*3*7",39:"5^2*7",40:"2³×31",41:"2²·3⁴",42:"5×7×11",43:"2³ × 3⁴",81:"2^3 * 3 * 11"
  };
  const digits=seq(10).map(x=>x-1);
  const squareCompletion=(n:number)=>seq(n).find(m=>Number.isInteger(Math.sqrt(n*m)));
  const expected=[
    [1,13],"Neither",2,"33|51|77","2|3|5|7",...[91,109,143,169].map(n=>isPrimeByCounting(n)?"Prime":"Composite"),11,
    100/2-1,"9|15|27",7*7,11,windowPrimes(21,39),windowPrimes(60,79),windowPrimes(81,100),[59,61],[24,25,26,27,28],
    4**2+5**2,2,[2,7],"1 and 8|3 and 4|2 and 9","No",seq(5).filter(i=>isPrimeByCounting(36+i*i)),
    6*14,"2 and 45|5 and 18|9 and 10",[3,11],98,150,216,231,280,4+2,198/18,[0,2].map(i=>cards[35].choices![i]).join("|"),28*9,
    126,175,248,324,385,648,[3,13],[2,3,5,11],18*17,
    [3,2,1],4,2,5,...[108,200,270].map(squareCompletion),2,2*3*3,4,
    [2,3,3],counts(84,126),counts(96,160),counts(75,110),counts(48,72),counts(105,154),counts(108,180),counts(56,135),
    gcd(gcd(84,126),210),counts(counts(12,18)[1],30)[1],3,counts(60,84),gcd(45,75),
    seq(12).filter(i=>i>1&&43128%i===0&&i!==11).join("|"),9-7214%9,"3164|5100|7220",
    digits.filter(i=>(3780+i)%6===0),digits.find(i=>(4073+100*i)%11===0),digits.find(i=>(56020+100*i)%9===0),
    [176-2*4,168/7],digits.filter(i=>(5304+10*i)%12===0),"246|438|654",40-18325%40,
    "Prime",264,[counts(54,72)[1],counts(54,72)[1]/54]
  ];
  assert.equal(expected.length,cards.length);
  for(const q of cards){
    assert.equal(q.answer,String(expected[q.n-1]),"Q"+q.n);
    const values=q.format==="product"?[productInput[q.n]]:q.answer.split(q.choices?"|":",");
    if(q.choices)assert.ok(values.every(v=>q.choices!.includes(v)));
    assert.ok(assess(q,values).correct,q.title);
    for(const wrong of [[],[""],["1/0"],values.slice(1),[...values,...values]])assert.equal(assess(q,wrong).correct,false,q.title);
    if(q.format==="ordered"||q.format==="set"){
      assert.equal(assess(q,values.map(v=>2*numeric(v)+"/2").reverse()).correct,q.format==="set",q.title);
    }
  }
  const q=cards[25];
  for(const s of ["84","1×2²×3×7","4×3×7","2^0*84","2^-2*3*7","2^1000000","2 2*3*7","2^2*3*7*","2×3×7","2²×3×7×7","2^2+3+7","2**2*3*7"]){
    assert.equal(assess(q,[s]).correct,false,s);
  }
  assert.match(assess(q,["4×3×7"]).message,/4 is composite/);
});

test("all trial and sieve outcomes, all first splits and prime leaves",()=>{
  for(const n of seq(1000)){
    const prime=isPrimeByCounting(n),list=primeList(n);
    assert.equal(product(list),n);
    assert.ok(list.every(isPrimeByCounting));
    if(n<=100)assert.equal(n!==1&&!crossedBy(n,4),prime);
    if(n<=225)assert.match(trialResult(n,15),n===1?/neither/:prime?/is prime/:/composite/);
    if(n>1&&n<=360){
      for(const start of splits(n)){
        const expanded=leaves(tree(n,5,start));
        assert.ok(expanded.length<=8);
        assert.deepEqual(expanded.sort((a,b)=>a-b),list);
      }
    }
  }
  assert.match(trialResult(169,11),/Test 13 next/);
  assert.match(primeResult("powers",cards[54].seed),/Multiply by 18 .*cube/);
  assert.match(primeResult("powers",[3,3,3,3]),/cube root is 30/);
  assert.equal(crossedBy(49,3),undefined);
  assert.equal(crossedBy(49,4),7);
  assert.equal(tree(84,5,5).children,undefined);
});

test("matching every repeated copy gives HCF and LCM",()=>{
  for(let a=2;a<=360;a++)for(let b=2;b<=360;b++){
    const columns=matches(a,b);
    assert.equal(product(columns[1]),gcd(a,b));
    assert.equal(product(columns.flat()),a*b/gcd(a,b));
  }
});
