import test from "node:test";
import assert from "node:assert/strict";
import {equivalentDeck as deck} from "../src/lib/public-equivalent-deck";
import {checkLesson} from "./public-lesson-checks";
import {assess} from "../src/lib/public-number-tools";
import {bundles,cancel,compare,highestFactor,lowest,missing,mixed,split} from "../src/lib/public-equivalent-tools";

test("5.1 full key, seven diagrams and one-hour selection",()=>{
  checkLesson(deck,[
    "3/7","All five pieces have equal area",[9,15],"The label on 12 cm",15,
    [12,30],40,28,"Multiply both terms by 4|Divide both terms by a shared factor",4,
    15,30,"No","24|40|56",594,
    21,"3/5","7/11","Numerator only","7/9","The only common factor is 1",
    [4,1],"Improper fraction",[3,3,4],37,"~24/6~|~32/8~|~45/9~",
    "9/25","11/20","0.85|85%|~51/60~",52,"7/10",
    18,"The rates match",12,[32,40,48],24,[27,45],
    20,"7/11","Every ninth is split into four equal parts"
  ],[1,6,11,16,22,27,32,38],[1,3,5,6,9,10,11,13,15,16,18,20,21,22,24,26,27,29,31,32,35,37,38,39,40],7);
  const q=deck.fullLesson[38];
  assert.ok(assess(q,["7/11"]).correct);
  for(const raw of ["84/132","14/22","-7/-11","7/0","0.6363636"])assert.ok(!assess(q,[raw]).correct);
  assert.match(assess(q,["14/22"]).message,/Reduce/);
});

test("the area is fixed and only valid denominators hit an integer",()=>{
  for(let a=1;a<=12;a++)for(let b=0;b<=12;b++)for(let k=1;k<=8;k++){
    const r=split([a,b,k]);
    assert.equal(r.d,(a+b)*k);
    assert.equal(r.n*(a+b),r.d*a);
    assert.equal(compare([a,a+b,r.n,r.d]).symbol,"=");
  }
  for(let a=0;a<=36;a++)for(let b=2;b<=36;b++)for(let t=2;t<=120;t++){
    const m=missing([a,b,t]);
    assert.equal(m.whole,t%m.unit===0);
    if(m.whole)assert.equal(m.required*b,a*t);
  }
  assert.deepEqual(compare([3,5,5,7]),{left:21,right:25,symbol:"<"});
  assert.deepEqual(Array.from({length:29},(_,i)=>26+i).filter(d=>missing([15,24,d]).whole),[32,40,48]);
});

test("common factors, reduced forms and regrouping",()=>{
  for(let n=1;n<=180;n++)for(let d=1;d<=180;d++){
    const h=highestFactor(n,d);
    assert.equal(n%h+d%h,0);
    assert.equal(highestFactor(n/h,d/h),1);
  }
  assert.deepEqual(cancel([42,63,21]),{h:21,ok:true,top:2,bottom:3,common:[1,3,7,21]});
  assert.equal(cancel([52,84,6]).ok,false);
  for(let d=2;d<=12;d++)for(let n=0;n<=48;n++){
    const {whole,rest}=mixed(n,d);
    assert.equal(whole*d+rest,n);
    assert.ok(0<=rest&&rest<d);
  }
  assert.equal(mixed(30,8).label,"3 3/4");
  assert.equal(mixed(0,5).label,"0");
  assert.ok(bundles.every(k=>100%k===0));
  assert.deepEqual([36,55,85,52,70].map(n=>lowest(n,100)),["9/25","11/20","17/20","13/25","7/10"]);
});
