import test from "node:test";
import assert from "node:assert/strict";
import katex from "katex";
import {rootsDeck as deck} from "../src/lib/public-power-deck";
import {typesDeck} from "../src/lib/public-number-deck";
import {factorsDeck} from "../src/lib/public-factor-deck";
import {primesDeck} from "../src/lib/public-prime-deck";
import {isPowerModel,lowerRoot,packs,powerResult,reducedPower,reverseDigits} from "../src/lib/public-power-tools";
import {assess,limits} from "../src/lib/public-number-tools";
import {readingLinks,sectionIndex} from "../src/lib/public-lesson";

const {groups,fullLesson:cards,hour}=deck;
const seq=(n:number)=>Array.from({length:n},(_,i)=>i+1);
const equalFactors=(value:number,index:number)=>{
  const r=Math.round(value**(1/index));
  return r**index===value;
};

test("0580 C1.3 and E1.3, book order, exact hour, reader links and every formula",()=>{
  assert.equal(deck.codes,"C1.3 / E1.3");
  assert.deepEqual(cards.map(q=>q.n),seq(124));
  assert.deepEqual(groups.map(g=>g.start),[1,17,35,45,61,73,87,99,110,122]);
  assert.equal(groups.reduce((sum,g)=>sum+g.min,0),60);
  assert.deepEqual(hour,[1,12,17,32,35,41,45,53,60,61,68,73,81,87,94,99,103,110,118,122,123,124]);
  assert.equal(new Set(cards.map(q=>q.model)).size,10);
  assert.equal(new Set(cards.map(q=>q.title)).size,124);
  const prompts=[...cards,...typesDeck.fullLesson,...factorsDeck.fullLesson,...primesDeck.fullLesson].map(q=>q.prompt);
  assert.equal(new Set(prompts).size,prompts.length);
  assert.equal(deck.examples.length,groups.length-1);
  const text=[deck.objective,deck.success,deck.hook,deck.homework,...deck.notes!.flat(),...deck.examples.flat()];
  for(const q of cards){
    const group=groups[sectionIndex(groups,q.n)];
    assert.equal(group.picks.includes(q.n),hour.includes(q.n));
    assert.equal(q.title.startsWith("Exit"),q.n>=122);
    const link=readingLinks(deck,group);
    assert.equal(link.reader,"/courses/maths4u-0580/topics/igcse-0580-powers-"+group.reading);
    assert.equal(link.revision,link.reader+"?view=revision");
    assert.ok(q.hint.length>12&&q.steps.length>=2);
    assert.ok(isPowerModel(q.model));
    const fields=limits(q.model,q.seed);
    assert.equal(q.seed.length,fields.length);
    fields.forEach(([,min,max],i)=>assert.ok(q.seed[i]>=min&&q.seed[i]<=max,q.title));
    assert.doesNotMatch(powerResult(q.model,q.seed),/undefined|NaN|Infinity/);
    text.push(q.title,q.prompt,q.hint,...q.steps,...q.choices??[]);
  }
  for(const line of text){
    assert.doesNotMatch(line,/textbook|coursebook|private|cambridge|[\u0400-\u04ff]/i);
    const bits=line.split("~");
    assert.equal(bits.length%2,1);
    for(let i=1;i<bits.length;i+=2)katex.renderToString(bits[i],{strict:"error",throwOnError:true});
  }
});

test("all 124 independent answers including all prescribed forward and reverse facts",()=>{
  const pick=(n:number,...indices:number[])=>indices.map(i=>cards[n-1].choices![i-1]).join("|");
  const mirrors=seq(31).map(v=>v*v).filter(n=>String(n)===String(n).split("").reverse().join(""));
  const complete=(n:number,p:number)=>seq(100).find(k=>equalFactors(k*n,p));
  const keys=[
    9*9-8*8,...seq(15).map(n=>n*n),
    ...[169,16,81,4,225,49,100,1,144,36,196,9,121,25,64].map(Math.sqrt),[-12,12],1,pick(34,1,3),
    Math.sqrt(64),121-100,[8,75-64],13+36,14,121-100,mirrors.filter(n=>n>=100),mirrors.filter(n=>n<100).length,11,"4|7|9",
    4**3-2*16,1,8,27,64,125,1000,3,5,1,10,4,2,216/27,216-125,125-27,
    [36,-36],-32,81,-64,25,pick(66,1,3,4),0,-5,-9,11,-6,"1|3|5",
    "9/25","25/64","8/27","-27/64","49/100","1/216","0.49","0.027","0.09","0.04","7/12","-2/5","9/4","0.2|0.75",
    81,64,625,243,1024,2,3,5,3,7,4,[-2,2],
    14,15,9,5,complete(72,2),complete(192,3),complete(54,2),complete(50,3),complete(162,4),2,"64|729",
    [11,12],[14,15],[4,5],[7,8],[4,5],Math.round(Math.sqrt(65)),4,12/2+8,[4+9*2,49*2],5-8*3,4*14-3,6*64,
    [10,100],-16+9-2,[complete(96,3),12]
  ];
  assert.equal(keys.length,cards.length);
  for(const q of cards){
    assert.equal(q.answer,String(keys[q.n-1]),q.title);
    const values=q.answer.split(q.choices?"|":",");
    if(q.choices)assert.ok(values.every(v=>q.choices!.includes(v)));
    assert.ok(assess(q,values).correct,q.title);
    for(const wrong of [[],[""],["1/0"],values.slice(1),[...values,...values],values.map(()=>"!")]){
      assert.ok(!assess(q,wrong).correct,q.title);
    }
    if(values.length>1)assert.equal(assess(q,[...values].reverse()).correct,q.format!=="ordered",q.title);
  }
  assert.ok(assess(cards[72],["0.36"]).correct);
  assert.ok(assess(cards[75],["−54/128"]).correct);
  assert.ok(assess(cards[80],["9/100"]).correct);
  assert.ok(!assess(cards[80],["0.9"]).correct);
  assert.ok(!assess(cards[77],["0.00463"]).correct);
  assert.ok(!assess(cards[69],["-11"]).correct);
});

test("odd layers, mirrors, volume, signs and reduced fractions",()=>{
  for(let n=1;n<=225;n++){
    const k=limits("odds",[n,0])[1][2];
    const total=seq(k).reduce((t,i)=>t+2*i-1,0);
    assert.ok(total<=n&&total+2*k+1>n);
    assert.equal(powerResult("odds",[n,k]).startsWith("Zero"),total===n);
  }
  assert.deepEqual(seq(31).map(n=>n*n).filter(v=>reverseDigits(v)===String(v)),[1,4,9,121,484,676]);
  for(const side of seq(10))for(let h=0;h<=side;h++){
    assert.equal(limits("stack",[side,h,45])[1][2],side);
    assert.ok(powerResult("stack",[side,h,45]).includes("= "+side*side*h+" unit cubes"));
  }
  for(let p=2;p<=5;p++)for(const n of seq(12)){
    assert.ok(powerResult("brackets",[n,p]).includes("gives "+(-n)**p+"."));
  }
  for(let n=-12;n<=12;n++)for(const d of seq(100))for(const p of [2,3]){
    const [a,b]=reducedPower(n,d,p);
    assert.equal(a*d**p,b*n**p);
  }
});

test("integer bounds and least multipliers by independent root comparison",()=>{
  for(const n of seq(1000))for(const p of [2,3,4,5]){
    const r=lowerRoot(n,p);
    assert.ok(r**p<=n&&(r+1)**p>n);
    if(n===1)continue;
    const multiplier=packs(n,p).reduce((m,x)=>m*x.prime**x.missing,1);
    assert.equal(lowerRoot(n*multiplier,p)**p,n*multiplier);
    assert.ok(Number.isSafeInteger(n*multiplier));
    if(n<=32&&p<=3)assert.equal(seq(multiplier).find(x=>equalFactors(x*n,p)),multiplier);
  }
});
