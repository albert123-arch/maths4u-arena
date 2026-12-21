import test from "node:test";
import assert from "node:assert/strict";
import katex from "katex";
import {factorsDeck as deck} from "../src/lib/public-factor-deck";
import {typesDeck} from "../src/lib/public-number-deck";
import {sectionIndex} from "../src/lib/public-lesson";
import {assess,limits} from "../src/lib/public-number-tools";
import {commonDivisors,factorResult,firstMeeting,isFactorModel} from "../src/lib/public-factor-tools";

const {groups,hour,fullLesson:cards}=deck;
const range=(n:number)=>Array.from({length:n},(_,i)=>i+1);
const factors=(n:number)=>range(n).filter(i=>n%i===0);
const multiples=(n:number,lo:number,hi:number)=>range(hi).filter(i=>i>=lo&&i%n===0);
const gcd=(a:number,b:number):number=>b?gcd(b,a%b):a;
const lcm=(a:number,b:number)=>a/gcd(a,b)*b;
const sides=(n:number)=>factors(n).filter(i=>i*i<=n);
const checkText=(part:string)=>{
  assert.doesNotMatch(part,/textbook|private|coursebook|cambridge|[\u0400-\u04ff]/i);
  const bits=part.split("~");
  assert.equal(bits.length%2,1);
  for(let i=1;i<bits.length;i+=2)katex.renderToString(bits[i],{throwOnError:true,strict:"error"});
};

test("original 1.2 hour, exit and full route, separate from 1.1",()=>{
  assert.equal(groups.reduce((t,g)=>t+g.min,0),60);
  assert.deepEqual(hour,[1,5,12,15,20,27,29,34,42,45,51,59,65,70,75,80,85,92,95,96,97]);
  assert.equal(deck.codes,"C1.1 / E1.1");
  assert.equal(groups.length,deck.examples.length+1);
  assert.deepEqual(cards.map(q=>q.n),range(97));
  assert.equal(new Set(cards.map(q=>q.model)).size,7);
  const both=[...cards,...typesDeck.fullLesson];
  assert.equal(new Set(both.map(q=>q.prompt)).size,both.length);
  for(const s of [...deck.examples.flat(),...deck.notes!.flat(),deck.homework])checkText(s);
  for(const q of cards){
    assert.equal(groups[sectionIndex(groups,q.n)].picks.includes(q.n),hour.includes(q.n));
    assert.equal(q.title.startsWith("Exit"),q.n>=95);
    assert.ok(q.steps.length>=2&&q.hint.length>12);
    for(const field of [q.title,q.prompt,q.hint,...q.steps,...q.choices??[]])checkText(field);
    assert.ok(isFactorModel(q.model));
    const fields=limits(q.model,q.seed);
    assert.equal(q.seed.length,fields.length+(q.model==="mystery"?2:0));
    fields.forEach(([,min,max],i)=>assert.ok(q.seed[i]>=min&&q.seed[i]<=max,q.title));
    assert.doesNotMatch(factorResult(q.model,q.seed,q.seed),/undefined|NaN|Infinity/);
  }
});

test("all 97 keys independently derived, incomplete, reversed and repeated inputs",()=>{
  const lands=(a:number,b:number)=>range(4).map(n=>n*lcm(a,b));
  const kits=gcd(28,42),size=gcd(66,90),period=lcm(12,20);
  const partner=(x:number,h:number,m:number)=>range(m).filter(y=>gcd(x,y)===h&&lcm(x,y)===m);
  const expected=[
    "12|30|48","7 divides 63|63 is a multiple of 7",7*9,8*12,multiples(8,25,58),
    multiples(7,28,50),multiples(11,40,77),multiples(9,27,54),"−27|0|18",65-52,14-118%14,multiples(12,31,96).length,180+15,136/8*5,
    lands(4,6).slice(0,3),lands(5,8),lands(6,18),lands(8,14),lands(9,15),Math.floor(100/lcm(8,12)),[10,35+lcm(18,24)-60],
    multiples(lcm(10,16),121,200)[0],multiples(63,1,59).length,45,120,108,"120|150|180",lcm(lcm(6,10),15),
    sides(36).length,...[26,40,45,49,72].map(factors),"16|25|64",[7,11],factors(43).length-2,
    ...[[58,7],[83,9],[99,12]].map(([n,m])=>[Math.floor(n/m),n%m]),Math.max(...sides(96)),sides(64).length,54/3,
    Math.min(...sides(48).map(i=>2*(i+48/i))),
    ...[[24,36],[28,42],[35,55],[48,80],[27,40],[45,90]].map(([a,b])=>factors(gcd(a,b))),
    gcd(84,60),gcd(54,72),gcd(32,56),gcd(63,81),gcd(42,70),"8 and 9|14 and 25",gcd(gcd(48,72),108),"32|48|80",
    gcd(42,63),gcd(56,80),gcd(72,90),"2|3|6",67%8,Math.max(...[6,8,9,16].filter(n=>48%n===0&&72%n===0)),
    (36+60)/gcd(36,60)-2,54%9+75%9,120/12,65%12,84*96/gcd(84,96)**2,
    gcd(32,48),gcd(45,60),gcd(54,81),[28/kits,42/kits],factors(gcd(20,30)).slice(1),46%7,
    Math.max(...factors(gcd(36,60)).filter(n=>36/n>=4)),8-34%8,gcd(gcd(40,56),72),"2|7|14",
    partner(18,6,72),partner(16,4,112),partner(24,8,120),partner(15,5,105),partner(27,9,135),
    "4 and 60|12 and 20",range(60).filter(x=>x>5&&partner(x,5,60).some(y=>y>5)),54%8?"No":"Yes",21*2,
    range(90).filter(x=>partner(x,3,90).some(y=>Math.abs(x-y)===3)),
    "LCM",gcd(18,30),[gcd(12,18),lcm(12,18)],0,[14,60+18-lcm(9,12)],
    multiples(13,40,99),[size,156/size],[period,period/12]
  ];
  assert.equal(expected.length,cards.length);
  for(const q of cards){
    assert.equal(q.answer,String(expected[q.n-1]),q.title);
    const values=q.answer.split(q.choices?"|":",");
    if(q.choices)assert.ok(values.every(v=>q.choices!.includes(v)));
    assert.ok(assess(q,values).correct);
    assert.ok(!assess(q,values.slice(1)).correct);
    assert.ok(!assess(q,values.map(()=>"")).correct);
    assert.ok(!assess(q,values.map(()=>"1/0")).correct);
    if(values.length>1){
      assert.ok(!assess(q,values.map(()=>values[0])).correct);
      assert.equal(assess(q,values.reverse()).correct,q.format!=="ordered",q.title);
    }
  }
});

test("all factor pairs in lab range agree with Euclid and hidden targets are checked separately",()=>{
  for(const a of range(120))for(const b of range(120)){
    assert.deepEqual(commonDivisors(a,b),factors(gcd(a,b)));
    assert.equal(firstMeeting(a,b),lcm(a,b));
  }
  assert.match(factorResult("mystery",[12,20],[12,12,4,60]),/Both targets met/);
  assert.doesNotMatch(factorResult("mystery",[8,30],[12,12,4,60]),/Both targets met/);
  assert.equal(limits("cycles",[29,30,0])[2][2],900);
  assert.equal(assess(cards[64],["12/2"]).correct,true);
});
