import test from "node:test";
import assert from "node:assert/strict";
import katex from "katex";
import {fullLesson as cards, groups, hour, section} from "../src/lib/public-number-deck";
import {assess, labels, limits, decimal, spoken} from "../src/lib/public-number-tools";

const range=(start:number,end:number)=>Array.from({length:end-start+1},(_,i)=>start+i);
const allSigns=(a:number,b:number)=>[a===b?"=":"≠",a<b?"<":a>b?">":"",a<=b?"≤":"",a>=b?"≥":""].filter(Boolean);
const divisors=(n:number)=>range(1,n).filter(x=>n%x===0);
const family=(v:number)=>[
  Number.isInteger(v)&&v>=1?"Natural":"","Integer",v%2===0?"Even":"Odd",
  divisors(v).length===2?"Prime":"",range(0,10).some(n=>n*n===v)?"Square":"",
  range(-5,5).some(n=>n**3===v)?"Cube":"","Rational"
].filter(Boolean);
test("60 original screens, 19 timed, seven investigations and complete maths",()=>{
  assert.equal(cards.length,60);
  assert.equal(groups.reduce((t,g)=>t+g.min,0),60);
  assert.deepEqual(hour,[1,6,9,12,17,20,25,29,32,37,40,41,44,50,53,55,58,59,60]);
  assert.equal(new Set(cards.map(q=>q.model)).size,7);
  assert.equal(new Set(cards.map(q=>q.prompt)).size,60);
  for(const q of cards){
    assert.equal(section(q.n).picks.includes(q.n),hour.includes(q.n));
    const constraints=limits(q.model,q.seed);
    assert.equal(q.seed.length,constraints.length);
    constraints.forEach(([,min,max],i)=>assert.ok(min<=q.seed[i]&&q.seed[i]<=max));
    assert.ok(q.steps.length>=2 && q.hint.length>8);
    for(const part of [q.prompt,...q.choices??[],...q.steps]){
      assert.doesNotMatch(part,/textbook|private|coursebook|cambridge|[\u0400-\u04ff]/i);
      const parts=part.split("~");
      assert.equal(parts.length%2,1);
      for(let i=1;i<parts.length;i+=2)katex.renderToString(parts[i],{throwOnError:true,strict:"error"});
    }
    const fields=q.choices?q.answer.split("|"):q.answer.split(",");
    if(q.choices)assert.ok(fields.every(v=>q.choices!.includes(v)));
    assert.ok(assess(q,fields).correct,q.title);
    assert.equal(assess(q,[""]).correct,false);
    assert.equal(assess(q,fields.slice(1)).correct,false);
    assert.equal(assess(q,fields.map(()=>"!")).correct,false);
  }
});
test("independent calculations, selected symbols and every complete answer",()=>{
  const picks=(i:number,...positions:number[])=>positions.map(j=>cards[i-1].choices![j-1]);
  const checks:(string|number|(string|number)[])[]=[
    [3*5+2,2*5+4,4*5+1],(18+27)/5,56-19-15,(13+18)%2?"Odd":"Even",Math.ceil(29/5),15-13+25-21,31-23,
    range(21,29).filter(v=>v%2===1&&v%5===2),family(0),family(-15),family(2),family(64),
    [1,12,27],picks(14,1,2,4),family(1),range(10,49).filter(v=>v%5===0&&v%2===1&&Number.isInteger(Math.sqrt(v))),0,
    picks(18,1,3,4,6),divisors(18).filter(n=>30%n===0),divisors(24).filter(n=>n%3===0),
    range(1,48).find(n=>n%6===0&&n%8===0)!,[11,15,17,21,23,25].filter(n=>divisors(n).length===2),Math.sqrt(36),
    "It is composite",(9+15)%2,(11+8)%2?"Odd":"Even",range(7,11).filter(n=>n%2).length,[6,8,12,16,20,24].filter(n=>n%4===0&&n%8!==0),
    picks(29,1,2,3),"5/16","3/11",picks(32,1,4),[Math.floor(Math.sqrt(58)),Math.ceil(Math.sqrt(58))],picks(34,1,2),
    "-9/7",0,picks(37,1,3),range(61,74).filter(n=>Number.isInteger(Math.sqrt(n))),picks(39,2),"Irrational",
    allSigns(-6,-2),allSigns(5/8,0.625),allSigns(-7,-11),allSigns(0.72*1000,725),picks(45,2,3,4,5,6),
    range(-4,3).length,[-1.8,-2,0,-1.08].sort((a,b)=>a-b),allSigns(0.42,2/5),picks(49,2),[0.61,5/8,0.59].sort((a,b)=>a-b),
    allSigns(Math.sqrt(31),5.5),range(1,9).find(n=>3/5<n/10&&n/10<4/5)!,4e9+63e3+9,8e7,
    spoken(2014000306),999999997+8,5080000000/5080000,family(-Math.sqrt(36)),allSigns(-0.45,-1/2),1e9+7e6+40
  ];
  assert.equal(checks.length,60);
  checks.forEach((x,i)=>assert.ok(assess(cards[i],(Array.isArray(x)?x:[x]).map(String)).correct,cards[i].title));
});
test("check equivalent values, unordered factors, rounding errors and malformed answers",()=>{
  const ok=(i:number,...v:string[])=>assess(cards[i-1],v).correct;
  assert.ok(ok(19,"6","3","2","1"));
  assert.ok(!ok(19,"1","2","2","6"));
  assert.ok(ok(47,"−2","-9/5","-1.080","0"));
  assert.ok(!ok(47,"−2","-1.8","0","-1.08"));
  assert.ok(ok(50,"59/100","0.61","5/8"));
  assert.ok(!ok(50,"0.59","0.61","0.63"));
  assert.ok(ok(53,"4 000 063 009")&&ok(53,"4,000,063,009")&&!ok(53,"4 000 63 009"));
  assert.ok(ok(55,"Two Billion, fourteen million, three hundred six"));
  assert.ok(!ok(55,"Two billion fourteen thousand three hundred six"));
  assert.ok(ok(35,"−9 / 7")&&!ok(35,"-18/14")&&!ok(35,"9/0"));
  assert.ok(!ok(30,"0.3125")&&!ok(30,".")&&!ok(30,"1e-2"));
});
test("integer families and repeating expansions are exact across the model range",()=>{
  for(let n=-27;n<=81;n++) assert.deepEqual(labels(n).names,family(n));
  for(const d of range(1,40))for(const n of range(0,30)){
    const {whole,digits,repeat}=decimal(n,d);
    const cycle=BigInt("1"+"0".repeat(repeat.length))-BigInt(1)||BigInt(1);
    const shift=BigInt("1"+"0".repeat(digits.length));
    assert.equal(BigInt(n)*cycle*shift,BigInt(d)*((BigInt(whole)*shift+BigInt(digits))*cycle+BigInt(repeat)));
  }
});
